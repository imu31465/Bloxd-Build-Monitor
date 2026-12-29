# Changed — Bundle Modifications Report (Part 092 / 093)

- **Updated at**: `2026-12-30T00:03 JST`
- **Part**: `92 / 93` (**393** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 091](part-091.md) · [Part 093 →](part-093.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/main.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8 · continued)

- **File**: `bundles/preprod.bloxd.io/main.js` (2272 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78)

#### 1730. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27178-L27179` → after: `L27465-L27466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27465-L27466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L27465-L27466) · [Before (L27178-L27179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L27178-L27179)

```diff
-               aZ = [fZ[0], fZ[1], fZ[2], ZZ ? QZ : null, QZ];
-             eZ.j.setItem("pendingRecentlyPlayedJoin", aZ)
+               Xk = [ek[0], ek[1], ek[2], kk ? Ck : null, Ck];
+             ak.f.setItem("pendingRecentlyPlayedJoin", Xk)
```

#### 1731. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27183` → after: `L27470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L27470) · [Before (L27183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L27183)

```diff
-           }), 6e4), hZ.l.subscribe("leaveGame", (() => {
+           }), 6e4), ck.k.subscribe("leaveGame", (() => {
```

#### 1732. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27189-L27191` → after: `L27476-L27479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27476-L27479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L27476-L27479) · [Before (L27189-L27191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L27189-L27191)

```diff
-                 cZ = arguments.length > 21 && void 0 !== arguments[21] && arguments[21],
-                 bZ = arguments.length > 22 && void 0 !== arguments[22] && arguments[22];
-               if (this.type = ZZ, this.loggedInInfo = fZ, this.playerName = QZ, this.cosmetics = sZ, this.ranks = GZ, this.requiresTrafficCode = NZ, this.totalPlayMinutes = uZ, this.countryCode = qZ, this.appTrafficCodeOn = zZ, this.ranksMayChange = hZ, this.deleted = nZ, this.tr … [truncated]
+                 Rk = arguments.length > 21 && void 0 !== arguments[21] ? arguments[21] : null,
+                 lk = arguments.length > 22 && void 0 !== arguments[22] && arguments[22],
+                 pk = arguments.length > 23 && void 0 !== arguments[23] && arguments[23];
+               if (this.type = kk, this.loggedInInfo = ek, this.playerName = Ck, this.cosmetics = Sk, this.ranks = Tk, this.requiresTrafficCode = Vk, this.totalPlayMinutes = Jk, this.countryCode = Pk, this.appTrafficCodeOn = xk, this.ranksMayChange = ck, this.deleted = yk, this.tr … [truncated]
```

#### 1733. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27193` → after: `L27481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L27481) · [Before (L27193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L27193)

```diff
-                 }, this._newPlayerDeal = oZ, this._gifting = JZ, this.whamm = null !== yZ && void 0 !== yZ ? yZ : function(ZZ) {
+                 }, this._newPlayerDeal = Ak, this._gifting = Uk, this._nps = Rk, this.whamm = null !== ik && void 0 !== ik ? ik : function(kk) {
```

#### 1734. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27200` → after: `L27488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L27488) · [Before (L27200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L27200)

```diff
-                 If.appBridge.ready.then(ZZ).then((() => xf.b)).then(ZZ)
+                 de.appBridge.ready.then(kk).then((() => Oe.d)).then(kk)
```

#### 1735. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27225` → after: `L27513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L27513) · [Before (L27225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L27225)

```diff
-               this.recentlyPlayedGames = ZZ, eZ.j.setItem("recentlyPlayedGames", ZZ), this.publishUpdateIfCurrent()
+               this.recentlyPlayedGames = kk, ak.f.setItem("recentlyPlayedGames", kk), this.publishUpdateIfCurrent()
```

#### 1736. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27228` → after: `L27516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L27516) · [Before (L27228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L27228)

```diff
-               LQ = [this.playerName, ZZ, fZ, null, Date.now()], eZ.j.setItem("pendingRecentlyPlayedJoin", LQ), this.setRecentlyPlayedGames(zZ(this.recentlyPlayedGames, ZZ, fZ))
+               nC = [this.playerName, kk, ek, null, Date.now()], ak.f.setItem("pendingRecentlyPlayedJoin", nC), this.setRecentlyPlayedGames(xk(this.recentlyPlayedGames, kk, ek))
```

#### 1737. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27231` → after: `L27519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L27519) · [Before (L27231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L27231)

```diff
-               const ZZ = eZ.j.getItem("pendingRecentlyPlayedJoin");
+               const kk = ak.f.getItem("pendingRecentlyPlayedJoin");
```

#### 1738. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27234` → after: `L27522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L27522) · [Before (L27234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L27234)

```diff
-               Date.now() - (null !== aZ && void 0 !== aZ ? aZ : sZ) >= 3e5 || GZ()(pZ, this.recentlyPlayedGames) ? eZ.j.removeItem("pendingRecentlyPlayedJoin") : this.recentlyPlayedGames = pZ
+               Date.now() - (null !== Xk && void 0 !== Xk ? Xk : Sk) >= 3e5 || Tk()(wk, this.recentlyPlayedGames) ? ak.f.removeItem("pendingRecentlyPlayedJoin") : this.recentlyPlayedGames = wk
```

#### 1739. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27238` → after: `L27526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L27526) · [Before (L27238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L27238)

```diff
-                 ZZ === this && hZ.l.jI("userContextUpdated", ZZ)
+                 kk === this && ck.k.Xd("userContextUpdated", kk)
```

#### 1740. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27247` → after: `L27535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L27535) · [Before (L27247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L27247)

```diff
-               return this.isLoggedIn() && (0, Pf.b)(ZZ), ZZ
+               return this.isLoggedIn() && (0, Le.c)(kk), kk
```

#### 1741. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27250` → after: `L27538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L27538) · [Before (L27250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L27250)

```diff
-               return Kf.b && this.appTrafficCodeOn && If.appBridge.supports("appCheck")
+               return Ke.e && this.appTrafficCodeOn && de.appBridge.supports("appCheck")
```

#### 1742. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27324` → after: `L27615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L27615) · [Before (L27324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L27324)

```diff
-               return (0, qZ.u)(this.ranks, this.getPlayerName(), gZ.e)
+               return (0, Pk.r)(this.ranks, this.getPlayerName(), Yk.d)
```

#### 1743. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27336` → after: `L27627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L27627) · [Before (L27336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L27336)

```diff
-               return tZ.i.showWidgetPopupWhile(ZZ), (0, zf.l)(ZZ),
+               return jk.i.showWidgetPopupWhile(kk), (0, xe.k)(kk),
```

#### 1744. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27342` → after: `L27633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L27633) · [Before (L27342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L27342)

```diff
-                     lf(`${Df.gc}:${(0,BZ.G)()}`, performance.now() - fZ)
+                     me(`${Ee.kc}:${(0,ke.G)()}`, performance.now() - ek)
```

#### 1745. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27349` → after: `L27640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L27640) · [Before (L27349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L27349)

```diff
-                 (0, af.d)(ZZ) && SQ.getTrafficCode(this, "refetch").catch((() => {}))
+                 (0, Se.i)(kk) && pC.getTrafficCode(this, "refetch").catch((() => {}))
```

#### 1746. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27373` → after: `L27664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L27664) · [Before (L27373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L27373)

```diff
-           }, null, [], !1, null, [], null, null, [], 0, IZ.e, !1, !1, null, !1);
+           }, null, [], !1, null, [], null, null, [], 0, dk.i, !1, !1, null, !1);
```

#### 1747. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27386` → after: `L27677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L27677) · [Before (L27386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L27386)

```diff
-               console.error("Failed to sign out of Firebase:", ZZ), (0, Vf.fW)(new Error("Failed to sign out of Firebase"), {
+               console.error("Failed to sign out of Firebase:", kk), (0, De.jy)(new Error("Failed to sign out of Firebase"), {
```

#### 1748. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27435-L27436` → after: `L27726-L27727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27726-L27727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L27726-L27727) · [Before (L27435-L27436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L27435-L27436)

```diff
-                   const QZ = null !== (ZZ = this.userContexts.get(this.currentUserContextType)) && void 0 !== ZZ ? ZZ : dQ;
-                   SQ.markPagePlayer(QZ), QZ.prefetchDeferredTrafficCode(), (0, Of.setClientAnalyticsUserContext)(null !== (fZ = this.userContexts.get(this.currentUserContextType)) && void 0 !== fZ ? fZ : null), hZ.l.jI("userContextUpdated", QZ), this.isCurrentUserContextUpdating  … [truncated]
+                   const Ck = null !== (kk = this.userContexts.get(this.currentUserContextType)) && void 0 !== kk ? kk : qC;
+                   pC.markPagePlayer(Ck), Ck.prefetchDeferredTrafficCode(), (0, Ie.setClientAnalyticsUserContext)(null !== (ek = this.userContexts.get(this.currentUserContextType)) && void 0 !== ek ? ek : null), ck.k.Xd("userContextUpdated", Ck), this.isCurrentUserContextUpdating  … [truncated]
```

#### 1749. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27446` → after: `L27737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L27737) · [Before (L27446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L27446)

```diff
-                   return null !== (ZZ = this.userContexts.get(this.currentUserContextType)) && void 0 !== ZZ ? ZZ : null
+                   return null !== (kk = this.userContexts.get(this.currentUserContextType)) && void 0 !== kk ? kk : null
```

#### 1750. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27467` → after: `L27758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L27758) · [Before (L27467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L27467)

```diff
-                   this.userContexts.set(ZZ.type, ZZ), this.onFirstUserContext(ZZ), eZ.j.setItem("recentlyPlayedGames", ZZ.getRecentlyPlayedGames()), this.updateCurrentUserContext(ZZ.type)
+                   this.userContexts.set(kk.type, kk), this.onFirstUserContext(kk), ak.f.setItem("recentlyPlayedGames", kk.getRecentlyPlayedGames()), this.updateCurrentUserContext(kk.type)
```

#### 1751. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27481` → after: `L27772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L27772) · [Before (L27481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L27481)

```diff
-               this.isCurrentUserContextUpdating || (this.isCurrentUserContextUpdating = !0, hZ.l.jI("userContextIsUpdating"))
+               this.isCurrentUserContextUpdating || (this.isCurrentUserContextUpdating = !0, ck.k.Xd("userContextIsUpdating"))
```

#### 1752. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27503` → after: `L27794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L27794) · [Before (L27503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L27503)

```diff
-                 throw console.error(`Failed to set current user context to ${ZZ}:`, fZ.message), QZ !== nQ.LINK && OZ.e.reloadIfScheduled(), this.currentUserContextType === ZZ ? this.updateCurrentUserContext(null) : this.updateCurrentUserContext(this.currentUserContextType), fZ
+                 throw console.error(`Failed to set current user context to ${kk}:`, ek.message), Ck !== cC.LINK && Wk.h.reloadIfScheduled(), this.currentUserContextType === kk ? this.updateCurrentUserContext(null) : this.updateCurrentUserContext(this.currentUserContextType), ek
```

#### 1753. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27522-L27523` → after: `L27813-L27814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27813-L27814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L27813-L27814) · [Before (L27522-L27523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L27522-L27523)

```diff
-                 if (aZ && this.onCurrentUserContextIsUpdating(), fZ || (0, RZ.d)() !== ZZ || await (0, lZ.s)(), !aZ) return console.log("Sign Out pressed on an account the page has since left: keeping the page where it is"), void((null === (sZ = this.userContexts.get(rZ.e.ANONYMO … [truncated]
-                 await this.setCurrentUserContextNow(rZ.e.ANONYMOUS, !0, nQ.LOGIN, !1), this.userContexts.get(rZ.e.ANONYMOUS).hasLogin() && (await (0, lZ.s)(), await this.setCurrentUserContextNow(rZ.e.ANONYMOUS, !0, nQ.LOGIN, !1))
+                 if (Xk && this.onCurrentUserContextIsUpdating(), ek || (0, mk.b)() !== kk || await (0, gk.m)(), !Xk) return console.log("Sign Out pressed on an account the page has since left: keeping the page where it is"), void((null === (Sk = this.userContexts.get(Gk.e.ANONYMO … [truncated]
+                 await this.setCurrentUserContextNow(Gk.e.ANONYMOUS, !0, cC.LOGIN, !1), this.userContexts.get(Gk.e.ANONYMOUS).hasLogin() && (await (0, gk.m)(), await this.setCurrentUserContextNow(Gk.e.ANONYMOUS, !0, cC.LOGIN, !1))
```

#### 1754. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27528` → after: `L27819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L27819) · [Before (L27528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L27528)

```diff
-               return (null === ZZ || void 0 === ZZ ? void 0 : ZZ.whamm) === (0, RZ.d)() && ZZ.whamm !== this.currentAccountId() && !ZZ.hasLogin()
+               return (null === kk || void 0 === kk ? void 0 : kk.whamm) === (0, mk.b)() && kk.whamm !== this.currentAccountId() && !kk.hasLogin()
```

#### 1755. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27532` → after: `L27823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L27823) · [Before (L27532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L27532)

```diff
-               return null !== (ZZ = null === (fZ = this.userContexts.get(this.currentUserContextType)) || void 0 === fZ ? void 0 : fZ.whamm) && void 0 !== ZZ ? ZZ : null
+               return null !== (kk = null === (ek = this.userContexts.get(this.currentUserContextType)) || void 0 === ek ? void 0 : ek.whamm) && void 0 !== kk ? kk : null
```

#### 1756. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27547` → after: `L27838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L27838) · [Before (L27547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L27547)

```diff
-                   throw console.error("Failed to get current user context:", ZZ.message), OZ.e.reloadIfScheduled(), this.updateCurrentUserContext(null), ZZ
+                   throw console.error("Failed to get current user context:", kk.message), Wk.h.reloadIfScheduled(), this.updateCurrentUserContext(null), kk
```

#### 1757. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27575` → after: `L27866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L27866) · [Before (L27575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L27575)

```diff
-               return null !== (ZZ = this.peekCurrentUserContext()) && void 0 !== ZZ ? ZZ : QZ
+               return null !== (kk = this.peekCurrentUserContext()) && void 0 !== kk ? kk : Ck
```

#### 1758. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27582` → after: `L27873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L27873) · [Before (L27582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L27582)

```diff
-               return this.isCurrentUserContextUpdating || null === this.currentUserContextType ? null : null !== (ZZ = this.userContexts.get(this.currentUserContextType)) && void 0 !== ZZ ? ZZ : null
+               return this.isCurrentUserContextUpdating || null === this.currentUserContextType ? null : null !== (kk = this.userContexts.get(this.currentUserContextType)) && void 0 !== kk ? kk : null
```

#### 1759. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27597` → after: `L27888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L27888) · [Before (L27597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L27597)

```diff
-               return null !== (QZ = this.tryGetUserContext(ZZ)) && void 0 !== QZ ? QZ : await this.createUserContext(ZZ, fZ, aZ)
+               return null !== (Ck = this.tryGetUserContext(kk)) && void 0 !== Ck ? Ck : await this.createUserContext(kk, ek, Xk)
```

#### 1760. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27601` → after: `L27892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L27892) · [Before (L27601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L27601)

```diff
-               return fZ && !((0, NZ.e)(ZZ) ? fZ.isPastHardExpiry() : fZ.hasExpired()) ? fZ : null
+               return ek && !((0, Vk.e)(kk) ? ek.isPastHardExpiry() : ek.hasExpired()) ? ek : null
```

#### 1761. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27607-L27608` → after: `L27898-L27899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27898-L27899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L27898-L27899) · [Before (L27607-L27608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L27607-L27608)

```diff
-               if (fZ === nQ.LINK && ZZ === this.currentUserContextType) throw new Error(`Cannot link to the same user context type: ${ZZ}`);
-               if ((0, NZ.e)(ZZ)) throw new Error(`${ZZ} logs in only through GameAccountLogin`);
+               if (ek === cC.LINK && kk === this.currentUserContextType) throw new Error(`Cannot link to the same user context type: ${kk}`);
+               if ((0, Vk.e)(kk)) throw new Error(`${kk} logs in only through GameAccountLogin`);
```

#### 1762. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27647` → after: `L27938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L27938) · [Before (L27647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L27647)

```diff
-                           return aZ ? "auth/popup-closed-by-user" === QZ.code || "auth/cancelled-popup-request" === QZ.code ? (pZ = !1, sZ = QZ.code, yZ = "sign_in_closed") : (sZ = (0, Uf.k)(QZ.code.replace("auth/", "").replaceAll("-", " ")), "auth/popup-blocked" === QZ.code ? yZ … [truncated]
+                           return Xk ? "auth/popup-closed-by-user" === Ck.code || "auth/cancelled-popup-request" === Ck.code ? (wk = !1, Sk = Ck.code, ik = "sign_in_closed") : (Sk = (0, ze.n)(Ck.code.replace("auth/", "").replaceAll("-", " ")), "auth/popup-blocked" === Ck.code ? ik … [truncated]
```

#### 1763. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27662` → after: `L27953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L27953) · [Before (L27662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L27662)

```diff
-                     return await Ga(ZZ, new uQ.d(yZ), pZ, fZ)
+                     return await SX(kk, new KC.b(ik), wk, ek)
```

#### 1764. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27667` → after: `L27958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L27958) · [Before (L27667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L27667)

```diff
-                       const aZ = (0, Bf.d)(ZZ, QZ).then((async QZ => {
+                       const Xk = (0, Be.f)(kk, Ck).then((async Ck => {
```

#### 1765. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27683` → after: `L27974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L27974) · [Before (L27683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L27683)

```diff
-                           if ((0, jf.e)(ZZ)) throw new Za(rZ.e.DISCORD, rZ.i, {
+                           if ((0, Ne.d)(kk)) throw new FC(Gk.e.DISCORD, Gk.f, {
```

#### 1766. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27700-L27701` → after: `L27991-L27992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27991-L27992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L27991-L27992) · [Before (L27700-L27701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L27700-L27701)

```diff
-                           fZ = (0, jf.e)(pZ);
-                         throw new Za(rZ.e.DISCORD, fZ ? rZ.i : null !== (GZ = null === pZ || void 0 === pZ ? void 0 : pZ.error) && void 0 !== GZ ? GZ : null === pZ || void 0 === pZ ? void 0 : pZ.message, {
+                           ek = (0, Ne.d)(wk);
+                         throw new FC(Gk.e.DISCORD, ek ? Gk.f : null !== (Tk = null === wk || void 0 === wk ? void 0 : wk.error) && void 0 !== Tk ? Tk : null === wk || void 0 === wk ? void 0 : wk.message, {
```

#### 1767. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27718` → after: `L28009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L28009) · [Before (L27718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L27718)

```diff
-                     if (null === QZ) throw (0, fQ.t)(null !== (pZ = PZ.bloxdSdkManager.crazyGamesUnavailableReason()) && void 0 !== pZ ? pZ : "unknown", !ZZ);
+                     if (null === Ck) throw (0, kC.s)(null !== (wk = hk.bloxdSdkManager.crazyGamesUnavailableReason()) && void 0 !== wk ? wk : "unknown", !kk);
```

#### 1768. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27726` → after: `L28017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L28017) · [Before (L27726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L27726)

```diff
-                     }(sZ, yZ), gZ = NZ.includes(rZ.e.ANONYMOUS), IZ = yZ.availableUserContextTypes.includes(rZ.e.CRAZY_GAMES), CZ = !gZ && IZ, KZ = aZ ? null === (0, lZ.c)() : await lZ.i;
+                     }(Sk, ik), Yk = Vk.includes(Gk.e.ANONYMOUS), dk = ik.availableUserContextTypes.includes(Gk.e.CRAZY_GAMES), uk = !Yk && dk, Kk = Xk ? null === (0, gk.f)() : await gk.j;
```

#### 1769. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27747` → after: `L28038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L28038) · [Before (L27747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L27747)

```diff
-                     })), qZ
+                     })), Pk
```

#### 1770. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27756` → after: `L28047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L28047) · [Before (L27756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L27756)

```diff
-                       preferMsnName: await lZ.i && !pZ,
+                       preferMsnName: await gk.j && !wk,
```

#### 1771. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27761` → after: `L28052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L28052) · [Before (L27761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L27761)

```diff
-                     throw new Error(`Unknown user context type: ${ZZ}`)
+                     throw new Error(`Unknown user context type: ${kk}`)
```

#### 1772. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27763-L27764` → after: `L28054-L28055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28054-L28055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L28054-L28055) · [Before (L27763-L27764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L27763-L27764)

```diff
-               })().then((fZ => (this.userContexts.set(ZZ, fZ), eZ.j.setItem("recentlyPlayedGames", fZ.getRecentlyPlayedGames()), this.onFirstUserContext(fZ), fZ))).catch((fZ => {
-                 throw this.userContexts.delete(ZZ), new Error(`Failed to create ${ZZ} user context: ${fZ.message}`, {
+               })().then((ek => (this.userContexts.set(kk, ek), ak.f.setItem("recentlyPlayedGames", ek.getRecentlyPlayedGames()), this.onFirstUserContext(ek), ek))).catch((ek => {
+                 throw this.userContexts.delete(kk), new Error(`Failed to create ${kk} user context: ${ek.message}`, {
```

#### 1773. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27772` → after: `L28063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L28063) · [Before (L27772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L27772)

```diff
-             return kQ ??= new KQ((ZZ => VQ.runLoginJob(ZZ)), If.appBridge, xf.b, (0, QQ.d)(QQ.l)), kQ
+             return hC ??= new dC((kk => DC.runLoginJob(kk)), de.appBridge, Oe.d, (0, eC.d)(eC.o)), hC
```

#### 1774. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27777-L27778` → after: `L28068-L28069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28068-L28069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L28068-L28069) · [Before (L27777-L27778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L27777-L27778)

```diff
-             const ZZ = hZ.l.subscribe("userContextUpdated", (fZ => {
-               null !== fZ.type && (hZ.l.unsubscribe(ZZ), console.log(`Boot login: ${fZ.type}, set ${Math.round(performance.now())} ms after page start`))
+             const kk = ck.k.subscribe("userContextUpdated", (ek => {
+               null !== ek.type && (ck.k.unsubscribe(kk), console.log(`Boot login: ${ek.type}, set ${Math.round(performance.now())} ms after page start`))
```

#### 1775. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27782` → after: `L28073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L28073) · [Before (L27782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L27782)

```diff
-             if (window.location.pathname.startsWith(Ef.b)) return;
+             if (window.location.pathname.startsWith(re.d)) return;
```

#### 1776. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27784-L27785` → after: `L28075-L28076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28075-L28076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L28075-L28076) · [Before (L27784-L27785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L27784-L27785)

```diff
-               if (null !== Zf || ZZ || (0, mZ.isMobileApp)() || (0, TZ.isDiscordClient)() || !(0, EZ.m)()) return;
-               const fZ = (0, lZ.g)((0, lZ.m)());
+               if (null !== ee || kk || (0, Ok.isMobileApp)() || (0, vk.isDiscordClient)() || !(0, Mk.k)()) return;
+               const ek = (0, gk.i)((0, gk.k)());
```

#### 1777. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27791` → after: `L28082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L28082) · [Before (L27791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L27791)

```diff
-                   token: tZ.i.whenTurnstileLoaded().then((() => (0, EZ.v)() ? tZ.i.getTurnstileToken(fZ, "boot", QZ.signal, iZ.d) : tZ.i.getTurnstileToken(fZ, "boot", QZ.signal))).then((ZZ => (aZ.issuedAt = Date.now(), ZZ))),
+                   token: jk.i.whenTurnstileLoaded().then((() => (0, Mk.q)() ? jk.i.getTurnstileToken(ek, "boot", Ck.signal, Lk.e) : jk.i.getTurnstileToken(ek, "boot", Ck.signal))).then((kk => (Xk.issuedAt = Date.now(), kk))),
```

#### 1778. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27796-L27797` → after: `L28087-L28088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28087-L28088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L28087-L28088) · [Before (L27796-L27797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L27796-L27797)

```diff
-                 aZ.timedOut = (0, tZ.c)(ZZ)
-               })), (0, BZ.h)("a"), Zf = aZ
+                 Xk.timedOut = (0, jk.e)(kk)
+               })), (0, ke.g)("a"), ee = Xk
```

#### 1779. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27806-L27808` → after: `L28097-L28099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28097-L28099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L28097-L28099) · [Before (L27806-L27808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L27806-L27808)

```diff
-             null !== (null !== (ZZ = await (null === yZ || void 0 === yZ ? void 0 : yZ.getCurrentUser(rZ.e.GOOGLE))) && void 0 !== ZZ ? ZZ : null) && GZ.push(rZ.e.GOOGLE);
-             null !== (null !== (fZ = await (null === yZ || void 0 === yZ ? void 0 : yZ.getCurrentUser(rZ.e.APPLE))) && void 0 !== fZ ? fZ : null) && GZ.push(rZ.e.APPLE);
-             null !== (null !== (QZ = await (null === yZ || void 0 === yZ ? void 0 : yZ.getCurrentUser(rZ.e.MICROSOFT))) && void 0 !== QZ ? QZ : null) && GZ.push(rZ.e.MICROSOFT);
+             null !== (null !== (kk = await (null === ik || void 0 === ik ? void 0 : ik.getCurrentUser(Gk.e.GOOGLE))) && void 0 !== kk ? kk : null) && Tk.push(Gk.e.GOOGLE);
+             null !== (null !== (ek = await (null === ik || void 0 === ik ? void 0 : ik.getCurrentUser(Gk.e.APPLE))) && void 0 !== ek ? ek : null) && Tk.push(Gk.e.APPLE);
+             null !== (null !== (Ck = await (null === ik || void 0 === ik ? void 0 : ik.getCurrentUser(Gk.e.MICROSOFT))) && void 0 !== Ck ? Ck : null) && Tk.push(Gk.e.MICROSOFT);
```

#### 1780. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27813` → after: `L28104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L28104) · [Before (L27813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L27813)

```diff
-               pZ = (0, fQ.t)(null !== (gZ = PZ.bloxdSdkManager.crazyGamesUnavailableReason()) && void 0 !== gZ ? gZ : "unknown", !1)
+               wk = (0, kC.s)(null !== (Yk = hk.bloxdSdkManager.crazyGamesUnavailableReason()) && void 0 !== Yk ? Yk : "unknown", !1)
```

#### 1781. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27815` → after: `L28106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L28106) · [Before (L27815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L27815)

```diff
-             null !== (null !== (aZ = await (null === NZ || void 0 === NZ ? void 0 : NZ.getCurrentUser().catch((ZZ => (console.error("Failed to get the current CrazyGames user:", ZZ), pZ = (0, fQ.m)("user", ZZ), null))))) && void 0 !== aZ ? aZ : null) && GZ.push(rZ.e.CRAZY_GAMES);
+             null !== (null !== (Xk = await (null === Vk || void 0 === Vk ? void 0 : Vk.getCurrentUser().catch((kk => (console.error("Failed to get the current CrazyGames user:", kk), wk = (0, kC.m)("user", kk), null))))) && void 0 !== Xk ? Xk : null) && Tk.push(Gk.e.CRAZY_GAMES);
```

#### 1782. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27817` → after: `L28108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L28108) · [Before (L27817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L27817)

```diff
-             if (null !== IZ)(0, ZQ.l)(IZ), GZ.push(rZ.e.DISCORD), (0, Bf.j)(IZ);
+             if (null !== dk)(0, Fe.k)(dk), Tk.push(Gk.e.DISCORD), (0, Be.k)(dk);
```

#### 1783. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27822-L27823` → after: `L28113-L28114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28113-L28114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L28113-L28114) · [Before (L27822-L27823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L27822-L27823)

```diff
-             null !== (null !== (sZ = await (null === CZ || void 0 === CZ ? void 0 : CZ.getSignedInUser())) && void 0 !== sZ ? sZ : null) && GZ.push(rZ.e.MSN);
-             YQ && (0 === GZ.length && await If.appBridge.ready, kf.b.markHomepageLoadEnd());
+             null !== (null !== (Sk = await (null === uk || void 0 === uk ? void 0 : uk.getSignedInUser())) && void 0 !== Sk ? Sk : null) && Tk.push(Gk.e.MSN);
+             sC && (0 === Tk.length && await de.appBridge.ready, he.d.markHomepageLoadEnd());
```

#### 1784. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27829` → after: `L28120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L28120) · [Before (L27829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L27829)

```diff
-               console.error(`Failed to set initial user context to ${vZ}:`, KZ), vZ === rZ.e.CRAZY_GAMES && (pZ = KZ)
+               console.error(`Failed to set initial user context to ${Qk}:`, Kk), Qk === Gk.e.CRAZY_GAMES && (wk = Kk)
```

#### 1785. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27832` → after: `L28123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L28123) · [Before (L27832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L27832)

```diff
-             null !== pZ && (KZ = pZ, "sign_in_closed" !== (0, fQ.A)(KZ) && (0, qQ.reportAnalyticsClick)({
+             null !== wk && (Kk = wk, "sign_in_closed" !== (0, kC.B)(Kk) && (0, QC.reportAnalyticsClick)({
```

#### 1786. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27834` → after: `L28125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L28125) · [Before (L27834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L27834)

```diff
-               value: (0, fQ.z)(`${rZ.e.CRAZY_GAMES}:launch`, KZ)
+               value: (0, kC.z)(`${Gk.e.CRAZY_GAMES}:launch`, Kk)
```

#### 1787. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27840` → after: `L28131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L28131) · [Before (L27840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L27840)

```diff
-           const FQ = hZ.l.wq("bloxdRequiresUpdate", (() => {
+           const tC = ck.k.WK("bloxdRequiresUpdate", (() => {
```

#### 1788. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27848` → after: `L28139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L28139) · [Before (L27848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L27848)

```diff
-               hZ.l.wq("updateBloxd", (() => {
+               ck.k.WK("updateBloxd", (() => {
```

#### 1789. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27856` → after: `L28147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L28147) · [Before (L27856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L27856)

```diff
-               [pZ.bb]: TZ.subsiteUsed
+               [wk.Q]: vk.subsiteUsed
```

#### 1790. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27865` → after: `L28156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L28156) · [Before (L27865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L27865)

```diff
-             const GZ = await (0, lZ.w)(),
+             const Tk = await (0, gk.n)(),
```

#### 1791. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27869` → after: `L28160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L28160) · [Before (L27869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L27869)

```diff
-                 return (0, eZ.w)(fZ) ? fZ : pZ[ZZ.replaceAll("_", "").replace("Secure-", "")]
+                 return (0, ak.m)(ek) ? ek : wk[kk.replaceAll("_", "").replace("Secure-", "")]
```

#### 1792. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27880` → after: `L28171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L28171) · [Before (L27880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L27880)

```diff
-             gZ["3PSIDMCSP"] === pZ["3PSIDMCSP"] && (gZ["3PSIDMCSP"] = (0, aZ.d)((0, UZ.g)(yZ.d))), (0, lZ.C)(gZ["3PSIDMC"], {
+             Yk["3PSIDMCSP"] === wk["3PSIDMCSP"] && (Yk["3PSIDMCSP"] = (0, Xk.c)((0, Dk.e)(ik.b))), (0, gk.t)(Yk["3PSIDMC"], {
```

#### 1793. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27882-L27883` → after: `L28173-L28174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28173-L28174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L28173-L28174) · [Before (L27882-L27883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L27882-L27883)

```diff
-             }), fZ || kf.b.markHomepageLoadEnd(), OQ && (await RQ, OQ = !1), hZ.l.unsubscribe(FQ);
-             const CZ = await yf((() => wZ.post(gZ["3PSIDMC"], ((ZZ, QZ) => (gZ["3PSIDMC"] = ZZ, ha(`${VZ.clientSideServerUrls.indexUrl}/index/metrics/cookies`, null === mQ ? {} : {
+             }), ek || he.d.markHomepageLoadEnd(), IC && (await HC, IC = !1), ck.k.unsubscribe(tC);
+             const uk = await ie((() => Bk.post(Yk["3PSIDMC"], ((kk, Ck) => (Yk["3PSIDMC"] = kk, PX(`${sk.clientSideServerUrls.indexUrl}/index/metrics/cookies`, null === vC ? {} : {
```

#### 1794. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27889` → after: `L28180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L28180) · [Before (L27889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L27889)

```diff
-                 gZ["3PSIDMC"] = (0, lZ.E)()
+                 Yk["3PSIDMC"] = (0, gk.u)()
```

#### 1795. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27913` → after: `L28205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L28205) · [Before (L27913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L27913)

```diff
-             return gZ["3PSIDMCPP"] = zZ, (0, jZ.e)(!0 === dZ), new XQ(rZ.e.ANONYMOUS, null, KZ, vZ, uZ, gZ, null, qZ, ZZ, oZ, null !== JZ && void 0 !== JZ ? JZ : [], null !== cZ && void 0 !== cZ ? cZ : null, null !== WZ && void 0 !== WZ ? WZ : null, null !== SZ && void 0 !== SZ ? … [truncated]
+             return Yk["3PSIDMCPP"] = xk, (0, Fk.f)(!0 === Mk), new aC(Gk.e.ANONYMOUS, null, Kk, Qk, Jk, Yk, null, Pk, kk, Ak, null !== Uk && void 0 !== Uk ? Uk : [], null !== Rk && void 0 !== Rk ? Rk : null, null !== fk && void 0 !== fk ? fk : null, null !== Zk && void 0 !== Zk ? … [truncated]
```

#### 1796. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27930` → after: `L28222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L28222) · [Before (L27930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L27930)

```diff
-               super(`Failed to log in with ${ZZ}: ${fZ}`, null !== (QZ = aZ.failure) && void 0 !== QZ ? QZ : "failed", fZ, aZ.providerCode), this.told = sZ
+               super(`Failed to log in with ${kk}: ${ek}`, null !== (Ck = Xk.failure) && void 0 !== Ck ? Ck : "failed", ek, Xk.providerCode), this.told = Sk
```

#### 1797. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27936` → after: `L28228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L28228) · [Before (L27936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L27936)

```diff
-             if (aZ === nQ.LINK && QZ.type === rZ.e.ANONYMOUS && "linkedElsewhere" === (null === (sZ = (0, wf.m)(fZ)) || void 0 === sZ ? void 0 : sZ.errorCode)) throw new Za(ZZ, "its login is on another account", {
+             if (Xk === cC.LINK && Ck.type === Gk.e.ANONYMOUS && "linkedElsewhere" === (null === (Sk = (0, ge.r)(ek)) || void 0 === Sk ? void 0 : Sk.errorCode)) throw new FC(kk, "its login is on another account", {
```

#### 1798. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27948` → after: `L28240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L28240) · [Before (L27948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L27948)

```diff
-             const aZ = rZ.l[ZZ];
+             const Xk = Gk.g[kk];
```

#### 1799. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27967` → after: `L28259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L28259) · [Before (L27967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L27967)

```diff
-             const yZ = await yf((() => ha(`${VZ.clientSideServerUrls.indexUrl}${UQ[ZZ]}`, (async () => ({
+             const ik = await ie((() => PX(`${sk.clientSideServerUrls.indexUrl}${zC[kk]}`, (async () => ({
```

#### 1800. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27969` → after: `L28261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L28261) · [Before (L27969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L27969)

```diff
-                 throw pZ = new(LZ().AbortError)(ZZ instanceof Error ? ZZ : String(ZZ)), pZ
+                 throw wk = new(Zk().AbortError)(kk instanceof Error ? kk : String(kk)), wk
```

#### 1801. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27976` → after: `L28268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L28268) · [Before (L27976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L27976)

```diff
-                 if (ZZ === rZ.e.GAME_CENTER && (0, wf.k)(fZ)) throw fZ
+                 if (kk === Gk.e.GAME_CENTER && (0, ge.l)(ek)) throw ek
```

#### 1802. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27983-L27984` → after: `L28275-L28276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28275-L28276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L28275-L28276) · [Before (L27983-L27984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L27983-L27984)

```diff
-               return console.error(`Bad response from the server when trying to login with ${ZZ} Firebase:`, fZ), {
-                 error: (0, wf.l)(fZ, (0, fQ.N)(`on ${ZZ} login`))
+               return console.error(`Bad response from the server when trying to login with ${kk} Firebase:`, ek), {
+                 error: (0, ge.n)(ek, (0, kC.M)(`on ${kk} login`))
```

#### 1803. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27987` → after: `L28279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L28279) · [Before (L27987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L27987)

```diff
-             if (yZ.error && GZ) throw new wf.e(`The index server refused the ${ZZ} credential: ${yZ.error}`);
+             if (ik.error && Tk) throw new ge.e(`The index server refused the ${kk} credential: ${ik.error}`);
```

#### 1804. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28017` → after: `L28310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L28310) · [Before (L28017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L28017)

```diff
-             console.log(`Successfully logged in with ${ZZ}:`, fZ.accountId);
+             console.log(`Successfully logged in with ${kk}:`, ek.accountId);
```

#### 1805. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28019-L28021` → after: `L28312-L28314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28312-L28314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L28312-L28314) · [Before (L28019-L28021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L28019-L28021)

```diff
-             return WZ["3PSIDMCPP"] = NZ, (0, vQ.d)(gZ, !0 === hZ), new XQ(ZZ, {
-               authProvider: rZ.l[ZZ]
-             }, GZ, pZ, CZ, WZ, gZ, yZ, !0, KZ, null !== uZ && void 0 !== uZ ? uZ : [], null !== qZ && void 0 !== qZ ? qZ : null, null !== nZ && void 0 !== nZ ? nZ : null, null !== JZ && void 0 !== JZ ? JZ : [], null !== cZ && void 0 !== cZ ? cZ : 0, null !== bZ && void 0 !== bZ ? … [truncated]
+             return fk["3PSIDMCPP"] = Vk, (0, uC.c)(Yk, !0 === ck), new aC(kk, {
+               authProvider: Gk.g[kk]
+             }, Tk, wk, uk, fk, Yk, ik, !0, Kk, null !== Jk && void 0 !== Jk ? Jk : [], null !== Pk && void 0 !== Pk ? Pk : null, null !== Uk && void 0 !== Uk ? Uk : null, null !== Rk && void 0 !== Rk ? Rk : [], null !== lk && void 0 !== lk ? lk : 0, null !== pk && void 0 !== pk ? … [truncated]
```

#### 1806. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28049` → after: `L28343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L28343) · [Before (L28049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L28049)

```diff
-             } = await yf((() => ha(`${VZ.clientSideServerUrls.indexUrl}/index/discord/login`, {
+             } = await ie((() => PX(`${sk.clientSideServerUrls.indexUrl}/index/discord/login`, {
```

#### 1807. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28058-L28059` → after: `L28352-L28353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28352-L28353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L28352-L28353) · [Before (L28058-L28059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L28058-L28059)

```diff
-               fa(rZ.e.DISCORD, ZZ, fZ, aZ), console.error("Bad response from the server when trying to login with Discord:", ZZ), yZ = ZZ instanceof pZ.e && 401 === ZZ.httpCode;
-               const sZ = null === (QZ = (0, wf.m)(ZZ)) || void 0 === QZ ? void 0 : QZ.errorCode;
+               kX(Gk.e.DISCORD, kk, ek, Xk), console.error("Bad response from the server when trying to login with Discord:", kk), ik = kk instanceof wk.b && 401 === kk.httpCode;
+               const Sk = null === (Ck = (0, ge.r)(kk)) || void 0 === Ck ? void 0 : Ck.errorCode;
```

#### 1808. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28063` → after: `L28357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L28357) · [Before (L28063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L28063)

```diff
-                 error: (0, wf.l)(ZZ, (0, TZ.isDiscordClient)() ? "auth:discordLoginFailedRetry" : "auth:gameAccountLoginFailed")
+                 error: (0, ge.n)(kk, (0, vk.isDiscordClient)() ? "auth:discordLoginFailedRetry" : "auth:gameAccountLoginFailed")
```

#### 1809. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28071-L28073` → after: `L28365-L28367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28365-L28367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L28365-L28367) · [Before (L28071-L28073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L28071-L28073)

```diff
-             return (0, TZ.isDiscordClient)() && (await (0, Bf.h)(ZZ, uZ), Cf.e.holdWebGpuForAccountLoss(MZ)), console.log("Successfully logged in with Discord!"), GZ["3PSIDMCPP"] = qZ, (0, vQ.d)(zZ, !0 === AZ), new XQ(rZ.e.DISCORD, {
-               authProvider: rZ.l.DISCORD
-             }, gZ, CZ, KZ, GZ, zZ, vZ, !(0, TZ.isDiscordClient)(), oZ, null !== JZ && void 0 !== JZ ? JZ : [], null !== cZ && void 0 !== cZ ? cZ : null, null !== SZ && void 0 !== SZ ? SZ : null, null !== LZ && void 0 !== LZ ? LZ : [], null !== eZ && void 0 !== eZ ? eZ : 0, null ! … [truncated]
+             return (0, vk.isDiscordClient)() && (await (0, Be.i)(kk, Jk), ue.b.holdWebGpuForAccountLoss(bk)), console.log("Successfully logged in with Discord!"), Tk["3PSIDMCPP"] = Pk, (0, uC.c)(xk, !0 === pk), new aC(Gk.e.DISCORD, {
+               authProvider: Gk.g.DISCORD
+             }, Yk, uk, Kk, Tk, xk, Qk, !(0, vk.isDiscordClient)(), Ak, null !== Uk && void 0 !== Uk ? Uk : [], null !== Rk && void 0 !== Rk ? Rk : null, null !== Zk && void 0 !== Zk ? Zk : null, null !== ak && void 0 !== ak ? ak : [], null !== qk && void 0 !== qk ? qk : 0, null ! … [truncated]
```

#### 1810. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28085` → after: `L28379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L28379) · [Before (L28085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L28085)

```diff
-                   if ((0, fQ.x)(fZ)) return console.log("CrazyGames says the player is logged in already: asking for their token"), "already";
+                   if ((0, kC.w)(ek)) return console.log("CrazyGames says the player is logged in already: asking for their token"), "already";
```

#### 1811. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28090-L28091` → after: `L28384-L28385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28384-L28385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L28384-L28385) · [Before (L28090-L28091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L28090-L28091)

```diff
-                     failure: null !== ZZ && void 0 !== ZZ ? ZZ : "failed",
-                     providerCode: (0, fQ.q)("prompt", fZ)
+                     failure: null !== kk && void 0 !== kk ? kk : "failed",
+                     providerCode: (0, kC.o)("prompt", ek)
```

#### 1812. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28097` → after: `L28391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L28391) · [Before (L28097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L28097)

```diff
-                 return QZ || (console.warn("Asking for the CrazyGames token once more"), await (0, DZ.N)(ya), await (0, tf.i)(ZZ.getCurrentUserToken(), ra, "No answer to the second request for the CrazyGames token").catch((ZZ => (console.warn("CrazyGames gave no token again:", ZZ … [truncated]
+                 return Ck || (console.warn("Asking for the CrazyGames token once more"), await (0, Ik.P)(TX), await (0, Me.g)(kk.getCurrentUserToken(), wX, "No answer to the second request for the CrazyGames token").catch((kk => (console.warn("CrazyGames gave no token again:", kk … [truncated]
```

#### 1813. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28102-L28103` → after: `L28396-L28397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28396-L28397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L28396-L28397) · [Before (L28102-L28103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L28102-L28103)

```diff
-               providerCode: (0, fQ.q)(QZ, {
-                 code: fQ.h
+               providerCode: (0, kC.o)(Ck, {
+                 code: kC.f
```

#### 1814. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28119` → after: `L28413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L28413) · [Before (L28119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L28119)

```diff
-               throw new Za(rZ.e.MSN, ZZ ? "MSN Play couldn't sign you in. Please try again later." : String(null !== (aZ = null === sZ || void 0 === sZ ? void 0 : sZ.message) && void 0 !== aZ ? aZ : sZ), {
+               throw new FC(Gk.e.MSN, kk ? "MSN Play couldn't sign you in. Please try again later." : String(null !== (Xk = null === Sk || void 0 === Sk ? void 0 : Sk.message) && void 0 !== Xk ? Xk : Sk), {
```

#### 1815. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28126` → after: `L28420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L28420) · [Before (L28126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L28126)

```diff
-             const sZ = rZ.l[ZZ],
+             const Sk = Gk.g[kk],
```

#### 1816. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28131` → after: `L28425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L28425) · [Before (L28131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L28131)

```diff
-               } = await ha(`${VZ.clientSideServerUrls.indexUrl}${fZ}`, QZ, {
+               } = await PX(`${sk.clientSideServerUrls.indexUrl}${ek}`, Ck, {
```

#### 1817. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28133-L28134` → after: `L28427-L28428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28427-L28428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L28427-L28428) · [Before (L28133-L28134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L28133-L28134)

```diff
-               }, GZ).catch((ZZ => (console.error(`Bad response from the server when trying to get ${sZ} context:`, ZZ), {
-                 error: (0, fQ.N)(`when logging in with ${sZ}`)
+               }, Tk).catch((kk => (console.error(`Bad response from the server when trying to get ${Sk} context:`, kk), {
+                 error: (0, kC.M)(`when logging in with ${Sk}`)
```

#### 1818. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28143` → after: `L28437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L28437) · [Before (L28143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L28143)

```diff
-             const GZ = rZ.l[ZZ],
+             const Tk = Gk.g[kk],
```

#### 1819. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28165` → after: `L28460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L28460) · [Before (L28165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L28165)

```diff
-               } = await yf((() => ha(`${VZ.clientSideServerUrls.indexUrl}${fZ}`, QZ, {
+               } = await ie((() => PX(`${sk.clientSideServerUrls.indexUrl}${ek}`, Ck, {
```

#### 1820. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28167-L28168` → after: `L28462-L28463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28462-L28463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L28462-L28463) · [Before (L28167-L28168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L28167-L28168)

```diff
-               }, pZ, lQ()))).catch((fZ => (fa(ZZ, fZ, aZ, sZ), console.error(`Bad response from the server when trying to login with ${GZ}:`, fZ), {
-                 error: (0, wf.l)(fZ, (0, fQ.N)(`when logging in with ${GZ}`))
+               }, wk, mC()))).catch((ek => (kX(kk, ek, Xk, Sk), console.error(`Bad response from the server when trying to login with ${Tk}:`, ek), {
+                 error: (0, ge.n)(ek, (0, kC.M)(`when logging in with ${Tk}`))
```

#### 1821. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28175` → after: `L28470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L28470) · [Before (L28175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L28175)

```diff
-             return console.log(`Successfully logged in with ${GZ}!`), void 0 !== SZ && Cf.e.holdWebGpuForAccountLoss(SZ), pZ["3PSIDMCPP"] = KZ, (0, vQ.d)(vZ, !0 === JZ), new XQ(ZZ, {
+             return console.log(`Successfully logged in with ${Tk}!`), void 0 !== Zk && ue.b.holdWebGpuForAccountLoss(Zk), wk["3PSIDMCPP"] = Kk, (0, uC.c)(Qk, !0 === Uk), new aC(kk, {
```

#### 1822. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28177` → after: `L28472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L28472) · [Before (L28177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L28177)

```diff
-             }, yZ, NZ, gZ, pZ, vZ, CZ, !0, qZ, null !== hZ && void 0 !== hZ ? hZ : [], null !== oZ && void 0 !== oZ ? oZ : null, null !== bZ && void 0 !== bZ ? bZ : null, null !== AZ && void 0 !== AZ ? AZ : [], null !== WZ && void 0 !== WZ ? WZ : 0, null !== LZ && void 0 !== LZ ? … [truncated]
+             }, ik, Vk, Yk, wk, Qk, uk, !0, Pk, null !== ck && void 0 !== ck ? ck : [], null !== Ak && void 0 !== Ak ? Ak : null, null !== pk && void 0 !== pk ? pk : null, null !== nk && void 0 !== nk ? nk : [], null !== fk && void 0 !== fk ? fk : 0, null !== ak && void 0 !== ak ? … [truncated]
```

#### 1823. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28197` → after: `L28492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L28492) · [Before (L28197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L28197)

```diff
-             console.error("Failed to set current user context to anonymous:", ZZ.message), OZ.e.isReloading || hZ.l.jI("unrecoverableError", "Can't connect to Bloxd!\n\nThis might be the server restarting.\n\nIf this happens repeatedly, please report on Discord what steps you too … [truncated]
+             console.error("Failed to set current user context to anonymous:", kk.message), Wk.h.isReloading || ck.k.Xd("unrecoverableError", "Can't connect to Bloxd!\n\nThis might be the server restarting.\n\nIf this happens repeatedly, please report on Discord what steps you too … [truncated]
```

#### 1824. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28226` → after: `L28521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L28521) · [Before (L28226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L28226)

```diff
-                 if (sZ === qa.json) KZ = async () => (0, Qf.g)(ZZ, await NZ(), rZ, aZ);
+                 if (Sk === QX.json) Kk = async () => (0, Xe.e)(kk, await Vk(), Gk, Xk);
```

#### 1825. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28230-L28231` → after: `L28525-L28526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28525-L28526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L28525-L28526) · [Before (L28230-L28231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L28230-L28231)

```diff
-                   } = await QZ.e(213).then((() => QZ(10964))), aZ = fZ(await NZ()).toString("base64");
-                   KZ = () => (0, Qf.c)(ZZ, aZ, rZ)
+                   } = await Ck.e(214).then((() => Ck(11274))), Xk = ek(await Vk()).toString("base64");
+                   Kk = () => (0, Xe.d)(kk, Xk, Gk)
```

#### 1826. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28241-L28243` → after: `L28536-L28538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28536-L28538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L28536-L28538) · [Before (L28241-L28243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L28241-L28243)

```diff
-                     OZ.e.schedule();
-                     const ZZ = (0, FZ.C)(YZ.f.get().getCurrentLanguageCode(), "general:updatedReloading");
-                     return new pZ.e(vZ.status, ZZ, ZZ, null)
+                     Wk.h.schedule();
+                     const kk = (0, Hk.x)(tk.e.get().getCurrentLanguageCode(), "general:updatedReloading");
+                     return new wk.b(Qk.status, kk, kk, null)
```

#### 1827. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28248` → after: `L28543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L28543) · [Before (L28248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L28248)

```diff
-                     return new pZ.e(vZ.status, vZ.status.toString(), null !== (uZ = ZZ.errorMessageForUser) && void 0 !== uZ ? uZ : null, null !== (qZ = ZZ.errorMessageTranslationParams) && void 0 !== qZ ? qZ : null, ZZ)
+                     return new wk.b(Qk.status, Qk.status.toString(), null !== (Jk = kk.errorMessageForUser) && void 0 !== Jk ? Jk : null, null !== (Pk = kk.errorMessageTranslationParams) && void 0 !== Pk ? Pk : null, kk)
```

#### 1828. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28251` → after: `L28546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L28546) · [Before (L28251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L28251)

```diff
-                 throw new pZ.e(vZ.status, `${vZ.status} ${new URL(ZZ,location.href).pathname}`, null, null, null, (0, sf.g)(vZ))
+                 throw new wk.b(Qk.status, `${Qk.status} ${new URL(kk,location.href).pathname}`, null, null, null, (0, oe.e)(Qk))
```

#### 1829. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28253` → after: `L28548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L28548) · [Before (L28253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L28253)

```diff
-             if (KZ instanceof pZ.e) throw KZ;
+             if (Kk instanceof wk.b) throw Kk;
```

#### 1830. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28271` → after: `L28566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L28566) · [Before (L28271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L28271)

```diff
-         }, , , , , , , , ZZ => {
+         }, , , , , , , kk => {
```

#### 1831. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28297` → after: `L28592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L28592) · [Before (L28297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L28297)

```diff
-         }, , , , , , ZZ => {
+         }, , , , kk => {
```

#### 1832. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28310` → after: `L28605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L28605) · [Before (L28310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L28310)

```diff
-               rZ = QZ ? QZ + fZ : fZ;
+               Gk = Ck ? Ck + ek : ek;
```

#### 1833. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28315` → after: `L28610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L28610) · [Before (L28315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L28315)

```diff
-             0 === --ZZ._eventsCount ? ZZ._events = new aZ : delete ZZ._events[fZ]
+             0 === --kk._eventsCount ? kk._events = new Xk : delete kk._events[ek]
```

#### 1834. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28327` → after: `L28622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L28622) · [Before (L28327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L28327)

```diff
-             var fZ = QZ ? QZ + ZZ : ZZ,
+             var ek = Ck ? Ck + kk : kk,
```

#### 1835. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28334` → after: `L28629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L28629) · [Before (L28334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L28334)

```diff
-             var fZ = QZ ? QZ + ZZ : ZZ,
+             var ek = Ck ? Ck + kk : kk,
```

#### 1836. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28338` → after: `L28633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L28633) · [Before (L28338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L28338)

```diff
-             var yZ = QZ ? QZ + ZZ : ZZ;
+             var ik = Ck ? Ck + kk : kk;
```

#### 1837. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28386` → after: `L28681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L28681) · [Before (L28386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L28386)

```diff
-             var GZ = QZ ? QZ + ZZ : ZZ;
+             var Tk = Ck ? Ck + kk : kk;
```

#### 1838. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28393` → after: `L28688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L28688) · [Before (L28393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L28393)

```diff
-               NZ.length ? this._events[GZ] = 1 === NZ.length ? NZ[0] : NZ : pZ(this, GZ)
+               Vk.length ? this._events[Tk] = 1 === Vk.length ? Vk[0] : Vk : wk(this, Tk)
```

#### 1839. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28396` → after: `L28691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L28691) · [Before (L28396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L28396)

```diff
-           }, yZ.prototype.UC = function(ZZ) {
+           }, ik.prototype.zd = function(kk) {
```

#### 1840. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28398` → after: `L28693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L28693) · [Before (L28398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L28398)

```diff
-             return ZZ ? (fZ = QZ ? QZ + ZZ : ZZ, this._events[fZ] && pZ(this, fZ)) : (this._events = new aZ, this._eventsCount = 0), this
+             return kk ? (ek = Ck ? Ck + kk : kk, this._events[ek] && wk(this, ek)) : (this._events = new Xk, this._eventsCount = 0), this
```

#### 1841. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28400-L28401` → after: `L28695-L28696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28695-L28696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L28695-L28696) · [Before (L28400-L28401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L28400-L28401)

```diff
-         }, , , , , , , (ZZ, fZ, QZ) => {
-           const aZ = QZ(1456),
+         }, , , , , , , , (kk, ek, Ck) => {
+           const Xk = Ck(1444),
```

#### 1842. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28421` → after: `L28716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L28716) · [Before (L28421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L28421)

```diff
-                 if (!(NZ instanceof Error)) return void pZ(new TypeError(`Non-error was thrown: "${NZ}". You should only throw errors.`));
+                 if (!(Vk instanceof Error)) return void wk(new TypeError(`Non-error was thrown: "${Vk}". You should only throw errors.`));
```

#### 1843. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28444` → after: `L28737-L28739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28737-L28739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L28737-L28739) · [Before (L28444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L28444)

```diff
-           var aZ = QZ(1464);
+           kk.exports = Ck(1452)
+         }, , , , , , , , (kk, ek, Ck) => {
+           var Xk = Ck(1458);
```

#### 1844. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28489` → after: `L28784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L28784) · [Before (L28489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L28489)

```diff
-         }, , , ZZ => {
+         }, , , , , , kk => {
```

#### 1845. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28539` → after: `L28834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L28834) · [Before (L28539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L28539)

```diff
-         }, , (ZZ, fZ, QZ) => {
+         }, , , , , , , , (kk, ek, Ck) => {
```

#### 1846. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28556` → after: `L28851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L28851) · [Before (L28556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L28556)

```diff
-                 pZ - yZ >= 1e3 && (yZ = pZ, rZ = 0), (rZ < 2 || 32 * (GZ === QZ.length && (fZ(QZ), GZ = 0), QZ[GZ++] / 2 ** 32) * (rZ / 2) ** 2 < 1) && ((0, aZ.t)() && (sZ = "2 "), rZ += ZZ() - pZ)
+                 wk - ik >= 1e3 && (ik = wk, Gk = 0), (Gk < 2 || 32 * (Tk === Ck.length && (ek(Ck), Tk = 0), Ck[Tk++] / 2 ** 32) * (Gk / 2) ** 2 < 1) && ((0, Xk.l)() && (Sk = "2 "), Gk += kk() - wk)
```

#### 1847. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28561` → after: `L28856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L28856) · [Before (L28561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L28561)

```diff
-         }, , , , , , , , (ZZ, fZ, QZ) => {
+         }, , , (kk, ek, Ck) => {
```

#### 1848. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28563` → after: `L28858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L28858) · [Before (L28563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L28563)

```diff
-             b: () => hZ
+             d: () => ck
```

#### 1849. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28566-L28568` → after: `L28861-L28863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28861-L28863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L28861-L28863) · [Before (L28566-L28568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L28566-L28568)

```diff
-             sZ = QZ(1482),
-             GZ = QZ(1488),
-             pZ = QZ(1493);
+             Sk = Ck(1477),
+             Tk = Ck(1481),
+             wk = Ck(1488);
```

#### 1850. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28590` → after: `L28885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L28885) · [Before (L28590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L28590)

```diff
-                   of ZZ.reverse()) QZ.insertBefore(fZ, null !== aZ && aZ.parentNode === QZ ? aZ : null);
+                   of kk.reverse()) Ck.insertBefore(ek, null !== Xk && Xk.parentNode === Ck ? Xk : null);
```

#### 1851. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28601` → after: `L28896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L28896) · [Before (L28601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L28601)

```diff
-             const QZ = null !== (ZZ = (new Error).stack) && void 0 !== ZZ ? ZZ : "";
+             const Ck = null !== (kk = (new Error).stack) && void 0 !== kk ? kk : "";
```

#### 1852. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28677` → after: `L28972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L28972) · [Before (L28677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L28677)

```diff
-                   }), 0)))), qZ.call(this, ZZ, null !== (sZ = GZ) && void 0 !== sZ ? sZ : fZ, QZ)
+                   }), 0)))), Pk.call(this, kk, null !== (Sk = Tk) && void 0 !== Sk ? Sk : ek, Ck)
```

#### 1853. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28682` → after: `L28977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L28977) · [Before (L28682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L28682)

```diff
-                   }(ZZ, fZ)) && void 0 !== aZ ? aZ : fZ, QZ)
+                   }(kk, ek)) && void 0 !== Xk ? Xk : ek, Ck)
```

#### 1854. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28753` → after: `L29048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L29048) · [Before (L28753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L28753)

```diff
-                 window.onRecaptchaLoaded = ZZ, (0, sZ.b)(`https://www.recaptcha.net/recaptcha/api.js?onload=onRecaptchaLoaded&render=${CZ}`, {}, !1).catch((ZZ => {
+                 window.onRecaptchaLoaded = kk, (0, Sk.c)(`https://www.recaptcha.net/recaptcha/api.js?onload=onRecaptchaLoaded&render=${uk}`, {}, !1).catch((kk => {
```

#### 1855. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28766` → after: `L29061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L29061) · [Before (L28766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L28766)

```diff
-                 sZ(new Error(`Recaptcha didn't ${QZ} within ${fZ} ms`))
+                 Sk(new Error(`Recaptcha didn't ${Ck} within ${ek} ms`))
```

#### 1856. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28781-L28783` → after: `L29076-L29078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29076-L29078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L29076-L29078) · [Before (L28781-L28783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L28781-L28783)

```diff
-                     const aZ = null !== ZZ && ZZ > 0 ? ZZ : fZ ? 16e3 : null;
-                     return null === aZ ? QZ : Math.max(QZ, Math.ceil(37e7 / (.25 * aZ)))
-                   }((0, GZ.c)(), (0, pZ.d)(), 15e3), "load"), await KZ.whenReady(1e4), await qZ(window.grecaptcha.execute(CZ, {
+                     const Xk = null !== kk && kk > 0 ? kk : ek ? 16e3 : null;
+                     return null === Xk ? Ck : Math.max(Ck, Math.ceil(37e7 / (.25 * Xk)))
+                   }((0, Tk.d)(), (0, wk.c)(), 15e3), "load"), await Kk.whenReady(1e4), await Pk(window.grecaptcha.execute(uk, {
```

#### 1857. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28794` → after: `L29089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L29089) · [Before (L28794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L28794)

```diff
-             hZ = aZ.featureFlags.useRecaptcha ? zZ : {
+             ck = Xk.featureFlags.useRecaptcha ? xk : {
```

#### 1858. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28801` → after: `L29096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L29096) · [Before (L28801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L28801)

```diff
-             b: () => GZ
+             c: () => Tk
```

#### 1859. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28803-L28804` → after: `L29098-L29099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29098-L29099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L29098-L29099) · [Before (L28803-L28804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L28803-L28804)

```diff
-           var aZ = QZ(23),
-             sZ = QZ(20);
+           var Xk = Ck(26),
+             Sk = Ck(21);
```

#### 1860. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28813` → after: `L29108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L29108) · [Before (L28813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L28813)

```diff
-                   pZ(new Error(`Failed to load script ${ZZ}`, {
+                   wk(new Error(`Failed to load script ${kk}`, {
```

#### 1861. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28820` → after: `L29115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L29115) · [Before (L28820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L28820)

```diff
-               !QZ || sZ.e.get("requiredLibrariesLoaded") ? yZ() : aZ.l.subscribe("requiredLibrariesLoaded", (() => {
+               !Ck || Sk.b.get("requiredLibrariesLoaded") ? ik() : Xk.k.subscribe("requiredLibrariesLoaded", (() => {
```

#### 1862. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28825` → after: `L29120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L29120) · [Before (L28825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L28825)

```diff
-         }, , , , , , (ZZ, fZ, QZ) => {
+         }, , , , (kk, ek, Ck) => {
```

#### 1863. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28827-L28828` → after: `L29122-L29123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29122-L29123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L29122-L29123) · [Before (L28827-L28828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L28827-L28828)

```diff
-             c: () => sZ,
-             e: () => GZ
+             d: () => Sk,
+             g: () => Tk
```

#### 1864. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28830` → after: `L29125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L29125) · [Before (L28830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L28830)

```diff
-           var aZ = QZ(1493);
+           var Xk = Ck(1488);
```

#### 1865. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28841` → after: `L29136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L29136) · [Before (L28841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L28841)

```diff
-             return (0, aZ.g)(sZ(), navigator.connection)
+             return (0, Xk.d)(Sk(), navigator.connection)
```

#### 1866. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28843` → after: `L29138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L29138) · [Before (L28843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L28843)

```diff
-         }, , , , , (ZZ, fZ, QZ) => {
+         }, , , , , , , (kk, ek, Ck) => {
```

#### 1867. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28846` → after: `L29142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L29142) · [Before (L28846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L28846)

```diff
-             g: () => IZ,
+             e: () => ik,
```

#### 1868. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28850-L28851` → after: `L29145-L29146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29145-L29146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L29145-L29146) · [Before (L28850-L28851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L28850-L28851)

```diff
-             n: () => pZ,
-             q: () => GZ
+             o: () => wk,
+             r: () => Tk
```

#### 1869. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28912` → after: `L29207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L29207) · [Before (L28912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L28912)

```diff
-         }, , , , , , , , , (ZZ, fZ, QZ) => {
+         }, , , , , , , (kk, ek, Ck) => {
```

#### 1870. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28914-L28915` → after: `L29209-L29211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29209-L29211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L29209-L29211) · [Before (L28914-L28915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L28914-L28915)

```diff
-             d: () => CZ,
-             g: () => rZ,
+             c: () => uk,
+             e: () => Gk,
+             i: () => ik,
```

#### 1871. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28917` → after: `L29213-L29214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29213-L29214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L29213-L29214) · [Before (L28917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L28917)

```diff
-             m: () => oZ,
+             l: () => ck,
+             n: () => Jk,
```

#### 1872. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28919-L28921` → after: `L29216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L29216) · [Before (L28919-L28921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L28919-L28921)

```diff
-             p: () => uZ,
-             r: () => IZ,
-             v: () => zZ
+             q: () => xk
```

#### 1873. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28923` → after: `L29218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L29218) · [Before (L28923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L28923)

```diff
-           var aZ = QZ(1203),
+           var Xk = Ck(1205),
```

#### 1874. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28938` → after: `L29233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L29233) · [Before (L28938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L28938)

```diff
-             return `_${btoa(ZZ)}`
+             return `_${btoa(kk)}`
```

#### 1875. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28942` → after: `L29237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L29237) · [Before (L28942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L28942)

```diff
-             return `${NZ}${btoa(ZZ)}${gZ(fZ)}`
+             return `${Vk}${btoa(kk)}${Yk(ek)}`
```

#### 1876. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28954` → after: `L29249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L29249) · [Before (L28954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L28954)

```diff
-             sZ.j.setItem(KZ, (Date.now() + vZ).toString())
+             Sk.f.setItem(Kk, (Date.now() + Qk).toString())
```

#### 1877. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28960` → after: `L29255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L29255) · [Before (L28960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L28960)

```diff
-               fZ = Number(sZ.j.getItem(qZ));
+               ek = Number(Sk.f.getItem(Pk));
```

#### 1878. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28965` → after: `L29260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L29260) · [Before (L28965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L28965)

```diff
-             sZ.j.setItem(qZ, Date.now().toString())
+             Sk.f.setItem(Pk, Date.now().toString())
```

#### 1879. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28970` → after: `L29265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L29265) · [Before (L28970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L28970)

```diff
-             const ZZ = sZ.j.getItem(KZ);
+             const kk = Sk.f.getItem(Kk);
```

#### 1880. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28977` → after: `L29272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L29272) · [Before (L28977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L28977)

```diff
-         }, , , , (ZZ, fZ, QZ) => {
+         }, , , , , , , (kk, ek, Ck) => {
```

#### 1881. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28982` → after: `L29277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L29277) · [Before (L28982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L28982)

```diff
-             f: () => eZ
+             h: () => Zk
```

#### 1882. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28984` → after: `L29279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L29279) · [Before (L28984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L28984)

```diff
-           var aZ = QZ(74),
+           var Xk = Ck(62),
```

#### 1883. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28986-L28987` → after: `L29281-L29290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29281-L29290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L29281-L29290) · [Before (L28986-L28987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L28986-L28987)

```diff
-             GZ = QZ(1509),
-             pZ = QZ(1732),
+             Tk = Ck(1510),
+             wk = Ck(1782),
+             ik = Ck(1788),
+             Gk = Ck(1773),
+             Vk = Ck(1575),
+             Yk = Ck(1618),
+             dk = Ck(1627),
+             uk = Ck(1477),
+             Kk = Ck(1644),
+             Qk = Ck(1729),
```

#### 1884. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28989-L29003` → after: `L29292-L29298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29292-L29298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L29292-L29298) · [Before (L28989-L29003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L28989-L29003)

```diff
-             rZ = QZ(1717),
-             NZ = QZ(1577),
-             gZ = QZ(1599),
-             IZ = QZ(1608),
-             CZ = QZ(1482),
-             KZ = QZ(1621),
-             vZ = QZ(1685),
-             uZ = QZ(1688),
-             qZ = QZ(1690),
-             zZ = QZ(1502),
-             hZ = QZ(1693),
-             oZ = QZ(1698),
-             nZ = QZ(1708),
-             JZ = QZ(1683),
-             cZ = QZ(1725);
+             Pk = Ck(1741),
+             xk = Ck(1495),
+             ck = Ck(1746),
+             Ak = Ck(1753),
+             yk = Ck(1764),
+             Uk = Ck(1727),
+             Rk = Ck(1777);
```

#### 1885. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29020` → after: `L29315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L29315) · [Before (L29020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L29020)

```diff
-                 const sZ = null !== (fZ = null === (QZ = ZZ.attribution) || void 0 === QZ || null === (aZ = QZ[0]) || void 0 === aZ ? void 0 : aZ.containerSrc) && void 0 !== fZ ? fZ : "";
+                 const Sk = null !== (ek = null === (Ck = kk.attribution) || void 0 === Ck || null === (Xk = Ck[0]) || void 0 === Xk ? void 0 : Xk.containerSrc) && void 0 !== ek ? ek : "";
```

#### 1886. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29035-L29043` → after: `L29330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L29330) · [Before (L29035-L29043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L29035-L29043)

```diff
- 
-           function SZ(ZZ, fZ) {
-             try {
-               return (0, JZ.d)(ZZ, fZ)
-             } catch {
-               return null
-             }
-           }
-           var LZ = QZ(1395);
+           var fk = Ck(1402);
```

#### 1887. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29060` → after: `L29347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L29347) · [Before (L29060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L29060)

```diff
-           const XZ = new pZ.d;
+           const qk = new wk.b;
```

#### 1888. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29108` → after: `L29395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L29395) · [Before (L29108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L29108)

```diff
-             return (0, oZ.q)(yZ.sb).then((aZ => {
+             return (0, Ak.r)(ik.Qb).then((Xk => {
```

#### 1889. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29117` → after: `L29404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L29404) · [Before (L29117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L29117)

```diff
-             }), KZ.fW), () => {
+             }), Kk.jy), () => {
```

#### 1890. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29139` → after: `L29426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L29426) · [Before (L29139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L29139)

```diff
-                       return await (0, CZ.b)("https://challenges.cloudflare.com/turnstile/v0/api.js?onload=onTurnstileLoaded", {}, !1), void ZZ()
+                       return await (0, uk.c)("https://challenges.cloudflare.com/turnstile/v0/api.js?onload=onTurnstileLoaded", {}, !1), void kk()
```

#### 1891. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29149` → after: `L29436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L29436) · [Before (L29149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L29149)

```diff
-                     console.error(ZZ), (0, KZ.fW)(ZZ), QZ && aZ && (0, zZ.p)(), sZ(ZZ)
+                     console.error(kk), (0, Kk.jy)(kk), Ck && Xk && (0, xk.n)(), Sk(kk)
```

#### 1892. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29156` → after: `L29443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L29443) · [Before (L29156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L29156)

```diff
-                     console.error(fZ), (0, KZ.fW)(fZ), (0, vZ.j)(ZZ), GZ(fZ)
+                     console.error(ek), (0, Kk.jy)(ek), (0, Qk.j)(kk), Tk(ek)
```

#### 1893. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29166` → after: `L29453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L29453) · [Before (L29166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L29166)

```diff
-                 whenTurnstileLoaded: () => fZ ? sZ : (aZ = !0, GZ),
+                 whenTurnstileLoaded: () => ek ? Sk : (Xk = !0, Tk),
```

#### 1894. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29169` → after: `L29456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L29456) · [Before (L29169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L29169)

```diff
-                   const pZ = new MZ(sZ, GZ, ZZ, fZ, null !== aZ && void 0 !== aZ ? aZ : null);
+                   const wk = new ak(Sk, Tk, kk, ek, null !== Xk && void 0 !== Xk ? Xk : null);
```

#### 1895. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29189` → after: `L29476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L29476) · [Before (L29189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L29189)

```diff
-             dZ ? arguments.length > 0 && void 0 !== arguments[0] && arguments[0] && "shown" === xZ ? fZ = "silent" : "shown" !== xZ ? ZZ ? fZ = iZ ? "shown" : "silent" : "hidden" === xZ && (0, qZ.h)() && (fZ = "silent") : !ZZ && VZ && (fZ = "silent") : fZ = "hidden", fZ !== xZ && … [truncated]
+             bk ? arguments.length > 0 && void 0 !== arguments[0] && arguments[0] && "shown" === gk ? ek = "silent" : "shown" !== gk ? kk ? ek = jk ? "shown" : "silent" : "hidden" === gk && (0, Pk.e)() && (ek = "silent") : !kk && Ek && (ek = "silent") : ek = "hidden", ek !== gk && … [truncated]
```

#### 1896. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29201` → after: `L29488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L29488) · [Before (L29201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L29201)

```diff
-                   }(ZZ, (0, qZ.h)());
+                   }(kk, (0, Pk.e)());
```

#### 1897. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29203` → after: `L29490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L29490) · [Before (L29203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L29203)

```diff
-                   "silent" === ZZ ? fZ.setAttribute("inert", "") : fZ.removeAttribute("inert"), "shown" === ZZ && (0, vZ.g)()
+                   "silent" === kk ? ek.setAttribute("inert", "") : ek.removeAttribute("inert"), "shown" === kk && (0, Qk.f)()
```

#### 1898. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29205` → after: `L29492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L29492) · [Before (L29205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L29205)

```diff
-                 "shown" === ZZ ? (0, IZ.u)(eZ) : (0, IZ.r)(eZ)
+                 "shown" === kk ? (0, dk.o)(Zk) : (0, dk.n)(Zk)
```

#### 1899. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29209` → after: `L29496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L29496) · [Before (L29209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L29209)

```diff
-                 ZZ && (ZZ.style.visibility = "silent" === xZ && (0, qZ.h)() && !iZ ? "visible" : "")
+                 kk && (kk.style.visibility = "silent" === gk && (0, Pk.e)() && !jk ? "visible" : "")
```

#### 1900. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29228` → after: `L29515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L29515) · [Before (L29228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L29228)

```diff
-               } = (0, GZ.J)(), fZ = async () => {
+               } = (0, Tk.D)(), ek = async () => {
```

#### 1901. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29236` → after: `L29523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L29523) · [Before (L29236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L29236)

```diff
-                   sitekey: null !== (ZZ = null === (fZ = (0, nZ.c)()) || void 0 === fZ ? void 0 : fZ.siteKey) && void 0 !== ZZ ? ZZ : rZ.f,
+                   sitekey: null !== (kk = null === (ek = (0, yk.e)()) || void 0 === ek ? void 0 : ek.siteKey) && void 0 !== kk ? kk : Gk.h,
```

#### 1902. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29242` → after: `L29529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L29529) · [Before (L29242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L29242)

```diff
-                   ...(0, qZ.h)() ? {
+                   ...(0, Pk.e)() ? {
```

#### 1903. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29249` → after: `L29536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L29536) · [Before (L29249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L29249)

```diff
-                     (0, vZ.d)(), aZ === BZ && (iZ = !0, wZ())
+                     (0, Qk.b)(), Xk === Fk && (jk = !0, Nk())
```

#### 1904. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29252` → after: `L29539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L29539) · [Before (L29252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L29252)

```diff
-                     (0, vZ.n)(ZZ), QZ.reject(new hZ.h(String(ZZ), Math.round(performance.now() - sZ)))
+                     (0, Qk.k)(kk), Ck.reject(new ck.i(String(kk), Math.round(performance.now() - Sk)))
```

#### 1905. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29255` → after: `L29542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L29542) · [Before (L29255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L29255)

```diff
-                 (0, qZ.d)();
+                 (0, Pk.c)();
```

#### 1906. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29268-L29269` → after: `L29555-L29556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29555-L29556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L29555-L29556) · [Before (L29268-L29269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L29268-L29269)

```diff
-                     sZ = cZ.d ? SZ("long-animation-frame", QZ) : null,
-                     GZ = null === sZ ? null : SZ("longtask", aZ);
+                     Sk = Rk.b ? (0, Uk.e)("long-animation-frame", Ck) : null,
+                     Tk = null === Sk ? null : (0, Uk.e)("longtask", Xk);
```

#### 1907. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29276` → after: `L29563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L29563) · [Before (L29276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L29276)

```diff
-                       null === sZ || void 0 === sZ || sZ.takeRecords().forEach(QZ), null === sZ || void 0 === sZ || sZ.disconnect(), null === GZ || void 0 === GZ || GZ.takeRecords().forEach(aZ), null === GZ || void 0 === GZ || GZ.disconnect(), (0, vZ.q)({
+                       null === Sk || void 0 === Sk || Sk.takeRecords().forEach(Ck), null === Sk || void 0 === Sk || Sk.disconnect(), null === Tk || void 0 === Tk || Tk.takeRecords().forEach(Xk), null === Tk || void 0 === Tk || Tk.disconnect(), (0, Qk.n)({
```

#### 1908. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29281` → after: `L29568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L29568) · [Before (L29281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L29281)

```diff
-                         frames: null !== (rZ = null === (IZ = fZ) || void 0 === IZ ? void 0 : IZ.read()) && void 0 !== rZ ? rZ : null
+                         frames: null !== (Gk = null === (dk = ek) || void 0 === dk ? void 0 : dk.read()) && void 0 !== Gk ? Gk : null
```

#### 1909. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29288` → after: `L29575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L29575) · [Before (L29288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L29288)

```diff
-                   sZ = performance.now(), jZ = window.turnstile.render(`#${lZ}`, GZ), (0, vZ.t)(QZ.trigger), null !== QZ.deadlineMs && (yZ = setTimeout((() => {
+                   Sk = performance.now(), Bk = window.turnstile.render(`#${Ok}`, Tk), (0, Qk.p)(Ck.trigger), null !== Ck.deadlineMs && (ik = setTimeout((() => {
```

#### 1910. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29292` → after: `L29579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L29579) · [Before (L29292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L29292)

```diff
-                   (0, KZ.fW)(NZ), QZ.reject(NZ instanceof Error ? NZ : new Error(String(NZ)))
+                   (0, Kk.jy)(Vk), Ck.reject(Vk instanceof Error ? Vk : new Error(String(Vk)))
```

#### 1911. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29311` → after: `L29598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L29598) · [Before (L29311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L29311)

```diff
-                 children: (0, LZ.jsxs)(NZ.c, {
+                 children: (0, fk.jsxs)(Vk.d, {
```

#### 1912. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29315` → after: `L29602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L29602) · [Before (L29315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L29315)

```diff
-                   children: [(0, LZ.jsx)(gZ.d, {
+                   children: [(0, fk.jsx)(Yk.c, {
```

#### 1913. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29327` → after: `L29614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L29614) · [Before (L29327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L29327)

```diff
-         }, , , (ZZ, fZ, QZ) => {
+         }, , , , , , , , (kk, ek, Ck) => {
```

#### 1914. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29329` → after: `L29616-L29617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29616-L29617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L29616-L29617) · [Before (L29329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L29329)

```diff
-             e: () => bZ,
+             c: () => lk,
+             g: () => Rk,
```

#### 1915. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29331-L29333` → after: `L29619-L29620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29619-L29620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L29619-L29620) · [Before (L29331-L29333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L29331-L29333)

```diff
-             j: () => oZ,
-             n: () => uZ,
-             o: () => zZ,
+             m: () => Jk,
+             q: () => xk,
```

#### 1916. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29335-L29336` → after: `L29622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L29622) · [Before (L29335-L29336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L29335-L29336)

```diff
-             v: () => vZ.k,
-             G: () => qZ,
+             s: () => Qk.i,
```

#### 1917. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29338-L29340` → after: `L29624-L29627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29624-L29627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L29624-L29627) · [Before (L29338-L29340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L29338-L29340)

```diff
-             A: () => AZ,
-             C: () => hZ,
-             J: () => UZ
+             u: () => nk,
+             w: () => pk,
+             x: () => ck,
+             D: () => Dk
```

#### 1918. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29342-L29345` → after: `L29629-L29632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29629-L29632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L29629-L29632) · [Before (L29342-L29345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L29342-L29345)

```diff
-           var aZ = QZ(74),
-             sZ = QZ(92);
-           const GZ = JSON.parse('{"general":{"autoPickupInventoryFull":"Inventory full!","submit":"Submit","chooseFolder":"Choose Folder","chooseZip":"Choose .zip","resume":"Resume","create":"Create","play":"Play","copy":"Copy","copied":"Copied","playerJoined":"{{name}} joined"," … [truncated]
-           var pZ = QZ(1512);
+           var Xk = Ck(62),
+             Sk = Ck(83);
+           const Tk = JSON.parse('{"general":{"autoPickupInventoryFull":"Inventory full!","submit":"Submit","chooseFolder":"Choose Folder","chooseZip":"Choose .zip","resume":"Resume","create":"Create","play":"Play","copy":"Copy","copied":"Copied","playerJoined":"{{name}} joined"," … [truncated]
+           var wk = Ck(1519);
```

#### 1919. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29348-L29353` → after: `L29635-L29640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29635-L29640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L29635-L29640) · [Before (L29348-L29353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L29348-L29353)

```diff
-           var NZ = QZ(1514),
-             gZ = QZ(1559),
-             IZ = QZ(472),
-             CZ = QZ(481),
-             KZ = QZ(167),
-             vZ = QZ(1571);
+           var Vk = Ck(1522),
+             Yk = Ck(1554),
+             dk = Ck(435),
+             uk = Ck(447),
+             Kk = Ck(156),
+             Qk = Ck(1566);
```

#### 1920. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29355` → after: `L29642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L29642) · [Before (L29355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L29355)

```diff
-             [gZ.c.ARABIC]: {
+             [Yk.d.ARABIC]: {
```

#### 1921. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29357` → after: `L29644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L29644) · [Before (L29357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L29357)

```diff
-               translationsUrl: `${NZ.clientSideServerUrls.staticUrl}/translations/ar.json`
+               translationsUrl: `${Vk.clientSideServerUrls.staticUrl}/translations/ar.json`
```

#### 1922. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29359` → after: `L29646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L29646) · [Before (L29359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L29359)

```diff
-             [gZ.c.GERMAN]: {
+             [Yk.d.GERMAN]: {
```

#### 1923. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29361` → after: `L29648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L29648) · [Before (L29361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L29361)

```diff
-               translationsUrl: `${NZ.clientSideServerUrls.staticUrl}/translations/de.json`
+               translationsUrl: `${Vk.clientSideServerUrls.staticUrl}/translations/de.json`
```

#### 1924. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29363` → after: `L29650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L29650) · [Before (L29363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L29363)

```diff
-             [gZ.c.ENGLISH]: {
+             [Yk.d.ENGLISH]: {
```

#### 1925. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29370` → after: `L29657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L29657) · [Before (L29370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L29370)

```diff
-             [gZ.c.SPANISH]: {
+             [Yk.d.SPANISH]: {
```

#### 1926. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29372` → after: `L29659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L29659) · [Before (L29372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L29372)

```diff
-               translationsUrl: `${NZ.clientSideServerUrls.staticUrl}/translations/es.json`
+               translationsUrl: `${Vk.clientSideServerUrls.staticUrl}/translations/es.json`
```

#### 1927. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29374` → after: `L29661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L29661) · [Before (L29374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L29374)

```diff
-             [gZ.c.FRENCH]: {
+             [Yk.d.FRENCH]: {
```

#### 1928. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29376` → after: `L29663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L29663) · [Before (L29376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L29376)

```diff
-               translationsUrl: `${NZ.clientSideServerUrls.staticUrl}/translations/fr.json`
+               translationsUrl: `${Vk.clientSideServerUrls.staticUrl}/translations/fr.json`
```

#### 1929. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29378` → after: `L29665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L29665) · [Before (L29378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L29378)

```diff
-             [gZ.c.HINDI]: {
+             [Yk.d.HINDI]: {
```

#### 1930. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29380` → after: `L29667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L29667) · [Before (L29380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L29380)

```diff
-               translationsUrl: `${NZ.clientSideServerUrls.staticUrl}/translations/hi.json`
+               translationsUrl: `${Vk.clientSideServerUrls.staticUrl}/translations/hi.json`
```

#### 1931. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29382` → after: `L29669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L29669) · [Before (L29382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L29382)

```diff
-             [gZ.c.INDONESIAN]: {
+             [Yk.d.INDONESIAN]: {
```

#### 1932. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29384` → after: `L29671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L29671) · [Before (L29384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L29384)

```diff
-               translationsUrl: `${NZ.clientSideServerUrls.staticUrl}/translations/id.json`
+               translationsUrl: `${Vk.clientSideServerUrls.staticUrl}/translations/id.json`
```

#### 1933. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29386` → after: `L29673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L29673) · [Before (L29386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L29386)

```diff
-             [gZ.c.ITALIAN]: {
+             [Yk.d.ITALIAN]: {
```

#### 1934. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29388` → after: `L29675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L29675) · [Before (L29388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L29388)

```diff
-               translationsUrl: `${NZ.clientSideServerUrls.staticUrl}/translations/it.json`
+               translationsUrl: `${Vk.clientSideServerUrls.staticUrl}/translations/it.json`
```

#### 1935. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29390` → after: `L29677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L29677) · [Before (L29390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L29390)

```diff
-             [gZ.c.JAPANESE]: {
+             [Yk.d.JAPANESE]: {
```

#### 1936. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29392` → after: `L29679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L29679) · [Before (L29392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L29392)

```diff
-               translationsUrl: `${NZ.clientSideServerUrls.staticUrl}/translations/ja.json`
+               translationsUrl: `${Vk.clientSideServerUrls.staticUrl}/translations/ja.json`
```

#### 1937. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29394` → after: `L29681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L29681) · [Before (L29394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L29394)

```diff
-             [gZ.c.DUTCH]: {
+             [Yk.d.DUTCH]: {
```

#### 1938. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29396` → after: `L29683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L29683) · [Before (L29396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L29396)

```diff
-               translationsUrl: `${NZ.clientSideServerUrls.staticUrl}/translations/nl.json`
+               translationsUrl: `${Vk.clientSideServerUrls.staticUrl}/translations/nl.json`
```

#### 1939. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29398` → after: `L29685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L29685) · [Before (L29398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L29398)

```diff
-             [gZ.c.PORTUGUESE]: {
+             [Yk.d.PORTUGUESE]: {
```

#### 1940. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29400` → after: `L29687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L29687) · [Before (L29400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L29400)

```diff
-               translationsUrl: `${NZ.clientSideServerUrls.staticUrl}/translations/pt.json`
+               translationsUrl: `${Vk.clientSideServerUrls.staticUrl}/translations/pt.json`
```

#### 1941. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29402` → after: `L29689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L29689) · [Before (L29402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L29402)

```diff
-             [gZ.c.PORTUGUESE_BRAZILIAN]: {
+             [Yk.d.PORTUGUESE_BRAZILIAN]: {
```

#### 1942. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29404` → after: `L29691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L29691) · [Before (L29404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L29404)

```diff
-               translationsUrl: `${NZ.clientSideServerUrls.staticUrl}/translations/pt-br.json`
+               translationsUrl: `${Vk.clientSideServerUrls.staticUrl}/translations/pt-br.json`
```

#### 1943. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29406` → after: `L29693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L29693) · [Before (L29406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L29406)

```diff
-             [gZ.c.RUSSIAN]: {
+             [Yk.d.RUSSIAN]: {
```

#### 1944. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29408` → after: `L29695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L29695) · [Before (L29408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L29408)

```diff
-               translationsUrl: `${NZ.clientSideServerUrls.staticUrl}/translations/ru.json`
+               translationsUrl: `${Vk.clientSideServerUrls.staticUrl}/translations/ru.json`
```

#### 1945. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29410` → after: `L29697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L29697) · [Before (L29410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L29410)

```diff
-             [gZ.c.TAMIL]: {
+             [Yk.d.TAMIL]: {
```

#### 1946. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29412` → after: `L29699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L29699) · [Before (L29412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L29412)

```diff
-               translationsUrl: `${NZ.clientSideServerUrls.staticUrl}/translations/ta.json`
+               translationsUrl: `${Vk.clientSideServerUrls.staticUrl}/translations/ta.json`
```

#### 1947. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29414` → after: `L29701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L29701) · [Before (L29414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L29414)

```diff
-             [gZ.c.TURKISH]: {
+             [Yk.d.TURKISH]: {
```

#### 1948. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29416` → after: `L29703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L29703) · [Before (L29416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L29416)

```diff
-               translationsUrl: `${NZ.clientSideServerUrls.staticUrl}/translations/tr.json`
+               translationsUrl: `${Vk.clientSideServerUrls.staticUrl}/translations/tr.json`
```

#### 1949. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29418` → after: `L29705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L29705) · [Before (L29418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L29418)

```diff
-             [gZ.c.VIETNAMESE]: {
+             [Yk.d.VIETNAMESE]: {
```

#### 1950. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29420` → after: `L29707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L29707) · [Before (L29420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L29420)

```diff
-               translationsUrl: `${NZ.clientSideServerUrls.staticUrl}/translations/vi.json`
+               translationsUrl: `${Vk.clientSideServerUrls.staticUrl}/translations/vi.json`
```

#### 1951. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29422` → after: `L29709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L29709) · [Before (L29422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L29422)

```diff
-             [gZ.c.CHINESE_SIMPLIFIED]: {
+             [Yk.d.CHINESE_SIMPLIFIED]: {
```

#### 1952. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29424` → after: `L29711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L29711) · [Before (L29424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L29424)

```diff
-               translationsUrl: `${NZ.clientSideServerUrls.staticUrl}/translations/zh-Hans.json`
+               translationsUrl: `${Vk.clientSideServerUrls.staticUrl}/translations/zh-Hans.json`
```

#### 1953. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29426` → after: `L29713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L29713) · [Before (L29426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L29426)

```diff
-             [gZ.c.CHINESE_TRADITIONAL]: {
+             [Yk.d.CHINESE_TRADITIONAL]: {
```

#### 1954. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29428` → after: `L29715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L29715) · [Before (L29428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L29428)

```diff
-               translationsUrl: `${NZ.clientSideServerUrls.staticUrl}/translations/zh-Hant.json`
+               translationsUrl: `${Vk.clientSideServerUrls.staticUrl}/translations/zh-Hant.json`
```

#### 1955. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29430` → after: `L29717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L29717) · [Before (L29430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L29430)

```diff
-             [gZ.c.POLISH]: {
+             [Yk.d.POLISH]: {
```

#### 1956. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29432` → after: `L29719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L29719) · [Before (L29432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L29432)

```diff
-               translationsUrl: `${NZ.clientSideServerUrls.staticUrl}/translations/pl.json`
+               translationsUrl: `${Vk.clientSideServerUrls.staticUrl}/translations/pl.json`
```

#### 1957. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29434` → after: `L29721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L29721) · [Before (L29434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L29434)

```diff
-             [gZ.c.UKRAINIAN]: {
+             [Yk.d.UKRAINIAN]: {
```

#### 1958. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29436` → after: `L29723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L29723) · [Before (L29436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L29436)

```diff
-               translationsUrl: `${NZ.clientSideServerUrls.staticUrl}/translations/uk.json`
+               translationsUrl: `${Vk.clientSideServerUrls.staticUrl}/translations/uk.json`
```

#### 1959. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29459` → after: `L29746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L29746) · [Before (L29459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L29459)

```diff
-             return oZ(ZZ, fZ) ? ZZ : gZ.c.ENGLISH
+             return Ak(kk, ek) ? kk : Yk.d.ENGLISH
```

#### 1960. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29465` → after: `L29752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L29752) · [Before (L29465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L29465)

```diff
-               GZ = `${sZ} ${JSON.stringify(aZ)}`;
+               Tk = `${Sk} ${JSON.stringify(Xk)}`;
```

#### 1961. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29471` → after: `L29758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L29758) · [Before (L29471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L29471)

```diff
-             Object.assign(uZ[gZ.c.ENGLISH].translations, ZZ)
+             Object.assign(Jk[Yk.d.ENGLISH].translations, kk)
```

#### 1962. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29487-L29488` → after: `L29774-L29775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29774-L29775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L29774-L29775) · [Before (L29487-L29488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L29487-L29488)

```diff
-             const QZ = ZZ.map((ZZ => "string" === typeof ZZ ? ZZ : `[[${ZZ.icon}]]`)).join("");
-             return fZ ? QZ : (0, CZ.Ob)(QZ)
+             const Ck = kk.map((kk => "string" === typeof kk ? kk : `[[${kk.icon}]]`)).join("");
+             return ek ? Ck : (0, uk.Ob)(Ck)
```

#### 1963. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29510` → after: `L29797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L29797) · [Before (L29510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L29510)

```diff
-                 const sZ = uZ[gZ.c.ENGLISH];
+                 const Sk = Jk[Yk.d.ENGLISH];
```

#### 1964. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29523` → after: `L29810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L29810) · [Before (L29523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L29523)

```diff
-             if (!pZ) return console.error(`Missing translation key: ${fZ}`), [fZ];
+             if (!wk) return console.error(`Missing translation key: ${ek}`), [ek];
```

#### 1965. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29527-L29528` → after: `L29814-L29815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29814-L29815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L29814-L29815) · [Before (L29527-L29528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L29527-L29528)

```diff
-               IZ = QZ => (0, KZ.cb)(nZ(ZZ, fZ), Number(QZ));
-             return (0, CZ.Bc)(GZ).map((ZZ => "string" === typeof ZZ ? (ZZ => {
+               dk = Ck => (0, Kk.fb)(yk(kk, ek), Number(Ck));
+             return (0, uk.Lc)(Tk).map((kk => "string" === typeof kk ? (kk => {
```

#### 1966. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29533` → after: `L29820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L29820) · [Before (L29533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L29533)

```diff
-                   pZ = String(null !== (GZ = null === QZ || void 0 === QZ ? void 0 : QZ[ZZ]) && void 0 !== GZ ? GZ : ""),
+                   wk = String(null !== (Tk = null === Ck || void 0 === Ck ? void 0 : Ck[kk]) && void 0 !== Tk ? Tk : ""),
```

#### 1967. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29535` → after: `L29822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L29822) · [Before (L29535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L29535)

```diff
-                 let gZ, CZ = null === yZ ? pZ : IZ(yZ[1]);
+                 let Yk, uk = null === ik ? wk : dk(ik[1]);
```

#### 1968. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29541` → after: `L29828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L29828) · [Before (L29541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L29541)

```diff
-                   CZ = CZ.replace(`$t(${ZZ})`, fZ)
+                   uk = uk.replace(`$t(${kk})`, ek)
```

#### 1969. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29543` → after: `L29830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L29830) · [Before (L29543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L29543)

```diff
-                 aZ = aZ.replace(`{{${ZZ}}}`, (() => CZ))
+                 Xk = Xk.replace(`{{${kk}}}`, (() => uk))
```

#### 1970. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29551` → after: `L29838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L29838) · [Before (L29551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L29551)

```diff
-             return (0, IZ.I)(ZZ.translations) && (0, IZ.I)(ZZ.translationFetchInFlightPromise) ? (ZZ.translationFetchInFlightPromise = fetch(ZZ.translationsUrl).then((async fZ => fZ.ok ? fZ.json() : (console.error(`Error fetching translations from ${ZZ.translationsUrl}`), {}))).c … [truncated]
+             return (0, dk.L)(kk.translations) && (0, dk.L)(kk.translationFetchInFlightPromise) ? (kk.translationFetchInFlightPromise = fetch(kk.translationsUrl).then((async ek => ek.ok ? ek.json() : (console.error(`Error fetching translations from ${kk.translationsUrl}`), {}))).c … [truncated]
```

#### 1971. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29553` → after: `L29840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L29840) · [Before (L29553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L29553)

```diff
-             })), ZZ.translationFetchInFlightPromise) : null !== (fZ = ZZ.translationFetchInFlightPromise) && void 0 !== fZ ? fZ : Promise.resolve()
+             })), kk.translationFetchInFlightPromise) : null !== (ek = kk.translationFetchInFlightPromise) && void 0 !== ek ? ek : Promise.resolve()
```

#### 1972. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29568-L29569` → after: `L29855-L29856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29855-L29856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L29855-L29856) · [Before (L29568-L29569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L29568-L29569)

```diff
-             const ZZ = gZ.f.get().getCurrentLanguageCode();
-             return dZ(uZ[ZZ].translations ? ZZ : gZ.c.ENGLISH)
+             const kk = Yk.e.get().getCurrentLanguageCode();
+             return rk(Jk[kk].translations ? kk : Yk.d.ENGLISH)
```

#### 1973. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29583` → after: `L29870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L29870) · [Before (L29583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L29583)

```diff
-               gZ.f.get().getCurrentLanguageCode() === ZZ && HZ(ZZ)
+               Yk.e.get().getCurrentLanguageCode() === kk && zk(kk)
```

#### 1974. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29589` → after: `L29876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L29876) · [Before (L29589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L29589)

```diff
-             (0, aZ.useEffect)((() => (null === EZ && (EZ = iZ().code, (0, gZ.h)(PZ), PZ(gZ.f.get().getCurrentLanguageCode())), tZ.add(fZ), fZ(iZ()), () => {
+             (0, Xk.useEffect)((() => (null === Mk && (Mk = Lk().code, (0, Yk.i)(hk), hk(Yk.e.get().getCurrentLanguageCode())), jk.add(ek), ek(Lk()), () => {
```

#### 1975. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29598-L29600` → after: `L29885-L29887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29885-L29887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L29885-L29887) · [Before (L29598-L29600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L29598-L29600)

```diff
-         }, , , ZZ => {
-           ZZ.exports = JSON.parse('{"inGameLogin":{"linked":"Logged in with {{authProvider}}","linkFailed":"Couldn\'t log in with {{authProvider}}. Try again.","portalLinkedElsewhere":"This {{authProvider}} account has its own Bloxd account. Leave this game to use it."},"saveProm … [truncated]
-         }, , (ZZ, fZ, QZ) => {
+         }, , , , , , , , , kk => {
+           kk.exports = JSON.parse('{"inGameLogin":{"linked":"Logged in with {{authProvider}}","linkFailed":"Couldn\'t log in with {{authProvider}}. Try again.","portalLinkedElsewhere":"This {{authProvider}} account has its own Bloxd account. Leave this game to use it."},"saveProm … [truncated]
+         }, , , (kk, ek, Ck) => {
```

#### 1976. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29605-L29611` → after: `L29892-L29898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29892-L29898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L29892-L29898) · [Before (L29605-L29611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L29605-L29611)

```diff
-             sZ = QZ(151),
-             GZ = QZ(1523),
-             pZ = QZ(867),
-             yZ = QZ(1540),
-             rZ = QZ(826),
-             NZ = QZ(1521),
-             gZ = QZ(746),
+             Sk = Ck(139),
+             Tk = Ck(1535),
+             wk = Ck(866),
+             ik = Ck(1546),
+             Gk = Ck(814),
+             Vk = Ck(1527),
+             Yk = Ck(745),
```

#### 1977. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29613` → after: `L29900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L29900) · [Before (L29613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L29613)

```diff
-             CZ = QZ(1532);
+             uk = Ck(1541);
```

#### 1978. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29620` → after: `L29907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L29907) · [Before (L29620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L29620)

```diff
-               "number" === typeof aZ && Number.isInteger(aZ) && aZ >= 1 && aZ <= ZZ ? this.index = aZ : (null !== aZ && console.warn(`Stored static server ${String(aZ)} is not one of 1-${ZZ}; picking again`), this.index = 1 + Math.floor(QZ() * ZZ), fZ.setItem(KZ, this.index))
+               "number" === typeof Xk && Number.isInteger(Xk) && Xk >= 1 && Xk <= kk ? this.index = Xk : (null !== Xk && console.warn(`Stored static server ${String(Xk)} is not one of 1-${kk}; picking again`), this.index = 1 + Math.floor(Ck() * kk), ek.setItem(Kk, this.index))
```

#### 1979. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29631` → after: `L29918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L29918) · [Before (L29631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L29631)

```diff
-               null !== aZ ? console.warn(`Static server ${this.index} failed its check twice (${aZ}); static server ${QZ} from the next page load`) : this.storage.setItem(KZ, this.index)
+               null !== Xk ? console.warn(`Static server ${this.index} failed its check twice (${Xk}); static server ${Ck} from the next page load`) : this.storage.setItem(Kk, this.index)
```

#### 1980. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29635` → after: `L29922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L29922) · [Before (L29635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L29635)

```diff
-             const fZ = await (0, CZ.q)(`${ZZ}/version`, {
+             const ek = await (0, uk.u)(`${kk}/version`, {
```

#### 1981. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29638` → after: `L29925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L29925) · [Before (L29638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L29638)

```diff
-             return null === fZ ? "no answer" : fZ >= 200 && fZ < 300 ? null : `HTTP ${fZ}`
+             return null === ek ? "no answer" : ek >= 200 && ek < 300 ? null : `HTTP ${ek}`
```

#### 1982. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29640` → after: `L29927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L29927) · [Before (L29640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L29640)

```diff
-           var qZ = QZ(944);
+           var Pk = Ck(931);
```

#### 1983. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29643-L29645` → after: `L29930-L29932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29930-L29932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L29930-L29932) · [Before (L29643-L29645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L29643-L29645)

```diff
-               this.indexUrl = NZ.e.urls.index, this.staticUrl = (() => {
-                 if ((0, sZ.m)()) return "/no-cdn-static";
-                 const ZZ = new vZ((0, sZ.g)() ? 1 : 8, IZ.j);
+               this.indexUrl = Vk.b.urls.index, this.staticUrl = (() => {
+                 if ((0, Sk.j)()) return "/no-cdn-static";
+                 const kk = new Qk((0, Sk.f)() ? 1 : 8, dk.f);
```

#### 1984. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29647-L29648` → after: `L29934-L29935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29934-L29935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L29934-L29935) · [Before (L29647-L29648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L29647-L29648)

```diff
-                 let fZ = `https://static${ZZ.index}.bloxd.io`;
-                 return (0, rZ.isThroughDiscordProxy)() ? fZ = `https://${NZ.e.discordDomain}/bloxd-static/${ZZ.index}` : (0, sZ.g)() && (fZ = `https://static${ZZ.index}.preprod.bloxd.io`), (0, qZ.i)((() => {
+                 let ek = `https://static${kk.index}.bloxd.io`;
+                 return (0, Gk.isThroughDiscordProxy)() ? ek = `https://${Vk.b.discordDomain}/bloxd-static/${kk.index}` : (0, Sk.f)() && (ek = `https://static${kk.index}.preprod.bloxd.io`), (0, Pk.h)((() => {
```

#### 1985. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29651` → after: `L29938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L29938) · [Before (L29651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L29651)

```diff
-               })(), this.s3Url = NZ.e.urls.s3, this.texturePackUrl = (0, rZ.isThroughDiscordProxy)() ? `https://${NZ.e.discordDomain}/texture-pack` : "https://raw.githubusercontent.com/Bloxdy/texturePacks/main/_json", this.wsUrlPrefix = (0, sZ.m)() ? "ws://" : "wss://"
+               })(), this.s3Url = Vk.b.urls.s3, this.texturePackUrl = (0, Gk.isThroughDiscordProxy)() ? `https://${Vk.b.discordDomain}/texture-pack` : "https://raw.githubusercontent.com/Bloxdy/texturePacks/main/_json", this.wsUrlPrefix = (0, Sk.j)() ? "ws://" : "wss://"
```

#### 1986. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29654` → after: `L29941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L29941) · [Before (L29654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L29654)

```diff
-               return (0, rZ.isThroughDiscordProxy)() ? `https://${NZ.e.discordDomain}/social/${ZZ}` : (0, yZ.V)(ZZ)
+               return (0, Gk.isThroughDiscordProxy)() ? `https://${Vk.b.discordDomain}/social/${kk}` : (0, ik.Z)(kk)
```

#### 1987. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29658` → after: `L29945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L29945) · [Before (L29658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L29658)

```diff
-               const QZ = (0, GZ.f)("game", !0);
+               const Ck = (0, Tk.g)("game", !0);
```

#### 1988. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29662-L29663` → after: `L29949-L29950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29949-L29950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L29949-L29950) · [Before (L29662-L29663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L29662-L29663)

```diff
-                   if ((0, sZ.m)()) return "game";
-                   const fZ = (0, gZ._)(ZZ);
+                   if ((0, Sk.j)()) return "game";
+                   const ek = (0, Yk.S)(kk);
```

#### 1989. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29669` → after: `L29956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L29956) · [Before (L29669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L29669)

```diff
-                   return `game/${aZ}/${QZ}`
+                   return `game/${Xk}/${Ck}`
```

#### 1990. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29672-L29673` → after: `L29959-L29960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29959-L29960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L29959-L29960) · [Before (L29672-L29673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L29672-L29673)

```diff
-                 fZ = `wss://${NZ.e.discordDomain}/${QZ}`
-               } else fZ = `${zZ.wsUrlPrefix}${(0,pZ.m)(ZZ)}`;
+                 ek = `wss://${Vk.b.discordDomain}/${Ck}`
+               } else ek = `${xk.wsUrlPrefix}${(0,wk.r)(kk)}`;
```

#### 1991. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29680` → after: `L29967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L29967) · [Before (L29680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L29680)

```diff
-         }, , , , , , , (ZZ, fZ, QZ) => {
+         }, , , , , (kk, ek, Ck) => {
```

#### 1992. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29682` → after: `L29969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L29969) · [Before (L29682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L29682)

```diff
-             e: () => IZ
+             b: () => dk
```

#### 1993. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29684-L29689` → after: `L29971-L29976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29971-L29976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L29971-L29976) · [Before (L29684-L29689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L29684-L29689)

```diff
-           var aZ = QZ(481),
-             sZ = QZ(913),
-             GZ = QZ(736),
-             pZ = QZ(867),
-             yZ = QZ(1523),
-             rZ = QZ(151);
+           var Xk = Ck(447),
+             Sk = Ck(900),
+             Tk = Ck(733),
+             wk = Ck(866),
+             ik = Ck(1535),
+             Gk = Ck(139);
```

#### 1994. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29691` → after: `L29978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L29978) · [Before (L29691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L29691)

```diff
-           var gZ = QZ(826);
+           var Yk = Ck(814);
```

#### 1995. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29694` → after: `L29981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L29981) · [Before (L29694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L29694)

```diff
-               this.vC = ZZ, this.clientEnvironment = void 0, this.discordClientID = void 0, this.discordEmojiId = void 0, this.discordDomain = void 0, this.urls = void 0, this.discordRoutePrefix = ".proxy", this.clientEnvironment = this.getClientEnvironment(), this.discordClientI … [truncated]
+               this.Ad = kk, this.clientEnvironment = void 0, this.discordClientID = void 0, this.discordEmojiId = void 0, this.discordDomain = void 0, this.urls = void 0, this.discordRoutePrefix = ".proxy", this.clientEnvironment = this.getClientEnvironment(), this.discordClientI … [truncated]
```

#### 1996. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29703` → after: `L29990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L29990) · [Before (L29703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L29703)

```diff
-               return NZ ? aZ.e.LOCAL : this.vC.isPreprod ? aZ.e.PREPROD : aZ.e.PRODUCTION
+               return Vk ? Xk.e.LOCAL : this.Ad.isPreprod ? Xk.e.PREPROD : Xk.e.PRODUCTION
```

#### 1997. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29707-L29710` → after: `L29994-L29997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29994-L29997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L29994-L29997) · [Before (L29707-L29710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L29707-L29710)

```diff
-               if (null !== (ZZ = this.vC.client) && void 0 !== ZZ && ZZ.throughDiscordProxy) return `https://${this.discordDomain}/index`;
-               if (rZ.e) return "https://bloxd.io";
-               const fZ = (0, yZ.f)("index");
-               return null !== fZ ? fZ : (0, rZ.m)() ? `http://${(0,pZ.k)()}:${rZ.j.indexServerPort}` : this.vC.urls.productionIndexUrl()
+               if (null !== (kk = this.Ad.client) && void 0 !== kk && kk.throughDiscordProxy) return `https://${this.discordDomain}/index`;
+               if (Gk.c) return "https://bloxd.io";
+               const ek = (0, ik.g)("index");
+               return null !== ek ? ek : (0, Gk.j)() ? `http://${(0,wk.p)()}:${Gk.h.indexServerPort}` : this.Ad.urls.productionIndexUrl()
```

#### 1998. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29714` → after: `L30001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L30001) · [Before (L29714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L29714)

```diff
-               return null !== (fZ = this.vC.client) && void 0 !== fZ && fZ.throughDiscordProxy ? `https://${this.discordDomain}/s3` : (NZ || null !== (0, yZ.d)()) && GZ.c.useLocalDatabase ? `${ZZ}/local-s3/bloxdhop` : "https://cdn.bloxd.io"
+               return null !== (ek = this.Ad.client) && void 0 !== ek && ek.throughDiscordProxy ? `https://${this.discordDomain}/s3` : (Vk || null !== (0, ik.e)()) && Tk.c.useLocalDatabase ? `${kk}/local-s3/bloxdhop` : "https://cdn.bloxd.io"
```

#### 1999. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29730-L29731` → after: `L30017-L30018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30017-L30018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L30017-L30018) · [Before (L29730-L29731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L29730-L29731)

```diff
-                   console.warn(`The ${ZZ} environment variable is improperly formatted in production mode. Any Discord integrations will break as a consequence.`)
-                 } else console.warn(`The ${ZZ} environment variable is missing in production mode. Any Discord integrations will break as a consequence.`);
+                   console.warn(`The ${kk} environment variable is improperly formatted in production mode. Any Discord integrations will break as a consequence.`)
+                 } else console.warn(`The ${kk} environment variable is missing in production mode. Any Discord integrations will break as a consequence.`);
```

#### 2000. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29734` → after: `L30021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L30021) · [Before (L29734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L29734)

```diff
-               return this.vC.isPreprod ? sZ.h.discordPreprodId : sZ.h.discordProductionId
+               return this.Ad.isPreprod ? Sk.k.discordPreprodId : Sk.k.discordProductionId
```

#### 2001. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29740` → after: `L30027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L30027) · [Before (L29740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L29740)

```diff
-             isPreprod: (0, rZ.g)(),
+             isPreprod: (0, Gk.f)(),
```

#### 2002. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29748` → after: `L30035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L30035) · [Before (L29748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L29748)

```diff
-         }, , (ZZ, fZ, QZ) => {
+         }, , , , , , , , (kk, ek, Ck) => {
```

#### 2003. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29750-L29751` → after: `L30037-L30038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30037-L30038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L30037-L30038) · [Before (L29750-L29751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L29750-L29751)

```diff
-             d: () => sZ,
-             f: () => GZ
+             e: () => Sk,
+             g: () => Tk
```

#### 2004. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29771` → after: `L30058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L30058) · [Before (L29771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L29771)

```diff
-             return `${fZ?QZ.replace(/^http/,"ws"):QZ}${aZ}/${ZZ}`
+             return `${ek?Ck.replace(/^http/,"ws"):Ck}${Xk}/${kk}`
```

#### 2005. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29773` → after: `L30060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L30060) · [Before (L29773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L29773)

```diff
-         }, , , , , , , , , (ZZ, fZ, QZ) => {
+         }, , , , , , (kk, ek, Ck) => {
```

#### 2006. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29775` → after: `L30062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L30062) · [Before (L29775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L29775)

```diff
-             e: () => gZ,
+             d: () => Yk,
```

#### 2007. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29779-L29781` → after: `L30065-L30066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30065-L30066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L30065-L30066) · [Before (L29779-L29781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L29779-L29781)

```diff
-             m: () => rZ,
-             q: () => IZ,
-             s: () => CZ,
+             p: () => Sk,
+             t: () => Gk,
```

#### 2008. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29783` → after: `L30068-L30070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30068-L30070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L30068-L30070) · [Before (L29783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L29783)

```diff
-             v: () => yZ
+             w: () => uk,
+             x: () => wk,
+             z: () => ik
```

#### 2009. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29793` → after: `L30080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L30080) · [Before (L29793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L29793)

```diff
-             const QZ = null !== (fZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.reason) && void 0 !== fZ ? fZ : ZZ && aZ.get(ZZ);
+             const Ck = null !== (ek = null === kk || void 0 === kk ? void 0 : kk.reason) && void 0 !== ek ? ek : kk && Xk.get(kk);
```

#### 2010. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29884` → after: `L30171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L30171) · [Before (L29884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L29884)

```diff
-         }, , , , , , , , (ZZ, fZ, QZ) => {
+         }, , , , , (kk, ek, Ck) => {
```

#### 2011. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29886-L29889` → after: `L30173-L30175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30173-L30175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L30173-L30175) · [Before (L29886-L29889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L29886-L29889)

```diff
-             b: () => JZ,
-             d: () => WZ,
-             f: () => lZ,
-             i: () => uZ,
+             e: () => Uk,
+             g: () => nk,
+             h: () => gk,
```

#### 2012. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29891-L29895` → after: `L30177-L30179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30177-L30179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L30177-L30179) · [Before (L29891-L29895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L29891-L29895)

```diff
-             n: () => iZ,
-             p: () => hZ,
-             r: () => PZ,
-             s: () => OZ,
-             w: () => FZ,
+             m: () => Pk,
+             q: () => Lk,
+             u: () => ck,
```

#### 2013. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29898` → after: `L30182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L30182) · [Before (L29898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L29898)

```diff
-             D: () => RZ,
+             C: () => Hk,
```

#### 2014. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29900-L29901` → after: `L30184-L30186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30184-L30186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L30184-L30186) · [Before (L29900-L29901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L29900-L29901)

```diff
-             F: () => cZ,
-             I: () => TZ,
+             G: () => Dk,
+             J: () => mk,
+             K: () => Ek,
```

#### 2015. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29903` → after: `L30188-L30189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30188-L30189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L30188-L30189) · [Before (L29903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L29903)

```diff
-             N: () => LZ,
+             O: () => vk,
+             P: () => rk,
```

#### 2016. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29906` → after: `L30192-L30193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30192-L30193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L30192-L30193) · [Before (L29906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L29906)

```diff
-             Y: () => SZ,
+             Z: () => pk,
+             _: () => fk,
```

#### 2017. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29909-L29911` → after: `L30196-L30198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30196-L30198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L30196-L30198) · [Before (L29909-L29911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L29909-L29911)

```diff
-             gb: () => eZ,
-             ib: () => tZ,
-             jb: () => mZ
+             fb: () => ak,
+             hb: () => jk,
+             lb: () => Ok
```

#### 2018. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29913-L29915` → after: `L30200-L30202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30200-L30202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L30200-L30202) · [Before (L29913-L29915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L29913-L29915)

```diff
-           var aZ = QZ(1546),
-             sZ = QZ(151),
-             GZ = QZ(472);
+           var Xk = Ck(1549),
+             Sk = Ck(139),
+             Tk = Ck(435);
```

#### 2019. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29933` → after: `L30220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L30220) · [Before (L29933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L29933)

```diff
-               return void 0 === fZ ? ZZ : `[${ZZ}${fZ}]`
+               return void 0 === ek ? kk : `[${kk}${ek}]`
```

#### 2020. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29937` → after: `L30224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L30224) · [Before (L29937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L29937)

```diff
-             gZ = new RegExp(`^[0-9A-Z]?(?:${rZ(["anal","ass","bum","butt","cok","coon","cox","crap","cum","fak","hoar","hore","jap","kum","lust","mong","muff","nob","poon","scat","sob","spac","spic","tit"])})$`);
+             Yk = new RegExp(`^[0-9A-Z]?(?:${Gk(["anal","ass","bum","butt","cok","coon","cox","crap","cum","fak","hoar","hore","jap","kum","lust","mong","muff","nob","poon","scat","sob","spac","spic","tit"])})$`);
```

#### 2021. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29942-L29944` → after: `L30229-L30231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30229-L30231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L30229-L30231) · [Before (L29942-L29944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L29942-L29944)

```diff
-           var CZ = QZ(867),
-             KZ = QZ(1523),
-             vZ = QZ(437);
+           var uk = Ck(866),
+             Kk = Ck(1535),
+             Qk = Ck(396);
```

#### 2022. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29948` → after: `L30235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L30235) · [Before (L29948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L29948)

```diff
-             return !(0, GZ.I)(ZZ) && Date.now() - ZZ < uZ
+             return !(0, Tk.L)(kk) && Date.now() - kk < Jk
```

#### 2023. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29950` → after: `L30237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L30237) · [Before (L29950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L29950)

```diff
-           const zZ = Object.values(sZ.j.socialServerPorts);
+           const xk = Object.values(Sk.h.socialServerPorts);
```

#### 2024. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29957` → after: `L30244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L30244) · [Before (L29957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L29957)

```diff
-             return (0, vZ.b)(ZZ) ? nZ : oZ
+             return (0, Qk.c)(kk) ? yk : Ak
```

#### 2025. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29965-L29966` → after: `L30252-L30253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30252-L30253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L30252-L30253) · [Before (L29965-L29966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L29965-L29966)

```diff
-             const fZ = Object.keys(sZ.j.socialServerPorts).map((ZZ => Number(ZZ)));
-             return fZ[(0, aZ.e)(ZZ, 0, fZ.length)]
+             const ek = Object.keys(Sk.h.socialServerPorts).map((kk => Number(kk)));
+             return ek[(0, Xk.c)(kk, 0, ek.length)]
```

#### 2026. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29970-L29971` → after: `L30257-L30258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30257-L30258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L30257-L30258) · [Before (L29970-L29971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L29970-L29971)

```diff
-             const fZ = (0, KZ.f)(`social${ZZ}`);
-             return null !== fZ ? fZ : (0, sZ.m)() ? `http://${(0,CZ.k)()}:${sZ.j.socialServerPorts[ZZ]}` : (0, sZ.g)() ? `https://social${ZZ}.preprod.bloxd.io` : `https://social${ZZ}.bloxd.io`
+             const ek = (0, Kk.g)(`social${kk}`);
+             return null !== ek ? ek : (0, Sk.j)() ? `http://${(0,uk.p)()}:${Sk.h.socialServerPorts[kk]}` : (0, Sk.f)() ? `https://social${kk}.preprod.bloxd.io` : `https://social${kk}.bloxd.io`
```

#### 2027. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29975` → after: `L30262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L30262) · [Before (L29975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L29975)

```diff
-             return `social_updates_${ZZ}`
+             return `social_updates_${kk}`
```

#### 2028. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30003` → after: `L30290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L30290) · [Before (L30003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L30003)

```diff
-             VZ = new RegExp(`[?&]${UZ}=([0-9a-zA-Z]+)`);
+             sk = new RegExp(`[?&]${Dk}=([0-9a-zA-Z]+)`);
```

#### 2029. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30007` → after: `L30294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L30294) · [Before (L30007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L30007)

```diff
-             return fZ.length >= HZ && fZ.length <= PZ ? fZ : null
+             return ek.length >= zk && ek.length <= hk ? ek : null
```

#### 2030. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30012` → after: `L30299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L30299) · [Before (L30012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L30012)

```diff
-             return DZ(null !== (fZ = null === (QZ = VZ.exec(ZZ)) || void 0 === QZ ? void 0 : QZ[1]) && void 0 !== fZ ? fZ : ZZ)
+             return Ik(null !== (ek = null === (Ck = sk.exec(kk)) || void 0 === Ck ? void 0 : Ck[1]) && void 0 !== ek ? ek : kk)
```

#### 2031. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30031` → after: `L30318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L30318) · [Before (L30031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L30031)

```diff
-             if ((0, GZ.I)(ZZ)) return fZ.push("Party Code is empty"), fZ;
+             if ((0, Tk.L)(kk)) return ek.push("Party Code is empty"), ek;
```

#### 2032. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30034` → after: `L30321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L30321) · [Before (L30034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L30034)

```diff
-             return Object.keys(sZ.j.socialServerPorts).includes(String(QZ)) || fZ.push("First digit of Party Code must be valid Social Server index"), 0 === fZ.length && IZ(ZZ) && fZ.push(TZ), fZ
+             return Object.keys(Sk.h.socialServerPorts).includes(String(Ck)) || ek.push("First digit of Party Code must be valid Social Server index"), 0 === ek.length && dk(kk) && ek.push(vk), ek
```

#### 2033. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30039-L30040` → after: `L30326-L30327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30326-L30327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L30326-L30327) · [Before (L30039-L30040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L30039-L30040)

```diff
-             const QZ = Object.keys(sZ.j.socialServerPorts),
-               GZ = (0, aZ.e)(ZZ, 0, Object.keys(sZ.j.socialServerPorts).length),
+             const Ck = Object.keys(Sk.h.socialServerPorts),
+               Tk = (0, Xk.c)(kk, 0, Object.keys(Sk.h.socialServerPorts).length),
```

#### 2034. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30043` → after: `L30330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L30330) · [Before (L30043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L30043)

```diff
-               rZ = (0, aZ.e)(ZZ, 0, yZ);
+               Gk = (0, Xk.c)(kk, 0, ik);
```

#### 2035. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30045` → after: `L30332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L30332) · [Before (L30045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L30045)

```diff
-               const ZZ = `${pZ}${((rZ+aZ)%yZ).toString(36).toUpperCase()}`;
+               const kk = `${wk}${((Gk+Xk)%ik).toString(36).toUpperCase()}`;
```

#### 2036. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30048` → after: `L30335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L30335) · [Before (L30048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L30048)

```diff
-             throw new Error(`Every Party Code with prefix ${pZ} is profane`)
+             throw new Error(`Every Party Code with prefix ${wk} is profane`)
```

#### 2037. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30050` → after: `L30337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L30337) · [Before (L30050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L30050)

```diff
-         }, , , , , , (ZZ, fZ, QZ) => {
+         }, , , (kk, ek, Ck) => {
```

#### 2038. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30060` → after: `L30347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L30347) · [Before (L30060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L30060)

```diff
-             e: () => aZ
+             c: () => Xk
```

#### 2039. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30062` → after: `L30349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L30349) · [Before (L30062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L30062)

```diff
-         }, , , , , , (ZZ, fZ, QZ) => {
+         }, , , (kk, ek, Ck) => {
```

#### 2040. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30137` → after: `L30424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L30424) · [Before (L30137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L30137)

```diff
-         }, , , , , , , (ZZ, fZ, QZ) => {
+         }, , (kk, ek, Ck) => {
```

#### 2041. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30139-L30141` → after: `L30426-L30428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30426-L30428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L30426-L30428) · [Before (L30139-L30141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L30139-L30141)

```diff
-             c: () => rZ,
-             f: () => CZ,
-             h: () => KZ
+             d: () => Gk,
+             e: () => uk,
+             i: () => Kk
```

#### 2042. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30143` → after: `L30430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L30430) · [Before (L30143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L30143)

```diff
-           var aZ = QZ(30),
+           var Xk = Ck(32),
```

#### 2043. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30146-L30147` → after: `L30433-L30434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30433-L30434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L30433-L30434) · [Before (L30146-L30147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L30146-L30147)

```diff
-             pZ = QZ(472),
-             yZ = QZ(1565);
+             wk = Ck(435),
+             ik = Ck(1559);
```

#### 2044. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30159-L30160` → after: `L30446-L30447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30446-L30447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L30446-L30447) · [Before (L30159-L30160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L30159-L30160)

```diff
-                 QZ = GZ.j.getItem(gZ);
-               if ((0, pZ.I)(QZ) || fZ.push(QZ), "undefined" !== typeof navigator) {
+                 Ck = Tk.f.getItem(Yk);
+               if ((0, wk.L)(Ck) || ek.push(Ck), "undefined" !== typeof navigator) {
```

#### 2045. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30166` → after: `L30453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L30453) · [Before (L30166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L30166)

```diff
-               const aZ = null !== (ZZ = this.getBestLanguageCodeFromCandidates(fZ)) && void 0 !== ZZ ? ZZ : rZ.ENGLISH;
+               const Xk = null !== (kk = this.getBestLanguageCodeFromCandidates(ek)) && void 0 !== kk ? kk : Gk.ENGLISH;
```

#### 2046. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30174` → after: `L30461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L30461) · [Before (L30174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L30174)

```diff
-               null !== fZ ? this.setCurrentLanguageCode(fZ) : console.error(`Failed set language: could not infer language from "${ZZ}"`)
+               null !== ek ? this.setCurrentLanguageCode(ek) : console.error(`Failed set language: could not infer language from "${kk}"`)
```

#### 2047. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30177` → after: `L30464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L30464) · [Before (L30177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L30177)

```diff
-               ZZ !== this.currentLanguageCode && (this.currentLanguageCode = ZZ, GZ.j.setItem(gZ, ZZ), "undefined" !== typeof document && (document.documentElement.lang = ZZ), NZ.emit("languageCodeUpdated", ZZ))
+               kk !== this.currentLanguageCode && (this.currentLanguageCode = kk, Tk.f.setItem(Yk, kk), "undefined" !== typeof document && (document.documentElement.lang = kk), Vk.emit("languageCodeUpdated", kk))
```

#### 2048. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30204-L30227` → after: `L30491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L30491) · [Before (L30204-L30227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L30204-L30227)

```diff
-           const bZ = [0, 1, 8, 255, "length", "undefined", "a", void 0, 234, "d", 53, 2, 63, 6, "fromCodePoint", 7, 12, "push", "b", 3, 33554432, 67108864, 4, 223, 13, 142, 58, "g", 91, 37, 8191, 88, 14, 75, 95, 239, 94, 151, 5, "f", 16, 152, "c", "h", 512, 72, 9, "e", 104, 15, 1 … [truncated]
- 
-           function AZ(...ZZ) {
-             return ZZ[bZ[4]] = bZ[1], typeof vZ[ZZ[bZ[0]]] === bZ[5] ? vZ[ZZ[bZ[0]]] = function(ZZ) {
-               var fZ, QZ, aZ, sZ, GZ, pZ, yZ;
-               for (eZ(fZ = "" + (ZZ || ""), QZ = fZ.length, aZ = [], sZ = bZ[0], GZ = bZ[0], pZ = -bZ[1]), yZ = bZ[0]; yZ < QZ; yZ++) {
-                 var rZ = '|*^Xx:lToK`kr{gp>c+LV}NA<!$_7SW2wG=z[8PvOZ.Ba;RY~CH5U(j41?%fbIu&y)t0#JdDmE3hQ],/ei6Fq9@n"sM'.indexOf(fZ[yZ]);
-                 if (rZ !== -bZ[1])
-                   if (pZ < bZ[0]) pZ = rZ;
-                   else {
-                     eZ(pZ += rZ * bZ[28], sZ |= pZ << GZ, GZ += (pZ & bZ[30]) > bZ[31] ? bZ[24] : bZ[32]);
-                     do {
-                       eZ(aZ.push(sZ & bZ[3]), sZ >>= bZ[2], GZ -= bZ[2])
-                     } while (GZ > bZ[15]);
-                     pZ = -bZ[1]
-                   }
- ... (8 more removed lines; see GitHub link above)
+           const lk = [0, 1, 8, 255, "length", "c", 224, 108, "e", "undefined", void 0, 2, "d", 3, 59, 66, 63, 6, "fromCodePoint", 7, 12, "push", 55, "b", 80, 185, "i", 118, 91, "f", 8191, 88, 13, 14, 60];
```

#### 2049. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30230` → after: `L30494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L30494) · [Before (L30230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L30230)

```diff
-             if (ZZ[bZ[4]] = bZ[19], ZZ[bZ[0]] === AZ(93) + bZ[43]) return ZZ[bZ[1]] + ZZ[bZ[11]]
+             return kk[lk[4]] = lk[1], typeof xk !== lk[9] && xk ? (new xk).decode(new ck(kk[lk[0]])) : typeof Ak !== lk[9] && Ak ? Ak.from(kk[lk[0]]).toString("utf-8") : Rk(kk[lk[0]])
```

#### 2050. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30232-L30235` → after: `L30496-L30497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30496-L30497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L30496-L30497) · [Before (L30232-L30235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L30232-L30235)

```diff
- 
-           function LZ() {}
-           eZ(vZ = {}, uZ = ["$RTWA9TZupp)DdE!BrTK!QcZRtjQ4d)8bj}`m/!ia10zA$}ZE#2l", "/uZj7,}{xjrm1p:L5$Fo", "HVfo{[s/+bF!AH>$!S^_iFp{epN%XP)8<*", '~2"l{~*z^jT#fd;Lf=sj/uYTn{"&L$`V)OsjF,$Ww&WUYP,$;5^', "B=2Q&%!YO%Jt=:wWHj?jT@5AafQ+^iD8x?B]A?3rU?G", '(~#4"f3@5L+/,!uc', "!BRUr4Aix", … [truncated]
-             var ZZ, fZ, QZ, aZ = [function() {
+           nk(Qk = {}, Jk = ["*RVx8p|9umu.3i$SaLT?Qta^iHq:.e", '/gq"_Jpju)_U<B/.wYFszDeSmYx~{_lKS,`7U5.)Jd5=;C(VHo', 'eu("gtx,Qsvdc8U5WC1Oj^!dy9=(}B', 'bqr?`!l_Qq.xn8%Xxz7[Tb`j`YjnDFIr"|3.hD.wYmbwo', "L7%+G5o9+Yn4(4)uF3EOXj:::PQ($82KISs7}f=g?YVUJ&q5*!|U*55e", "8g,m#?;o9HuPf5T.$|@~ … [truncated]
+             nk(kk[lk[4]] = lk[0], kk[-lk[7]] = [function() {
```

#### 2051. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30243-L30244` → after: `L30505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L30505) · [Before (L30243-L30244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L30243-L30244)

```diff
-             }];
-             eZ(ZZ = void 0, fZ = []);
+             }], kk[lk[1]] = lk[10], kk[lk[5]] = []);
```

#### 2052. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30246` → after: `L30507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L30507) · [Before (L30246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L30246)

```diff
-               eZ(ZZ = Object, fZ[bZ[17]]("".__proto__.constructor.name))
+               nk(kk[lk[1]] = Object, kk[lk[5]][lk[21]]("".__proto__.constructor.name))
```

#### 2053. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30248-L30252` → after: `L30509-L30512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30509-L30512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L30509-L30512) · [Before (L30248-L30252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L30248-L30252)

```diff
-             ZZ: for (QZ = bZ[0]; QZ < aZ[bZ[4]]; QZ++) try {
-               var sZ;
-               for (ZZ = aZ[QZ](), sZ = bZ[0]; sZ < fZ[bZ[4]]; sZ++)
-                 if (typeof ZZ[fZ[sZ]] === bZ[5]) continue ZZ;
-               return ZZ
+             kk: for (kk[lk[6]] = lk[0]; kk[lk[6]] < kk[-lk[7]][lk[4]]; kk[lk[6]]++) try {
+               for (kk[lk[1]] = kk[-lk[7]][kk[lk[6]]](), kk[lk[8]] = lk[0]; kk[lk[8]] < kk[lk[5]][lk[4]]; kk[lk[8]]++)
+                 if (typeof kk[lk[1]][kk[lk[5]][kk[lk[8]]]] === lk[9]) continue kk;
+               return kk[lk[1]]
```

#### 2054. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30254-L30256` → after: `L30514-L30516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30514-L30516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L30514-L30516) · [Before (L30254-L30256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L30254-L30256)

```diff
-             return ZZ || this
-           }() || {}, zZ = qZ.TextDecoder, hZ = qZ.Uint8Array, oZ = qZ.BI, nZ = qZ.String || String, JZ = qZ.Array || Array, cZ = function(...ZZ) {
-             return eZ(ZZ[bZ[4]] = bZ[0], ZZ[bZ[6]] = new JZ(bZ[57]), ZZ[bZ[18]] = nZ[bZ[14]] || nZ.fromCharCode, ZZ[bZ[8]] = []),
+             return kk[lk[1]] || this
+           }() || {}, xk = Pk.TextDecoder, ck = Pk.Uint8Array, Ak = Pk.Sd, yk = Pk.String || String, Uk = Pk.Array || Array, Rk = function(...kk) {
+             return nk(kk[lk[4]] = lk[0], kk[lk[22]] = new Uk(128), kk[lk[23]] = yk[lk[18]] || yk.fromCharCode, kk[lk[11]] = []),
```

#### 2055. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30258-L30275` → after: `L30518-L30519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30518-L30519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L30518-L30519) · [Before (L30258-L30275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L30258-L30275)

```diff
-                 for (eZ(fZ[bZ[4]] = bZ[1], fZ[bZ[6]] = bZ[7], fZ[bZ[11]] = bZ[7], fZ[-bZ[10]] = fZ[bZ[0]][bZ[4]], ZZ[bZ[8]][bZ[4]] = bZ[0]), fZ[bZ[9]] = bZ[0]; fZ[bZ[9]] < fZ[-bZ[10]];) eZ(fZ[bZ[11]] = fZ[bZ[0]][fZ[bZ[9]]++], fZ[bZ[11]] <= bZ[55] ? fZ[bZ[6]] = fZ[bZ[11]] : fZ[bZ[ … [truncated]
-                 return ZZ[bZ[8]].join("")
-               }
-           }()), AZ(bZ[36]) + "y" in LZ && function(...ZZ) {
-             function fZ(ZZ) {
-               return ZZ[bZ[1]] * bZ[21] + (ZZ[bZ[0]] < bZ[0] ? bZ[20] | ZZ[bZ[0]] : ZZ[bZ[0]])
-             }
- 
-             function QZ(ZZ) {
-               switch (((ZZ & bZ[20]) !== bZ[0]) * bZ[1] + (ZZ < bZ[0]) * bZ[11]) {
-                 case bZ[0]:
-                   return [ZZ % bZ[20], Math.trunc(ZZ / bZ[21])];
-                 case bZ[1]:
-                   return [ZZ % bZ[20] - bZ[20], Math.trunc(ZZ / bZ[21]) + bZ[1]];
-                 case bZ[11]:
-                   return [((ZZ + bZ[20]) % bZ[20] + bZ[20]) % bZ[20], Math.round(ZZ / bZ[21])];
- ... (2 more removed lines; see GitHub link above)
+                 for (nk(ek[lk[4]] = lk[1], ek[lk[15]] = lk[10], ek[-lk[14]] = lk[10], ek[lk[13]] = ek[lk[0]][lk[4]], kk[lk[11]][lk[4]] = lk[0]), ek[lk[12]] = lk[0]; ek[lk[12]] < ek[lk[13]];) nk(ek[-lk[14]] = ek[lk[0]][ek[lk[12]]++], ek[-lk[14]] <= 127 ? ek[lk[15]] = ek[-lk[14]] : … [truncated]
+                 return kk[lk[11]].join("")
```

#### 2056. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30277-L30279` → after: `L30521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L30521) · [Before (L30277-L30279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L30277-L30279)

```diff
-             }
-             ZZ[bZ[4]] = bZ[0], eZ(ZZ[bZ[6]] = fZ([bZ[11], bZ[22]]), ZZ[bZ[1]] = fZ([bZ[1], bZ[11]]), ZZ[bZ[11]] = ZZ[bZ[6]] + ZZ[bZ[1]], ZZ[bZ[9]] = ZZ[bZ[11]] - ZZ[bZ[1]], ZZ[bZ[22]] = ZZ[bZ[9]] * bZ[11], ZZ[bZ[23]] = ZZ[bZ[22]] / bZ[11], console.log(QZ(ZZ[bZ[11]])), console.log … [truncated]
-           }();
+           }());
```

#### 2057. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30282-L30283` → after: `L30524-L30525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30524-L30525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L30524-L30525) · [Before (L30282-L30283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L30282-L30283)

```diff
-               for (eZ(ZZ[bZ[4]] = bZ[1], ZZ[bZ[6]] = '7lLcQUsSDAaCI+ZExM$W#*g=Rw&%1[Tn!B3N@~9?|Hv]i0j<GX:4OrF^{q("2m8p/`f,zh_6YV.}Puoy;5tJ)b>kKed', ZZ[bZ[18]] = "" + (ZZ[bZ[0]] || ""), ZZ[bZ[19]] = ZZ[bZ[18]].length, ZZ[bZ[33]] = [], ZZ[bZ[24]] = bZ[0], ZZ[-bZ[29]] = bZ[0], ZZ[bZ … [truncated]
-                 if (ZZ[bZ[26]] = ZZ[bZ[6]].indexOf(ZZ[bZ[18]][ZZ[-bZ[25]]]), ZZ[bZ[26]] !== -bZ[1])
+               for (nk(kk[lk[4]] = lk[1], kk[-lk[25]] = '>HRWGkKtbgT5=.x,4!Q3<CVYEq)`aF_(;|9Xerv*Sz7/0AD#nL~M@ZINjJ{m^$i8+p&B?%]P[h2u"Ol:Uc6owd1f}sy', kk[lk[23]] = "" + (kk[lk[0]] || ""), kk[lk[5]] = kk[lk[23]].length, kk[lk[34]] = [], kk[lk[8]] = lk[0], kk[lk[29]] = lk[0], kk[lk[ … [truncated]
+                 if (kk[lk[26]] = kk[-lk[25]].indexOf(kk[lk[23]][kk[-lk[24]]]), kk[lk[26]] !== -lk[1])
```

#### 2058. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30286` → after: `L30528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L30528) · [Before (L30286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L30286)

```diff
-                     eZ(ZZ[bZ[27]] += ZZ[bZ[26]] * bZ[28], ZZ[bZ[24]] |= ZZ[bZ[27]] << ZZ[-bZ[29]], ZZ[-bZ[29]] += (ZZ[bZ[27]] & bZ[30]) > bZ[31] ? bZ[24] : bZ[32]);
+                     nk(kk[lk[27]] += kk[lk[26]] * lk[28], kk[lk[8]] |= kk[lk[27]] << kk[lk[29]], kk[lk[29]] += (kk[lk[27]] & lk[30]) > lk[31] ? lk[32] : lk[33]);
```

#### 2059. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30288-L30289` → after: `L30530-L30531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30530-L30531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L30530-L30531) · [Before (L30288-L30289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L30288-L30289)

```diff
-                       eZ(ZZ[bZ[33]].push(ZZ[bZ[24]] & bZ[3]), ZZ[bZ[24]] >>= bZ[2], ZZ[-bZ[29]] -= bZ[2])
-                     } while (ZZ[-bZ[29]] > bZ[15]);
+                       nk(kk[lk[34]].push(kk[lk[8]] & lk[3]), kk[lk[8]] >>= lk[2], kk[lk[29]] -= lk[2])
+                     } while (kk[lk[29]] > lk[19]);
```

#### 2060. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30291` → after: `L30533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L30533) · [Before (L30291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L30291)

```diff
-                   } return ZZ[bZ[27]] > -bZ[1] && ZZ[bZ[33]].push((ZZ[bZ[24]] | ZZ[bZ[27]] << ZZ[-bZ[29]]) & bZ[3]), WZ(ZZ[bZ[33]])
+                   } return kk[lk[27]] > -lk[1] && kk[lk[34]].push((kk[lk[8]] | kk[lk[27]] << kk[lk[29]]) & lk[3]), pk(kk[lk[34]])
```

#### 2061. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30294-L30458` → after: `L30536-L30551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30536-L30551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L30536-L30551) · [Before (L30294-L30458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L30294-L30458)

```diff
-             function XZ(ZZ) {
-               return typeof vZ[ZZ] === bZ[5] ? vZ[ZZ] = MZ(uZ[ZZ]) : vZ[ZZ]
-             }
-             const dZ = window[XZ(bZ[34])];
-             window[XZ(bZ[34])] = function() {
-               if ((0, GZ.t)()) {
-                 function ZZ(...ZZ) {
-                   eZ(ZZ[bZ[4]] = bZ[0], ZZ[bZ[42]] = function() {
-                     var ZZ, fZ, QZ = bZ[0];
- 
-                     function aZ(...fZ) {
-                       return fZ[bZ[4]] = bZ[11],
-                         function(...fZ) {
-                           function QZ(...ZZ) {
-                             for (eZ(ZZ[bZ[4]] = bZ[1], ZZ[bZ[1]] = 'Fu1;*{^&QCL4)PfxTk9>2!8rB<#,0]b6.p(W|R3jNc`HSE~G@vt$I/a+y=oYwKs%gV?lUdeXh[:"qD7AJMOz}nZi_m5', ZZ[bZ[11]] = "" + (ZZ[bZ[0]] || ""), ZZ[bZ[42]] = ZZ[bZ[11]].length, ZZ[bZ[9]] = [], ZZ[bZ[47]] = bZ[0], ZZ[bZ[52]] =  … [truncated]
-                               if (ZZ[-bZ[50]] = ZZ[bZ[1]].indexOf(ZZ[bZ[11]][ZZ[bZ[43]]]), ZZ[-bZ[50]] !== -bZ[1])
- ... (149 more removed lines; see GitHub link above)
+             function Zk(...kk) {
+               return kk[lk[4]] = lk[1], typeof Qk[kk[lk[0]]] === lk[9] ? Qk[kk[lk[0]]] = fk(Jk[kk[lk[0]]]) : Qk[kk[lk[0]]]
+             }
+             const ak = window[function(...kk) {
+               return kk[lk[4]] = lk[1], typeof Qk[kk[lk[0]]] === lk[9] ? Qk[kk[lk[0]]] = function(kk) {
+                 var ek, Ck, Xk, Sk, Tk, wk, ik;
+                 for (nk(ek = "" + (kk || ""), Ck = ek.length, Xk = [], Sk = lk[0], Tk = lk[0], wk = -lk[1]), ik = lk[0]; ik < Ck; ik++) {
+                   var Gk = '%oeBnOgAsmUqHdC&<K(9{Pv0XrL+$|:."Tlu_45V,`S@kpajR[#]6y7DJ)^2tQWw}Y=1zh3M/!I?x~bfciF8ZN>;*GE'.indexOf(ek[ik]);
+                   if (Gk !== -lk[1])
+                     if (wk < lk[0]) wk = Gk;
+                     else {
+                       nk(wk += Gk * lk[28], Sk |= wk << Tk, Tk += (wk & lk[30]) > lk[31] ? lk[32] : lk[33]);
+                       do {
+                         nk(Xk.push(Sk & lk[3]), Sk >>= lk[2], Tk -= lk[2])
+                       } while (Tk > lk[19]);
+                       wk = -lk[1]
```

#### 2062. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30462-L30464` → after: `L30554-L30558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30554-L30558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L30554-L30558) · [Before (L30462-L30464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L30462-L30464)

```diff
-                 XZ(96) in LZ && ZZ(), (0, yZ[bZ[43]])()
-               }
-               return dZ(...arguments)
+                 return wk > -lk[1] && Xk.push((Sk | wk << Tk) & lk[3]), pk(Xk)
+               }(Jk[kk[lk[0]]]) : Qk[kk[lk[0]]]
+             }(lk[7])];
+             window[Zk(109)] = function() {
+               return (0, Tk.l)() && (0, ik.g)(), ak(...arguments)
```

#### 2063. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30471` → after: `L30565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L30565) · [Before (L30471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L30471)

```diff
-         }, , , , , , (ZZ, fZ, QZ) => {
+         }, , , , , (kk, ek, Ck) => {
```

#### 2064. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30475-L30476` → after: `L30570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L30570) · [Before (L30475-L30476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L30475-L30476)

```diff
-             f: () => aZ,
-             h: () => sZ
+             g: () => Sk
```

#### 2065. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30479` → after: `L30573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L30573) · [Before (L30479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L30479)

```diff
-             const CZ = ["b", 0, 1, 111, 73, "a", 9, "g", 97, 72, 4, 8, 255, "length", 2, 94, "undefined", void 0, "d", 3, 226, 63, 6, "fromCodePoint", 7, 12, "push", 67, 121, 234, 91, "e", "f", 8191, 88, 13, 14, 187, 47, 90, 185, 219, !1, 209, !0, 239, "h", 146, 5, 21, 151, 60, " … [truncated]
+             const uk = [2, 0, 1, "h", 3, "a", 9, "g", 5, "f", "d", 8, 255, "length", "undefined", void 0, 217, "c", "b", 63, 6, "fromCodePoint", 7, 12, "push", 27, 87, "e", !1, 4, 26, "i", 91, 136, 8191, 88, 13, 14, null, 10, 110, 33554432, 67108864, 238, 239, "v2", !0, 146, 214, … [truncated]
```

#### 2066. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30482-L30484` → after: `L30576-L30578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30576-L30578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L30576-L30578) · [Before (L30482-L30484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L30482-L30484)

```diff
-               return QZ[CZ[13]] = CZ[2], typeof ZZ[QZ[CZ[1]]] === CZ[16] ? ZZ[QZ[CZ[1]]] = function(...ZZ) {
-                 for (hZ(ZZ[CZ[13]] = CZ[2], ZZ[CZ[5]] = 'xNXeDLPbqVgs1GMA.aW6{hw7kY[Or_C<8IQ]F9B}|T?Z,`jv"pJtl!U&@u4~%3R^+*;noK:c>5/2$0yi(=EfSdzH)#m', ZZ[CZ[0]] = "" + (ZZ[CZ[1]] || ""), ZZ[CZ[4]] = ZZ[CZ[0]].length, ZZ[CZ[10]] = [], ZZ[-CZ[8]] = CZ[1], ZZ[CZ[9]] = CZ[1], ZZ[CZ[7 … [truncated]
-                   if (ZZ[CZ[6]] = ZZ[CZ[5]].indexOf(ZZ[CZ[0]][ZZ[-CZ[3]]]), ZZ[CZ[6]] !== -CZ[2])
+               return Ck[uk[13]] = uk[2], typeof kk[Ck[uk[1]]] === uk[14] ? kk[Ck[uk[1]]] = function(...kk) {
+                 for (ck(kk[uk[13]] = uk[2], kk[uk[5]] = 'AvyP8$tV!hdFMS{<9(2s*H"Oz@Dcg0Buo%Iqpx_=+NETW3&Y;`J^GX]}K>[b.Qflei?~a1w,4|#75/jrRn6CLUm:k)Z', kk[uk[0]] = "" + (kk[uk[1]] || ""), kk[uk[4]] = kk[uk[0]].length, kk[uk[10]] = [], kk[uk[8]] = uk[1], kk[uk[9]] = uk[1], kk[uk[7] … [truncated]
+                   if (kk[uk[6]] = kk[uk[5]].indexOf(kk[uk[0]][kk[uk[3]]]), kk[uk[6]] !== -uk[2])
```

#### 2067. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30487` → after: `L30581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L30581) · [Before (L30487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L30487)

```diff
-                       hZ(ZZ[CZ[7]] += ZZ[CZ[6]] * CZ[30], ZZ[-CZ[8]] |= ZZ[CZ[7]] << ZZ[CZ[9]], ZZ[CZ[9]] += (ZZ[CZ[7]] & CZ[33]) > CZ[34] ? CZ[35] : CZ[36]);
+                       ck(kk[uk[7]] += kk[uk[6]] * uk[32], kk[uk[8]] |= kk[uk[7]] << kk[uk[9]], kk[uk[9]] += (kk[uk[7]] & uk[34]) > uk[35] ? uk[36] : uk[37]);
```

#### 2068. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30489-L30490` → after: `L30583-L30584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30583-L30584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L30583-L30584) · [Before (L30489-L30490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L30489-L30490)

```diff
-                         hZ(ZZ[CZ[10]].push(ZZ[-CZ[8]] & CZ[12]), ZZ[-CZ[8]] >>= CZ[11], ZZ[CZ[9]] -= CZ[11])
-                       } while (ZZ[CZ[9]] > CZ[24]);
+                         ck(kk[uk[10]].push(kk[uk[8]] & uk[12]), kk[uk[8]] >>= uk[11], kk[uk[9]] -= uk[11])
+                       } while (kk[uk[9]] > uk[22]);
```

#### 2069. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30492` → after: `L30586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L30586) · [Before (L30492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L30492)

```diff
-                     } return ZZ[CZ[7]] > -CZ[2] && ZZ[CZ[10]].push((ZZ[-CZ[8]] | ZZ[CZ[7]] << ZZ[CZ[9]]) & CZ[12]), vZ(ZZ[CZ[10]])
+                     } return kk[uk[7]] > -uk[2] && kk[uk[10]].push((kk[uk[8]] | kk[uk[7]] << kk[uk[9]]) & uk[12]), Qk(kk[uk[10]])
```

#### 2070. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30497` → after: `L30591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L30591) · [Before (L30497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L30497)

```diff
-               return ZZ[CZ[13]] = CZ[2], typeof pZ !== CZ[16] && pZ ? (new pZ).decode(new yZ(ZZ[CZ[1]])) : typeof rZ !== CZ[16] && rZ ? rZ.from(ZZ[CZ[1]]).toString("utf-8") : IZ(ZZ[CZ[1]])
+               return kk[uk[13]] = uk[2], typeof wk !== uk[14] && wk ? (new wk).decode(new ik(kk[uk[1]])) : typeof Gk !== uk[14] && Gk ? Gk.from(kk[uk[1]]).toString("utf-8") : dk(kk[uk[1]])
```

#### 2071. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30501-L30502` → after: `L30595-L30596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30595-L30596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L30595-L30596) · [Before (L30501-L30502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L30501-L30502)

```diff
-             hZ(ZZ = {}, fZ = ["p`mLK>glZM/(N", "Yc~8(RO]H{XE&B}98VGbp2}G,~G2;GA", "RR^V*S>PpA", 'A8cl+S>WT{=n>>OamR{<]p:lZ{_Q,~@Q/`Rr=&%j%*/nP[hTqj"5XQklT{%(x', "A|Lb~0IvC;+@TD", "`ad<VRl()4}", "Ocl/2Bx", "4c0rXRz4oUvRE=87J`?>>=h].AupJ9wQ|Pt8TvQFPg6g^B:kiMo!s&iNqG9", "WA#UgFuTg*N … [truncated]
-               hZ(ZZ[CZ[13]] = CZ[1], ZZ[CZ[5]] = [function() {
+             ck(kk = {}, ek = ["@.U8+l0q.(1wc_!", "&IbowrNv", "x.0#frCNC]K", "3TP$VpDB<<h904RI|tl|:G{z$s?`Znnc%>v", "1]j5Eqt[1So5v9n+X3Z!", "8?UD9pP@jF*7DnTsW,:]CC3S02,lv;Lc#^rh", "qDIcX62!)[R8e<Ixz#Wd", "/updMJc0+Surrytzf*P$.wYl7i)/I$", "8oaJY`/0@ijvS.]gmg)t%jk&i.{ISLLcoT=gH1pM9> … [truncated]
+               var kk, ek, Ck, Xk = [function() {
```

#### 2072. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30510` → after: `L30604-L30605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30604-L30605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L30604-L30605) · [Before (L30510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L30510)

```diff
-               }], ZZ[CZ[2]] = CZ[17], ZZ[CZ[14]] = []);
+               }];
+               ck(kk = void 0, ek = []);
```

#### 2073. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30512` → after: `L30607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L30607) · [Before (L30512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L30512)

```diff
-                 hZ(ZZ[CZ[2]] = Object, ZZ[CZ[14]][CZ[26]]("".__proto__.constructor.name))
+                 ck(kk = Object, ek[uk[24]]("".__proto__.constructor.name))
```

#### 2074. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30514-L30517` → after: `L30609-L30613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30609-L30613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L30609-L30613) · [Before (L30514-L30517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L30514-L30517)

```diff
-               ZZ: for (ZZ[-CZ[15]] = CZ[1]; ZZ[-CZ[15]] < ZZ[CZ[5]][CZ[13]]; ZZ[-CZ[15]]++) try {
-                 for (ZZ[CZ[2]] = ZZ[CZ[5]][ZZ[-CZ[15]]](), ZZ[CZ[10]] = CZ[1]; ZZ[CZ[10]] < ZZ[CZ[14]][CZ[13]]; ZZ[CZ[10]]++)
-                   if (typeof ZZ[CZ[2]][ZZ[CZ[14]][ZZ[CZ[10]]]] === CZ[16]) continue ZZ;
-                 return ZZ[CZ[2]]
+               kk: for (Ck = uk[1]; Ck < Xk[uk[13]]; Ck++) try {
+                 var Sk;
+                 for (kk = Xk[Ck](), Sk = uk[1]; Sk < ek[uk[13]]; Sk++)
+                   if (typeof kk[ek[Sk]] === uk[14]) continue kk;
+                 return kk
```

#### 2075. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30519-L30521` → after: `L30615-L30617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30615-L30617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L30615-L30617) · [Before (L30519-L30521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L30519-L30521)

```diff
-               return ZZ[CZ[2]] || this
-             }() || {}, pZ = QZ.TextDecoder, yZ = QZ.Uint8Array, rZ = QZ.BI, NZ = QZ.String || String, gZ = QZ.Array || Array, IZ = function(...ZZ) {
-               return hZ(ZZ[CZ[13]] = CZ[1], ZZ[CZ[0]] = new gZ(CZ[79]), ZZ[CZ[2]] = NZ[CZ[23]] || NZ.fromCharCode, ZZ[CZ[18]] = []),
+               return kk || this
+             }() || {}, wk = Ck.TextDecoder, ik = Ck.Uint8Array, Gk = Ck.Sd, Vk = Ck.String || String, Yk = Ck.Array || Array, dk = function(...kk) {
+               return ck(kk[uk[13]] = uk[1], kk[-uk[25]] = new Yk(128), kk[-uk[26]] = Vk[uk[21]] || Vk.fromCharCode, kk[uk[0]] = []),
```

#### 2076. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30523-L30655` → after: `L30619-L30620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30619-L30620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L30619-L30620) · [Before (L30523-L30655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L30523-L30655)

```diff
-                   for (hZ(fZ[CZ[13]] = CZ[2], fZ[CZ[20]] = CZ[17], fZ[CZ[0]] = CZ[17], fZ[CZ[19]] = fZ[CZ[1]][CZ[13]], ZZ[CZ[18]][CZ[13]] = CZ[1]), fZ[CZ[10]] = CZ[1]; fZ[CZ[10]] < fZ[CZ[19]];) hZ(fZ[CZ[0]] = fZ[CZ[1]][fZ[CZ[10]]++], fZ[CZ[0]] <= CZ[77] ? fZ[CZ[20]] = fZ[CZ[0]] : … [truncated]
-                   return ZZ[CZ[18]].join("")
-                 }
-             }()), KZ(101) + "y" in uZ && function(...ZZ) {
-               ZZ[CZ[13]] = CZ[1];
-               const fZ = require("big-integer");
-               hZ(ZZ[CZ[27]] = class {
-                 static randomPrime(ZZ) {
-                   const QZ = fZ.one.shiftLeft(ZZ - CZ[2]),
-                     aZ = fZ.one.shiftLeft(ZZ).prev();
-                   for (; CZ[44];) {
-                     let ZZ = fZ.randBetween(QZ, aZ);
-                     if (ZZ.isProbablePrime(256)) return ZZ
-                   }
-                 }
-                 static generate(...ZZ) {
- ... (117 more removed lines; see GitHub link above)
+                   for (ck(ek[uk[13]] = uk[2], ek[uk[5]] = uk[15], ek[uk[18]] = uk[15], ek[uk[17]] = ek[uk[1]][uk[13]], kk[uk[0]][uk[13]] = uk[1]), ek[uk[16]] = uk[1]; ek[uk[16]] < ek[uk[17]];) ck(ek[uk[18]] = ek[uk[1]][ek[uk[16]]++], ek[uk[18]] <= 127 ? ek[uk[5]] = ek[uk[18]] : e … [truncated]
+                   return kk[uk[0]].join("")
```

#### 2077. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30657` → after: `L30622-L30685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30622-L30685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L30622-L30685) · [Before (L30657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L30657)

```diff
-               }), CZ[44]) {
+             }()), Kk(77) + "X" in Jk && function(...kk) {
+               ck(kk[uk[13]] = uk[1], kk[-uk[30]] = function(ek, Ck, Xk) {
+                 var Sk = {};
+                 return Xk.length !== ek.length + Ck.length ? uk[28] : kk[uk[27]](ek, Ck, Xk, uk[1], uk[1], uk[1], Sk)
+               }, kk[uk[27]] = function(...ek) {
+                 return ck(ek[uk[13]] = uk[22], ek[uk[22]] = uk[28]), ek[uk[8]] >= ek[uk[0]].length ? uk[46] : ek[uk[20]]["" + ek[uk[4]] + ek[uk[29]] + ek[uk[8]]] !== uk[15] ? ek[uk[20]]["" + ek[uk[4]] + ek[uk[29]] + ek[uk[8]]] : (ek[uk[0]][ek[uk[8]]] === ek[uk[1]][ek[uk[4]]] && e … [truncated]
+               }, console.log(kk[-uk[30]]))
+             }();
+             let Pk = uk[45];
+             Xk = (...kk) => (kk[uk[13]] = uk[1], Kk(79) in Jk && function(...kk) {
+               function ek(...kk) {
+                 return kk[uk[13]] = uk[2], kk[uk[1]][uk[2]] * uk[42] + (kk[uk[1]][uk[1]] < uk[1] ? uk[41] | kk[uk[1]][uk[1]] : kk[uk[1]][uk[1]])
+               }
+ 
+               function Ck(kk) {
+                 switch (((kk & uk[41]) !== uk[1]) * uk[2] + (kk < uk[1]) * uk[0]) {
+ ... (48 more added lines; see GitHub link above)
```

#### 2078. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30659-L30661` → after: `L30687-L30689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30687-L30689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L30687-L30689) · [Before (L30659-L30661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L30659-L30661)

```diff
-                 for (hZ(ZZ[CZ[13]] = CZ[2], ZZ[CZ[5]] = 'KZ?GQAyw|R;8e~E0Hg+h"LXY6(B2t@}]vi$D4s1T=`Cnxrd>/ml#Vo!W<%&uf39N{)z:q5S.^[FJ7,*kjMbOpcUPaI_', ZZ[-CZ[62]] = "" + (ZZ[CZ[1]] || ""), ZZ[CZ[52]] = ZZ[-CZ[62]].length, ZZ[CZ[10]] = [], ZZ[CZ[48]] = CZ[1], ZZ[-CZ[64]] = CZ[1],  … [truncated]
-                   if (ZZ[CZ[63]] = ZZ[CZ[5]].indexOf(ZZ[-CZ[62]][ZZ[CZ[11]]]), ZZ[CZ[63]] !== -CZ[2])
-                     if (ZZ[CZ[24]] < CZ[1]) ZZ[CZ[24]] = ZZ[CZ[63]];
+                 for (ck(kk[uk[13]] = uk[2], kk[uk[5]] = 'f*~:o+A^H"X8bSV>)Q_=YzPpyBT.j]l|n4hIMmJi`3?[}WNtuvCDEFw%0sdg($R/a2GLk,c!K7UO6Z{x5&er@;<91#q', kk[-uk[47]] = "" + (kk[uk[1]] || ""), kk[uk[17]] = kk[-uk[47]].length, kk[uk[48]] = [], kk[uk[27]] = uk[1], kk[uk[20]] = uk[1], k … [truncated]
+                   if (kk[uk[31]] = kk[uk[5]].indexOf(kk[-uk[47]][kk[uk[11]]]), kk[uk[31]] !== -uk[2])
+                     if (kk[uk[22]] < uk[1]) kk[uk[22]] = kk[uk[31]];
```

#### 2079. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30663` → after: `L30691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L30691) · [Before (L30663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L30663)

```diff
-                       hZ(ZZ[CZ[24]] += ZZ[CZ[63]] * CZ[30], ZZ[CZ[48]] |= ZZ[CZ[24]] << ZZ[-CZ[64]], ZZ[-CZ[64]] += (ZZ[CZ[24]] & CZ[33]) > CZ[34] ? CZ[35] : CZ[36]);
+                       ck(kk[uk[22]] += kk[uk[31]] * uk[32], kk[uk[27]] |= kk[uk[22]] << kk[uk[20]], kk[uk[20]] += (kk[uk[22]] & uk[34]) > uk[35] ? uk[36] : uk[37]);
```

#### 2080. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30665-L30668` → after: `L30693-L30696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30693-L30696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L30693-L30696) · [Before (L30665-L30668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L30665-L30668)

```diff
-                         hZ(ZZ[CZ[10]].push(ZZ[CZ[48]] & CZ[12]), ZZ[CZ[48]] >>= CZ[11], ZZ[-CZ[64]] -= CZ[11])
-                       } while (ZZ[-CZ[64]] > CZ[24]);
-                       ZZ[CZ[24]] = -CZ[2]
-                     } return ZZ[CZ[24]] > -CZ[2] && ZZ[CZ[10]].push((ZZ[CZ[48]] | ZZ[CZ[24]] << ZZ[-CZ[64]]) & CZ[12]), vZ(ZZ[CZ[10]])
+                         ck(kk[uk[48]].push(kk[uk[27]] & uk[12]), kk[uk[27]] >>= uk[11], kk[uk[20]] -= uk[11])
+                       } while (kk[uk[20]] > uk[22]);
+                       kk[uk[22]] = -uk[2]
+                     } return kk[uk[22]] > -uk[2] && kk[uk[48]].push((kk[uk[27]] | kk[uk[22]] << kk[uk[20]]) & uk[12]), Qk(kk[uk[48]])
```

#### 2081. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30671-L30672` → after: `L30699-L30700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30699-L30700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L30699-L30700) · [Before (L30671-L30672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L30671-L30672)

```diff
-               function nZ(QZ) {
-                 return typeof ZZ[QZ] === CZ[16] ? ZZ[QZ] = oZ(fZ[QZ]) : ZZ[QZ]
+               function yk(...Ck) {
+                 return Ck[uk[13]] = uk[2], typeof kk[Ck[uk[1]]] === uk[14] ? kk[Ck[uk[1]]] = Ak(ek[Ck[uk[1]]]) : kk[Ck[uk[1]]]
```

#### 2082. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30676-L30680` → after: `L30704-L30761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30704-L30761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L30704-L30761) · [Before (L30676-L30680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L30676-L30680)

```diff
-                 function aZ(...QZ) {
-                   return QZ[CZ[13]] = CZ[2], typeof ZZ[QZ[CZ[1]]] === CZ[16] ? ZZ[QZ[CZ[1]]] = function(...ZZ) {
-                     for (hZ(ZZ[CZ[13]] = CZ[2], ZZ[CZ[2]] = '^THsomZaXABCgUSIPW.J,]@tzL1pn($~3q*iYl5O6y9R>/<_[%DExkbFM+rjVN`#wef7!v:;2h4QK?=Gcu{})08d|"&', ZZ[CZ[0]] = "" + (ZZ[CZ[1]] || ""), ZZ[CZ[52]] = ZZ[CZ[0]].length, ZZ[CZ[10]] = [], ZZ[CZ[31]] = CZ[1], ZZ[-CZ[65]] = CZ[1],  … [truncated]
-                       if (ZZ[CZ[6]] = ZZ[CZ[2]].indexOf(ZZ[CZ[0]][ZZ[CZ[11]]]), ZZ[CZ[6]] !== -CZ[2])
-                         if (ZZ[CZ[46]] < CZ[1]) ZZ[CZ[46]] = ZZ[CZ[6]];
+                 ck(kk[uk[13]] = uk[1], kk[uk[0]] = function(...ek) {
+                   return ck(ek[uk[13]] = uk[2], ek[uk[5]] = []), (ek[uk[1]] === uk[2] || ek[uk[1]] >= uk[29]) && kk[uk[2]](ek[uk[5]], [], ek[uk[1]], uk[1]), ek[uk[5]]
+                 }, kk[uk[2]] = function(...ek) {
+                   for (ek[uk[13]] = uk[29], ek[uk[29]] = ek[uk[4]]; ek[uk[29]] < ek[uk[0]]; ek[uk[29]]++) {
+                     if (ek[uk[2]].length !== ek[uk[29]]) return;
+                     for (ek[uk[18]] = uk[1]; ek[uk[18]] < ek[uk[0]]; ek[uk[18]]++) kk[uk[3]](ek[uk[2]], [ek[uk[29]], ek[uk[18]]]) && (ck(ek[uk[2]].push([ek[uk[29]], ek[uk[18]]]), kk[uk[2]](ek[uk[1]], ek[uk[2]], ek[uk[0]], ek[uk[29]] + uk[2])), ek[uk[2]].length === ek[uk[0]] && ek … [truncated]
+                   }
+                 }, kk[-uk[49]] = function(...kk) {
+                   for (ck(kk[uk[13]] = uk[2], kk[uk[2]] = [], kk[uk[0]] = kk[uk[1]].length), kk[uk[4]] = uk[1]; kk[uk[4]] < kk[uk[0]]; kk[uk[4]]++)
+                     for (kk[uk[2]][kk[uk[4]]] = "", kk[uk[10]] = uk[1]; kk[uk[10]] < kk[uk[0]]; kk[uk[10]]++) kk[uk[2]][kk[uk[4]]] += kk[uk[1]][kk[uk[4]]][uk[2]] === kk[uk[10]] ? "Q" : ".";
+                   return kk[uk[2]]
+                 }, kk[uk[3]] = function(kk, ek) {
+                   var Ck, Xk = kk.length;
+                   for (Ck = uk[1]; Ck < Xk; Ck++) {
+                     if (kk[Ck][uk[1]] === ek[uk[1]] || kk[Ck][uk[2]] === ek[uk[2]]) return uk[28];
+                     if (Math.abs((kk[Ck][uk[1]] - ek[uk[1]]) / (kk[Ck][uk[2]] - ek[uk[2]])) === uk[2]) return uk[28]
+ ... (42 more added lines; see GitHub link above)
```

#### 2083. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30682` → after: `L30763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L30763) · [Before (L30682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L30682)

```diff
-                           hZ(ZZ[CZ[46]] += ZZ[CZ[6]] * CZ[30], ZZ[CZ[31]] |= ZZ[CZ[46]] << ZZ[-CZ[65]], ZZ[-CZ[65]] += (ZZ[CZ[46]] & CZ[33]) > CZ[34] ? CZ[35] : CZ[36]);
+                           ck(kk[uk[22]] += kk[uk[60]] * uk[32], kk[uk[8]] |= kk[uk[22]] << kk[uk[9]], kk[uk[9]] += (kk[uk[22]] & uk[34]) > uk[35] ? uk[36] : uk[37]);
```

#### 2084. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30684-L30687` → after: `L30765-L30768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30765-L30768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L30765-L30768) · [Before (L30684-L30687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L30684-L30687)

```diff
-                             hZ(ZZ[CZ[10]].push(ZZ[CZ[31]] & CZ[12]), ZZ[CZ[31]] >>= CZ[11], ZZ[-CZ[65]] -= CZ[11])
-                           } while (ZZ[-CZ[65]] > CZ[24]);
-                           ZZ[CZ[46]] = -CZ[2]
-                         } return ZZ[CZ[46]] > -CZ[2] && ZZ[CZ[10]].push((ZZ[CZ[31]] | ZZ[CZ[46]] << ZZ[-CZ[65]]) & CZ[12]), vZ(ZZ[CZ[10]])
+                             ck(kk[uk[61]].push(kk[uk[8]] & uk[12]), kk[uk[8]] >>= uk[11], kk[uk[9]] -= uk[11])
+                           } while (kk[uk[9]] > uk[22]);
+                           kk[uk[22]] = -uk[2]
+                         } return kk[uk[22]] > -uk[2] && kk[uk[61]].push((kk[uk[8]] | kk[uk[22]] << kk[uk[9]]) & uk[12]), Qk(kk[uk[61]])
```

#### 2085. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30689-L30757` → after: `L30770-L30779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30770-L30779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L30770-L30779) · [Before (L30689-L30757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L30689-L30757)

```diff
-                 }
-                 QZ[CZ[13]] = CZ[1];
-                 const sZ = require("path"),
-                   {
-                     version: GZ
-                   } = require("../../package"),
-                   {
-                     version: pZ
-                   } = require("@redacted/enterprise-plugin/package"),
-                   {
-                     version: yZ
-                   } = require("@redacted/components/package"),
-                   {
-                     sdkVersion: rZ
-                   } = require("@redacted/enterprise-plugin");
-                 require("../utils/isStandaloneExecutable"), require("./resolve-local-redacted-path"), sZ.resolve(__dirname, aZ(118) + aZ(119) + "js")
- ... (53 more removed lines; see GitHub link above)
+                 }(93) in Jk && function(...kk) {
+                   kk[uk[13]] = uk[1]
+                 }(), lk),
+                 [yk(uk[35])]: (...Ck) => {
+                   Ck[uk[13]] = uk[2],
+                     function(Ck) {
+                       return typeof kk[Ck] === uk[14] ? kk[Ck] = function(...kk) {
+                         for (ck(kk[uk[13]] = uk[2], kk[uk[55]] = '<;953bFG!x1HfanmR87lj._[%Oc{^J#woSBi:d]`y@uq+hT)C?AIN,keK0v>}pXM6$/sWL~VU"ztDYZQP(g|E42r=&*', kk[uk[67]] = "" + (kk[uk[1]] || ""), kk[uk[37]] = kk[uk[67]].length, kk[uk[29]] = [], kk[uk[27]] = uk[1], kk[uk[20]] = u … [truncated]
+                           if (kk[uk[68]] = kk[uk[55]].indexOf(kk[uk[67]][kk[uk[3]]]), kk[uk[68]] !== -uk[2])
+                             if (kk[uk[7]] < uk[1]) kk[uk[7]] = kk[uk[68]];
```

#### 2086. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30759` → after: `L30781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L30781) · [Before (L30759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L30759)

```diff
-                               hZ(ZZ[CZ[7]] += ZZ[CZ[6]] * CZ[30], ZZ[CZ[31]] |= ZZ[CZ[7]] << ZZ[CZ[22]], ZZ[CZ[22]] += (ZZ[CZ[7]] & CZ[33]) > CZ[34] ? CZ[35] : CZ[36]);
+                               ck(kk[uk[7]] += kk[uk[68]] * uk[32], kk[uk[27]] |= kk[uk[7]] << kk[uk[20]], kk[uk[20]] += (kk[uk[7]] & uk[34]) > uk[35] ? uk[36] : uk[37]);
```

#### 2087. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30761-L30762` → after: `L30783-L30784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30783-L30784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L30783-L30784) · [Before (L30761-L30762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L30761-L30762)

```diff
-                                 hZ(ZZ[CZ[18]].push(ZZ[CZ[31]] & CZ[12]), ZZ[CZ[31]] >>= CZ[11], ZZ[CZ[22]] -= CZ[11])
-                               } while (ZZ[CZ[22]] > CZ[24]);
+                                 ck(kk[uk[29]].push(kk[uk[27]] & uk[12]), kk[uk[27]] >>= uk[11], kk[uk[20]] -= uk[11])
+                               } while (kk[uk[20]] > uk[22]);
```

#### 2088. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30764-L30834` → after: `L30786-L30796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30786-L30796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L30786-L30796) · [Before (L30764-L30834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L30764-L30834)

```diff
-                             } return ZZ[CZ[7]] > -CZ[2] && ZZ[CZ[18]].push((ZZ[CZ[31]] | ZZ[CZ[7]] << ZZ[CZ[22]]) & CZ[12]), vZ(ZZ[CZ[18]])
-                       }
- 
-                       function sZ(...QZ) {
-                         return QZ[CZ[13]] = CZ[2], typeof ZZ[QZ[CZ[1]]] === CZ[16] ? ZZ[QZ[CZ[1]]] = aZ(fZ[QZ[CZ[1]]]) : ZZ[QZ[CZ[1]]]
-                       }
- 
-                       function GZ(...ZZ) {
-                         ZZ[CZ[13]] = CZ[2];
-                         const fZ = {};
-                         for (let QZ of ZZ[CZ[1]].replace(/[^w]/g, "").toLowerCase()) fZ[QZ] = fZ[QZ] + CZ[2] || CZ[2];
-                         return fZ
-                       }
- 
-                       function pZ(...ZZ) {
-                         ZZ[CZ[13]] = CZ[14];
- ... (55 more removed lines; see GitHub link above)
+                             } return kk[uk[7]] > -uk[2] && kk[uk[29]].push((kk[uk[27]] | kk[uk[7]] << kk[uk[20]]) & uk[12]), Qk(kk[uk[29]])
+                       }(ek[Ck]) : kk[Ck]
+                     }(96) + "2" in Jk && function(...kk) {
+                       ck(kk[uk[13]] = uk[1], kk[uk[5]] = function(...kk) {
+                         if (ck(kk[uk[13]] = uk[2], kk[uk[69]] = kk[uk[1]].length), kk[uk[69]] < uk[0]) return uk[1];
+                         if (ck(kk[uk[0]] = Math.max(...kk[uk[1]]), kk[uk[17]] = Math.min(...kk[uk[1]])), kk[uk[0]] === kk[uk[17]]) return uk[1];
+                         for (ck(kk[uk[10]] = Array(kk[uk[69]] - uk[2]).fill(Number.MAX_SAFE_INTEGER), kk[uk[27]] = Array(kk[uk[69]] - uk[2]).fill(Number.MIN_SAFE_INTEGER), kk[-uk[70]] = Math.ceil((kk[uk[0]] - kk[uk[17]]) / (kk[uk[69]] - uk[2])), kk[uk[7]] = uk[1]), kk[uk[71]] = u … [truncated]
+                         for (ck(kk[uk[6]] = Number.MIN_SAFE_INTEGER, kk[uk[73]] = kk[uk[17]]), kk[uk[72]] = uk[1]; kk[uk[72]] < kk[uk[69]] - uk[2]; kk[uk[72]]++) kk[uk[10]][kk[uk[72]]] === Number.MAX_SAFE_INTEGER && kk[uk[27]][kk[uk[72]]] === Number.MIN_SAFE_INTEGER || ck(kk[uk[6 … [truncated]
+                         return kk[uk[6]] = Math.max(kk[uk[6]], kk[uk[0]] - kk[uk[73]]), kk[uk[6]]
+                       }, console.log(kk[uk[5]]))
+                     }(), Pk === uk[45] && (Pk = "v5"), lk = Ck[uk[1]]
```

#### 2089. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30836` → after: `L30798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L30798) · [Before (L30836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L30836)

```diff
-                 [nZ(CZ[94]) + nZ(CZ[95])]: CZ[44]
+                 [yk(uk[74]) + yk(uk[32])]: uk[46]
```

#### 2090. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30844` → after: `L30806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L30806) · [Before (L30844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L30844)

```diff
-         }, , , , , , (ZZ, fZ, QZ) => {
+         }, , , , , , , (kk, ek, Ck) => {
```

#### 2091. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30847-L30848` → after: `L30809-L30810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30809-L30810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L30809-L30810) · [Before (L30847-L30848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L30847-L30848)

```diff
-             h: () => pZ,
-             k: () => yZ
+             e: () => wk,
+             i: () => ik
```

#### 2092. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30859` → after: `L30821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L30821) · [Before (L30859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L30859)

```diff
-             return null !== QZ ? QZ : Object.values(fZ).includes(ZZ) ? ZZ : (0, aZ.e)(ZZ, !sZ.featureFlags.canSeeRealPlayerNames)
+             return null !== Ck ? Ck : Object.values(ek).includes(kk) ? kk : (0, Xk.e)(kk, !Sk.featureFlags.canSeeRealPlayerNames)
```

#### 2093. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30867` → after: `L30829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L30829) · [Before (L30867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L30867)

```diff
-                 QZ[aZ] = "object" === typeof sZ && null !== sZ && "entityName" in sZ ? pZ(sZ.entityName, fZ) : String(null !== sZ && void 0 !== sZ ? sZ : "")
+                 Ck[Xk] = "object" === typeof Sk && null !== Sk && "entityName" in Sk ? wk(Sk.entityName, ek) : String(null !== Sk && void 0 !== Sk ? Sk : "")
```

#### 2094. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30871` → after: `L30833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L30833) · [Before (L30871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L30871)

```diff
-         }, , (ZZ, fZ, QZ) => {
+         }, , , , , , , (kk, ek, Ck) => {
```

#### 2095. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30877-L30878` → after: `L30840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L30840) · [Before (L30877-L30878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L30877-L30878)

```diff
-             q: () => gZ,
-             u: () => IZ
+             n: () => dk
```

#### 2096. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30880-L30881` → after: `L30842-L30843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30842-L30843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L30842-L30843) · [Before (L30880-L30881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L30880-L30881)

```diff
-           var aZ = QZ(167),
-             sZ = QZ(1546);
+           var Xk = Ck(156),
+             Sk = Ck(1549);
```

#### 2097. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30888` → after: `L30850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L30850) · [Before (L30888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L30888)

```diff
-             return `${(0,aZ.Yb)(aZ.Zc)}${(0,aZ.Yb)(aZ.$c)}${ZZ}`
+             return `${(0,Xk.Ub)(Xk.Uc)}${(0,Xk.Ub)(Xk.Xc)}${kk}`
```

#### 2098. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30897-L30901` → after: `L30859-L30863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30859-L30863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L30859-L30863) · [Before (L30897-L30901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L30897-L30901)

```diff
-               rZ = null === fZ ? GZ : `${GZ}:${fZ}`,
-               NZ = null === fZ ? pZ : `${pZ}:${fZ}`,
-               gZ = (0, sZ.e)(rZ, 0, aZ.Zc.length),
-               IZ = (0, sZ.e)(NZ, 0, aZ.$c.length),
-               CZ = `${aZ.Zc[gZ]}${aZ.$c[IZ]}`;
+               Gk = null === ek ? Tk : `${Tk}:${ek}`,
+               Vk = null === ek ? wk : `${wk}:${ek}`,
+               Yk = (0, Sk.c)(Gk, 0, Xk.Uc.length),
+               dk = (0, Sk.c)(Vk, 0, Xk.Xc.length),
+               uk = `${Xk.Uc[Yk]}${Xk.Xc[dk]}`;
```

#### 2099. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30903` → after: `L30865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L30865) · [Before (L30903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L30903)

```diff
-             return `${CZ}${(0,sZ.e)(`${ZZ}:${fZ}`,0,Math.pow(10,yZ))}`
+             return `${uk}${(0,Sk.c)(`${kk}:${ek}`,0,Math.pow(10,ik))}`
```

#### 2100. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30919-L30922` → after: `L30881-L30884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30881-L30884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L30881-L30884) · [Before (L30919-L30922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L30919-L30922)

```diff
-           aZ.Zc.forEach((ZZ => {
-             if (ZZ.length > 7) throw new Error(`random name adjective ${ZZ} is too long`)
-           })), aZ.$c.forEach((ZZ => {
-             if (ZZ.length > 7) throw new Error(`random name noun ${ZZ} is too long`)
+           Xk.Uc.forEach((kk => {
+             if (kk.length > 7) throw new Error(`random name adjective ${kk} is too long`)
+           })), Xk.Xc.forEach((kk => {
+             if (kk.length > 7) throw new Error(`random name noun ${kk} is too long`)
```

#### 2101. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30924` → after: `L30886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L30886) · [Before (L30924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L30924)

```diff
-         }, , , , (ZZ, fZ, QZ) => {
+         }, , (kk, ek, Ck) => {
```

#### 2102. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30926` → after: `L30888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L30888) · [Before (L30926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L30926)

```diff
-             c: () => qZ
+             d: () => Pk
```

#### 2103. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30928-L30930` → after: `L30890-L30892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30890-L30892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L30890-L30892) · [Before (L30928-L30930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L30928-L30930)

```diff
-           var aZ = QZ(1581),
-             sZ = QZ(74),
-             GZ = QZ(1360),
+           var Xk = Ck(1579),
+             Sk = Ck(62),
+             Tk = Ck(1363),
```

#### 2104. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30932-L30935` → after: `L30894-L30897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30894-L30897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L30894-L30897) · [Before (L30932-L30935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L30932-L30935)

```diff
-             yZ = QZ(1590),
-             rZ = QZ(20),
-             NZ = QZ(1593),
-             gZ = QZ(1595);
+             ik = Ck(1596),
+             Gk = Ck(21),
+             Vk = Ck(1603),
+             Yk = Ck(1606);
```

#### 2105. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30938` → after: `L30900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L30900) · [Before (L30938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L30938)

```diff
-             return Array.from(ZZ.querySelectorAll(gZ.c)).filter((ZZ => ZZ.tabIndex >= 0 && !ZZ.matches(":disabled") && (!("checkVisibility" in ZZ) || ZZ.checkVisibility())))
+             return Array.from(kk.querySelectorAll(Yk.b)).filter((kk => kk.tabIndex >= 0 && !kk.matches(":disabled") && (!("checkVisibility" in kk) || kk.checkVisibility())))
```

#### 2106. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30952-L30953` → after: `L30914-L30915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30914-L30915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L30914-L30915) · [Before (L30952-L30953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L30952-L30953)

```diff
-           var vZ = QZ(1597),
-             uZ = QZ(1395);
+           var Qk = Ck(1609),
+             Jk = Ck(1402);
```

#### 2107. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30974` → after: `L30936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L30936) · [Before (L30974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L30974)

```diff
-             (0, yZ.p)("popup", cZ, oZ ? null : QZ),
+             (0, ik.n)("popup", Rk, Ak ? null : Ck),
```

#### 2108. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31009` → after: `L30971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L30971) · [Before (L31009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L31009)

```diff
-             } = (0, rZ.p)(["isTouchScreen"]), LZ = nZ && SZ;
+             } = (0, Gk.r)(["isTouchScreen"]), Zk = yk && fk;
```

#### 2109. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31014` → after: `L30976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L30976) · [Before (L31014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L31014)

```diff
-               const QZ = (0, NZ.d)((QZ => {
+               const Ck = (0, Vk.e)((Ck => {
```

#### 2110. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31019` → after: `L30981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L30981) · [Before (L31019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L31019)

```diff
-                 if (ZZ.style.top = `${aZ}px`, ZZ.style.height = `${sZ}px`, ZZ.style.paddingBottom = `max(0px, calc(var(--browserNotchBottom) - (100dvh - ${aZ}px - ${sZ}px)))`, sZ !== fZ) {
+                 if (kk.style.top = `${Xk}px`, kk.style.height = `${Sk}px`, kk.style.paddingBottom = `max(0px, calc(var(--browserNotchBottom) - (100dvh - ${Xk}px - ${Sk}px)))`, Sk !== ek) {
```

#### 2111. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31044` → after: `L31007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L31007) · [Before (L31044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L31044)

```diff
-                 children: (0, uZ.jsx)(aZ.d, {
+                 children: (0, Jk.jsx)(Xk.e, {
```

#### 2112. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31051` → after: `L31014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L31014) · [Before (L31051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L31051)

```diff
-                   className: `MiddleScreenPopup AnimFadeInScaleUp SmallTextLight ${qZ}`,
+                   className: `MiddleScreenPopup AnimFadeInScaleUp SmallTextLight ${Pk}`,
```

#### 2113. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31059` → after: `L31022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L31022) · [Before (L31059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L31059)

```diff
-             d: () => CZ
+             e: () => uk
```

#### 2114. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31061` → after: `L31024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L31024) · [Before (L31061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L31061)

```diff
-           var aZ = QZ(1360),
+           var Xk = Ck(1363),
```

#### 2115. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31063` → after: `L31026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L31026) · [Before (L31063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L31063)

```diff
-             GZ = QZ(74),
+             Tk = Ck(62),
```

#### 2116. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31066` → after: `L31029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L31029) · [Before (L31066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L31066)

```diff
-             rZ = QZ(1395);
+             Gk = Ck(1402);
```

#### 2117. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31071` → after: `L31034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L31034) · [Before (L31071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L31071)

```diff
-             QZ || null !== ZZ.currentTarget.querySelector("[data-pressing]") || yZ.e.onPointerDown(ZZ), QZ || 0 !== ZZ.button || "touch" === ZZ.pointerType || (0, pZ.b)(ZZ.currentTarget)
+             Ck || null !== kk.currentTarget.querySelector("[data-pressing]") || ik.e.onPointerDown(kk), Ck || 0 !== kk.button || "touch" === kk.pointerType || (0, wk.d)(kk.currentTarget)
```

#### 2118. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31075` → after: `L31038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L31038) · [Before (L31075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L31075)

```diff
-             " " === ZZ.key && "BUTTON" === ZZ.currentTarget.tagName && (0, pZ.b)(ZZ.currentTarget)
+             " " === kk.key && "BUTTON" === kk.currentTarget.tagName && (0, wk.d)(kk.currentTarget)
```

#### 2119. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31107-L31109` → after: `L31070-L31072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31070-L31072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L31070-L31072) · [Before (L31107-L31109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L31107-L31109)

```diff
-               className: sZ()("Box", `BoxLevel${aZ}`, vZ, {
-                 [`Box-${GZ}`]: 3 === aZ,
-                 [`BoxSurface-${CZ}`]: CZ,
+               className: Sk()("Box", `BoxLevel${Xk}`, Qk, {
+                 [`Box-${Tk}`]: 3 === Xk,
+                 [`BoxSurface-${uk}`]: uk,
```

#### 2120. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31114` → after: `L31077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L31077) · [Before (L31114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L31114)

```diff
-         }, , , (ZZ, fZ, QZ) => {
+         }, , , , , (kk, ek, Ck) => {
```

#### 2121. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31116` → after: `L31079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L31079) · [Before (L31116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L31116)

```diff
-             b: () => yZ,
+             d: () => ik,
```

#### 2122. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31142` → after: `L31105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/main.js#L31105) · [Before (L31142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/main.js#L31142)

```diff
-             b: () => CZ,
+             c: () => uk,
```
