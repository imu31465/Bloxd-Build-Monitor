# Changed — Bundle Modifications Report (Part 072 / 073)

- **Updated at**: `2026-12-01T00:58 JST`
- **Part**: `72 / 73` (**401** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 071](part-071.md) · [Part 073 →](part-073.md)

## `bloxd.io` · `bundles/bloxd.io/main.js` (rsoc6a.fa9d956b → u1vbvt.471173eb · continued)

- **File**: `bundles/bloxd.io/main.js` (1831 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6)

#### 1331. `bundles/bloxd.io/main.js` (Changed code · before: `L23111` → after: `L23985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L23985) · [Before (L23111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L23111)

```diff
-               return null === XX.whamm ? null : `whamm_${btoa(XX.whamm)}_${btoa(XX.type)}`
+               return null === CC.whamm ? null : (0, TC.u)(CC.whamm, CC.type)
```

#### 1332. `bundles/bloxd.io/main.js` (Changed code · before: `L23116` → after: `L23990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L23990) · [Before (L23116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L23116)

```diff
-               VX.k.setItem(this.storageKey, JSON.stringify(XX))
+               ZC.i.setItem(this.storageKey, JSON.stringify(CC))
```

#### 1333. `bundles/bloxd.io/main.js` (Changed code · before: `L23121` → after: `L23995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L23995) · [Before (L23121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L23121)

```diff
-               null !== (null !== (RX = this.cache[CX]) && void 0 !== RX ? RX : null) && (delete this.cache[CX], await this.onCacheUpdated())
+               null !== (null !== (DC = this.cache[lC]) && void 0 !== DC ? DC : null) && (delete this.cache[lC], await this.onCacheUpdated())
```

#### 1334. `bundles/bloxd.io/main.js` (Changed code · before: `L23128` → after: `L24002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L24002) · [Before (L23128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L23128)

```diff
-             const RX = VX.k.getItem("pendingRecentlyPlayedJoin");
+             const DC = ZC.i.getItem("pendingRecentlyPlayedJoin");
```

#### 1335. `bundles/bloxd.io/main.js` (Changed code · before: `L23131-L23132` → after: `L24005-L24006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24005-L24006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L24005-L24006) · [Before (L23131-L23132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L23131-L23132)

```diff
-               fX = [RX[0], RX[1], RX[2], XX ? CX : null, CX];
-             VX.k.setItem("pendingRecentlyPlayedJoin", fX)
+               oC = [DC[0], DC[1], DC[2], CC ? lC : null, lC];
+             ZC.i.setItem("pendingRecentlyPlayedJoin", oC)
```

#### 1336. `bundles/bloxd.io/main.js` (Changed code · before: `L23136` → after: `L24010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L24010) · [Before (L23136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L23136)

```diff
-           }), 6e4), TX.j.subscribe("leaveGame", (() => {
+           }), 6e4), RC.h.subscribe("leaveGame", (() => {
```

#### 1337. `bundles/bloxd.io/main.js` (Changed code · before: `L23140-L23147` → after: `L24014-L24027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24014-L24027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L24014-L24027) · [Before (L23140-L23147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L23140-L23147)

```diff
-             constructor(XX, RX, CX, aX, nX, AX, oX, iX, LX, cX, dX, hX, PX, GX, NX, eX, bX, QX) {
-               let TX = arguments.length > 18 && void 0 !== arguments[18] ? arguments[18] : null;
-               this.type = XX, this.loggedInInfo = RX, this.playerName = CX, this.cosmetics = aX, this.ranks = nX, this.requiresTrafficCode = LX, this.countryCode = NX, this.appTrafficCodeOn = eX, this.ranksMayChange = bX, this.metricsCookies = void 0, this.whamm = void 0, this._s … [truncated]
-                 ...AX
-               }, this._newPlayerDeal = QX, this._gifting = TX, this.whamm = null !== oX && void 0 !== oX ? oX : function(XX) {
-                 var RX;
-                 return XX["3PSIDMC"] ? null === (RX = (0, fX.e)(XX["3PSIDMC"])) || void 0 === RX ? void 0 : RX.x : null
-               }(this.metricsCookies), this._superRankInfo = cX, this._ownedCosmeticPacks = dX, this._dailyDrop = hX, this._availableUserContextTypes = iX, this.personalWorldLobbyName = PX, this.recentlyPlayedGames = GX, this.applyPendingJoin(), this.prefetchTrafficCode("context")
+             constructor(CC, DC, lC, aC, PC, AC, KC, LC, vC, bC, cC, hC, kC, QC, rC, yC, iC, XC, RC) {
+               let EC = arguments.length > 19 && void 0 !== arguments[19] ? arguments[19] : null,
+                 xC = arguments.length > 20 && void 0 !== arguments[20] && arguments[20];
+               if (this.type = CC, this.loggedInInfo = DC, this.playerName = lC, this.cosmetics = aC, this.ranks = PC, this.requiresTrafficCode = vC, this.totalPlayMinutes = rC, this.countryCode = yC, this.appTrafficCodeOn = iC, this.ranksMayChange = XC, this.trafficCodePrefetchDe … [truncated]
+                   ...AC
+                 }, this._newPlayerDeal = RC, this._gifting = EC, this.whamm = null !== KC && void 0 !== KC ? KC : function(CC) {
+                   var DC;
+                   return CC["3PSIDMC"] ? null === (DC = (0, oC.b)(CC["3PSIDMC"])) || void 0 === DC ? void 0 : DC.x : null
+                 }(this.metricsCookies), this._superRankInfo = bC, this._ownedCosmeticPacks = cC, this._dailyDrop = hC, this._availableUserContextTypes = LC, this.personalWorldLobbyName = kC, this.recentlyPlayedGames = QC, this.applyPendingJoin(), this.trafficCodePrefetchDeferred) … [truncated]
+                 const CC = () => {
+                   this.buysTrafficCodeWithAppCheck() || this.prefetchDeferredTrafficCode()
+                 };
+                 YC.d.ready.then(CC).then((() => BD.b)).then(CC)
+               } else this.prefetchTrafficCode("context")
```

#### 1338. `bundles/bloxd.io/main.js` (Changed code · before: `L23168` → after: `L24051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L24051) · [Before (L23168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L23168)

```diff
-               this.recentlyPlayedGames = XX, VX.k.setItem("recentlyPlayedGames", XX), this.publishUpdateIfCurrent()
+               this.recentlyPlayedGames = CC, ZC.i.setItem("recentlyPlayedGames", CC), this.publishUpdateIfCurrent()
```

#### 1339. `bundles/bloxd.io/main.js` (Changed code · before: `L23171` → after: `L24054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L24054) · [Before (L23171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L23171)

```diff
-               lR = [this.playerName, XX, RX, null, Date.now()], VX.k.setItem("pendingRecentlyPlayedJoin", lR), this.setRecentlyPlayedGames(QX(this.recentlyPlayedGames, XX, RX))
+               pD = [this.playerName, CC, DC, null, Date.now()], ZC.i.setItem("pendingRecentlyPlayedJoin", pD), this.setRecentlyPlayedGames(XC(this.recentlyPlayedGames, CC, DC))
```

#### 1340. `bundles/bloxd.io/main.js` (Changed code · before: `L23174` → after: `L24057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L24057) · [Before (L23174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L23174)

```diff
-               const XX = VX.k.getItem("pendingRecentlyPlayedJoin");
+               const CC = ZC.i.getItem("pendingRecentlyPlayedJoin");
```

#### 1341. `bundles/bloxd.io/main.js` (Changed code · before: `L23177` → after: `L24060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L24060) · [Before (L23177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L23177)

```diff
-               Date.now() - (null !== fX && void 0 !== fX ? fX : aX) >= 3e5 || nX()(AX, this.recentlyPlayedGames) ? VX.k.removeItem("pendingRecentlyPlayedJoin") : this.recentlyPlayedGames = AX
+               Date.now() - (null !== oC && void 0 !== oC ? oC : aC) >= 3e5 || PC()(AC, this.recentlyPlayedGames) ? ZC.i.removeItem("pendingRecentlyPlayedJoin") : this.recentlyPlayedGames = AC
```

#### 1342. `bundles/bloxd.io/main.js` (Changed code · before: `L23181` → after: `L24064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L24064) · [Before (L23181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L23181)

```diff
-                 XX === this && TX.j.ed("userContextUpdated", XX)
+                 CC === this && RC.h.zb("userContextUpdated", CC)
```

#### 1343. `bundles/bloxd.io/main.js` (Changed code · before: `L23192` → after: `L24075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L24075) · [Before (L23192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L23192)

```diff
-               return XR.c && this.appTrafficCodeOn && tX.e.supports("appCheck")
+               return pC.d && this.appTrafficCodeOn && YC.d.supports("appCheck")
```

#### 1344. `bundles/bloxd.io/main.js` (Changed code · before: `L23213` → after: `L24096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L24096) · [Before (L23213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L23213)

```diff
-               return null === this.type || this.type === iX.e.ANONYMOUS ? null : this.whamm
+               return null === this.type || this.type === LC.c.ANONYMOUS ? null : this.whamm
```

#### 1345. `bundles/bloxd.io/main.js` (Changed code · before: `L23216` → after: `L24099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L24099) · [Before (L23216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L23216)

```diff
-               return this.isLoggedIn() && (0, LX.b)(this.availableUserContextTypes)
+               return this.isLoggedIn() && (0, vC.c)(this.availableUserContextTypes)
```

#### 1346. `bundles/bloxd.io/main.js` (Changed code · before: `L23265` → after: `L24148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L24148) · [Before (L23265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L23265)

```diff
-               return (0, bX.t)(this.ranks, this.getPlayerName(), dX.b)
+               return (0, iC.u)(this.ranks, this.getPlayerName(), cC.b)
```

#### 1347. `bundles/bloxd.io/main.js` (Changed code · before: `L23273` → after: `L24156-L24164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24156-L24164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L24156-L24164) · [Before (L23273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L23273)

```diff
-               return kX.i.showWidgetPopupWhile(XX), (0, aR.m)(XX), XX
+               return dC.g.showWidgetPopupWhile(CC), (0, oD.p)(CC),
+                 function(CC) {
+                   if (!jD) return;
+                   jD = !1;
+                   const DC = performance.now();
+                   CC.then((() => {
+                     SD(`${RD.ub}:${(0,gC.E)()}`, performance.now() - DC)
+                   }), (() => {}))
+                 }(CC), CC
```

#### 1348. `bundles/bloxd.io/main.js` (Changed code · before: `L23278` → after: `L24169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L24169) · [Before (L23278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L23278)

```diff
-                 (0, hR.g)(XX) && qR.getTrafficCode(this, "refetch").catch((() => {}))
+                 (0, cD.e)(CC) && ND.getTrafficCode(this, "refetch").catch((() => {}))
```

#### 1349. `bundles/bloxd.io/main.js` (Changed code · before: `L23296` → after: `L24190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L24190) · [Before (L23296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L23296)

```diff
-           }, null, [], !1, null, [], null, null, [], hX, !1, !1, null);
+           }, null, [], !1, null, [], null, null, [], 0, hC, !1, !1, null);
```

#### 1350. `bundles/bloxd.io/main.js` (Changed code · before: `L23308-L23309` → after: `L24202-L24203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24202-L24203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L24202-L24203) · [Before (L23308-L23309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L23308-L23309)

```diff
-             mX.i.firebase().then((RX => null === RX || void 0 === RX ? void 0 : RX.signOut(XX))).catch((XX => {
-               console.error("Failed to sign out of Firebase:", XX), (0, TR.KN)(new Error("Failed to sign out of Firebase"), {
+             IC.j.firebase().then((DC => null === DC || void 0 === DC ? void 0 : DC.signOut(CC))).catch((CC => {
+               console.error("Failed to sign out of Firebase:", CC), (0, XD.sr)(new Error("Failed to sign out of Firebase"), {
```

#### 1351. `bundles/bloxd.io/main.js` (Changed code · before: `L23315-L23316` → after: `L24209-L24210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24209-L24210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L24209-L24210) · [Before (L23315-L23316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L23315-L23316)

```diff
-               [iX.e.GOOGLE]: () => {
-                 OR(iX.e.GOOGLE)
+               [LC.c.GOOGLE]: () => {
+                 Al(LC.c.GOOGLE)
```

#### 1352. `bundles/bloxd.io/main.js` (Changed code · before: `L23318` → after: `L24212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L24212) · [Before (L23318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L23318)

```diff
-               [iX.e.DISCORD]: () => {
+               [LC.c.DISCORD]: () => {
```

#### 1353. `bundles/bloxd.io/main.js` (Changed code · before: `L23320` → after: `L24214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L24214) · [Before (L23320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L23320)

```diff
-                 mX.i.discord().then((XX => {
+                 IC.j.discord().then((CC => {
```

#### 1354. `bundles/bloxd.io/main.js` (Changed code · before: `L23324-L23326` → after: `L24218-L24220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24218-L24220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L24218-L24220) · [Before (L23324-L23326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L23324-L23326)

```diff
-               [iX.e.CRAZY_GAMES]: () => {},
-               [iX.e.APPLE]: () => {
-                 OR(iX.e.APPLE)
+               [LC.c.CRAZY_GAMES]: () => {},
+               [LC.c.APPLE]: () => {
+                 Al(LC.c.APPLE)
```

#### 1355. `bundles/bloxd.io/main.js` (Changed code · before: `L23328-L23329` → after: `L24222-L24223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24222-L24223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L24222-L24223) · [Before (L23328-L23329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L23328-L23329)

```diff
-               [iX.e.MICROSOFT]: () => {
-                 OR(iX.e.MICROSOFT)
+               [LC.c.MICROSOFT]: () => {
+                 Al(LC.c.MICROSOFT)
```

#### 1356. `bundles/bloxd.io/main.js` (Changed code · before: `L23331-L23333` → after: `L24225-L24227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24225-L24227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L24225-L24227) · [Before (L23331-L23333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L23331-L23333)

```diff
-               [iX.e.MSN]: () => {},
-               [iX.e.PLAY_GAMES]: () => {
-                 XC().signOut(iX.e.PLAY_GAMES)
+               [LC.c.MSN]: () => {},
+               [LC.c.PLAY_GAMES]: () => {
+                 cl().signOut(LC.c.PLAY_GAMES)
```

#### 1357. `bundles/bloxd.io/main.js` (Changed code · before: `L23335-L23336` → after: `L24229-L24230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24229-L24230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L24229-L24230) · [Before (L23335-L23336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L23335-L23336)

```diff
-               [iX.e.GAME_CENTER]: () => {
-                 XC().signOut(iX.e.GAME_CENTER)
+               [LC.c.GAME_CENTER]: () => {
+                 cl().signOut(LC.c.GAME_CENTER)
```

#### 1358. `bundles/bloxd.io/main.js` (Changed code · before: `L23340-L23344` → after: `L24234-L24238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24234-L24238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L24234-L24238) · [Before (L23340-L23344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L23340-L23344)

```diff
-               [iX.e.GOOGLE]: "/index/google/login",
-               [iX.e.APPLE]: "/index/apple/login",
-               [iX.e.MICROSOFT]: "/index/microsoft/login",
-               [iX.e.GAME_CENTER]: "/index/game-center/login",
-               [iX.e.PLAY_GAMES]: "/index/play-games/login"
+               [LC.c.GOOGLE]: "/index/google/login",
+               [LC.c.APPLE]: "/index/apple/login",
+               [LC.c.MICROSOFT]: "/index/microsoft/login",
+               [LC.c.GAME_CENTER]: "/index/game-center/login",
+               [LC.c.PLAY_GAMES]: "/index/play-games/login"
```

#### 1359. `bundles/bloxd.io/main.js` (Changed code · before: `L23349` → after: `L24243-L24245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24243-L24245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L24243-L24245) · [Before (L23349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L23349)

```diff
-               this.currentUserContextIsSetPromise = void 0, this.onCurrentUserContextIsSet = void 0, this.currentUserContextType = null, this.userContexts = new Map, this.isCurrentUserContextUpdating = !1, this.isMakingCrazyGamesContext = !1, this.hadCrazyGamesUser = !1, this.sho … [truncated]
+               this.currentUserContextIsSetPromise = void 0, this.onCurrentUserContextIsSet = void 0, this.currentUserContextType = null, this.userContexts = new Map, this.isCurrentUserContextUpdating = !1, this.isMakingCrazyGamesContext = !1, this.hadCrazyGamesUser = !1, this.sho … [truncated]
+                 this.onFirstUserContext = CC
+               })), this.pQueue = new SC({
```

#### 1360. `bundles/bloxd.io/main.js` (Changed code · before: `L23357-L23358` → after: `L24253-L24254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24253-L24254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L24253-L24254) · [Before (L23357-L23358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L23357-L23358)

```diff
-                   const CX = null !== (XX = this.userContexts.get(this.currentUserContextType)) && void 0 !== XX ? XX : IR;
-                   (0, uR.h)(null !== (RX = this.userContexts.get(this.currentUserContextType)) && void 0 !== RX ? RX : null), TX.j.ed("userContextUpdated", CX), this.isCurrentUserContextUpdating = !1, this.shouldPublishUpdate = !1, null !== this.currentUserContextType && this.onC … [truncated]
+                   const lC = null !== (CC = this.userContexts.get(this.currentUserContextType)) && void 0 !== CC ? CC : ll;
+                   lC.prefetchDeferredTrafficCode(), (0, xD.o)(null !== (DC = this.userContexts.get(this.currentUserContextType)) && void 0 !== DC ? DC : null), RC.h.zb("userContextUpdated", lC), this.isCurrentUserContextUpdating = !1, this.shouldPublishUpdate = !1, null !== this. … [truncated]
```

#### 1361. `bundles/bloxd.io/main.js` (Changed code · before: `L23368` → after: `L24264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L24264) · [Before (L23368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L23368)

```diff
-                   return null !== (XX = this.userContexts.get(this.currentUserContextType)) && void 0 !== XX ? XX : null
+                   return null !== (CC = this.userContexts.get(this.currentUserContextType)) && void 0 !== CC ? CC : null
```

#### 1362. `bundles/bloxd.io/main.js` (Changed code · before: `L23370` → after: `L24266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L24266) · [Before (L23370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L23370)

```diff
-                 loadGuest: () => this.getOrCreateUserContext(iX.e.ANONYMOUS, mR.LOGIN),
+                 loadGuest: () => this.getOrCreateUserContext(LC.c.ANONYMOUS, fD.LOGIN),
```

#### 1363. `bundles/bloxd.io/main.js` (Changed code · before: `L23375` → after: `L24271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L24271) · [Before (L23375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L23375)

```diff
-                   const fX = await this.getOrCreateUserContext(iX.e.ANONYMOUS, mR.LOGIN);
+                   const oC = await this.getOrCreateUserContext(LC.c.ANONYMOUS, fD.LOGIN);
```

#### 1364. `bundles/bloxd.io/main.js` (Changed code · before: `L23389` → after: `L24285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L24285) · [Before (L23389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L23389)

```diff
-                   this.userContexts.set(XX.type, XX), VX.k.setItem("recentlyPlayedGames", XX.getRecentlyPlayedGames()), this.updateCurrentUserContext(XX.type)
+                   this.userContexts.set(CC.type, CC), this.onFirstUserContext(CC), ZC.i.setItem("recentlyPlayedGames", CC.getRecentlyPlayedGames()), this.updateCurrentUserContext(CC.type)
```

#### 1365. `bundles/bloxd.io/main.js` (Changed code · before: `L23403` → after: `L24299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L24299) · [Before (L23403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L23403)

```diff
-               this.isCurrentUserContextUpdating || (this.isCurrentUserContextUpdating = !0, TX.j.ed("userContextIsUpdating"))
+               this.isCurrentUserContextUpdating || (this.isCurrentUserContextUpdating = !0, RC.h.zb("userContextIsUpdating"))
```

#### 1366. `bundles/bloxd.io/main.js` (Changed code · before: `L23422` → after: `L24318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L24318) · [Before (L23422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L23422)

```diff
-               return await this.synchronize((async () => this.currentUserContextType !== iX.e.ANONYMOUS ? (console.log("CrazyGames login on CrazyGames ignored: the player is", this.currentUserContextType), "done") : this.hadCrazyGamesUser ? (console.log("CrazyGames login on Crazy … [truncated]
+               return await this.synchronize((async () => this.currentUserContextType !== LC.c.ANONYMOUS ? (console.log("CrazyGames login on CrazyGames ignored: the player is", this.currentUserContextType), "ignored") : this.hadCrazyGamesUser ? (console.log("CrazyGames login on Cr … [truncated]
```

#### 1367. `bundles/bloxd.io/main.js` (Changed code · before: `L23428` → after: `L24324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L24324) · [Before (L23428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L23428)

```diff
-                 throw console.error(`Failed to set current user context to ${XX}:`, RX.message), CX !== mR.LINK && IX.f.reloadIfScheduled(), this.currentUserContextType === XX ? this.updateCurrentUserContext(null) : this.updateCurrentUserContext(this.currentUserContextType), RX
+                 throw console.error(`Failed to set current user context to ${CC}:`, DC.message), lC !== fD.LINK && VC.h.reloadIfScheduled(), this.currentUserContextType === CC ? this.updateCurrentUserContext(null) : this.updateCurrentUserContext(this.currentUserContextType), DC
```

#### 1368. `bundles/bloxd.io/main.js` (Changed code · before: `L23449` → after: `L24350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L24350) · [Before (L23449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L23449)

```diff
-                   throw console.error("Failed to get current user context:", XX.message), IX.f.reloadIfScheduled(), this.updateCurrentUserContext(null), XX
+                   throw console.error("Failed to get current user context:", CC.message), VC.h.reloadIfScheduled(), this.updateCurrentUserContext(null), CC
```

#### 1369. `bundles/bloxd.io/main.js` (Changed code · before: `L23471` → after: `L24383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L24383) · [Before (L23471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L23471)

```diff
-               return null !== (CX = this.tryGetUserContext(XX)) && void 0 !== CX ? CX : await this.createUserContext(XX, RX, fX)
+               return null !== (lC = this.tryGetUserContext(CC)) && void 0 !== lC ? lC : await this.createUserContext(CC, DC, oC)
```

#### 1370. `bundles/bloxd.io/main.js` (Changed code · before: `L23475` → after: `L24387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L24387) · [Before (L23475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L23475)

```diff
-               return RX && !((0, cX.c)(XX) ? RX.isPastHardExpiry() : RX.hasExpired()) ? RX : null
+               return DC && !((0, bC.c)(CC) ? DC.isPastHardExpiry() : DC.hasExpired()) ? DC : null
```

#### 1371. `bundles/bloxd.io/main.js` (Changed code · before: `L23479-L23481` → after: `L24391-L24394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24391-L24394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L24391-L24394) · [Before (L23479-L23481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L23479-L23481)

```diff
-                 fX = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-               if (RX === mR.LINK && XX === this.currentUserContextType) throw new Error(`Cannot link to the same user context type: ${XX}`);
-               if ((0, cX.c)(XX)) throw new Error(`${XX} logs in only through GameAccountLogin`);
+                 oC = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
+                 aC = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
+               if (DC === fD.LINK && CC === this.currentUserContextType) throw new Error(`Cannot link to the same user context type: ${CC}`);
+               if ((0, bC.c)(CC)) throw new Error(`${CC} logs in only through GameAccountLogin`);
```

#### 1372. `bundles/bloxd.io/main.js` (Changed code · before: `L23485` → after: `L24398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L24398) · [Before (L23485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L23485)

```diff
-                       return this.getOrCreateUserContext(iX.e.ANONYMOUS, RX);
+                       return this.getOrCreateUserContext(LC.c.ANONYMOUS, DC);
```

#### 1373. `bundles/bloxd.io/main.js` (Changed code · before: `L23490` → after: `L24403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L24403) · [Before (L23490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L23490)

```diff
-                 nX = XX === iX.e.CRAZY_GAMES;
+                 KC = CC === LC.c.CRAZY_GAMES;
```

#### 1374. `bundles/bloxd.io/main.js` (Changed code · before: `L23493-L23497` → after: `L24406-L24410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24406-L24410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L24406-L24410) · [Before (L23493-L23497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L23493-L23497)

```diff
-                   case iX.e.ANONYMOUS:
-                     return await AC(!(0, HX.isDiscordClient)());
-                   case iX.e.GOOGLE:
-                   case iX.e.APPLE:
-                   case iX.e.MICROSOFT: {
+                   case LC.c.ANONYMOUS:
+                     return await Xl(!(0, WC.isDiscordClient)(), aC, pC.d && ND.hadAccountCodeAtBoot);
+                   case LC.c.GOOGLE:
+                   case LC.c.APPLE:
+                   case LC.c.MICROSOFT: {
```

#### 1375. `bundles/bloxd.io/main.js` (Changed code · before: `L23500` → after: `L24413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L24413) · [Before (L23500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L23500)

```diff
-                         const CX = await mX.i.firebase();
+                         const lC = await IC.j.firebase();
```

#### 1376. `bundles/bloxd.io/main.js` (Changed code · before: `L23516` → after: `L24429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L24429) · [Before (L23516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L23516)

```diff
-                           let aX, nX = RX || !(0, UX.isMobileApp)(),
+                           let aC, PC, AC = DC || !(0, fC.isMobileApp)(),
```

#### 1377. `bundles/bloxd.io/main.js` (Changed code · before: `L23518` → after: `L24431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L24431) · [Before (L23518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L23518)

```diff
-                           return fX ? "auth/popup-closed-by-user" === CX.code || "auth/cancelled-popup-request" === CX.code ? (nX = !1, aX = CX.code, AX = "MX") : (aX = (0, eR.F)(CX.code.replace("auth/", "").replaceAll("-", " ")), "auth/popup-blocked" === CX.code && (AX = "popup_ … [truncated]
+                           return oC ? "auth/popup-closed-by-user" === lC.code || "auth/cancelled-popup-request" === lC.code ? (AC = !1, aC = lC.code, KC = "sign_in_closed") : (aC = (0, rD.w)(lC.code.replace("auth/", "").replaceAll("-", " ")), "auth/popup-blocked" === lC.code ? KC … [truncated]
```

#### 1378. `bundles/bloxd.io/main.js` (Changed code · before: `L23521` → after: `L24434-L24435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24434-L24435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L24434-L24435) · [Before (L23521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L23521)

```diff
-                             failure: AX
+                             failure: KC,
+                             providerCode: PC
```

#### 1379. `bundles/bloxd.io/main.js` (Changed code · before: `L23532` → after: `L24446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L24446) · [Before (L23532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L23532)

```diff
-                     return await GC(XX, new yR.c(oX), AX, RX)
+                     return await Sl(CC, new VD.d(KC), AC, DC)
```

#### 1380. `bundles/bloxd.io/main.js` (Changed code · before: `L23534` → after: `L24448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L24448) · [Before (L23534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L23534)

```diff
-                   case iX.e.DISCORD: {
+                   case LC.c.DISCORD: {
```

#### 1381. `bundles/bloxd.io/main.js` (Changed code · before: `L23536` → after: `L24450-L24451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24450-L24451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L24450-L24451) · [Before (L23536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L23536)

```diff
-                     let CX, fX = null;
+                     let lC, oC = null,
+                       aC = !1;
```

#### 1382. `bundles/bloxd.io/main.js` (Changed code · before: `L23539` → after: `L24454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L24454) · [Before (L23539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L23539)

```diff
-                         const RX = await mX.i.discordActivity();
+                         const DC = await IC.j.discordActivity();
```

#### 1383. `bundles/bloxd.io/main.js` (Changed code · before: `L23556` → after: `L24471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L24471) · [Before (L23556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L23556)

```diff
-                           return await zC(`${qX.clientSideServerUrls.indexUrl}/index/discord/log-event`, {
+                           return await el(`${tC.clientSideServerUrls.indexUrl}/index/discord/log-event`, {
```

#### 1384. `bundles/bloxd.io/main.js` (Changed code · before: `L23558` → after: `L24473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L24473) · [Before (L23558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L23558)

```diff
-                             bloxdClientEnvironment: bR.e.clientEnvironment,
+                             bloxdClientEnvironment: yD.c.clientEnvironment,
```

#### 1385. `bundles/bloxd.io/main.js` (Changed code · before: `L23562` → after: `L24477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L24477) · [Before (L23562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L23562)

```diff
-                           }, fX.getMetricsCookies())
+                           }, oC.getMetricsCookies()).catch(ZD.i)
```

#### 1386. `bundles/bloxd.io/main.js` (Changed code · before: `L23569` → after: `L24484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L24484) · [Before (L23569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L23569)

```diff
-                             confirmText: (0, lX.r)(aX),
+                             confirmText: (0, FC.m)(aC),
```

#### 1387. `bundles/bloxd.io/main.js` (Changed code · before: `L23584` → after: `L24499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L24499) · [Before (L23584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L23584)

```diff
-                         const RX = await mX.i.discord(),
+                         const DC = await IC.j.discord(),
```

#### 1388. `bundles/bloxd.io/main.js` (Changed code · before: `L23586-L23587` → after: `L24501-L24511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24501-L24511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L24501-L24511) · [Before (L23586-L23587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L23586-L23587)

```diff
-                           fX = await RX.getCurrentUser(CX);
-                         if (null !== fX) return fX;
+                           oC = await DC.getCurrentUser(lC).catch((CC => {
+                             if ((0, ZD.e)(CC)) throw new wl(LC.c.DISCORD, ZD.d, {
+                               showPopup: !0,
+                               failure: "server"
+                             });
+                             throw CC
+                           }));
+                         if (null !== oC) return {
+                           accessToken: oC.accessToken,
+                           newSession: !1
+                         };
```

#### 1389. `bundles/bloxd.io/main.js` (Changed code · before: `L23594-L23595` → after: `L24518-L24520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24518-L24520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L24518-L24520) · [Before (L23594-L23595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L23594-L23595)

```diff
-                           const XX = (null === AX || void 0 === AX ? void 0 : AX.name) === iC;
-                           throw new dC(iX.e.DISCORD, null !== (nX = null === AX || void 0 === AX ? void 0 : AX.error) && void 0 !== nX ? nX : null === AX || void 0 === AX ? void 0 : AX.message, {
+                           const CC = (null === AC || void 0 === AC ? void 0 : AC.name) === El,
+                             DC = (0, ZD.e)(AC);
+                           throw new wl(LC.c.DISCORD, DC ? ZD.d : null !== (PC = null === AC || void 0 === AC ? void 0 : AC.error) && void 0 !== PC ? PC : null === AC || void 0 === AC ? void 0 : AC.message, {
```

#### 1390. `bundles/bloxd.io/main.js` (Changed code · before: `L23598` → after: `L24523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L24523) · [Before (L23598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L23598)

```diff
-                             failure: XX ? "MX" : "failed"
+                             failure: CC ? "sign_in_closed" : DC ? "server" : "failed"
```

#### 1391. `bundles/bloxd.io/main.js` (Changed code · before: `L23602` → after: `L24527-L24528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24527-L24528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L24527-L24528) · [Before (L23602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L23602)

```diff
-                           accessToken: aX
+                           accessToken: aC,
+                           newSession: !0
```

#### 1392. `bundles/bloxd.io/main.js` (Changed code · before: `L23605` → after: `L24531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L24531) · [Before (L23605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L23605)

```diff
-                       CX = RX.accessToken
+                       lC = DC.accessToken, aC = DC.newSession
```

#### 1393. `bundles/bloxd.io/main.js` (Changed code · before: `L23608-L23609` → after: `L24534-L24535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24534-L24535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L24534-L24535) · [Before (L23608-L23609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L23608-L23609)

```diff
-                     return await async function(XX, RX, CX, fX) {
-                       if (!XX) throw new dC(iX.e.DISCORD, "No Discord token");
+                     return await async function(CC, DC, lC, oC, aC) {
+                       if (!CC) throw new wl(LC.c.DISCORD, "No Discord token");
```

#### 1394. `bundles/bloxd.io/main.js` (Changed code · before: `L23612` → after: `L24538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L24538) · [Before (L23612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L23612)

```diff
-                         aX = (await mX.i.discordActivity()).getInstanceId()
+                         PC = (await IC.j.discordActivity()).getInstanceId()
```

#### 1395. `bundles/bloxd.io/main.js` (Changed code · before: `L23614-L23646` → after: `L24540-L24575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24540-L24575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L24540-L24575) · [Before (L23614-L23646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L23614-L23646)

```diff
-                       const nX = RX.getMetricsCookies(),
-                         {
-                           anonymizedAccountInfo: AX,
-                           name: oX,
-                           cosmetics: LX,
-                           ranks: cX,
-                           availableUserContextTypes: dX,
-                           guilds: PX,
-                           "3PSIDMCPP": GX,
-                           whamm: NX,
-                           error: eX,
-                           superRankInfo: bX,
-                           ranksMayChange: QX,
-                           ownedCosmeticPacks: TX,
-                           dailyDrop: uX,
-                           newPlayerDeal: jX,
- ... (17 more removed lines; see GitHub link above)
+                       const KC = DC.getMetricsCookies();
+                       let vC = !1;
+                       const {
+                         anonymizedAccountInfo: bC,
+                         name: cC,
+                         cosmetics: kC,
+                         ranks: QC,
+                         availableUserContextTypes: rC,
+                         guilds: yC,
+                         "3PSIDMCPP": iC,
+                         whamm: XC,
+                         error: RC,
+                         superRankInfo: EC,
+                         ranksMayChange: xC,
+                         ownedCosmeticPacks: nC,
+                         dailyDrop: wC,
+ ... (20 more added lines; see GitHub link above)
```

#### 1396. `bundles/bloxd.io/main.js` (Changed code · before: `L23651` → after: `L24580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L24580) · [Before (L23651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L23651)

```diff
-                         const RX = await mX.i.discordActivity();
+                         const DC = await IC.j.discordActivity();
```

#### 1397. `bundles/bloxd.io/main.js` (Changed code · before: `L23654-L23655` → after: `L24583-L24584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24583-L24584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L24583-L24584) · [Before (L23654-L23655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L23654-L23655)

```diff
-                         if (CX instanceof Error) throw new dC(iX.e.DISCORD, `Discord authentication failed: ${CX.message}`);
-                         if (!1 === CX) throw new dC(iX.e.DISCORD, "Discord authentication failed for some unknown reason");
+                         if (lC instanceof Error) throw new wl(LC.c.DISCORD, `Discord authentication failed: ${lC.message}`);
+                         if (!1 === lC) throw new wl(LC.c.DISCORD, "Discord authentication failed for some unknown reason");
```

#### 1398. `bundles/bloxd.io/main.js` (Changed code · before: `L23657` → after: `L24586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L24586) · [Before (L23657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L23657)

```diff
-                         null !== fX && DX.d.get().setCurrentLanguage(fX)
+                         null !== oC && OC.e.get().setCurrentLanguage(oC)
```

#### 1399. `bundles/bloxd.io/main.js` (Changed code · before: `L23659-L23661` → after: `L24588-L24590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24588-L24590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L24588-L24590) · [Before (L23659-L23661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L23659-L23661)

```diff
-                       console.log("Successfully logged in with Discord!"), (0, HX.isDiscordClient)() && rX.d.holdWebGpuForAccountLoss(ZX);
-                       return nX["3PSIDMCPP"] = GX, new DR(iX.e.DISCORD, {
-                         authProvider: iX.i.DISCORD,
+                       console.log("Successfully logged in with Discord!"), (0, WC.isDiscordClient)() && NC.e.holdWebGpuForAccountLoss(ZC);
+                       return KC["3PSIDMCPP"] = iC, new Dl(LC.c.DISCORD, {
+                         authProvider: LC.f.DISCORD,
```

#### 1400. `bundles/bloxd.io/main.js` (Changed code · before: `L23663-L23664` → after: `L24592-L24593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24592-L24593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L24592-L24593) · [Before (L23663-L23664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L23663-L23664)

```diff
-                       }, oX, LX, cX, nX, NX, dX, !(0, HX.isDiscordClient)(), bX, null !== TX && void 0 !== TX ? TX : [], null !== uX && void 0 !== uX ? uX : null, null !== zX && void 0 !== zX ? zX : null, null !== WX && void 0 !== WX ? WX : [], null !== JX && void 0 !== JX ? JX : … [truncated]
-                     }(CX, nX, fX, RX)
+                       }, cC, kC, QC, KC, XC, rC, !(0, WC.isDiscordClient)(), EC, null !== nC && void 0 !== nC ? nC : [], null !== wC && void 0 !== wC ? wC : null, null !== SC && void 0 !== SC ? SC : null, null !== BC && void 0 !== BC ? BC : [], null !== sC && void 0 !== sC ? sC : … [truncated]
+                     }(lC, KC, oC, DC, aC)
```

#### 1401. `bundles/bloxd.io/main.js` (Changed code · before: `L23666-L23669` → after: `L24595-L24598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24595-L24598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L24595-L24598) · [Before (L23666-L23669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L23666-L23669)

```diff
-                   case iX.e.CRAZY_GAMES: {
-                     const XX = await mX.i.crazyGames();
-                     if (null === XX) throw Error("CrazyGames SDK is not available.");
-                     const [CX, nX] = await Promise.all([NC((() => {
+                   case LC.c.CRAZY_GAMES: {
+                     const CC = await IC.j.crazyGames();
+                     if (null === CC) throw (0, UD.m)();
+                     const [lC, aC] = await Promise.all([Bl(CC, (() => {
```

#### 1402. `bundles/bloxd.io/main.js` (Changed code · before: `L23672-L23673` → after: `L24601-L24602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24601-L24602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L24601-L24602) · [Before (L23672-L23673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L23672-L23673)

```diff
-                       if (!XX) throw new dC(iX.e.CRAZY_GAMES, "No CrazyGames token");
-                       return await bC(iX.e.CRAZY_GAMES, "/index/crazy-games/context", {
+                       if (!CC) throw new wl(LC.c.CRAZY_GAMES, "No CrazyGames token");
+                       return await Zl(LC.c.CRAZY_GAMES, "/index/crazy-games/context", {
```

#### 1403. `bundles/bloxd.io/main.js` (Changed code · before: `L23676` → after: `L24605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L24605) · [Before (L23676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L23676)

```diff
-                     }(CX, nX), oX = AX.includes(iX.e.ANONYMOUS), LX = nX.availableUserContextTypes.includes(iX.e.CRAZY_GAMES), cX = fX ? null === (0, OX.c)() : OX.f;
+                     }(lC, aC), KC = AC.includes(LC.c.ANONYMOUS), vC = aC.availableUserContextTypes.includes(LC.c.CRAZY_GAMES), bC = oC ? null === (0, GC.b)() : GC.c;
```

#### 1404. `bundles/bloxd.io/main.js` (Changed code · before: `L23678-L23679` → after: `L24607-L24608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24607-L24608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L24607-L24608) · [Before (L23678-L23679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L23678-L23679)

```diff
-                     if (cX ? (console.log("CrazyGames user type: first time"), dX = !0) : oX || LX ? (console.log("CrazyGames user type: automatic tie required"), dX = !0) : (console.log("CrazyGames user type: account not yet tied and requires prompt"), dX = await XX.doesUserWant … [truncated]
-                       failure: "MX"
+                     if (bC ? (console.log("CrazyGames user type: first time"), cC = !0) : KC || vC ? (console.log("CrazyGames user type: automatic tie required"), cC = !0) : (console.log("CrazyGames user type: account not yet tied and requires prompt"), cC = await CC.doesUserWant … [truncated]
+                       failure: "sign_in_closed"
```

#### 1405. `bundles/bloxd.io/main.js` (Changed code · before: `L23683-L23684` → after: `L24612-L24613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24612-L24613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L24612-L24613) · [Before (L23683-L23684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L23683-L23684)

```diff
-                       if (!XX) throw new dC(iX.e.CRAZY_GAMES, "No CrazyGames token");
-                       return await QC(iX.e.CRAZY_GAMES, "/index/crazy-games/login", {
+                       if (!CC) throw new wl(LC.c.CRAZY_GAMES, "No CrazyGames token");
+                       return await Ul(LC.c.CRAZY_GAMES, "/index/crazy-games/login", {
```

#### 1406. `bundles/bloxd.io/main.js` (Changed code · before: `L23691` → after: `L24620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L24620) · [Before (L23691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L23691)

```diff
-                   case iX.e.MSN: {
+                   case LC.c.MSN: {
```

#### 1407. `bundles/bloxd.io/main.js` (Changed code · before: `L23695-L23696` → after: `L24624-L24625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24624-L24625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L24624-L24625) · [Before (L23695-L23696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L23695-L23696)

```diff
-                     }, AX = (await bC(iX.e.MSN, "/index/msn/context", nX, fX)).includes(iX.e.ANONYMOUS);
-                     return await QC(iX.e.MSN, "/index/msn/login", {
+                     }, AC = (await Zl(LC.c.MSN, "/index/msn/context", aC, oC)).includes(LC.c.ANONYMOUS);
+                     return await Ul(LC.c.MSN, "/index/msn/login", {
```

#### 1408. `bundles/bloxd.io/main.js` (Changed code · before: `L23698` → after: `L24627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L24627) · [Before (L23698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L23698)

```diff
-                       preferMsnName: OX.f && !AX,
+                       preferMsnName: GC.c && !AC,
```

#### 1409. `bundles/bloxd.io/main.js` (Changed code · before: `L23703` → after: `L24632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L24632) · [Before (L23703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L23703)

```diff
-                     throw new Error(`Unknown user context type: ${XX}`)
+                     throw new Error(`Unknown user context type: ${CC}`)
```

#### 1410. `bundles/bloxd.io/main.js` (Changed code · before: `L23707-L23708` → after: `L24636-L24637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24636-L24637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L24636-L24637) · [Before (L23707-L23708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L23707-L23708)

```diff
-               })).then((RX => (this.userContexts.set(XX, RX), VX.k.setItem("recentlyPlayedGames", RX.getRecentlyPlayedGames()), RX))).catch((RX => {
-                 throw this.userContexts.delete(XX), new Error(`Failed to create ${XX} user context: ${RX.message}`, {
+               })).then((DC => (this.userContexts.set(CC, DC), ZC.i.setItem("recentlyPlayedGames", DC.getRecentlyPlayedGames()), this.onFirstUserContext(DC), DC))).catch((DC => {
+                 throw this.userContexts.delete(CC), new Error(`Failed to create ${CC} user context: ${DC.message}`, {
```

#### 1411. `bundles/bloxd.io/main.js` (Changed code · before: `L23716-L23717` → after: `L24645-L24648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24645-L24648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L24645-L24648) · [Before (L23716-L23717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L23716-L23717)

```diff
-             return tR ??= new xR((XX => rR.runLoginJob(XX)), tX.e, jR.b), tR
-           }! function() {
+             return vl ??= new OD((CC => bl.runLoginJob(CC)), YC.d, BD.b), vl
+           }
+           const hl = "mobileIos" === WC.siteUsed;
+           ! function() {
```

#### 1412. `bundles/bloxd.io/main.js` (Changed code · before: `L23719-L23720` → after: `L24650-L24651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24650-L24651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L24650-L24651) · [Before (L23719-L23720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L23719-L23720)

```diff
-             const XX = TX.j.subscribe("userContextUpdated", (RX => {
-               null !== RX.type && (TX.j.unsubscribe(XX), console.log(`Boot login: ${RX.type}, set ${Math.round(performance.now())} ms after page start`))
+             const CC = RC.h.subscribe("userContextUpdated", (DC => {
+               null !== DC.type && (RC.h.unsubscribe(CC), console.log(`Boot login: ${DC.type}, set ${Math.round(performance.now())} ms after page start`))
```

#### 1413. `bundles/bloxd.io/main.js` (Changed code · before: `L23724-L23726` → after: `L24655-L24657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24655-L24657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L24655-L24657) · [Before (L23724-L23726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L23724-L23726)

```diff
-             ! function(XX) {
-               if (null !== EX || XX || (0, UX.isMobileApp)() || (0, HX.isDiscordClient)() || !yX()) return;
-               const RX = (0, sX.g)((0, sX.j)());
+             (function(CC) {
+               if (null !== zC || CC || (0, fC.isMobileApp)() || (0, WC.isDiscordClient)() || !(0, TC.o)()) return;
+               const DC = (0, mC.d)((0, mC.g)());
```

#### 1414. `bundles/bloxd.io/main.js` (Changed code · before: `L23732-L23733` → after: `L24663-L24665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24663-L24665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L24663-L24665) · [Before (L23732-L23733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L23732-L23733)

```diff
-                   token: kX.i.turnstileLoadedPromise.then((() => kX.i.getTurnstileToken(RX, "boot", CX.signal))).then((XX => (fX.issuedAt = Date.now(), XX))),
-                   issuedAt: null
+                   token: dC.g.whenTurnstileLoaded().then((() => dC.g.getTurnstileToken(DC, "boot", lC.signal))).then((CC => (oC.issuedAt = Date.now(), CC))),
+                   issuedAt: null,
+                   timedOut: !1
```

#### 1415. `bundles/bloxd.io/main.js` (Changed code · before: `L23735-L23736` → after: `L24667-L24674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24667-L24674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L24667-L24674) · [Before (L23735-L23736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L23735-L23736)

```diff
-               fX.token.catch((() => {})), (0, gX.g)("a"), EX = fX
-             }(qR.hadFreshCodeAtBoot);
+               oC.token.catch((CC => {
+                 oC.timedOut = (0, dC.c)(CC)
+               })), (0, gC.j)("a"), zC = oC
+             })(ND.hadFreshCodeAtBoot), hl && queueMicrotask((() => {
+               bl.loadGuestAtBootStart().catch((CC => {
+                 console.error("Failed to load the guest user context at boot:", CC)
+               }))
+             }));
```

#### 1416. `bundles/bloxd.io/main.js` (Changed code · before: `L23738-L23742` → after: `L24676-L24680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24676-L24680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L24676-L24680) · [Before (L23738-L23742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L23738-L23742)

```diff
-               AX = await mX.i.firebase();
-             null !== (null !== (XX = await (null === AX || void 0 === AX ? void 0 : AX.getCurrentUser(iX.e.GOOGLE))) && void 0 !== XX ? XX : null) && nX.push(iX.e.GOOGLE);
-             null !== (null !== (RX = await (null === AX || void 0 === AX ? void 0 : AX.getCurrentUser(iX.e.APPLE))) && void 0 !== RX ? RX : null) && nX.push(iX.e.APPLE);
-             null !== (null !== (CX = await (null === AX || void 0 === AX ? void 0 : AX.getCurrentUser(iX.e.MICROSOFT))) && void 0 !== CX ? CX : null) && nX.push(iX.e.MICROSOFT);
-             const oX = await mX.i.crazyGames();
+               AC = await IC.j.firebase();
+             null !== (null !== (CC = await (null === AC || void 0 === AC ? void 0 : AC.getCurrentUser(LC.c.GOOGLE))) && void 0 !== CC ? CC : null) && PC.push(LC.c.GOOGLE);
+             null !== (null !== (DC = await (null === AC || void 0 === AC ? void 0 : AC.getCurrentUser(LC.c.APPLE))) && void 0 !== DC ? DC : null) && PC.push(LC.c.APPLE);
+             null !== (null !== (lC = await (null === AC || void 0 === AC ? void 0 : AC.getCurrentUser(LC.c.MICROSOFT))) && void 0 !== lC ? lC : null) && PC.push(LC.c.MICROSOFT);
+             const KC = await IC.j.crazyGames();
```

#### 1417. `bundles/bloxd.io/main.js` (Changed code · before: `L23744-L23747` → after: `L24682-L24685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24682-L24685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L24682-L24685) · [Before (L23744-L23747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L23744-L23747)

```diff
-             null !== (null !== (fX = await (null === oX || void 0 === oX ? void 0 : oX.getCurrentUser().catch((XX => (console.error("Failed to get the current CrazyGames user:", XX), null))))) && void 0 !== fX ? fX : null) && nX.push(iX.e.CRAZY_GAMES);
-             const LX = await mX.i.discordActivity();
-             if (null !== LX) nX.push(iX.e.DISCORD), rR.getCurrentUserContext().then((XX => {
-               if (XX.type !== iX.e.DISCORD) throw new Error(`Current user context is ${XX.type} not ${iX.e.DISCORD} in the Discord client`)
+             null !== (null !== (oC = await (null === KC || void 0 === KC ? void 0 : KC.getCurrentUser().catch((CC => (console.error("Failed to get the current CrazyGames user:", CC), null))))) && void 0 !== oC ? oC : null) && PC.push(LC.c.CRAZY_GAMES);
+             const vC = await IC.j.discordActivity();
+             if (null !== vC) PC.push(LC.c.DISCORD), bl.getCurrentUserContext().then((CC => {
+               if (CC.type !== LC.c.DISCORD) throw new Error(`Current user context is ${CC.type} not ${LC.c.DISCORD} in the Discord client`)
```

#### 1418. `bundles/bloxd.io/main.js` (Changed code · before: `L23749` → after: `L24687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L24687) · [Before (L23749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L23749)

```diff
-               XX && TX.j.ed("discordContextUpdated", XX)
+               CC && RC.h.zb("discordContextUpdated", CC)
```

#### 1419. `bundles/bloxd.io/main.js` (Changed code · before: `L23754` → after: `L24692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L24692) · [Before (L23754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L23754)

```diff
-               (await mX.i.discord()).hasCurrentUser() && nX.push(iX.e.DISCORD)
+               (await IC.j.discord()).hasCurrentUser() && PC.push(LC.c.DISCORD)
```

#### 1420. `bundles/bloxd.io/main.js` (Changed code · before: `L23756-L23757` → after: `L24694-L24696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24694-L24696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L24694-L24696) · [Before (L23756-L23757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L23756-L23757)

```diff
-             const cX = await mX.i.msn();
-             null !== (null !== (aX = await (null === cX || void 0 === cX ? void 0 : cX.getSignedInUser())) && void 0 !== aX ? aX : null) && nX.push(iX.e.MSN);
+             const bC = await IC.j.msn();
+             null !== (null !== (aC = await (null === bC || void 0 === bC ? void 0 : bC.getSignedInUser())) && void 0 !== aC ? aC : null) && PC.push(LC.c.MSN);
+             hl && (0 === PC.length && await YC.d.ready, iD.b.markHomepageLoadEnd());
```

#### 1421. `bundles/bloxd.io/main.js` (Changed code · before: `L23763` → after: `L24702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L24702) · [Before (L23763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L23763)

```diff
-               console.error(`Failed to set initial user context to ${iX}:`, dX)
+               console.error(`Failed to set initial user context to ${LC}:`, cC)
```

#### 1422. `bundles/bloxd.io/main.js` (Changed code · before: `L23769` → after: `L24708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L24708) · [Before (L23769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L23769)

```diff
-           const CC = TX.j.eT("bloxdRequiresUpdate", (() => {
+           const Ql = RC.h.yR("bloxdRequiresUpdate", (() => {
```

#### 1423. `bundles/bloxd.io/main.js` (Changed code · before: `L23777` → after: `L24716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L24716) · [Before (L23777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L23777)

```diff
-             TX.j.eT("updateBloxd", (() => {
+             RC.h.yR("updateBloxd", (() => {
```

#### 1424. `bundles/bloxd.io/main.js` (Changed code · before: `L23784` → after: `L24723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L24723) · [Before (L23784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L23784)

```diff
-               [AX.L]: HX.subsiteUsed
+               [AC.H]: WC.subsiteUsed
```

#### 1425. `bundles/bloxd.io/main.js` (Changed code · before: `L23790-L23791` → after: `L24731-L24732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24731-L24732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L24731-L24732) · [Before (L23790-L23791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L23790-L23791)

```diff
-                 const CX = VX.c.getItem(XX);
-                 return (0, VX.r)(CX) ? CX : RX[XX.replaceAll("_", "").replace("Secure-", "")]
+                 const DC = ZC.e.getItem(CC);
+                 return (0, ZC.p)(DC) ? DC : aC[CC.replaceAll("_", "").replace("Secure-", "")]
```

#### 1426. `bundles/bloxd.io/main.js` (Changed code · before: `L23798` → after: `L24739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L24739) · [Before (L23798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L23798)

```diff
-                 "3PSIDMC": (0, sX.j)(),
+                 "3PSIDMC": (0, mC.g)(),
```

#### 1427. `bundles/bloxd.io/main.js` (Changed code · before: `L23802-L23804` → after: `L24743-L24745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24743-L24745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L24743-L24745) · [Before (L23802-L23804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L23802-L23804)

```diff
-             aX["3PSIDMCSP"] === RX["3PSIDMCSP"] && (aX["3PSIDMCSP"] = (0, fX.i)((0, vX.h)(oX.c))), (0, OX.p)(aX["3PSIDMC"]), QR.c.markHomepageLoadEnd(), RC && (await aC, RC = !1), TX.j.unsubscribe(CC);
-             const nX = await zC(`${qX.clientSideServerUrls.indexUrl}/index/metrics/cookies`, {}, {
-                 retries: 3
+             AC["3PSIDMCSP"] === aC["3PSIDMCSP"] && (AC["3PSIDMCSP"] = (0, oC.e)((0, eC.k)(KC.c))), (0, GC.i)(AC["3PSIDMC"]), DC || iD.b.markHomepageLoadEnd(), kl && (await yl, kl = !1), RC.h.unsubscribe(Ql);
+             const vC = await el(`${tC.clientSideServerUrls.indexUrl}/index/metrics/cookies`, {}, {
+                 retries: DC ? 0 : 3
```

#### 1428. `bundles/bloxd.io/main.js` (Changed code · before: `L23824` → after: `L24766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L24766) · [Before (L23824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L23824)

```diff
-             return aX["3PSIDMCPP"] = PX, new DR(iX.e.ANONYMOUS, null, AX, LX, cX, aX, null, dX, XX, GX, null !== NX && void 0 !== NX ? NX : [], null !== eX && void 0 !== eX ? eX : null, null !== uX && void 0 !== uX ? uX : null, null !== jX && void 0 !== jX ? jX : [], null !== SX  … [truncated]
+             return AC["3PSIDMCPP"] = rC, new Dl(LC.c.ANONYMOUS, null, bC, cC, kC, AC, null, QC, CC, yC, null !== iC && void 0 !== iC ? iC : [], null !== XC && void 0 !== XC ? XC : null, null !== nC && void 0 !== nC ? nC : null, null !== wC && void 0 !== wC ? wC : [], null !== uC  … [truncated]
```

#### 1429. `bundles/bloxd.io/main.js` (Changed code · before: `L23828` → after: `L24770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L24770) · [Before (L23828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L23828)

```diff
-             (0, sX.d)() === XX && (0, OX.m)()
+             (0, mC.b)() === CC && (0, GC.g)()
```

#### 1430. `bundles/bloxd.io/main.js` (Changed code · before: `L23839` → after: `L24781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L24781) · [Before (L23839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L23839)

```diff
-           class dC extends zR.d {
+           class wl extends UD.b {
```

#### 1431. `bundles/bloxd.io/main.js` (Changed code · before: `L23843` → after: `L24785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L24785) · [Before (L23843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L23843)

```diff
-               fX.forceSignOut && gR[XX](), fX.showPopup && 0 === LC && hC(XX, RX), super(`Failed to log in with ${XX}: ${RX}`, null !== (CX = fX.failure) && void 0 !== CX ? CX : "failed", RX)
+               oC.forceSignOut && Kl[CC](), oC.showPopup && 0 === xl && ul(CC, DC), super(`Failed to log in with ${CC}: ${DC}`, null !== (lC = oC.failure) && void 0 !== lC ? lC : "failed", DC, oC.providerCode)
```

#### 1432. `bundles/bloxd.io/main.js` (Changed code · before: `L23848` → after: `L24790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L24790) · [Before (L23848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L23848)

```diff
-             const CX = iX.i[XX];
+             const lC = LC.f[CC];
```

#### 1433. `bundles/bloxd.io/main.js` (Changed code · before: `L23867` → after: `L24809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L24809) · [Before (L23867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L23867)

```diff
-             const oX = await zC(`${qX.clientSideServerUrls.indexUrl}${ER[XX]}`, (async () => ({
+             const KC = await el(`${tC.clientSideServerUrls.indexUrl}${Ll[CC]}`, (async () => ({
```

#### 1434. `bundles/bloxd.io/main.js` (Changed code · before: `L23869` → after: `L24811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L24811) · [Before (L23869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L23869)

```diff
-                 throw AX = new(BX().AbortError)(XX instanceof Error ? XX : String(XX)), AX
+                 throw AC = new(sC().AbortError)(CC instanceof Error ? CC : String(CC)), AC
```

#### 1435. `bundles/bloxd.io/main.js` (Changed code · before: `L23876` → after: `L24818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L24818) · [Before (L23876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L23876)

```diff
-                 if (XX === iX.e.GAME_CENTER && (0, SR.l)(RX)) throw RX
+                 if (CC === LC.c.GAME_CENTER && (0, sD.n)(DC)) throw DC
```

#### 1436. `bundles/bloxd.io/main.js` (Changed code · before: `L23881-L23882` → after: `L24823-L24824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24823-L24824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L24823-L24824) · [Before (L23881-L23882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L23881-L23882)

```diff
-               return console.error(`Bad response from the server when trying to login with ${XX} Firebase:`, RX), {
-                 error: (0, SR.r)(RX, `An error occurred on ${XX} login! Please report on discord what steps you took to get this error message.`)
+               return console.error(`Bad response from the server when trying to login with ${CC} Firebase:`, DC), {
+                 error: (0, sD.r)(DC, `An error occurred on ${CC} login! Please report on discord what steps you took to get this error message.`)
```

#### 1437. `bundles/bloxd.io/main.js` (Changed code · before: `L23885` → after: `L24827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L24827) · [Before (L23885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L23885)

```diff
-             if (oX.error && nX) throw new SR.e(`The index server refused the ${XX} credential: ${oX.error}`);
+             if (KC.error && PC) throw new sD.e(`The index server refused the ${CC} credential: ${KC.error}`);
```

#### 1438. `bundles/bloxd.io/main.js` (Changed code · before: `L23914` → after: `L24857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L24857) · [Before (L23914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L23914)

```diff
-             console.log(`Successfully logged in with ${XX}:`, RX.accountId);
+             console.log(`Successfully logged in with ${CC}:`, DC.accountId);
```

#### 1439. `bundles/bloxd.io/main.js` (Changed code · before: `L23917` → after: `L24860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L24860) · [Before (L23917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L23917)

```diff
-               authProvider: iX.i[XX],
+               authProvider: LC.f[CC],
```

#### 1440. `bundles/bloxd.io/main.js` (Changed code · before: `L23919` → after: `L24862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L24862) · [Before (L23919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L23919)

```diff
-             }, AX, oX, PX, WX, dX, LX, !0, GX, null !== eX && void 0 !== eX ? eX : [], null !== bX && void 0 !== bX ? bX : null, null !== uX && void 0 !== uX ? uX : null, null !== jX && void 0 !== jX ? jX : [], null !== SX && void 0 !== SX ? SX : hX, !0 === zX, !0 === NX, null != … [truncated]
+             }, AC, KC, kC, jC, cC, vC, !0, QC, null !== yC && void 0 !== yC ? yC : [], null !== iC && void 0 !== iC ? iC : null, null !== EC && void 0 !== EC ? EC : null, null !== xC && void 0 !== xC ? xC : [], null !== nC && void 0 !== nC ? nC : 0, null !== wC && void 0 !== wC ? … [truncated]
```

#### 1441. `bundles/bloxd.io/main.js` (Changed code · before: `L23921-L23932` → after: `L24864-L24893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24864-L24893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L24864-L24893) · [Before (L23921-L23932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L23921-L23932)

```diff
-           async function NC(XX) {
-             const RX = await mX.i.crazyGames();
-             if (null === RX) throw Error("CrazyGames SDK is not available.");
-             let CX = await RX.getCurrentUser();
-             if (null === CX) try {
-               CX = await RX.signInWithPopup()
-             } catch (fX) {
-               const XX = (0, zR.h)(fX);
-               throw new dC(iX.e.CRAZY_GAMES, null !== XX ? fX.message : "Unknown error. Please report on Discord what steps you took to get this error message.", {
-                 forceSignOut: !0,
-                 showPopup: null === XX,
-                 failure: null !== XX && void 0 !== XX ? XX : "failed"
+           async function Bl(CC, DC) {
+             const lC = (CC, DC) => {
+                 var lC;
+                 return new UD.b(String(null !== (lC = null === DC || void 0 === DC ? void 0 : DC.message) && void 0 !== lC ? lC : DC), "failed", void 0, (0, UD.i)(CC, DC), {
+                   cause: DC
+                 })
+               },
+               oC = null !== await CC.getCurrentUser().catch((CC => {
+                 throw lC("user", CC)
+               })) ? "token" : await async function(CC) {
+                 try {
+                   return null !== await CC.signInWithPopup() ? "token" : "no_user"
+                 } catch (DC) {
+                   if ((0, UD.n)(DC)) return console.log("CrazyGames says the player is logged in already: asking for their token"), "already";
+                   const CC = (0, UD.x)(DC);
+                   throw new wl(LC.c.CRAZY_GAMES, null !== CC ? DC.message : "Unknown error. Please report on Discord what steps you took to get this error message.", {
+ ... (14 more added lines; see GitHub link above)
```

#### 1442. `bundles/bloxd.io/main.js` (Changed code · before: `L23934-L23935` → after: `L24895-L24896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24895-L24896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L24895-L24896) · [Before (L23934-L23935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L23934-L23935)

```diff
-             }
-             return null !== CX && XX(), await RX.getCurrentUserToken()
+             });
+             return "already" === oC && DC(), aC
```

#### 1443. `bundles/bloxd.io/main.js` (Changed code · before: `L23938` → after: `L24899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L24899) · [Before (L23938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L23938)

```diff
-             const RX = await mX.i.msn();
+             const DC = await IC.j.msn();
```

#### 1444. `bundles/bloxd.io/main.js` (Changed code · before: `L23942` → after: `L24903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L24903) · [Before (L23942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L23942)

```diff
-             if (!XX) throw new dC(iX.e.MSN, "Not signed in to MSN Play");
+             if (!CC) throw new wl(LC.c.MSN, "Not signed in to MSN Play");
```

#### 1445. `bundles/bloxd.io/main.js` (Changed code · before: `L23948` → after: `L24909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L24909) · [Before (L23948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L23948)

```diff
-               throw new dC(iX.e.MSN, XX ? "MSN Play couldn't sign you in. Please try again later." : String(null !== (fX = null === aX || void 0 === aX ? void 0 : aX.message) && void 0 !== fX ? fX : aX), {
+               throw new wl(LC.c.MSN, CC ? "MSN Play couldn't sign you in. Please try again later." : String(null !== (oC = null === aC || void 0 === aC ? void 0 : aC.message) && void 0 !== oC ? oC : aC), {
```

#### 1446. `bundles/bloxd.io/main.js` (Changed code · before: `L23950` → after: `L24911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L24911) · [Before (L23950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L23950)

```diff
-                 failure: void 0 === (null === aX || void 0 === aX ? void 0 : aX.code) ? "MX" : "failed"
+                 failure: void 0 === (null === aC || void 0 === aC ? void 0 : aC.code) ? "sign_in_closed" : "failed"
```

#### 1447. `bundles/bloxd.io/main.js` (Changed code · before: `L23955` → after: `L24916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L24916) · [Before (L23955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L23955)

```diff
-             const aX = iX.i[XX],
+             const aC = LC.f[CC],
```

#### 1448. `bundles/bloxd.io/main.js` (Changed code · before: `L23960` → after: `L24921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L24921) · [Before (L23960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L23960)

```diff
-               } = await zC(`${qX.clientSideServerUrls.indexUrl}${RX}`, CX, {
+               } = await el(`${tC.clientSideServerUrls.indexUrl}${DC}`, lC, {
```

#### 1449. `bundles/bloxd.io/main.js` (Changed code · before: `L23962-L23963` → after: `L24923-L24924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24923-L24924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L24923-L24924) · [Before (L23962-L23963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L23962-L23963)

```diff
-               }, nX).catch((XX => (console.error(`Bad response from the server when trying to get ${aX} context:`, XX), {
-                 error: `An error occurred when logging in with ${aX}! Please report on discord what steps you took to get this error message.`
+               }, PC).catch((CC => (console.error(`Bad response from the server when trying to get ${aC} context:`, CC), {
+                 error: `An error occurred when logging in with ${aC}! Please report on discord what steps you took to get this error message.`
```

#### 1450. `bundles/bloxd.io/main.js` (Changed code · before: `L23972` → after: `L24933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L24933) · [Before (L23972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L23972)

```diff
-             const nX = iX.i[XX],
+             const PC = LC.f[CC],
```

#### 1451. `bundles/bloxd.io/main.js` (Changed code · before: `L23993` → after: `L24955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L24955) · [Before (L23993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L23993)

```diff
-               } = await zC(`${qX.clientSideServerUrls.indexUrl}${RX}`, CX, {
+               } = await el(`${tC.clientSideServerUrls.indexUrl}${DC}`, lC, {
```

#### 1452. `bundles/bloxd.io/main.js` (Changed code · before: `L23995-L23996` → after: `L24957-L24958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24957-L24958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L24957-L24958) · [Before (L23995-L23996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L23995-L23996)

```diff
-               }, AX, nC()).catch((XX => (console.error(`Bad response from the server when trying to login with ${nX}:`, XX), {
-                 error: (0, SR.r)(XX, `An error occurred when logging in with ${nX}! Please report on discord what steps you took to get this error message.`)
+               }, AC, il()).catch((CC => (console.error(`Bad response from the server when trying to login with ${PC}:`, CC), {
+                 error: (0, sD.r)(CC, `An error occurred when logging in with ${PC}! Please report on discord what steps you took to get this error message.`)
```

#### 1453. `bundles/bloxd.io/main.js` (Changed code · before: `L24003` → after: `L24965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L24965) · [Before (L24003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L24003)

```diff
-             return console.log(`Successfully logged in with ${nX}!`), void 0 !== ZX && rX.d.holdWebGpuForAccountLoss(ZX), AX["3PSIDMCPP"] = GX, new DR(XX, {
+             return console.log(`Successfully logged in with ${PC}!`), void 0 !== SC && NC.e.holdWebGpuForAccountLoss(SC), AC["3PSIDMCPP"] = QC, new Dl(CC, {
```

#### 1454. `bundles/bloxd.io/main.js` (Changed code · before: `L24006` → after: `L24968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L24968) · [Before (L24006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L24006)

```diff
-             }, LX, cX, dX, AX, NX, PX, !0, bX, null !== TX && void 0 !== TX ? TX : [], null !== uX && void 0 !== uX ? uX : null, null !== zX && void 0 !== zX ? zX : null, null !== WX && void 0 !== WX ? WX : [], null !== JX && void 0 !== JX ? JX : hX, !1, !0 === QX, null !== jX && … [truncated]
+             }, vC, bC, cC, AC, rC, kC, !0, iC, null !== RC && void 0 !== RC ? RC : [], null !== EC && void 0 !== EC ? EC : null, null !== wC && void 0 !== wC ? wC : null, null !== uC && void 0 !== uC ? uC : [], null !== jC && void 0 !== jC ? jC : 0, null !== BC && void 0 !== BC ? … [truncated]
```

#### 1455. `bundles/bloxd.io/main.js` (Changed code · before: `L24011-L24012` → after: `L24973-L24974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24973-L24974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L24973-L24974) · [Before (L24011-L24012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L24011-L24012)

```diff
-             rR.setCurrentUserContext(iX.e.ANONYMOUS, XX, mR.LOGIN).catch((XX => {
-               console.error("Failed to set current user context to anonymous:", XX.message), IX.f.isReloading || TX.j.ed("unrecoverableError", "Can't connect to Bloxd!\n\nThis might be the server restarting.\n\nIf this happens repeatedly, please report on Discord what steps you t … [truncated]
+             bl.setCurrentUserContext(LC.c.ANONYMOUS, CC, fD.LOGIN).catch((CC => {
+               console.error("Failed to set current user context to anonymous:", CC.message), VC.h.isReloading || RC.h.zb("unrecoverableError", "Can't connect to Bloxd!\n\nThis might be the server restarting.\n\nIf this happens repeatedly, please report on Discord what steps you t … [truncated]
```

#### 1456. `bundles/bloxd.io/main.js` (Changed code · before: `L24037` → after: `L24999-L25000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24999-L25000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L24999-L25000) · [Before (L24037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L24037)

```diff
-             const dX = new NR.d,
+             const cC = !KC,
+               hC = new QD.b,
```

#### 1457. `bundles/bloxd.io/main.js` (Changed code · before: `L24050` → after: `L25013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L25013) · [Before (L24050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L24050)

```diff
-                 if (aX === jC.json) hX = async () => (0, GR.i)(XX, await LX(), iX, fX);
+                 if (aC === Ml.json) kC = async () => (0, kD.h)(CC, await vC(), LC, oC);
```

#### 1458. `bundles/bloxd.io/main.js` (Changed code · before: `L24054-L24055` → after: `L25017-L25018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25017-L25018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L25017-L25018) · [Before (L24054-L24055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L24054-L24055)

```diff
-                   } = await CX.e(164).then((() => CX(7654))), fX = RX(await LX()).toString("base64");
-                   hX = () => (0, GR.e)(XX, fX, iX)
+                   } = await lC.e(160).then((() => lC(7918))), oC = DC(await vC()).toString("base64");
+                   kC = () => (0, kD.d)(CC, oC, LC)
```

#### 1459. `bundles/bloxd.io/main.js` (Changed code · before: `L24062` → after: `L25025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L25025) · [Before (L24062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L24062)

```diff
-                 if (401 === PX.status) cX = !0;
+                 if (401 === QC.status && cC) bC = !0, KC = null;
```

#### 1460. `bundles/bloxd.io/main.js` (Changed code · before: `L24065-L24066` → after: `L25028-L25029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25028-L25029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L25028-L25029) · [Before (L24065-L24066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L24065-L24066)

```diff
-                     IX.f.schedule();
-                     const XX = (0, wX.z)(DX.d.get().getCurrentLanguageCode(), "general:updatedReloading");
+                     VC.h.schedule();
+                     const CC = (0, HC.A)(OC.e.get().getCurrentLanguageCode(), "general:updatedReloading");
```

#### 1461. `bundles/bloxd.io/main.js` (Changed code · before: `L24072` → after: `L25035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L25035) · [Before (L24072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L24072)

```diff
-                     return new AX.e(PX.status, PX.status.toString(), null !== (GX = XX.errorMessageForUser) && void 0 !== GX ? GX : null, null !== (NX = XX.errorMessageTranslationParams) && void 0 !== NX ? NX : null, XX)
+                     return new AC.e(QC.status, QC.status.toString(), null !== (rC = CC.errorMessageForUser) && void 0 !== rC ? rC : null, null !== (yC = CC.errorMessageTranslationParams) && void 0 !== yC ? yC : null, CC)
```

#### 1462. `bundles/bloxd.io/main.js` (Changed code · before: `L24075` → after: `L25038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L25038) · [Before (L24075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L24075)

```diff
-                 throw new AX.e(PX.status, `${PX.status} ${new URL(XX,location.href).pathname}`, null, null, null, (0, NR.g)(PX))
+                 throw new AC.e(QC.status, `${QC.status} ${new URL(CC,location.href).pathname}`, null, null, null, (0, QD.c)(QC))
```

#### 1463. `bundles/bloxd.io/main.js` (Changed code · before: `L24095` → after: `L25058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L25058) · [Before (L24095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L24095)

```diff
-         }, , XX => {
+         }, , , , CC => {
```

#### 1464. `bundles/bloxd.io/main.js` (Changed code · before: `L24121` → after: `L25084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L25084) · [Before (L24121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L24121)

```diff
-         }, , , , , , XX => {
+         }, , , , , , , CC => {
```

#### 1465. `bundles/bloxd.io/main.js` (Changed code · before: `L24128` → after: `L25091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L25091) · [Before (L24128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L24128)

```diff
-             this.zd = XX, this.context = RX, this.once = CX || !1
+             this.oc = CC, this.context = DC, this.once = lC || !1
```

#### 1466. `bundles/bloxd.io/main.js` (Changed code · before: `L24134-L24135` → after: `L25097-L25098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25097-L25098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L25097-L25098) · [Before (L24134-L24135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L24134-L24135)

```diff
-               iX = CX ? CX + RX : RX;
-             return XX._events[iX] ? XX._events[iX].zd ? XX._events[iX] = [XX._events[iX], oX] : XX._events[iX].push(oX) : (XX._events[iX] = oX, XX._eventsCount++), XX
+               LC = lC ? lC + DC : DC;
+             return CC._events[LC] ? CC._events[LC].oc ? CC._events[LC] = [CC._events[LC], KC] : CC._events[LC].push(KC) : (CC._events[LC] = KC, CC._eventsCount++), CC
```

#### 1467. `bundles/bloxd.io/main.js` (Changed code · before: `L24139` → after: `L25102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L25102) · [Before (L24139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L24139)

```diff
-             0 === --XX._eventsCount ? XX._events = new fX : delete XX._events[RX]
+             0 === --CC._eventsCount ? CC._events = new oC : delete CC._events[DC]
```

#### 1468. `bundles/bloxd.io/main.js` (Changed code · before: `L24151` → after: `L25114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L25114) · [Before (L24151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L24151)

```diff
-             var RX = CX ? CX + XX : XX,
+             var DC = lC ? lC + CC : CC,
```

#### 1469. `bundles/bloxd.io/main.js` (Changed code · before: `L24154-L24155` → after: `L25117-L25118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25117-L25118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L25117-L25118) · [Before (L24154-L24155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L24154-L24155)

```diff
-             if (fX.zd) return [fX.zd];
-             for (var aX = 0, nX = fX.length, AX = new Array(nX); aX < nX; aX++) AX[aX] = fX[aX].zd;
+             if (oC.oc) return [oC.oc];
+             for (var aC = 0, PC = oC.length, AC = new Array(PC); aC < PC; aC++) AC[aC] = oC[aC].oc;
```

#### 1470. `bundles/bloxd.io/main.js` (Changed code · before: `L24158` → after: `L25121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L25121) · [Before (L24158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L24158)

```diff
-             var RX = CX ? CX + XX : XX,
+             var DC = lC ? lC + CC : CC,
```

#### 1471. `bundles/bloxd.io/main.js` (Changed code · before: `L24160` → after: `L25123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L25123) · [Before (L24160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L24160)

```diff
-             return fX ? fX.zd ? 1 : fX.length : 0
+             return oC ? oC.oc ? 1 : oC.length : 0
```

#### 1472. `bundles/bloxd.io/main.js` (Changed code · before: `L24162` → after: `L25125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L25125) · [Before (L24162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L24162)

```diff
-             var oX = CX ? CX + XX : XX;
+             var KC = lC ? lC + CC : CC;
```

#### 1473. `bundles/bloxd.io/main.js` (Changed code · before: `L24166-L24167` → after: `L25129-L25130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25129-L25130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L25129-L25130) · [Before (L24166-L24167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L24166-L24167)

```diff
-             if (cX.zd) {
-               switch (cX.once && this.removeListener(XX, cX.zd, void 0, !0), dX) {
+             if (bC.oc) {
+               switch (bC.once && this.removeListener(CC, bC.oc, void 0, !0), cC) {
```

#### 1474. `bundles/bloxd.io/main.js` (Changed code · before: `L24169` → after: `L25132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L25132) · [Before (L24169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L24169)

```diff
-                   return cX.zd.call(cX.context), !0;
+                   return bC.oc.call(bC.context), !0;
```

#### 1475. `bundles/bloxd.io/main.js` (Changed code · before: `L24171` → after: `L25134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L25134) · [Before (L24171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L24171)

```diff
-                   return cX.zd.call(cX.context, RX), !0;
+                   return bC.oc.call(bC.context, DC), !0;
```

#### 1476. `bundles/bloxd.io/main.js` (Changed code · before: `L24173` → after: `L25136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L25136) · [Before (L24173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L24173)

```diff
-                   return cX.zd.call(cX.context, RX, fX), !0;
+                   return bC.oc.call(bC.context, DC, oC), !0;
```

#### 1477. `bundles/bloxd.io/main.js` (Changed code · before: `L24175` → after: `L25138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L25138) · [Before (L24175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L24175)

```diff
-                   return cX.zd.call(cX.context, RX, fX, aX), !0;
+                   return bC.oc.call(bC.context, DC, oC, aC), !0;
```

#### 1478. `bundles/bloxd.io/main.js` (Changed code · before: `L24177` → after: `L25140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L25140) · [Before (L24177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L24177)

```diff
-                   return cX.zd.call(cX.context, RX, fX, aX, nX), !0;
+                   return bC.oc.call(bC.context, DC, oC, aC, PC), !0;
```

#### 1479. `bundles/bloxd.io/main.js` (Changed code · before: `L24179` → after: `L25142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L25142) · [Before (L24179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L24179)

```diff
-                   return cX.zd.call(cX.context, RX, fX, aX, nX, AX), !0
+                   return bC.oc.call(bC.context, DC, oC, aC, PC, AC), !0
```

#### 1480. `bundles/bloxd.io/main.js` (Changed code · before: `L24182` → after: `L25145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L25145) · [Before (L24182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L24182)

```diff
-               cX.zd.apply(cX.context, iX)
+               bC.oc.apply(bC.context, LC)
```

#### 1481. `bundles/bloxd.io/main.js` (Changed code · before: `L24185` → after: `L25148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L25148) · [Before (L24185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L24185)

```diff
-               for (LX = 0; LX < PX; LX++) switch (cX[LX].once && this.removeListener(XX, cX[LX].zd, void 0, !0), dX) {
+               for (vC = 0; vC < kC; vC++) switch (bC[vC].once && this.removeListener(CC, bC[vC].oc, void 0, !0), cC) {
```

#### 1482. `bundles/bloxd.io/main.js` (Changed code · before: `L24187` → after: `L25150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L25150) · [Before (L24187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L24187)

```diff
-                   cX[LX].zd.call(cX[LX].context);
+                   bC[vC].oc.call(bC[vC].context);
```

#### 1483. `bundles/bloxd.io/main.js` (Changed code · before: `L24190` → after: `L25153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L25153) · [Before (L24190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L24190)

```diff
-                   cX[LX].zd.call(cX[LX].context, RX);
+                   bC[vC].oc.call(bC[vC].context, DC);
```

#### 1484. `bundles/bloxd.io/main.js` (Changed code · before: `L24193` → after: `L25156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L25156) · [Before (L24193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L24193)

```diff
-                   cX[LX].zd.call(cX[LX].context, RX, fX);
+                   bC[vC].oc.call(bC[vC].context, DC, oC);
```

#### 1485. `bundles/bloxd.io/main.js` (Changed code · before: `L24196` → after: `L25159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L25159) · [Before (L24196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L24196)

```diff
-                   cX[LX].zd.call(cX[LX].context, RX, fX, aX);
+                   bC[vC].oc.call(bC[vC].context, DC, oC, aC);
```

#### 1486. `bundles/bloxd.io/main.js` (Changed code · before: `L24201` → after: `L25164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L25164) · [Before (L24201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L24201)

```diff
-                   cX[LX].zd.apply(cX[LX].context, iX)
+                   bC[vC].oc.apply(bC[vC].context, LC)
```

#### 1487. `bundles/bloxd.io/main.js` (Changed code · before: `L24210` → after: `L25173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L25173) · [Before (L24210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L24210)

```diff
-             var nX = CX ? CX + XX : XX;
+             var PC = lC ? lC + CC : CC;
```

#### 1488. `bundles/bloxd.io/main.js` (Changed code · before: `L24214` → after: `L25177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L25177) · [Before (L24214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L24214)

```diff
-             if (oX.zd) oX.zd !== RX || aX && !oX.once || fX && oX.context !== fX || AX(this, nX);
+             if (KC.oc) KC.oc !== DC || aC && !KC.once || oC && KC.context !== oC || AC(this, PC);
```

#### 1489. `bundles/bloxd.io/main.js` (Changed code · before: `L24216-L24217` → after: `L25179-L25180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25179-L25180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L25179-L25180) · [Before (L24216-L24217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L24216-L24217)

```diff
-               for (var iX = 0, LX = [], cX = oX.length; iX < cX; iX++)(oX[iX].zd !== RX || aX && !oX[iX].once || fX && oX[iX].context !== fX) && LX.push(oX[iX]);
-               LX.length ? this._events[nX] = 1 === LX.length ? LX[0] : LX : AX(this, nX)
+               for (var LC = 0, vC = [], bC = KC.length; LC < bC; LC++)(KC[LC].oc !== DC || aC && !KC[LC].once || oC && KC[LC].context !== oC) && vC.push(KC[LC]);
+               vC.length ? this._events[PC] = 1 === vC.length ? vC[0] : vC : AC(this, PC)
```

#### 1490. `bundles/bloxd.io/main.js` (Changed code · before: `L24220` → after: `L25183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L25183) · [Before (L24220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L24220)

```diff
-           }, oX.prototype.qT = function(XX) {
+           }, KC.prototype.Gy = function(CC) {
```

#### 1491. `bundles/bloxd.io/main.js` (Changed code · before: `L24222` → after: `L25185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L25185) · [Before (L24222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L24222)

```diff
-             return XX ? (RX = CX ? CX + XX : XX, this._events[RX] && AX(this, RX)) : (this._events = new fX, this._eventsCount = 0), this
+             return CC ? (DC = lC ? lC + CC : CC, this._events[DC] && AC(this, DC)) : (this._events = new oC, this._eventsCount = 0), this
```

#### 1492. `bundles/bloxd.io/main.js` (Changed code · before: `L24224-L24225` → after: `L25187-L25188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25187-L25188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L25187-L25188) · [Before (L24224-L24225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L24224-L24225)

```diff
-         }, , , , , , , , , (XX, RX, CX) => {
-           const fX = CX(1242),
+         }, , , (CC, DC, lC) => {
+           const oC = lC(1260),
```

#### 1493. `bundles/bloxd.io/main.js` (Changed code · before: `L24245` → after: `L25208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L25208) · [Before (L24245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L24245)

```diff
-                 if (!(LX instanceof Error)) return void AX(new TypeError(`Non-error was thrown: "${LX}". You should only throw errors.`));
+                 if (!(vC instanceof Error)) return void AC(new TypeError(`Non-error was thrown: "${vC}". You should only throw errors.`));
```

#### 1494. `bundles/bloxd.io/main.js` (Changed code · before: `L24266-L24268` → after: `L25229-L25231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25229-L25231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L25229-L25231) · [Before (L24266-L24268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L24266-L24268)

```diff
-           XX.exports = CX(1244)
-         }, , (XX, RX, CX) => {
-           var fX = CX(1249);
+           CC.exports = lC(1263)
+         }, , , (CC, DC, lC) => {
+           var oC = lC(1271);
```

#### 1495. `bundles/bloxd.io/main.js` (Changed code · before: `L24313` → after: `L25276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L25276) · [Before (L24313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L24313)

```diff
-         }, , , , , XX => {
+         }, , , , , , , , CC => {
```

#### 1496. `bundles/bloxd.io/main.js` (Changed code · before: `L24363` → after: `L25326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L25326) · [Before (L24363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L24363)

```diff
-         }, , , , , (XX, RX, CX) => {
+         }, , , , , , , (CC, DC, lC) => {
```

#### 1497. `bundles/bloxd.io/main.js` (Changed code · before: `L24367` → after: `L25330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L25330) · [Before (L24367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L24367)

```diff
-           var fX = CX(34);
+           var oC = lC(46);
```

#### 1498. `bundles/bloxd.io/main.js` (Changed code · before: `L24380` → after: `L25343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L25343) · [Before (L24380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L24380)

```diff
-                 AX - oX >= 1e3 && (oX = AX, iX = 0), (iX < 2 || 32 * (nX === CX.length && (RX(CX), nX = 0), CX[nX++] / 2 ** 32) * (iX / 2) ** 2 < 1) && ((0, fX.p)() && (aX = "2 "), iX += XX() - AX)
+                 AC - KC >= 1e3 && (KC = AC, LC = 0), (LC < 2 || 32 * (PC === lC.length && (DC(lC), PC = 0), lC[PC++] / 2 ** 32) * (LC / 2) ** 2 < 1) && ((0, oC.o)() && (aC = "2 "), LC += CC() - AC)
```

#### 1499. `bundles/bloxd.io/main.js` (Changed code · before: `L24385` → after: `L25348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L25348) · [Before (L24385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L24385)

```diff
-         }, , , , , , (XX, RX, CX) => {
+         }, , , , , (CC, DC, lC) => {
```

#### 1500. `bundles/bloxd.io/main.js` (Changed code · before: `L24389-L24390` → after: `L25352-L25353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25352-L25353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L25352-L25353) · [Before (L24389-L24390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L24389-L24390)

```diff
-           var fX = CX(104),
-             aX = CX(1262);
+           var oC = lC(125),
+             aC = lC(1290);
```

#### 1501. `bundles/bloxd.io/main.js` (Changed code · before: `L24412` → after: `L25375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L25375) · [Before (L24412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L24412)

```diff
-                   of XX.reverse()) CX.insertBefore(RX, null !== fX && fX.parentNode === CX ? fX : null);
+                   of CC.reverse()) lC.insertBefore(DC, null !== oC && oC.parentNode === lC ? oC : null);
```

#### 1502. `bundles/bloxd.io/main.js` (Changed code · before: `L24423` → after: `L25386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L25386) · [Before (L24423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L24423)

```diff
-             const CX = null !== (XX = (new Error).stack) && void 0 !== XX ? XX : "";
+             const lC = null !== (CC = (new Error).stack) && void 0 !== CC ? CC : "";
```

#### 1503. `bundles/bloxd.io/main.js` (Changed code · before: `L24499` → after: `L25462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L25462) · [Before (L24499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L24499)

```diff
-                   }), 0)))), eX.call(this, XX, null !== (aX = nX) && void 0 !== aX ? aX : RX, CX)
+                   }), 0)))), yC.call(this, CC, null !== (aC = PC) && void 0 !== aC ? aC : DC, lC)
```

#### 1504. `bundles/bloxd.io/main.js` (Changed code · before: `L24504` → after: `L25467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L25467) · [Before (L24504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L24504)

```diff
-                   }(XX, RX)) && void 0 !== fX ? fX : RX, CX)
+                   }(CC, DC)) && void 0 !== oC ? oC : DC, lC)
```

#### 1505. `bundles/bloxd.io/main.js` (Changed code · before: `L24575` → after: `L25538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L25538) · [Before (L24575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L24575)

```diff
-                 window.onRecaptchaLoaded = XX, (0, aX.c)(`https://www.recaptcha.net/recaptcha/api.js?onload=onRecaptchaLoaded&render=${cX}`, {}, !1).catch((XX => {
+                 window.onRecaptchaLoaded = CC, (0, aC.b)(`https://www.recaptcha.net/recaptcha/api.js?onload=onRecaptchaLoaded&render=${bC}`, {}, !1).catch((CC => {
```

#### 1506. `bundles/bloxd.io/main.js` (Changed code · before: `L24588` → after: `L25551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L25551) · [Before (L24588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L24588)

```diff
-                 aX(new Error(`Recaptcha didn't ${CX} within ${RX} ms`))
+                 aC(new Error(`Recaptcha didn't ${lC} within ${DC} ms`))
```

#### 1507. `bundles/bloxd.io/main.js` (Changed code · before: `L24613-L24616` → after: `L25576-L25683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25576-L25683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L25576-L25683) · [Before (L24613-L24616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L24613-L24616)

```diff
-             eX = fX.featureFlags.useRecaptcha ? NX : {
-               preload: () => {},
-               getRecaptchaToken: async () => "[RECAPTCHA_DISABLED]",
-               setQuiet: () => {}
+             yC = oC.featureFlags.useRecaptcha ? rC : {
+               preload: () => {},
+               getRecaptchaToken: async () => "[RECAPTCHA_DISABLED]",
+               setQuiet: () => {}
+             }
+         }, , , , , , , (CC, DC, lC) => {
+           lC.d(DC, {
+             b: () => PC
+           });
+           var oC = lC(29),
+             aC = lC(22);
+ 
+           function PC(CC, DC) {
+             let lC = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
+             return new Promise((function(PC, AC) {
+               const KC = () => {
+ ... (92 more added lines; see GitHub link above)
```

#### 1508. `bundles/bloxd.io/main.js` (Changed code · before: `L24618` → after: `L25685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L25685) · [Before (L24618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L24618)

```diff
-         }, , (XX, RX, CX) => {
+         }, , , (CC, DC, lC) => {
```

#### 1509. `bundles/bloxd.io/main.js` (Changed code · before: `L24620` → after: `L25687-L25690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25687-L25690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L25687-L25690) · [Before (L24620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L24620)

```diff
-             c: () => nX
+             b: () => WC,
+             c: () => dC,
+             g: () => IC,
+             e: () => uC
```

#### 1510. `bundles/bloxd.io/main.js` (Changed code · before: `L24622-L24623` → after: `L25692-L25738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25692-L25738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L25692-L25738) · [Before (L24622-L24623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L24622-L24623)

```diff
-           var fX = CX(27),
-             aX = CX(23);
+           var oC = lC(81),
+             aC = lC(125),
+             PC = lC(1312),
+             AC = lC(1514),
+             KC = lC(1501),
+             LC = lC(1406),
+             vC = lC(1438),
+             bC = lC(1290),
+             cC = lC(1458),
+             hC = lC(1481),
+             kC = lC(1488),
+             QC = lC(1492),
+             rC = lC(1298),
+             yC = lC(1494),
+             iC = lC(1508),
+             XC = lC(1510);
+ ... (31 more added lines; see GitHub link above)
```

#### 1511. `bundles/bloxd.io/main.js` (Changed code · before: `L24626-L24642` → after: `L25741-L25745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25741-L25745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L25741-L25745) · [Before (L24626-L24642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L24626-L24642)

```diff
-             let CX = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
-             return new Promise((function(nX, AX) {
-               const oX = () => {
-                 console.log("Executing", XX);
-                 const CX = document.createElement("script");
-                 CX.src = XX, CX.async = !0, CX.type = "text/javascript", CX.onload = nX, CX.onerror = RX => {
-                   AX(new Error(`Failed to load script ${XX}`, {
-                     cause: RX
-                   }))
-                 };
-                 for (const XX in RX) CX.setAttribute(XX, RX[XX]);
-                 document.head.appendChild(CX)
-               };
-               !CX || aX.d.get("requiredLibrariesLoaded") ? oX() : fX.j.subscribe("requiredLibrariesLoaded", (() => {
-                 oX()
-               }))
- ... (1 more removed lines; see GitHub link above)
+             try {
+               return (0, iC.d)(CC, DC)
+             } catch {
+               return null
+             }
```

#### 1512. `bundles/bloxd.io/main.js` (Changed code · before: `L24644-L24660` → after: `L25747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L25747) · [Before (L24644-L24660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L24644-L24660)

```diff
-         }, , , , , , , , (XX, RX, CX) => {
-           CX.d(RX, {
-             b: () => MX,
-             i: () => SX,
-             f: () => GX
-           });
-           var fX = CX(58),
-             aX = CX(104),
-             nX = CX(1275),
-             AX = CX(1442),
-             oX = CX(1353),
-             iX = CX(1385),
-             LX = CX(1262),
-             cX = CX(1406),
-             dX = CX(1424),
-             hX = CX(1433),
- ... (1 more removed lines; see GitHub link above)
+           var wC = lC(1431);
```

#### 1513. `bundles/bloxd.io/main.js` (Changed code · before: `L24664` → after: `L25751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L25751) · [Before (L24664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L24664)

```diff
-               this.resolveInternal = XX, this.rejectInternal = RX, this.cData = CX, this.trigger = fX, this.settled = !1, this.onFulfilled = void 0, this.onFulfilledPromise = new Promise((XX => {
+               this.resolveInternal = CC, this.rejectInternal = DC, this.cData = lC, this.trigger = oC, this.settled = !1, this.outcome = "stopped", this.onFulfilled = void 0, this.onFulfilledPromise = new Promise((CC => {
```

#### 1514. `bundles/bloxd.io/main.js` (Changed code · before: `L24669` → after: `L25756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L25756) · [Before (L24669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L24669)

```diff
-               this.settled = !0, this.resolveInternal(XX), this.onFulfilled()
+               this.outcome = this.settled ? this.outcome : "passed", this.settled = !0, this.resolveInternal(CC), this.onFulfilled()
```

#### 1515. `bundles/bloxd.io/main.js` (Changed code · before: `L24672` → after: `L25759-L25760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25759-L25760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L25759-L25760) · [Before (L24672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L24672)

```diff
-               this.settled = !0, this.rejectInternal(XX), this.onFulfilled()
+               let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "failed";
+               this.outcome = this.settled ? this.outcome : DC, this.settled = !0, this.rejectInternal(CC), this.onFulfilled()
```

#### 1516. `bundles/bloxd.io/main.js` (Changed code · before: `L24681` → after: `L25778-L25779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25778-L25779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L25778-L25779) · [Before (L24681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L24681)

```diff
-               turnstileLoadedPromise: Promise.resolve(),
+               turnstileReadyPromise: Promise.resolve(),
+               whenTurnstileLoaded: async () => {},
```

#### 1517. `bundles/bloxd.io/main.js` (Changed code · before: `L24685-L24720` → after: `L25783-L25848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25783-L25848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L25783-L25848) · [Before (L24685-L24720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L24685-L24720)

```diff
-             SX = aX.featureFlags.useTurnstile ? {
-               turnstileLoadedPromise: new Promise(((XX, RX) => {
-                 window.onTurnstileLoaded = () => {
-                   XX()
-                 }, async function() {
-                   for (let RX = 1;; RX++) try {
-                     return void await (0, LX.c)("https://challenges.cloudflare.com/turnstile/v0/api.js?onload=onTurnstileLoaded", {}, !1)
-                   } catch (XX) {
-                     if (3 === RX) throw XX;
-                     await new Promise((XX => {
-                       setTimeout(XX, 1e3 * RX)
-                     }))
-                   }
-                 }().catch((XX => {
-                   console.error(XX), (0, cX.KN)(XX), RX(XX)
-                 }))
- ... (20 more removed lines; see GitHub link above)
+             IC = aC.featureFlags.useTurnstile ? function() {
+               let CC = !1,
+                 DC = !1,
+                 lC = !1,
+                 oC = !1;
+               const aC = new Promise(((DC, aC) => {
+                   window.onTurnstileLoaded = () => {
+                     DC()
+                   }, async function(CC) {
+                     for (let lC = 1;; lC++) try {
+                       return await (0, bC.b)("https://challenges.cloudflare.com/turnstile/v0/api.js?onload=onTurnstileLoaded", {}, !1), void CC()
+                     } catch (DC) {
+                       if (3 === lC) throw DC;
+                       await new Promise((CC => {
+                         setTimeout(CC, 1e3 * lC)
+                       }))
+ ... (50 more added lines; see GitHub link above)
```

#### 1518. `bundles/bloxd.io/main.js` (Changed code · before: `L24722-L24723` → after: `L25850-L25852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25850-L25852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L25850-L25852) · [Before (L24722-L24723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L24722-L24723)

```diff
-             } : jX,
-             zX = "turnstile-widget-popup";
+             }() : MC,
+             eC = "turnstile-widget-popup",
+             qC = "turnstile-widget";
```

#### 1519. `bundles/bloxd.io/main.js` (Changed code · before: `L24729-L24745` → after: `L25858-L25879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25858-L25879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L25858-L25879) · [Before (L24729-L24745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L24729-L24745)

```diff
-             bX ? arguments.length > 0 && void 0 !== arguments[0] && arguments[0] && "shown" === WX ? RX = "silent" : "shown" !== WX && (RX = XX ? uX ? "shown" : "silent" : WX) : RX = "hidden", (0, hX.b)(XX && TX > 0), RX !== WX && function(XX) {
-               console.log("Setting turnstile widget popup state to", XX), WX = XX;
-               const RX = document.getElementById(zX);
-               if (RX) {
-                 const CX = function(XX) {
-                   const RX = "silent" === XX;
-                   return {
-                     display: "hidden" === XX ? "none" : "block",
-                     opacity: RX ? "0" : "",
-                     pointerEvents: RX ? "none" : ""
-                   }
-                 }(XX);
-                 for (const XX in CX) RX.style[XX] = CX[XX];
-                 "silent" === XX ? RX.setAttribute("inert", "") : RX.removeAttribute("inert"), "shown" === XX && (0, dX.f)()
-               } else console.error(new Error("Turnstile widget popup not found"));
-               "shown" === XX ? (0, iX.q)(GX) : (0, iX.o)(GX)
- ... (1 more removed lines; see GitHub link above)
+             BC ? arguments.length > 0 && void 0 !== arguments[0] && arguments[0] && "shown" === tC ? DC = "silent" : "shown" !== tC && (CC ? DC = UC ? "shown" : "silent" : "hidden" === tC && (0, QC.d)() && (DC = "silent")) : DC = "hidden", (0, kC.b)(CC && ZC > 0), DC !== tC && fu … [truncated]
+                 console.log("Setting turnstile widget popup state to", CC), tC = CC;
+                 const DC = document.getElementById(eC);
+                 if (DC) {
+                   const lC = function(CC, DC) {
+                     const lC = "silent" === CC;
+                     return {
+                       display: "hidden" === CC ? "none" : "block",
+                       opacity: lC && !DC ? "0" : "",
+                       visibility: lC && DC ? "hidden" : "",
+                       pointerEvents: lC ? "none" : ""
+                     }
+                   }(CC, (0, QC.d)());
+                   for (const CC in lC) DC.style[CC] = lC[CC];
+                   "silent" === CC ? DC.setAttribute("inert", "") : DC.removeAttribute("inert"), "shown" === CC && (0, hC.g)()
+                 } else console.error(new Error("Turnstile widget popup not found"));
+ ... (6 more added lines; see GitHub link above)
```

#### 1520. `bundles/bloxd.io/main.js` (Changed code · before: `L24763` → after: `L25897-L25898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25897-L25898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L25897-L25898) · [Before (L24763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L24763)

```diff
-               } = (0, nX.E)(), RX = "turnstile-widget", CX = async () => {
+               } = (0, PC.E)(), DC = async () => {
+                 var CC, DC;
```

#### 1521. `bundles/bloxd.io/main.js` (Changed code · before: `L24769` → after: `L25904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L25904) · [Before (L24769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L24769)

```diff
-                     sitekey: "0x4AAAAAAAa4cz8QxEw-M2SE",
+                     sitekey: null !== (CC = null === (DC = (0, yC.c)()) || void 0 === DC ? void 0 : DC.siteKey) && void 0 !== CC ? CC : KC.h,
```

#### 1522. `bundles/bloxd.io/main.js` (Changed code · before: `L24779` → after: `L25917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L25917) · [Before (L24779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L24779)

```diff
-                       (0, dX.b)(), CX === pX && (uX = !0, ZX())
+                       (0, hC.d)(), oC === OC && (UC = !0, FC())
```

#### 1523. `bundles/bloxd.io/main.js` (Changed code · before: `L24782` → after: `L25920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L25920) · [Before (L24782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L24782)

```diff
-                       (0, dX.i)(RX), XX.reject(new Error(`Turnstile Error: ${RX}`))
+                       (0, hC.q)(CC), lC.reject(new Error(`Turnstile Error: ${CC}`))
```

#### 1524. `bundles/bloxd.io/main.js` (Changed code · before: `L24786` → after: `L25955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L25955) · [Before (L24786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L24786)

```diff
-                   JX = window.turnstile.render(`#${RX}`, fX), (0, dX.k)(XX.trigger)
+                   JC = window.turnstile.render(`#${qC}`, aC), (0, hC.s)(lC.trigger)
```

#### 1525. `bundles/bloxd.io/main.js` (Changed code · before: `L24788` → after: `L25957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L25957) · [Before (L24788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L24788)

```diff
-                   (0, cX.KN)(aX), XX.reject(aX instanceof Error ? aX : new Error(String(aX)))
+                   (0, cC.sr)(AC), lC.reject(AC instanceof Error ? AC : new Error(String(AC)))
```

#### 1526. `bundles/bloxd.io/main.js` (Changed code · before: `L24790` → after: `L25959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L25959) · [Before (L24790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L24790)

```diff
-                 await XX.onFulfilledPromise,
+                 await lC.onFulfilledPromise, PC(lC.trigger, lC.outcome),
```

#### 1527. `bundles/bloxd.io/main.js` (Changed code · before: `L24798-L24799` → after: `L25967-L25968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25967-L25968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L25967-L25968) · [Before (L24798-L24799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L24798-L24799)

```diff
-                 SX.turnstileLoadedPromise.then((async () => {
-                   for (;;) await CX(), eX.yd() && (bX = !1, ZX())
+                 IC.turnstileReadyPromise.then((async () => {
+                   for (;;) await DC(), SC.yc() && (BC = !1, FC())
```

#### 1528. `bundles/bloxd.io/main.js` (Changed code · before: `L24807` → after: `L25976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L25976) · [Before (L24807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L24807)

```diff
-                 children: (0, PX.jsxs)(oX.e, {
+                 children: (0, wC.jsxs)(LC.b, {
```

#### 1529. `bundles/bloxd.io/main.js` (Changed code · before: `L24824` → after: `L25993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L25993) · [Before (L24824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L24824)

```diff
-         }, , , , , (XX, RX, CX) => {
+         }, , , , , , , , (CC, DC, lC) => {
```

#### 1530. `bundles/bloxd.io/main.js` (Changed code · before: `L24826` → after: `L25995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L25995) · [Before (L24826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L24826)

```diff
-             d: () => SX,
+             e: () => nC,
```

#### 1531. `bundles/bloxd.io/main.js` (Changed code · before: `L24829-L24832` → after: `L25998-L26001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25998-L26001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L25998-L26001) · [Before (L24829-L24832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L24829-L24832)

```diff
-             j: () => NX,
-             m: () => bX,
-             p: () => uX,
-             q: () => GX.h,
+             k: () => rC,
+             n: () => iC,
+             o: () => EC,
+             s: () => QC.i,
```

#### 1532. `bundles/bloxd.io/main.js` (Changed code · before: `L24834-L24836` → after: `L26003-L26005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26003-L26005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L26003-L26005) · [Before (L24834-L24836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L24834-L24836)

```diff
-             r: () => WX,
-             v: () => zX,
-             z: () => QX,
+             t: () => uC,
+             w: () => wC,
+             A: () => XC,
```

#### 1533. `bundles/bloxd.io/main.js` (Changed code · before: `L24839-L24842` → after: `L26008-L26011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26008-L26011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L26008-L26011) · [Before (L24839-L24842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L24839-L24842)

```diff
-           var fX = CX(58),
-             aX = CX(82);
-           const nX = JSON.parse('{"general":{"autoPickupInventoryFull":"Inventory full!","submit":"Submit","chooseFolder":"Choose Folder","chooseZip":"Choose .zip","resume":"Resume","create":"Create","play":"Play","copy":"Copy","copied":"Copied","playerJoined":"{{name}} joined"," … [truncated]
-           var AX = CX(1281);
+           var oC = lC(81),
+             aC = lC(100);
+           const PC = JSON.parse('{"general":{"autoPickupInventoryFull":"Inventory full!","submit":"Submit","chooseFolder":"Choose Folder","chooseZip":"Choose .zip","resume":"Resume","create":"Create","play":"Play","copy":"Copy","copied":"Copied","playerJoined":"{{name}} joined"," … [truncated]
+           var AC = lC(1319);
```

#### 1534. `bundles/bloxd.io/main.js` (Changed code · before: `L24845-L24850` → after: `L26014-L26019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26014-L26019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L26014-L26019) · [Before (L24845-L24850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L24845-L24850)

```diff
-           var LX = CX(1288),
-             cX = CX(1335),
-             dX = CX(685),
-             hX = CX(381),
-             PX = CX(395),
-             GX = CX(1344);
+           var vC = lC(1321),
+             bC = lC(1386),
+             cC = lC(702),
+             hC = lC(368),
+             kC = lC(382),
+             QC = lC(1396);
```

#### 1535. `bundles/bloxd.io/main.js` (Changed code · before: `L24852` → after: `L26021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L26021) · [Before (L24852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L24852)

```diff
-             [cX.b.ARABIC]: {
+             [bC.d.ARABIC]: {
```

#### 1536. `bundles/bloxd.io/main.js` (Changed code · before: `L24854` → after: `L26023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L26023) · [Before (L24854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L24854)

```diff
-               translationsUrl: `${LX.clientSideServerUrls.staticUrl}/translations/ar.json`
+               translationsUrl: `${vC.clientSideServerUrls.staticUrl}/translations/ar.json`
```

#### 1537. `bundles/bloxd.io/main.js` (Changed code · before: `L24856` → after: `L26025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L26025) · [Before (L24856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L24856)

```diff
-             [cX.b.GERMAN]: {
+             [bC.d.GERMAN]: {
```

#### 1538. `bundles/bloxd.io/main.js` (Changed code · before: `L24858` → after: `L26027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L26027) · [Before (L24858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L24858)

```diff
-               translationsUrl: `${LX.clientSideServerUrls.staticUrl}/translations/de.json`
+               translationsUrl: `${vC.clientSideServerUrls.staticUrl}/translations/de.json`
```

#### 1539. `bundles/bloxd.io/main.js` (Changed code · before: `L24860` → after: `L26029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L26029) · [Before (L24860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L24860)

```diff
-             [cX.b.ENGLISH]: {
+             [bC.d.ENGLISH]: {
```

#### 1540. `bundles/bloxd.io/main.js` (Changed code · before: `L24867` → after: `L26036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L26036) · [Before (L24867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L24867)

```diff
-             [cX.b.SPANISH]: {
+             [bC.d.SPANISH]: {
```

#### 1541. `bundles/bloxd.io/main.js` (Changed code · before: `L24869` → after: `L26038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L26038) · [Before (L24869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L24869)

```diff
-               translationsUrl: `${LX.clientSideServerUrls.staticUrl}/translations/es.json`
+               translationsUrl: `${vC.clientSideServerUrls.staticUrl}/translations/es.json`
```

#### 1542. `bundles/bloxd.io/main.js` (Changed code · before: `L24871` → after: `L26040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L26040) · [Before (L24871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L24871)

```diff
-             [cX.b.FRENCH]: {
+             [bC.d.FRENCH]: {
```

#### 1543. `bundles/bloxd.io/main.js` (Changed code · before: `L24873` → after: `L26042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L26042) · [Before (L24873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L24873)

```diff
-               translationsUrl: `${LX.clientSideServerUrls.staticUrl}/translations/fr.json`
+               translationsUrl: `${vC.clientSideServerUrls.staticUrl}/translations/fr.json`
```

#### 1544. `bundles/bloxd.io/main.js` (Changed code · before: `L24875` → after: `L26044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L26044) · [Before (L24875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L24875)

```diff
-             [cX.b.HINDI]: {
+             [bC.d.HINDI]: {
```

#### 1545. `bundles/bloxd.io/main.js` (Changed code · before: `L24877` → after: `L26046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L26046) · [Before (L24877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L24877)

```diff
-               translationsUrl: `${LX.clientSideServerUrls.staticUrl}/translations/hi.json`
+               translationsUrl: `${vC.clientSideServerUrls.staticUrl}/translations/hi.json`
```

#### 1546. `bundles/bloxd.io/main.js` (Changed code · before: `L24879` → after: `L26048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L26048) · [Before (L24879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L24879)

```diff
-             [cX.b.INDONESIAN]: {
+             [bC.d.INDONESIAN]: {
```

#### 1547. `bundles/bloxd.io/main.js` (Changed code · before: `L24881` → after: `L26050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L26050) · [Before (L24881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L24881)

```diff
-               translationsUrl: `${LX.clientSideServerUrls.staticUrl}/translations/id.json`
+               translationsUrl: `${vC.clientSideServerUrls.staticUrl}/translations/id.json`
```

#### 1548. `bundles/bloxd.io/main.js` (Changed code · before: `L24883` → after: `L26052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L26052) · [Before (L24883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L24883)

```diff
-             [cX.b.ITALIAN]: {
+             [bC.d.ITALIAN]: {
```

#### 1549. `bundles/bloxd.io/main.js` (Changed code · before: `L24885` → after: `L26054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L26054) · [Before (L24885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L24885)

```diff
-               translationsUrl: `${LX.clientSideServerUrls.staticUrl}/translations/it.json`
+               translationsUrl: `${vC.clientSideServerUrls.staticUrl}/translations/it.json`
```

#### 1550. `bundles/bloxd.io/main.js` (Changed code · before: `L24887` → after: `L26056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L26056) · [Before (L24887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L24887)

```diff
-             [cX.b.JAPANESE]: {
+             [bC.d.JAPANESE]: {
```

#### 1551. `bundles/bloxd.io/main.js` (Changed code · before: `L24889` → after: `L26058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L26058) · [Before (L24889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L24889)

```diff
-               translationsUrl: `${LX.clientSideServerUrls.staticUrl}/translations/ja.json`
+               translationsUrl: `${vC.clientSideServerUrls.staticUrl}/translations/ja.json`
```

#### 1552. `bundles/bloxd.io/main.js` (Changed code · before: `L24891` → after: `L26060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L26060) · [Before (L24891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L24891)

```diff
-             [cX.b.DUTCH]: {
+             [bC.d.DUTCH]: {
```

#### 1553. `bundles/bloxd.io/main.js` (Changed code · before: `L24893` → after: `L26062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L26062) · [Before (L24893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L24893)

```diff
-               translationsUrl: `${LX.clientSideServerUrls.staticUrl}/translations/nl.json`
+               translationsUrl: `${vC.clientSideServerUrls.staticUrl}/translations/nl.json`
```

#### 1554. `bundles/bloxd.io/main.js` (Changed code · before: `L24895` → after: `L26064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L26064) · [Before (L24895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L24895)

```diff
-             [cX.b.PORTUGUESE]: {
+             [bC.d.PORTUGUESE]: {
```

#### 1555. `bundles/bloxd.io/main.js` (Changed code · before: `L24897` → after: `L26066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L26066) · [Before (L24897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L24897)

```diff
-               translationsUrl: `${LX.clientSideServerUrls.staticUrl}/translations/pt.json`
+               translationsUrl: `${vC.clientSideServerUrls.staticUrl}/translations/pt.json`
```

#### 1556. `bundles/bloxd.io/main.js` (Changed code · before: `L24899` → after: `L26068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L26068) · [Before (L24899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L24899)

```diff
-             [cX.b.PORTUGUESE_BRAZILIAN]: {
+             [bC.d.PORTUGUESE_BRAZILIAN]: {
```

#### 1557. `bundles/bloxd.io/main.js` (Changed code · before: `L24901` → after: `L26070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L26070) · [Before (L24901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L24901)

```diff
-               translationsUrl: `${LX.clientSideServerUrls.staticUrl}/translations/pt-br.json`
+               translationsUrl: `${vC.clientSideServerUrls.staticUrl}/translations/pt-br.json`
```

#### 1558. `bundles/bloxd.io/main.js` (Changed code · before: `L24903` → after: `L26072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L26072) · [Before (L24903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L24903)

```diff
-             [cX.b.RUSSIAN]: {
+             [bC.d.RUSSIAN]: {
```

#### 1559. `bundles/bloxd.io/main.js` (Changed code · before: `L24905` → after: `L26074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L26074) · [Before (L24905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L24905)

```diff
-               translationsUrl: `${LX.clientSideServerUrls.staticUrl}/translations/ru.json`
+               translationsUrl: `${vC.clientSideServerUrls.staticUrl}/translations/ru.json`
```

#### 1560. `bundles/bloxd.io/main.js` (Changed code · before: `L24907` → after: `L26076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L26076) · [Before (L24907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L24907)

```diff
-             [cX.b.TAMIL]: {
+             [bC.d.TAMIL]: {
```

#### 1561. `bundles/bloxd.io/main.js` (Changed code · before: `L24909` → after: `L26078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L26078) · [Before (L24909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L24909)

```diff
-               translationsUrl: `${LX.clientSideServerUrls.staticUrl}/translations/ta.json`
+               translationsUrl: `${vC.clientSideServerUrls.staticUrl}/translations/ta.json`
```

#### 1562. `bundles/bloxd.io/main.js` (Changed code · before: `L24911` → after: `L26080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L26080) · [Before (L24911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L24911)

```diff
-             [cX.b.TURKISH]: {
+             [bC.d.TURKISH]: {
```

#### 1563. `bundles/bloxd.io/main.js` (Changed code · before: `L24913` → after: `L26082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L26082) · [Before (L24913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L24913)

```diff
-               translationsUrl: `${LX.clientSideServerUrls.staticUrl}/translations/tr.json`
+               translationsUrl: `${vC.clientSideServerUrls.staticUrl}/translations/tr.json`
```

#### 1564. `bundles/bloxd.io/main.js` (Changed code · before: `L24915` → after: `L26084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L26084) · [Before (L24915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L24915)

```diff
-             [cX.b.VIETNAMESE]: {
+             [bC.d.VIETNAMESE]: {
```

#### 1565. `bundles/bloxd.io/main.js` (Changed code · before: `L24917` → after: `L26086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L26086) · [Before (L24917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L24917)

```diff
-               translationsUrl: `${LX.clientSideServerUrls.staticUrl}/translations/vi.json`
+               translationsUrl: `${vC.clientSideServerUrls.staticUrl}/translations/vi.json`
```

#### 1566. `bundles/bloxd.io/main.js` (Changed code · before: `L24919` → after: `L26088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L26088) · [Before (L24919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L24919)

```diff
-             [cX.b.CHINESE_SIMPLIFIED]: {
+             [bC.d.CHINESE_SIMPLIFIED]: {
```

#### 1567. `bundles/bloxd.io/main.js` (Changed code · before: `L24921` → after: `L26090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L26090) · [Before (L24921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L24921)

```diff
-               translationsUrl: `${LX.clientSideServerUrls.staticUrl}/translations/zh-Hans.json`
+               translationsUrl: `${vC.clientSideServerUrls.staticUrl}/translations/zh-Hans.json`
```

#### 1568. `bundles/bloxd.io/main.js` (Changed code · before: `L24923` → after: `L26092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L26092) · [Before (L24923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L24923)

```diff
-             [cX.b.CHINESE_TRADITIONAL]: {
+             [bC.d.CHINESE_TRADITIONAL]: {
```

#### 1569. `bundles/bloxd.io/main.js` (Changed code · before: `L24925` → after: `L26094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L26094) · [Before (L24925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L24925)

```diff
-               translationsUrl: `${LX.clientSideServerUrls.staticUrl}/translations/zh-Hant.json`
+               translationsUrl: `${vC.clientSideServerUrls.staticUrl}/translations/zh-Hant.json`
```

#### 1570. `bundles/bloxd.io/main.js` (Changed code · before: `L24927` → after: `L26096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L26096) · [Before (L24927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L24927)

```diff
-             [cX.b.POLISH]: {
+             [bC.d.POLISH]: {
```

#### 1571. `bundles/bloxd.io/main.js` (Changed code · before: `L24929` → after: `L26098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L26098) · [Before (L24929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L24929)

```diff
-               translationsUrl: `${LX.clientSideServerUrls.staticUrl}/translations/pl.json`
+               translationsUrl: `${vC.clientSideServerUrls.staticUrl}/translations/pl.json`
```

#### 1572. `bundles/bloxd.io/main.js` (Changed code · before: `L24931` → after: `L26100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L26100) · [Before (L24931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L24931)

```diff
-             [cX.b.UKRAINIAN]: {
+             [bC.d.UKRAINIAN]: {
```

#### 1573. `bundles/bloxd.io/main.js` (Changed code · before: `L24933` → after: `L26102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L26102) · [Before (L24933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L24933)

```diff
-               translationsUrl: `${LX.clientSideServerUrls.staticUrl}/translations/uk.json`
+               translationsUrl: `${vC.clientSideServerUrls.staticUrl}/translations/uk.json`
```

#### 1574. `bundles/bloxd.io/main.js` (Changed code · before: `L24956` → after: `L26125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L26125) · [Before (L24956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L24956)

```diff
-             return TX(XX, RX) ? XX : cX.b.ENGLISH
+             return RC(CC, DC) ? CC : bC.d.ENGLISH
```

#### 1575. `bundles/bloxd.io/main.js` (Changed code · before: `L24964` → after: `L26133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L26133) · [Before (L24964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L24964)

```diff
-             Object.assign(NX[cX.b.ENGLISH].translations, XX)
+             Object.assign(rC[bC.d.ENGLISH].translations, CC)
```

#### 1576. `bundles/bloxd.io/main.js` (Changed code · before: `L24980-L24981` → after: `L26149-L26150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26149-L26150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L26149-L26150) · [Before (L24980-L24981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L24980-L24981)

```diff
-             const CX = XX.map((XX => "string" === typeof XX ? XX : `[[${XX.icon}]]`)).join("");
-             return RX ? CX : (0, hX.zb)(CX)
+             const lC = CC.map((CC => "string" === typeof CC ? CC : `[[${CC.icon}]]`)).join("");
+             return DC ? lC : (0, hC.sb)(lC)
```

#### 1577. `bundles/bloxd.io/main.js` (Changed code · before: `L25003` → after: `L26172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L26172) · [Before (L25003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L25003)

```diff
-                 const aX = NX[cX.b.ENGLISH];
+                 const aC = rC[bC.d.ENGLISH];
```

#### 1578. `bundles/bloxd.io/main.js` (Changed code · before: `L25016` → after: `L26185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L26185) · [Before (L25016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L25016)

```diff
-             if (!AX) return console.error(`Missing translation key: ${RX}`), [RX];
+             if (!AC) return console.error(`Missing translation key: ${DC}`), [DC];
```

#### 1579. `bundles/bloxd.io/main.js` (Changed code · before: `L25020-L25021` → after: `L26189-L26190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26189-L26190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L26189-L26190) · [Before (L25020-L25021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L25020-L25021)

```diff
-               dX = CX => (0, PX.vb)(uX(XX, RX), Number(CX));
-             return (0, hX.pc)(nX).map((XX => "string" === typeof XX ? (XX => {
+               cC = lC => (0, kC.fb)(EC(CC, DC), Number(lC));
+             return (0, hC.fc)(PC).map((CC => "string" === typeof CC ? (CC => {
```

#### 1580. `bundles/bloxd.io/main.js` (Changed code · before: `L25026` → after: `L26195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L26195) · [Before (L25026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L25026)

```diff
-                   AX = String(null !== (nX = null === CX || void 0 === CX ? void 0 : CX[XX]) && void 0 !== nX ? nX : ""),
+                   AC = String(null !== (PC = null === lC || void 0 === lC ? void 0 : lC[CC]) && void 0 !== PC ? PC : ""),
```

#### 1581. `bundles/bloxd.io/main.js` (Changed code · before: `L25028` → after: `L26197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L26197) · [Before (L25028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L25028)

```diff
-                 let cX, hX = null === oX ? AX : dX(oX[1]);
+                 let bC, hC = null === KC ? AC : cC(KC[1]);
```

#### 1582. `bundles/bloxd.io/main.js` (Changed code · before: `L25034` → after: `L26203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L26203) · [Before (L25034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L25034)

```diff
-                   hX = hX.replace(`$t(${XX})`, RX)
+                   hC = hC.replace(`$t(${CC})`, DC)
```

#### 1583. `bundles/bloxd.io/main.js` (Changed code · before: `L25036` → after: `L26205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L26205) · [Before (L25036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L25036)

```diff
-                 fX = fX.replace(`{{${XX}}}`, hX)
+                 oC = oC.replace(`{{${CC}}}`, hC)
```

#### 1584. `bundles/bloxd.io/main.js` (Changed code · before: `L25044` → after: `L26213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L26213) · [Before (L25044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L25044)

```diff
-             return (0, dX.E)(XX.translations) && (0, dX.E)(XX.translationFetchInFlightPromise) ? (XX.translationFetchInFlightPromise = fetch(XX.translationsUrl).then((async RX => RX.ok ? RX.json() : (console.error(`Error fetching translations from ${XX.translationsUrl}`), {}))).c … [truncated]
+             return (0, cC.O)(CC.translations) && (0, cC.O)(CC.translationFetchInFlightPromise) ? (CC.translationFetchInFlightPromise = fetch(CC.translationsUrl).then((async DC => DC.ok ? DC.json() : (console.error(`Error fetching translations from ${CC.translationsUrl}`), {}))).c … [truncated]
```

#### 1585. `bundles/bloxd.io/main.js` (Changed code · before: `L25046` → after: `L26215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L26215) · [Before (L25046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L25046)

```diff
-             })), XX.translationFetchInFlightPromise) : null !== (RX = XX.translationFetchInFlightPromise) && void 0 !== RX ? RX : Promise.resolve()
+             })), CC.translationFetchInFlightPromise) : null !== (DC = CC.translationFetchInFlightPromise) && void 0 !== DC ? DC : Promise.resolve()
```

#### 1586. `bundles/bloxd.io/main.js` (Changed code · before: `L25061-L25062` → after: `L26230-L26231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26230-L26231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L26230-L26231) · [Before (L25061-L25062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L25061-L25062)

```diff
-             const XX = cX.d.get().getCurrentLanguageCode();
-             return MX(NX[XX].translations ? XX : cX.b.ENGLISH)
+             const CC = bC.e.get().getCurrentLanguageCode();
+             return UC(rC[CC].translations ? CC : bC.d.ENGLISH)
```

#### 1587. `bundles/bloxd.io/main.js` (Changed code · before: `L25076` → after: `L26245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L26245) · [Before (L25076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L25076)

```diff
-               cX.d.get().getCurrentLanguageCode() === XX && yX(XX)
+               bC.e.get().getCurrentLanguageCode() === CC && IC(CC)
```

#### 1588. `bundles/bloxd.io/main.js` (Changed code · before: `L25082` → after: `L26251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L26251) · [Before (L25082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L25082)

```diff
-             (0, fX.useEffect)((() => (null === UX && (UX = xX().code, (0, cX.g)(kX), kX(cX.d.get().getCurrentLanguageCode())), FX.add(RX), RX(xX()), () => {
+             (0, oC.useEffect)((() => (null === TC && (TC = MC().code, (0, bC.i)(eC), eC(bC.e.get().getCurrentLanguageCode())), dC.add(DC), DC(MC()), () => {
```

#### 1589. `bundles/bloxd.io/main.js` (Changed code · before: `L25091-L25093` → after: `L26260-L26262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26260-L26262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L26260-L26262) · [Before (L25091-L25093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L25091-L25093)

```diff
-         }, , , , , , XX => {
-           XX.exports = JSON.parse('{"savePrompt":{"toastTitle":"Save your progress","toastAction":"Save","popupTitle":"Save your progress","popupBody":"You\'ve played {{minutes}} min. Guest progress is kept only in this browser.","popupBodyNoMinutes":"Guest progress is kept only  … [truncated]
-         }, , , , , , , (XX, RX, CX) => {
+         }, , , , , , , CC => {
+           CC.exports = JSON.parse('{"savePrompt":{"toastTitle":"Save your progress","toastAction":"Save","popupTitle":"Save your progress","popupBody":"You\'ve played {{minutes}} min. Guest progress is kept only in this browser.","popupBodyNoMinutes":"Guest progress is kept only  … [truncated]
+         }, , (CC, DC, lC) => {
```

#### 1590. `bundles/bloxd.io/main.js` (Changed code · before: `L25097-L25104` → after: `L26266-L26273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26266-L26273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L26266-L26273) · [Before (L25097-L25104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L25097-L25104)

```diff
-           var fX = CX(1332),
-             aX = CX(225),
-             nX = CX(1303),
-             AX = CX(148),
-             oX = CX(1293),
-             iX = CX(1314),
-             LX = CX(34),
-             cX = CX(1298);
+           var oC = lC(1378),
+             aC = lC(242),
+             PC = lC(1340),
+             AC = lC(157),
+             KC = lC(1323),
+             LC = lC(1355),
+             vC = lC(46),
+             bC = lC(1331);
```

#### 1591. `bundles/bloxd.io/main.js` (Changed code · before: `L25111` → after: `L26280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L26280) · [Before (L25111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L25111)

```diff
-               "number" === typeof fX && Number.isInteger(fX) && fX >= 1 && fX <= XX ? this.index = fX : (null !== fX && console.warn(`Stored static server ${String(fX)} is not one of 1-${XX}; picking again`), this.index = 1 + Math.floor(CX() * XX), RX.setItem(dX, this.index))
+               "number" === typeof oC && Number.isInteger(oC) && oC >= 1 && oC <= CC ? this.index = oC : (null !== oC && console.warn(`Stored static server ${String(oC)} is not one of 1-${CC}; picking again`), this.index = 1 + Math.floor(lC() * CC), DC.setItem(cC, this.index))
```

#### 1592. `bundles/bloxd.io/main.js` (Changed code · before: `L25122` → after: `L26291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L26291) · [Before (L25122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L25122)

```diff
-               null !== fX ? console.warn(`Static server ${this.index} failed its check twice (${fX}); static server ${CX} from the next page load`) : this.storage.setItem(dX, this.index)
+               null !== oC ? console.warn(`Static server ${this.index} failed its check twice (${oC}); static server ${lC} from the next page load`) : this.storage.setItem(cC, this.index)
```

#### 1593. `bundles/bloxd.io/main.js` (Changed code · before: `L25126` → after: `L26295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L26295) · [Before (L25126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L25126)

```diff
-             const RX = await (0, cX.r)(`${XX}/version`, {
+             const DC = await (0, bC.o)(`${CC}/version`, {
```

#### 1594. `bundles/bloxd.io/main.js` (Changed code · before: `L25129` → after: `L26298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L26298) · [Before (L25129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L25129)

```diff
-             return null === RX ? "no answer" : RX >= 200 && RX < 300 ? null : `HTTP ${RX}`
+             return null === DC ? "no answer" : DC >= 200 && DC < 300 ? null : `HTTP ${DC}`
```

#### 1595. `bundles/bloxd.io/main.js` (Changed code · before: `L25131` → after: `L26300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L26300) · [Before (L25131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L25131)

```diff
-           var GX = CX(266);
+           var QC = lC(284);
```

#### 1596. `bundles/bloxd.io/main.js` (Changed code · before: `L25134` → after: `L26303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L26303) · [Before (L25134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L25134)

```diff
-               this.indexUrl = oX.e.urls.index, this.staticUrl = (() => {
+               this.indexUrl = KC.c.urls.index, this.staticUrl = (() => {
```

#### 1597. `bundles/bloxd.io/main.js` (Changed code · before: `L25136` → after: `L26305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L26305) · [Before (L25136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L25136)

```diff
-                 const XX = new hX((0, aX.f)() ? 1 : 8, LX.k);
+                 const CC = new hC((0, aC.h)() ? 1 : 8, vC.i);
```

#### 1598. `bundles/bloxd.io/main.js` (Changed code · before: `L25138-L25139` → after: `L26307-L26308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26307-L26308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L26307-L26308) · [Before (L25138-L25139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L25138-L25139)

```diff
-                 let RX = `https://static${XX.index}.bloxd.io`;
-                 return (0, AX.isDiscordClient)() ? RX = `https://${oX.e.discordDomain}/bloxd-static/${XX.index}` : (0, aX.f)() && (RX = `https://static${XX.index}.preprod.bloxd.io`), (0, GX.c)((() => {
+                 let DC = `https://static${CC.index}.bloxd.io`;
+                 return (0, AC.isDiscordClient)() ? DC = `https://${KC.c.discordDomain}/bloxd-static/${CC.index}` : (0, aC.h)() && (DC = `https://static${CC.index}.preprod.bloxd.io`), (0, QC.e)((() => {
```

#### 1599. `bundles/bloxd.io/main.js` (Changed code · before: `L25142` → after: `L26311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L26311) · [Before (L25142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L25142)

```diff
-               })(), this.s3Url = oX.e.urls.s3, this.texturePackUrl = (0, AX.isDiscordClient)() ? `https://${oX.e.discordDomain}/texture-pack` : "https://raw.githubusercontent.com/Bloxdy/texturePacks/main/_json", this.wsUrlPrefix = (0, aX.n)() ? "ws://" : "wss://"
+               })(), this.s3Url = KC.c.urls.s3, this.texturePackUrl = (0, AC.isDiscordClient)() ? `https://${KC.c.discordDomain}/texture-pack` : "https://raw.githubusercontent.com/Bloxdy/texturePacks/main/_json", this.wsUrlPrefix = (0, aC.n)() ? "ws://" : "wss://"
```

#### 1600. `bundles/bloxd.io/main.js` (Changed code · before: `L25145` → after: `L26314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L26314) · [Before (L25145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L25145)

```diff
-               return (0, AX.isDiscordClient)() ? `https://${oX.e.discordDomain}/social/${XX}` : (0, nX.J)(XX)
+               return (0, AC.isDiscordClient)() ? `https://${KC.c.discordDomain}/social/${CC}` : (0, PC.M)(CC)
```

#### 1601. `bundles/bloxd.io/main.js` (Changed code · before: `L25152` → after: `L26321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L26321) · [Before (L25152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L25152)

```diff
-                   const RX = (0, iX.R)(XX);
+                   const DC = (0, LC.T)(CC);
```

#### 1602. `bundles/bloxd.io/main.js` (Changed code · before: `L25158` → after: `L26327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L26327) · [Before (L25158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L25158)

```diff
-                   return `game/${fX}/${CX}`
+                   return `game/${oC}/${lC}`
```

#### 1603. `bundles/bloxd.io/main.js` (Changed code · before: `L25161-L25162` → after: `L26330-L26331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26330-L26331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L26330-L26331) · [Before (L25161-L25162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L25161-L25162)

```diff
-                 RX = `wss://${oX.e.discordDomain}/${CX}`
-               } else RX = `${NX.wsUrlPrefix}${XX}`;
+                 DC = `wss://${KC.c.discordDomain}/${lC}`
+               } else DC = `${rC.wsUrlPrefix}${CC}`;
```

#### 1604. `bundles/bloxd.io/main.js` (Changed code · before: `L25169` → after: `L26338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L26338) · [Before (L25169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L25169)

```diff
-         }, , , , , (XX, RX, CX) => {
+         }, , (CC, DC, lC) => {
```

#### 1605. `bundles/bloxd.io/main.js` (Changed code · before: `L25171` → after: `L26340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L26340) · [Before (L25171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L25171)

```diff
-             e: () => LX
+             c: () => vC
```

#### 1606. `bundles/bloxd.io/main.js` (Changed code · before: `L25173-L25176` → after: `L26342-L26345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26342-L26345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L26342-L26345) · [Before (L25173-L25176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L25173-L25176)

```diff
-           var fX = CX(381),
-             aX = CX(210),
-             nX = CX(216),
-             AX = CX(225);
+           var oC = lC(368),
+             aC = lC(226),
+             PC = lC(231),
+             AC = lC(242);
```

#### 1607. `bundles/bloxd.io/main.js` (Changed code · before: `L25178` → after: `L26347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L26347) · [Before (L25178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L25178)

```diff
-           var iX = CX(148);
+           var LC = lC(157);
```

#### 1608. `bundles/bloxd.io/main.js` (Changed code · before: `L25181` → after: `L26350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L26350) · [Before (L25181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L25181)

```diff
-               this.kd = XX, this.clientEnvironment = void 0, this.discordClientID = void 0, this.discordEmojiId = void 0, this.discordDomain = void 0, this.urls = void 0, this.discordRoutePrefix = ".proxy", this.clientEnvironment = this.getClientEnvironment(), this.discordClientI … [truncated]
+               this.Xc = CC, this.clientEnvironment = void 0, this.discordClientID = void 0, this.discordEmojiId = void 0, this.discordDomain = void 0, this.urls = void 0, this.discordRoutePrefix = ".proxy", this.clientEnvironment = this.getClientEnvironment(), this.discordClientI … [truncated]
```

#### 1609. `bundles/bloxd.io/main.js` (Changed code · before: `L25190` → after: `L26359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L26359) · [Before (L25190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L25190)

```diff
-               return oX ? fX.d.LOCAL : this.kd.isPreprod ? fX.d.PREPROD : fX.d.PRODUCTION
+               return KC ? oC.b.LOCAL : this.Xc.isPreprod ? oC.b.PREPROD : oC.b.PRODUCTION
```

#### 1610. `bundles/bloxd.io/main.js` (Changed code · before: `L25194` → after: `L26363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L26363) · [Before (L25194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L25194)

```diff
-               return null !== (XX = this.kd.client) && void 0 !== XX && XX.isDiscord ? `https://${this.discordDomain}/index` : AX.d ? "https://bloxd.io" : (0, AX.n)() ? `http://${nX.b.localDomain}:${AX.j.indexServerPort}` : this.kd.urls.productionIndexUrl()
+               return null !== (CC = this.Xc.client) && void 0 !== CC && CC.isDiscord ? `https://${this.discordDomain}/index` : AC.e ? "https://bloxd.io" : (0, AC.n)() ? `http://${PC.d.localDomain}:${AC.k.indexServerPort}` : this.Xc.urls.productionIndexUrl()
```

#### 1611. `bundles/bloxd.io/main.js` (Changed code · before: `L25198` → after: `L26367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L26367) · [Before (L25198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L25198)

```diff
-               return null !== (RX = this.kd.client) && void 0 !== RX && RX.isDiscord ? `https://${this.discordDomain}/s3` : oX && nX.b.useLocalDatabase ? `${XX}/local-s3/bloxdhop` : "https://cdn.bloxd.io"
+               return null !== (DC = this.Xc.client) && void 0 !== DC && DC.isDiscord ? `https://${this.discordDomain}/s3` : KC && PC.d.useLocalDatabase ? `${CC}/local-s3/bloxdhop` : "https://cdn.bloxd.io"
```

#### 1612. `bundles/bloxd.io/main.js` (Changed code · before: `L25214-L25215` → after: `L26383-L26384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26383-L26384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L26383-L26384) · [Before (L25214-L25215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L25214-L25215)

```diff
-                   console.warn(`The ${XX} environment variable is improperly formatted in production mode. Any Discord integrations will break as a consequence.`)
-                 } else console.warn(`The ${XX} environment variable is missing in production mode. Any Discord integrations will break as a consequence.`);
+                   console.warn(`The ${CC} environment variable is improperly formatted in production mode. Any Discord integrations will break as a consequence.`)
+                 } else console.warn(`The ${CC} environment variable is missing in production mode. Any Discord integrations will break as a consequence.`);
```

#### 1613. `bundles/bloxd.io/main.js` (Changed code · before: `L25218` → after: `L26387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L26387) · [Before (L25218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L25218)

```diff
-               return this.kd.isPreprod ? aX.d.discordPreprodId : aX.d.discordProductionId
+               return this.Xc.isPreprod ? aC.c.discordPreprodId : aC.c.discordProductionId
```

#### 1614. `bundles/bloxd.io/main.js` (Changed code · before: `L25224` → after: `L26393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L26393) · [Before (L25224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L25224)

```diff
-             isPreprod: (0, AX.f)(),
+             isPreprod: (0, AC.h)(),
```

#### 1615. `bundles/bloxd.io/main.js` (Changed code · before: `L25232` → after: `L26401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L26401) · [Before (L25232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L25232)

```diff
-         }, , , , , (XX, RX, CX) => {
+         }, , , , , , , , (CC, DC, lC) => {
```

#### 1616. `bundles/bloxd.io/main.js` (Changed code · before: `L25234-L25236` → after: `L26403-L26406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26403-L26406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L26403-L26406) · [Before (L25234-L25236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L25234-L25236)

```diff
-             d: () => LX,
-             h: () => nX,
-             k: () => aX,
+             e: () => vC,
+             i: () => PC,
+             l: () => aC,
+             m: () => LC,
```

#### 1617. `bundles/bloxd.io/main.js` (Changed code · before: `L25250` → after: `L26419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L26419) · [Before (L25250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L25250)

```diff
-             const CX = null !== (RX = null === XX || void 0 === XX ? void 0 : XX.reason) && void 0 !== RX ? RX : XX && fX.get(XX);
+             const lC = null !== (DC = null === CC || void 0 === CC ? void 0 : CC.reason) && void 0 !== DC ? DC : CC && oC.get(CC);
```

#### 1618. `bundles/bloxd.io/main.js` (Changed code · before: `L25312` → after: `L26481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L26481) · [Before (L25312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L25312)

```diff
-         }, , , , , (XX, RX, CX) => {
+         }, , , , , , , , , (CC, DC, lC) => {
```

#### 1619. `bundles/bloxd.io/main.js` (Changed code · before: `L25314-L25315` → after: `L26483-L26484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26483-L26484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L26483-L26484) · [Before (L25314-L25315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L25314-L25315)

```diff
-             c: () => uX,
-             e: () => WX,
+             d: () => EC,
+             f: () => uC,
```

#### 1620. `bundles/bloxd.io/main.js` (Changed code · before: `L25317-L25318` → after: `L26486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L26486) · [Before (L25317-L25318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L25317-L25318)

```diff
-             j: () => GX,
-             n: () => NX,
+             k: () => QC,
```

#### 1621. `bundles/bloxd.io/main.js` (Changed code · before: `L25323-L25327` → after: `L26490-L26496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26490-L26496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L26490-L26496) · [Before (L25323-L25327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L25323-L25327)

```diff
-             y: () => VX,
-             B: () => JX,
-             F: () => BX,
-             J: () => zX,
-             L: () => ZX,
+             w: () => xC,
+             A: () => IC,
+             D: () => ZC,
+             G: () => SC,
+             I: () => sC,
+             M: () => wC,
+             N: () => jC,
```

#### 1622. `bundles/bloxd.io/main.js` (Changed code · before: `L25330-L25331` → after: `L26500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L26500) · [Before (L25330-L25331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L25330-L25331)

```diff
-             V: () => UX,
-             Y: () => kX
+             V: () => eC
```

#### 1623. `bundles/bloxd.io/main.js` (Changed code · before: `L25333-L25336` → after: `L26502-L26505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26502-L26505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L26502-L26505) · [Before (L25333-L25336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L25333-L25336)

```diff
-           var fX = CX(1310),
-             aX = CX(225),
-             nX = CX(685),
-             AX = CX(216);
+           var oC = lC(1347),
+             aC = lC(242),
+             PC = lC(702),
+             AC = lC(231);
```

#### 1624. `bundles/bloxd.io/main.js` (Changed code · before: `L25354` → after: `L26523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L26523) · [Before (L25354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L25354)

```diff
-               return void 0 === RX ? XX : `[${XX}${RX}]`
+               return void 0 === DC ? CC : `[${CC}${DC}]`
```

#### 1625. `bundles/bloxd.io/main.js` (Changed code · before: `L25358` → after: `L26527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L26527) · [Before (L25358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L25358)

```diff
-             dX = new RegExp(`^[0-9A-Z]?(?:${LX(["anal","ass","bum","butt","cok","coon","cox","crap","cum","fak","hoar","hore","jap","kum","lust","mong","muff","nob","poon","scat","sob","spac","spic","tit"])})$`);
+             cC = new RegExp(`^[0-9A-Z]?(?:${vC(["anal","ass","bum","butt","cok","coon","cox","crap","cum","fak","hoar","hore","jap","kum","lust","mong","muff","nob","poon","scat","sob","spac","spic","tit"])})$`);
```

#### 1626. `bundles/bloxd.io/main.js` (Changed code · before: `L25363` → after: `L26532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L26532) · [Before (L25363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L25363)

```diff
-           var PX = CX(658);
+           var kC = lC(673);
```

#### 1627. `bundles/bloxd.io/main.js` (Changed code · before: `L25367` → after: `L26536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L26536) · [Before (L25367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L25367)

```diff
-             return !(0, nX.E)(XX) && Date.now() - XX < GX
+             return !(0, PC.O)(CC) && Date.now() - CC < QC
```

#### 1628. `bundles/bloxd.io/main.js` (Changed code · before: `L25369` → after: `L26538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L26538) · [Before (L25369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L25369)

```diff
-           const eX = Object.values(aX.j.socialServerPorts);
+           const yC = Object.values(aC.k.socialServerPorts);
```

#### 1629. `bundles/bloxd.io/main.js` (Changed code · before: `L25376` → after: `L26545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L26545) · [Before (L25376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L25376)

```diff
-             return (0, PX.e)(XX) ? TX : QX
+             return (0, kC.c)(CC) ? RC : XC
```

#### 1630. `bundles/bloxd.io/main.js` (Changed code · before: `L25384` → after: `L26553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L26553) · [Before (L25384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L25384)

```diff
-             const RX = Object.keys(aX.j.socialServerPorts).map((XX => Number(XX)));
+             const DC = Object.keys(aC.k.socialServerPorts).map((CC => Number(CC)));
```

#### 1631. `bundles/bloxd.io/main.js` (Changed code · before: `L25389` → after: `L26558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L26558) · [Before (L25389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L25389)

```diff
-             return (0, aX.n)() ? `http://${AX.b.localDomain}:${aX.j.socialServerPorts[XX]}` : (0, aX.f)() ? `https://social${XX}.preprod.bloxd.io` : `https://social${XX}.bloxd.io`
+             return (0, aC.n)() ? `http://${AC.d.localDomain}:${aC.k.socialServerPorts[CC]}` : (0, aC.h)() ? `https://social${CC}.preprod.bloxd.io` : `https://social${CC}.bloxd.io`
```

#### 1632. `bundles/bloxd.io/main.js` (Changed code · before: `L25393` → after: `L26562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L26562) · [Before (L25393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L25393)

```diff
-             return `social_updates_${XX}`
+             return `social_updates_${CC}`
```

#### 1633. `bundles/bloxd.io/main.js` (Changed code · before: `L25411` → after: `L26580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L26580) · [Before (L25411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L25411)

```diff
-             if ((0, nX.E)(XX)) return RX.push("Party Code is empty"), RX;
+             if ((0, PC.O)(CC)) return DC.push("Party Code is empty"), DC;
```

#### 1634. `bundles/bloxd.io/main.js` (Changed code · before: `L25414` → after: `L26583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L26583) · [Before (L25414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L25414)

```diff
-             return Object.keys(aX.j.socialServerPorts).includes(String(CX)) || RX.push("First digit of Party Code must be valid Social Server index"), 0 === RX.length && hX(XX) && RX.push(yX), RX
+             return Object.keys(aC.k.socialServerPorts).includes(String(lC)) || DC.push("First digit of Party Code must be valid Social Server index"), 0 === DC.length && hC(CC) && DC.push(IC), DC
```

#### 1635. `bundles/bloxd.io/main.js` (Changed code · before: `L25419-L25420` → after: `L26588-L26589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26588-L26589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L26588-L26589) · [Before (L25419-L25420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L25419-L25420)

```diff
-             const CX = Object.keys(aX.j.socialServerPorts),
-               nX = (0, fX.c)(XX, 0, Object.keys(aX.j.socialServerPorts).length),
+             const lC = Object.keys(aC.k.socialServerPorts),
+               PC = (0, oC.c)(CC, 0, Object.keys(aC.k.socialServerPorts).length),
```

#### 1636. `bundles/bloxd.io/main.js` (Changed code · before: `L25425` → after: `L26594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L26594) · [Before (L25425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L25425)

```diff
-               const XX = `${AX}${((iX+fX)%oX).toString(36).toUpperCase()}`;
+               const CC = `${AC}${((LC+oC)%KC).toString(36).toUpperCase()}`;
```

#### 1637. `bundles/bloxd.io/main.js` (Changed code · before: `L25428` → after: `L26597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L26597) · [Before (L25428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L25428)

```diff
-             throw new Error(`Every Party Code with prefix ${AX} is profane`)
+             throw new Error(`Every Party Code with prefix ${AC} is profane`)
```

#### 1638. `bundles/bloxd.io/main.js` (Changed code · before: `L25442` → after: `L26611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L26611) · [Before (L25442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L25442)

```diff
-         }, , , , (XX, RX, CX) => {
+         }, , , , , , , , (CC, DC, lC) => {
```

#### 1639. `bundles/bloxd.io/main.js` (Changed code · before: `L25444-L25445` → after: `L26613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L26613) · [Before (L25444-L25445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L25444-L25445)

```diff
-             A: () => QX,
-             C: () => zX,
+             B: () => wC,
```

#### 1640. `bundles/bloxd.io/main.js` (Changed code · before: `L25447-L25449` → after: `L26615-L26617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26615-L26617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L26615-L26617) · [Before (L25447-L25449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L25447-L25449)

```diff
-             G: () => NX,
-             H: () => fR,
-             L: () => FX,
+             F: () => rC,
+             I: () => oD,
+             K: () => dC,
```

#### 1641. `bundles/bloxd.io/main.js` (Changed code · before: `L25451-L25454` → after: `L26619-L26621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26619-L26621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L26619-L26621) · [Before (L25451-L25454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L25451-L25454)

```diff
-             P: () => kX,
-             R: () => WX,
-             U: () => eX,
-             W: () => yX,
+             Q: () => eC,
+             T: () => uC,
+             X: () => yC,
```

#### 1642. `bundles/bloxd.io/main.js` (Changed code · before: `L25458-L25461` → after: `L26625-L26627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26625-L26627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L26625-L26627) · [Before (L25458-L25461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L25458-L25461)

```diff
-             c: () => KX,
-             cb: () => UX,
-             g: () => TX,
-             gb: () => pX,
+             db: () => qC,
+             e: () => FC,
+             fb: () => TC,
```

#### 1643. `bundles/bloxd.io/main.js` (Changed code · before: `L25464` → after: `L26630-L26631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26630-L26631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L26630-L26631) · [Before (L25464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L25464)

```diff
-             l: () => iR,
+             k: () => vD,
+             kb: () => SC,
```

#### 1644. `bundles/bloxd.io/main.js` (Changed code · before: `L25466-L25467` → after: `L26633-L26635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26633-L26635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L26633-L26635) · [Before (L25466-L25467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L25466-L25467)

```diff
-             m: () => MX,
-             ob: () => vX,
+             mb: () => tC,
+             o: () => LD,
+             p: () => UC,
```

#### 1645. `bundles/bloxd.io/main.js` (Changed code · before: `L25469` → after: `L26637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L26637) · [Before (L25469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L25469)

```diff
-             rb: () => SX,
+             qb: () => nC,
```

#### 1646. `bundles/bloxd.io/main.js` (Changed code · before: `L25474` → after: `L26641-L26643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26641-L26643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L26641-L26643) · [Before (L25474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L25474)

```diff
-             x: () => xX
+             x: () => OC,
+             y: () => MC,
+             z: () => XC
```

#### 1647. `bundles/bloxd.io/main.js` (Changed code · before: `L25476-L25487` → after: `L26645-L26656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26645-L26656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L26645-L26656) · [Before (L25476-L25487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L25476-L25487)

```diff
-           var fX = CX(1166),
-             aX = CX(1317),
-             nX = CX(879),
-             AX = CX(395),
-             oX = CX(1157),
-             iX = CX(1323),
-             LX = CX(685),
-             cX = CX(1329),
-             dX = CX(663),
-             hX = CX(381),
-             PX = CX(691),
-             GX = CX(219);
+           var oC = lC(1185),
+             aC = lC(1361),
+             PC = lC(907),
+             AC = lC(382),
+             KC = lC(1180),
+             LC = lC(1363),
+             vC = lC(702),
+             bC = lC(1370),
+             cC = lC(682),
+             hC = lC(368),
+             kC = lC(710),
+             QC = lC(235);
```

#### 1648. `bundles/bloxd.io/main.js` (Changed code · before: `L25492` → after: `L26661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L26661) · [Before (L25492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L25492)

```diff
-             return !(0, LX.E)((0, AX.Ze)(XX))
+             return !(0, vC.O)((0, AC.re)(CC))
```

#### 1649. `bundles/bloxd.io/main.js` (Changed code · before: `L25501` → after: `L26670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L26670) · [Before (L25501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L25501)

```diff
-             return !bX(RX) || null === (CX = null === (fX = (0, nX.m)(XX)) || void 0 === fX ? void 0 : fX.canJoinPublicRequestedLobbyName) || void 0 === CX || CX
+             return !iC(DC) || null === (lC = null === (oC = (0, PC.h)(CC)) || void 0 === oC ? void 0 : oC.canJoinPublicRequestedLobbyName) || void 0 === lC || lC
```

#### 1650. `bundles/bloxd.io/main.js` (Changed code · before: `L25505` → after: `L26674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L26674) · [Before (L25505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L25505)

```diff
-             return aX.i.lobbyNameIsGuild(XX) ? fX.b.DISCORD_GUILD : aX.e.lobbyNameIsDm(XX) ? fX.b.DISCORD_DM : fX.b.STANDARD
+             return aC.o.lobbyNameIsGuild(CC) ? oC.c.DISCORD_GUILD : aC.l.lobbyNameIsDm(CC) ? oC.c.DISCORD_DM : oC.c.STANDARD
```

#### 1651. `bundles/bloxd.io/main.js` (Changed code · before: `L25511` → after: `L26680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L26680) · [Before (L25511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L25511)

```diff
-               const aX = (0, AX.Ze)(XX);
+               const aC = (0, AC.re)(CC);
```

#### 1652. `bundles/bloxd.io/main.js` (Changed code · before: `L25515-L25516` → after: `L26684-L26685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26684-L26685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L26684-L26685) · [Before (L25515-L25516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L25515-L25516)

```diff
-                 const nX = (null !== (RX = null === (CX = XX.match(/^0+\d/)) || void 0 === CX || null === (fX = CX[0]) || void 0 === fX ? void 0 : fX.length) && void 0 !== RX ? RX : 1) - 1;
-                 XX = `${"0".repeat(nX)}${aX}`
+                 const PC = (null !== (DC = null === (lC = CC.match(/^0+\d/)) || void 0 === lC || null === (oC = lC[0]) || void 0 === oC ? void 0 : oC.length) && void 0 !== DC ? DC : 1) - 1;
+                 CC = `${"0".repeat(PC)}${aC}`
```

#### 1653. `bundles/bloxd.io/main.js` (Changed code · before: `L25532` → after: `L26701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L26701) · [Before (L25532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L25532)

```diff
-             if (null === (RX = null === (CX = (0, nX.m)(oX)) || void 0 === CX ? void 0 : CX.canCreateCustomLobbies) || void 0 === RX || RX || fX.push("This game does not support creating custom lobbies"), XX.listedOptions.emojis && (iX = XX.listedOptions.emojis, /^[\p{Emoji}]{1,3 … [truncated]
+             if (null === (DC = null === (lC = (0, PC.h)(KC)) || void 0 === lC ? void 0 : lC.canCreateCustomLobbies) || void 0 === DC || DC || oC.push("This game does not support creating custom lobbies"), CC.listedOptions.emojis && (LC = CC.listedOptions.emojis, /^[\p{Emoji}]{1,3 … [truncated]
```

#### 1654. `bundles/bloxd.io/main.js` (Changed code · before: `L25535` → after: `L26704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L26704) · [Before (L25535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L25535)

```diff
-               XX.worldOptions.voidDeathHeight && (RX < cX.H || RX > cX.D) && fX.push(`Void Death Height must be between ${cX.H} and ${cX.D}`), XX.worldOptions.worldBorder && (CX < cX.I || CX > cX.F) && fX.push(`World Border must be between ${cX.I} and ${cX.F}`), XX.worldOptions.w … [truncated]
+               CC.worldOptions.voidDeathHeight && (DC < bC.L || DC > bC.H) && oC.push(`Void Death Height must be between ${bC.L} and ${bC.H}`), CC.worldOptions.worldBorder && (lC < bC.O || lC > bC.I) && oC.push(`World Border must be between ${bC.O} and ${bC.I}`), CC.worldOptions.w … [truncated]
```

#### 1655. `bundles/bloxd.io/main.js` (Changed code · before: `L25541` → after: `L26710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L26710) · [Before (L25541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L25541)

```diff
-             return XX !== fX.f && (void 0 !== (0, GX.d)(nX.c, XX) || (0, oX.j)(XX))
+             return CC !== oC.i && (void 0 !== (0, QC.d)(PC.d, CC) || (0, KC.l)(CC))
```

#### 1656. `bundles/bloxd.io/main.js` (Changed code · before: `L25547` → after: `L26716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L26716) · [Before (L25547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L25547)

```diff
-               const CX = /^[a-z]+:\/\//i.test(XX) ? XX : `https://${XX}`;
+               const lC = /^[a-z]+:\/\//i.test(CC) ? CC : `https://${CC}`;
```

#### 1657. `bundles/bloxd.io/main.js` (Changed code · before: `L25556` → after: `L26725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L26725) · [Before (L25556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L25556)

```diff
-             const AX = Object.values(hX.f).find((XX => XX === `${aX}.${nX}`));
+             const AC = Object.values(hC.f).find((CC => CC === `${aC}.${PC}`));
```

#### 1658. `bundles/bloxd.io/main.js` (Changed code · before: `L25579` → after: `L26748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L26748) · [Before (L25579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L25579)

```diff
-             } : RX && (0, iX.e)(XX).length < iX.w ? {
+             } : DC && (0, LC.c)(CC).length < LC.s ? {
```

#### 1659. `bundles/bloxd.io/main.js` (Changed code · before: `L25582` → after: `L26751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L26751) · [Before (L25582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L25582)

```diff
-                 min: String(iX.w)
+                 min: String(LC.s)
```

#### 1660. `bundles/bloxd.io/main.js` (Changed code · before: `L25596` → after: `L26765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L26765) · [Before (L25596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L25596)

```diff
-                     if ("string" !== typeof RX.type) throw new Error(`Unknown schema type. typeof schema.type: ${typeof RX.type}. schema.type: ${RX.type}`);
+                     if ("string" !== typeof DC.type) throw new Error(`Unknown schema type. typeof schema.type: ${typeof DC.type}. schema.type: ${DC.type}`);
```

#### 1661. `bundles/bloxd.io/main.js` (Changed code · before: `L25649` → after: `L26818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L26818) · [Before (L25649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L25649)

```diff
-           const tX = [0, 1, 8, 255, "length", 2, 3, "a", 143, "undefined", void 0, 10, "d", 195, 63, 6, "fromCodePoint", 7, 12, "push", 72, 81, "c"];
+           const NC = [0, 1, 8, 255, "length", "undefined", void 0, "d", 112, 187, 239, 63, 6, "fromCodePoint", 7, 12, "push", "c"];
```

#### 1662. `bundles/bloxd.io/main.js` (Changed code · before: `L25652` → after: `L26821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L26821) · [Before (L25652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L25652)

```diff
-             return XX[tX[4]] = tX[1], typeof YX[XX[tX[0]]] === tX[9] ? YX[XX[tX[0]]] = function(XX) {
+             return CC[NC[4]] = NC[1], typeof VC[CC[NC[0]]] === NC[5] ? VC[CC[NC[0]]] = function(CC) {
```

#### 1663. `bundles/bloxd.io/main.js` (Changed code · before: `L25655` → after: `L26824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L26824) · [Before (L25655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L25655)

```diff
-                 var iX = 'q_c~wKl/$)a=W1I,<ifRDMFO{]t`Xj%|PA*dhpNg#soHBrQ+@9Tk}7UuY:nC0eZz(E;G8LVvS!m"J&>.2?^36xy[54b'.indexOf(RX[oX]);
+                 var LC = '~DgpFs6@BCyI^:n}JG$jzl"VO)=45(ZER1<`8v2!|3?H7dTMXwi{#Y.hA>LWeq[m]bSN*/c+&;or9u%UPKa_fQ,kxt0'.indexOf(DC[KC]);
```

#### 1664. `bundles/bloxd.io/main.js` (Changed code · before: `L25662` → after: `L26831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L26831) · [Before (L25662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L25662)

```diff
-                     } while (nX > tX[17]);
+                     } while (PC > NC[14]);
```

#### 1665. `bundles/bloxd.io/main.js` (Changed code · before: `L25670-L25671` → after: `L26839-L26840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26839-L26840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L26839-L26840) · [Before (L25670-L25671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L25670-L25671)

```diff
-           function XR(XX) {
-             return typeof wX !== tX[9] && wX ? (new wX).decode(new HX(XX)) : typeof sX !== tX[9] && sX ? sX.from(XX).toString("utf-8") : EX(XX)
+           function CD(...CC) {
+             return CC[NC[4]] = NC[1], typeof mC !== NC[5] && mC ? (new mC).decode(new fC(CC[NC[0]])) : typeof GC !== NC[5] && GC ? GC.from(CC[NC[0]]).toString("utf-8") : YC(CC[NC[0]])
```

#### 1666. `bundles/bloxd.io/main.js` (Changed code · before: `L25683` → after: `L26852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L26852) · [Before (L25683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L25683)

```diff
-                 colour: CX ? dX.x[CX] : void 0
+                 colour: lC ? cC.l[lC] : void 0
```

#### 1667. `bundles/bloxd.io/main.js` (Changed code · before: `L25690` → after: `L26859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L26859) · [Before (L25690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L25690)

```diff
-             return XX > 999999 ? `${(XX/1e6).toFixed(RX)}m` : XX > 999 ? `${(XX/1e3).toFixed(RX)}k` : XX.toString()
+             return CC > 999999 ? `${(CC/1e6).toFixed(DC)}m` : CC > 999 ? `${(CC/1e3).toFixed(DC)}k` : CC.toString()
```

#### 1668. `bundles/bloxd.io/main.js` (Changed code · before: `L25692-L25693` → after: `L26861-L26862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26861-L26862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L26861-L26862) · [Before (L25692-L25693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L25692-L25693)

```diff
-           RR(YX = {}, DX = ["QHy|<J*2BIVPdIdf", '(!g)9k]djfsdcp~pZIwmm@z1+MgXB3jju*dPT8Ks8)ri`NqHoO_"1', "P~4lK.Zf(,~<$,>t", ",9/))Zg_>=||W~2*}W|JBYIc", "pO(UR3R+if!P,^.tTELtC7!_", "3rpX;61]+M=8HIN]W9u!`Uq", 'E8|}nSH+^,i"|`h|I)U|4!4xoZeCledirOLmde":8)FDPvgf,W~&{', "Q8tk&:X{r7=SEh … [truncated]
-             RR(XX[tX[4]] = tX[0], XX[tX[7]] = [function() {
+           DD(VC = {}, HC = ["1*_Y8.bD8:mcM_]ZGe&w9h]T7Irw}=(`@`A6", "NE}CcoR$:l!@N2+)nCLR`.D`w^$&`4G46+,9yK$OJ$TnS)s$~wD", "&Wfs?P+D", "rz6#@om{Cnna*W<8", '4vR.2ap:[$f}bX#4z=*=oej@xG%u(X"3yT~1Hrx[y[5b:8A`6RG62A~', ',!eyeu"o;G', "@RH(%oDKb}0c]W:z@H<4{T|T>z3Xi:j3*;4Ra_dmPe<XIg", "^ … [truncated]
+             var CC, DC, lC, oC = [function() {
```

#### 1669. `bundles/bloxd.io/main.js` (Changed code · before: `L25701` → after: `L26870-L26871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26870-L26871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L26870-L26871) · [Before (L25701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L25701)

```diff
-             }], XX[tX[1]] = tX[10], XX[tX[5]] = []);
+             }];
+             DD(CC = void 0, DC = []);
```

#### 1670. `bundles/bloxd.io/main.js` (Changed code · before: `L25703` → after: `L26873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L26873) · [Before (L25703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L25703)

```diff
-               RR(XX[tX[1]] = Object, XX[tX[5]][tX[19]]("".__proto__.constructor.name))
+               DD(CC = Object, DC[NC[16]]("".__proto__.constructor.name))
```

#### 1671. `bundles/bloxd.io/main.js` (Changed code · before: `L25705-L25708` → after: `L26875-L26879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26875-L26879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L26875-L26879) · [Before (L25705-L25708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L25705-L25708)

```diff
-             XX: for (XX[tX[6]] = tX[0]; XX[tX[6]] < XX[tX[7]][tX[4]]; XX[tX[6]]++) try {
-               for (XX[tX[1]] = XX[tX[7]][XX[tX[6]]](), XX[-tX[8]] = tX[0]; XX[-tX[8]] < XX[tX[5]][tX[4]]; XX[-tX[8]]++)
-                 if (typeof XX[tX[1]][XX[tX[5]][XX[-tX[8]]]] === tX[9]) continue XX;
-               return XX[tX[1]]
+             CC: for (lC = NC[0]; lC < oC[NC[4]]; lC++) try {
+               var aC;
+               for (CC = oC[lC](), aC = NC[0]; aC < DC[NC[4]]; aC++)
+                 if (typeof CC[DC[aC]] === NC[5]) continue CC;
+               return CC
```

#### 1672. `bundles/bloxd.io/main.js` (Changed code · before: `L25710-L25712` → after: `L26881-L26884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26881-L26884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L26881-L26884) · [Before (L25710-L25712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L25710-L25712)

```diff
-             return XX[tX[1]] || this
-           }() || {}, wX = IX.TextDecoder, HX = IX.Uint8Array, sX = IX.bd, OX = IX.String || String, gX = IX.Array || Array, EX = function(...XX) {
-             return RR(XX[tX[4]] = tX[0], XX[-tX[20]] = new gX(128), XX[tX[21]] = OX[tX[16]] || OX.fromCharCode, XX[tX[11]] = []),
+             return CC || this
+           }() || {}, mC = WC.TextDecoder, fC = WC.Uint8Array, GC = WC.Yb, gC = WC.String || String, zC = WC.Array || Array, YC = function() {
+             var CC, DC, lC = new zC(128);
+             return DD(CC = gC[NC[13]] || gC.fromCharCode, DC = []),
```

#### 1673. `bundles/bloxd.io/main.js` (Changed code · before: `L25714-L25715` → after: `L26886-L26887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26886-L26887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L26886-L26887) · [Before (L25714-L25715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L25714-L25715)

```diff
-                 for (RR(RX[tX[4]] = tX[1], RX[tX[7]] = tX[10], RX[tX[1]] = tX[10], RX[tX[13]] = RX[tX[0]][tX[4]], XX[tX[11]][tX[4]] = tX[0]), RX[tX[12]] = tX[0]; RX[tX[12]] < RX[tX[13]];) RR(RX[tX[1]] = RX[tX[0]][RX[tX[12]]++], RX[tX[1]] <= 127 ? RX[tX[7]] = RX[tX[1]] : RX[tX[1]] … [truncated]
-                 return XX[tX[11]].join("")
+                 for (DD(oC[NC[4]] = NC[1], oC[-NC[10]] = NC[6], oC[NC[9]] = NC[6], oC[NC[8]] = oC[NC[0]][NC[4]], DC[NC[4]] = NC[0]), oC[NC[7]] = NC[0]; oC[NC[7]] < oC[NC[8]];) DD(oC[NC[9]] = oC[NC[0]][oC[NC[7]]++], oC[NC[9]] <= 127 ? oC[-NC[10]] = oC[NC[9]] : oC[NC[9]] <= 223 ? o … [truncated]
+                 return DC.join("")
```

#### 1674. `bundles/bloxd.io/main.js` (Changed code · before: `L25717` → after: `L26889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L26889) · [Before (L25717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L25717)

```diff
-           }()), lX = Math[rX(94)](111 * Math[rX(95)](PX[tX[22]] * (PX[tX[22]] - tX[1]))) + 165;
+           }()), OC = Math[pC(94)](111 * Math[pC(95)](kC[NC[17]] * (kC[NC[17]] - NC[1]))) + 165;
```

#### 1675. `bundles/bloxd.io/main.js` (Changed code · before: `L25732-L25754` → after: `L26904-L26926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26904-L26926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L26904-L26926) · [Before (L25732-L25754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L25732-L25754)

```diff
-             CX: "texture",
-             fX: "minLifeTime",
-             aX: "maxLifeTime",
-             nX: "minEmitPower",
-             AX: "maxEmitPower",
-             oX: "minSize",
-             iX: "maxSize",
-             LX: "gravity",
-             cX: "velocityGradients",
-             dX: "timeFraction",
-             hX: "factor",
-             PX: "factor2",
-             GX: "colorGradients",
-             NX: "minColor",
-             eX: "maxColor",
-             bX: "color",
- ... (7 more removed lines; see GitHub link above)
+             na: "texture",
+             wa: "minLifeTime",
+             ua: "maxLifeTime",
+             ja: "minEmitPower",
+             Sa: "maxEmitPower",
+             Ba: "minSize",
+             sa: "maxSize",
+             Ua: "gravity",
+             Ta: "velocityGradients",
+             da: "timeFraction",
+             Ma: "factor",
+             Ia: "factor2",
+             ea: "colorGradients",
+             qa: "minColor",
+             ta: "maxColor",
+             Fa: "color",
+ ... (7 more added lines; see GitHub link above)
```

#### 1676. `bundles/bloxd.io/main.js` (Changed code · before: `L25758` → after: `L26930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L26930) · [Before (L25758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L25758)

```diff
-             return aR(XX, (XX => nR[XX] ? nR[XX] : (console.error(`Unknown particle system option key: ${XX}.`), XX)))
+             return aD(CC, (CC => PD[CC] ? PD[CC] : (console.error(`Unknown particle system option key: ${CC}.`), CC)))
```

#### 1677. `bundles/bloxd.io/main.js` (Changed code · before: `L25769` → after: `L26941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L26941) · [Before (L25769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L25769)

```diff
-         }, , , (XX, RX, CX) => {
+         }, , , , , , (CC, DC, lC) => {
```

#### 1678. `bundles/bloxd.io/main.js` (Changed code · before: `L25775` → after: `L26945-L26947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26945-L26947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L26945-L26947) · [Before (L25775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L25775)

```diff
-             m: () => iX
+             l: () => AC,
+             o: () => KC,
+             r: () => LC
```

#### 1679. `bundles/bloxd.io/main.js` (Changed code · before: `L25777` → after: `L26949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L26949) · [Before (L25777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L25777)

```diff
-           var fX = CX(381);
+           var oC = lC(368);
```

#### 1680. `bundles/bloxd.io/main.js` (Changed code · before: `L25795` → after: `L26967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L26967) · [Before (L25795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L25795)

```diff
-               return `${XX}-${RX=RX.padStart(this.MIN_SNOWFLAKE_LENGTH,"0")}`
+               return `${CC}-${DC=DC.padStart(this.MIN_SNOWFLAKE_LENGTH,"0")}`
```

#### 1681. `bundles/bloxd.io/main.js` (Changed code · before: `L25804` → after: `L26976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L26976) · [Before (L25804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L25804)

```diff
-                   throw new Error(`Failed to parse Discord-context parameters: ${JSON.stringify(XX)}`)
+                   throw new Error(`Failed to parse Discord-context parameters: ${JSON.stringify(CC)}`)
```

#### 1682. `bundles/bloxd.io/main.js` (Changed code · before: `L25854-L25856` → after: `L27026-L27028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27026-L27028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L27026-L27028) · [Before (L25854-L25856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L25854-L25856)

```diff
-             [fX.d.LOCAL]: "http://localhost:3000/auth-callback/discord",
-             [fX.d.PREPROD]: "https://preprod.bloxd.io/auth-callback/discord",
-             [fX.d.PRODUCTION]: "https://bloxd.io/auth-callback/discord"
+             [oC.b.LOCAL]: "http://localhost:3000/auth-callback/discord",
+             [oC.b.PREPROD]: "https://preprod.bloxd.io/auth-callback/discord",
+             [oC.b.PRODUCTION]: "https://bloxd.io/auth-callback/discord"
```

#### 1683. `bundles/bloxd.io/main.js` (Changed code · before: `L25858` → after: `L27030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L27030) · [Before (L25858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L25858)

```diff
-         }, , , , , , (XX, RX, CX) => {
+         }, , (CC, DC, lC) => {
```

#### 1684. `bundles/bloxd.io/main.js` (Changed code · before: `L25860-L25862` → after: `L27032-L27034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27032-L27034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L27032-L27034) · [Before (L25860-L25862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L25860-L25862)

```diff
-             e: () => AX,
-             f: () => PX,
-             i: () => cX,
+             c: () => AC,
+             g: () => kC,
+             k: () => bC,
```

#### 1685. `bundles/bloxd.io/main.js` (Changed code · before: `L25866-L25867` → after: `L27039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L27039) · [Before (L25866-L25867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L25866-L25867)

```diff
-             v: () => aX,
-             w: () => nX
+             s: () => PC
```

#### 1686. `bundles/bloxd.io/main.js` (Changed code · before: `L25882` → after: `L27054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L27054) · [Before (L25882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L25882)

```diff
-             return RX.length >= nX ? RX : null
+             return DC.length >= PC ? DC : null
```

#### 1687. `bundles/bloxd.io/main.js` (Changed code · before: `L25886` → after: `L27058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L27058) · [Before (L25886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L25886)

```diff
-             return CX ? `/${XX}/${RX}/${encodeURIComponent(CX)}` : `/${XX}/${RX}`
+             return lC ? `/${CC}/${DC}/${encodeURIComponent(lC)}` : `/${CC}/${DC}`
```

#### 1688. `bundles/bloxd.io/main.js` (Changed code · before: `L25895` → after: `L27067`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L27067) · [Before (L25895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L25895)

```diff
-             return XX.urlId ? iX("player", XX.urlId, null !== (RX = oX(XX.name)) && void 0 !== RX ? RX : XX.name) : `/player/${encodeURIComponent(XX.name)}`
+             return CC.urlId ? LC("player", CC.urlId, null !== (DC = KC(CC.name)) && void 0 !== DC ? DC : CC.name) : `/player/${encodeURIComponent(CC.name)}`
```

#### 1689. `bundles/bloxd.io/main.js` (Changed code · before: `L25920` → after: `L27092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L27092) · [Before (L25920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L25920)

```diff
-         }, , , , , , (XX, RX, CX) => {
+         }, , , , , , , (CC, DC, lC) => {
```

#### 1690. `bundles/bloxd.io/main.js` (Changed code · before: `L25922-L25923` → after: `L27094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L27094) · [Before (L25922-L25923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L25922-L25923)

```diff
-             C: () => aX,
-             D: () => QX,
+             B: () => oC,
```

#### 1691. `bundles/bloxd.io/main.js` (Changed code · before: `L25927-L25928` → after: `L27098-L27101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27098-L27101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L27098-L27101) · [Before (L25927-L25928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L25927-L25928)

```diff
-             K: () => LX,
-             N: () => AX,
+             L: () => iC,
+             O: () => rC,
+             R: () => vC,
+             T: () => AC,
```

#### 1692. `bundles/bloxd.io/main.js` (Changed code · before: `L25932-L25934` → after: `L27105-L27107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27105-L27107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L27105-L27107) · [Before (L25932-L25934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L25932-L25934)

```diff
-             i: () => GX,
-             m: () => cX,
-             q: () => nX,
+             l: () => QC,
+             p: () => bC,
+             r: () => PC,
```

#### 1693. `bundles/bloxd.io/main.js` (Changed code · before: `L25936-L25937` → after: `L27109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L27109) · [Before (L25936-L25937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L25936-L25937)

```diff
-             w: () => iX,
-             y: () => TX,
+             v: () => LC,
```

#### 1694. `bundles/bloxd.io/main.js` (Changed code · before: `L25951` → after: `L27123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L27123) · [Before (L25951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L25951)

```diff
-               return null !== (fX = null === XX || void 0 === XX ? void 0 : XX[CX]) && void 0 !== fX ? fX : ""
+               return null !== (oC = null === CC || void 0 === CC ? void 0 : CC[lC]) && void 0 !== oC ? oC : ""
```

#### 1695. `bundles/bloxd.io/main.js` (Changed code · before: `L25960` → after: `L27132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L27132) · [Before (L25960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L25960)

```diff
-             dX = ["development", "npc", "default", "superRank", "y2k", "spring", "astro", "highSociety", "bee", "medieval", "halloween2026", "y2kAlice", "y2kRoy", "y2kEla", "y2kTilly", "springHarry", "springGnome", "springPoppy", "springDaisy", "astroZara", "astroNova", "astroRex … [truncated]
+             cC = ["development", "npc", "default", "superRank", "y2k", "spring", "astro", "highSociety", "bee", "medieval", "halloween2026", "y2kAlice", "y2kRoy", "y2kEla", "y2kTilly", "springHarry", "springGnome", "springPoppy", "springDaisy", "astroZara", "astroNova", "astroRex … [truncated]
```

#### 1696. `bundles/bloxd.io/main.js` (Changed code · before: `L25971` → after: `L27143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L27143) · [Before (L25971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L25971)

```diff
-         }, , , (XX, RX, CX) => {
+         }, , , , , , , , (CC, DC, lC) => {
```

#### 1697. `bundles/bloxd.io/main.js` (Changed code · before: `L26046` → after: `L27218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L27218) · [Before (L26046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L26046)

```diff
-         }, , , (XX, RX, CX) => {
+         }, , , , , , , , (CC, DC, lC) => {
```

#### 1698. `bundles/bloxd.io/main.js` (Changed code · before: `L26050` → after: `L27221-L27222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27221-L27222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L27221-L27222) · [Before (L26050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L26050)

```diff
-             g: () => PX
+             e: () => hC,
+             i: () => kC
```

#### 1699. `bundles/bloxd.io/main.js` (Changed code · before: `L26052` → after: `L27224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L27224) · [Before (L26052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L26052)

```diff
-           var fX = CX(29),
+           var oC = lC(37),
```

#### 1700. `bundles/bloxd.io/main.js` (Changed code · before: `L26054-L26056` → after: `L27226-L27228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27226-L27228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L27226-L27228) · [Before (L26054-L26056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L26054-L26056)

```diff
-             nX = CX(34),
-             AX = CX(685),
-             oX = CX(1340);
+             PC = lC(46),
+             AC = lC(702),
+             KC = lC(1393);
```

#### 1701. `bundles/bloxd.io/main.js` (Changed code · before: `L26068-L26069` → after: `L27240-L27241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27240-L27241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L27240-L27241) · [Before (L26068-L26069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L26068-L26069)

```diff
-                 CX = nX.k.getItem(cX);
-               if ((0, AX.E)(CX) || RX.push(CX), "undefined" !== typeof navigator) {
+                 lC = PC.i.getItem(bC);
+               if ((0, AC.O)(lC) || DC.push(lC), "undefined" !== typeof navigator) {
```

#### 1702. `bundles/bloxd.io/main.js` (Changed code · before: `L26075` → after: `L27247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L27247) · [Before (L26075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L26075)

```diff
-               const fX = null !== (XX = this.getBestLanguageCodeFromCandidates(RX)) && void 0 !== XX ? XX : iX.ENGLISH;
+               const oC = null !== (CC = this.getBestLanguageCodeFromCandidates(DC)) && void 0 !== CC ? CC : LC.ENGLISH;
```

#### 1703. `bundles/bloxd.io/main.js` (Changed code · before: `L26083` → after: `L27255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L27255) · [Before (L26083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L26083)

```diff
-               null !== RX ? this.setCurrentLanguageCode(RX) : console.error(`Failed set language: could not infer language from "${XX}"`)
+               null !== DC ? this.setCurrentLanguageCode(DC) : console.error(`Failed set language: could not infer language from "${CC}"`)
```

#### 1704. `bundles/bloxd.io/main.js` (Changed code · before: `L26086` → after: `L27258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L27258) · [Before (L26086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L26086)

```diff
-               XX !== this.currentLanguageCode && (this.currentLanguageCode = XX, nX.k.setItem(cX, XX), "undefined" !== typeof document && (document.documentElement.lang = XX), LX.emit("languageCodeUpdated", XX))
+               CC !== this.currentLanguageCode && (this.currentLanguageCode = CC, PC.i.setItem(bC, CC), "undefined" !== typeof document && (document.documentElement.lang = CC), vC.emit("languageCodeUpdated", CC))
```

#### 1705. `bundles/bloxd.io/main.js` (Changed code · before: `L26113-L26128` → after: `L27285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L27285) · [Before (L26113-L26128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L26113-L26128)

```diff
-           const zX = [1, 208, 0, 193, 3, "i", "g", "e", "f", 191, 8, 255, "length", 239, 2, 169, "undefined", void 0, 111, 4, 67, "b", 63, 6, "fromCodePoint", 7, 12, "push", "a", 33554432, 67108864, "c", "d", 156, 65, 18, 28, 51, 91, 8191, 88, 13, 14, 125, 243, 69, 5, 99];
- 
-           function WX(XX) {
-             return typeof GX[XX] === zX[16] ? GX[XX] = function(...XX) {
-               for (pX(XX[zX[12]] = zX[0], XX[zX[0]] = 'K{.|$;v*^]w/&1>_z#5<[u}49+:y!FWkVDISnRPpLfoCMcsZrQBH)=gYjU~@q0,E`td3T?eNmAGJ(X726"baix8lhO%', XX[zX[1]] = "" + (XX[zX[2]] || ""), XX[zX[4]] = XX[zX[1]].length, XX[zX[9]] = [], XX[zX[7]] = zX[2], XX[zX[8]] = zX[2], XX[zX[6]] = … [truncated]
-                 if (XX[zX[5]] = XX[zX[0]].indexOf(XX[zX[1]][XX[-zX[3]]]), XX[zX[5]] !== -zX[0])
-                   if (XX[zX[6]] < zX[2]) XX[zX[6]] = XX[zX[5]];
-                   else {
-                     pX(XX[zX[6]] += XX[zX[5]] * zX[38], XX[zX[7]] |= XX[zX[6]] << XX[zX[8]], XX[zX[8]] += (XX[zX[6]] & zX[39]) > zX[40] ? zX[41] : zX[42]);
-                     do {
-                       pX(XX[zX[9]].push(XX[zX[7]] & zX[11]), XX[zX[7]] >>= zX[10], XX[zX[8]] -= zX[10])
-                     } while (XX[zX[8]] > zX[25]);
-                     XX[zX[6]] = -zX[0]
-                   } return XX[zX[6]] > -zX[0] && XX[zX[9]].push((XX[zX[7]] | XX[zX[6]] << XX[zX[8]]) & zX[11]), ZX(XX[zX[9]])
-             }(NX[XX]) : GX[XX]
-           }
+           const wC = [2, 0, 1, 8, 169, 143, 237, 7, "f", 6, "e", 255, "length", "undefined", void 0, "d", 198, 111, 201, 63, "fromCodePoint", 12, "push", "b", 248, 32, 92, 9, 39, 91, 5, 8191, 88, 13, 14, 4, 112];
```

#### 1706. `bundles/bloxd.io/main.js` (Changed code · before: `L26131` → after: `L27288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L27288) · [Before (L26131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L26131)

```diff
-             return XX[zX[12]] = zX[0], typeof bX !== zX[16] && bX ? (new bX).decode(new QX(XX[zX[2]])) : typeof TX !== zX[16] && TX ? TX.from(XX[zX[2]]).toString("utf-8") : SX(XX[zX[2]])
+             return CC[wC[12]] = wC[2], typeof iC !== wC[13] && iC ? (new iC).decode(new XC(CC[wC[1]])) : typeof RC !== wC[13] && RC ? RC.from(CC[wC[1]]).toString("utf-8") : nC(CC[wC[1]])
```

#### 1707. `bundles/bloxd.io/main.js` (Changed code · before: `L26133-L26136` → after: `L27290-L27291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27290-L27291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L27290-L27291) · [Before (L26133-L26136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L26133-L26136)

```diff
- 
-           function JX() {}
-           pX(GX = {}, NX = ["4qp(rQ<<#_(=g1|R|]s$G,D<S]", 'Bt0krjq6sduv&|~fhrMkbPAf^t#?7"t4C,v]giEF1>B!R$Lk(tR$', "Evi;_niI>uQQ{", "+CfJ.rF=X=AX{", 'zL:y@HN1"&ube+XpP[ckl):.', "Qk,(fAo9r5q)l:<[9TrvQiDZ@[({VNm:2eDyUq<<A[i&J>1", 'ie0!5)qs"E?Q0q1', 'p:jgA"b~|UC*#rfp0,om%A<=l~{.;z%F` … [truncated]
-             pX(XX[zX[12]] = zX[2], XX[zX[15]] = [function() {
+           jC(QC = {}, rC = ['k#0s"F1*(jUTsx/kpR', "u9Uxg[:Ov", "g{L$i_/,|}r8?d!XMR", "y6$n3ClGQqCtmz", 'piP,QMl/?=}aeC/ODiI,BLg=2Y4U1f<t,B"+i}||O29>*xJX8}Ts6', "iAh0fIVO=1R2bfL/j*PX4041AB}T,3QHJCiv(L.S>qA$:gTkw#rDsay9$", ')p5ZZQnve5UOeh`tEBaZo.R"mjo"+z"=72&v[a3b1p!QR', "R_}IKnl/N … [truncated]
+             var CC, DC, lC, oC = [function() {
```

#### 1708. `bundles/bloxd.io/main.js` (Changed code · before: `L26144` → after: `L27299-L27300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27299-L27300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L27299-L27300) · [Before (L26144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L26144)

```diff
-             }], XX[-zX[13]] = zX[17], XX[zX[14]] = []);
+             }];
+             jC(CC = void 0, DC = []);
```

#### 1709. `bundles/bloxd.io/main.js` (Changed code · before: `L26146` → after: `L27302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L27302) · [Before (L26146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L26146)

```diff
-               pX(XX[-zX[13]] = Object, XX[zX[14]][zX[27]]("".__proto__.constructor.name))
+               jC(CC = Object, DC[wC[22]]("".__proto__.constructor.name))
```

#### 1710. `bundles/bloxd.io/main.js` (Changed code · before: `L26148-L26151` → after: `L27304-L27308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27304-L27308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L27304-L27308) · [Before (L26148-L26151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L26148-L26151)

```diff
-             XX: for (XX[zX[4]] = zX[2]; XX[zX[4]] < XX[zX[15]][zX[12]]; XX[zX[4]]++) try {
-               for (XX[-zX[13]] = XX[zX[15]][XX[zX[4]]](), XX[zX[7]] = zX[2]; XX[zX[7]] < XX[zX[14]][zX[12]]; XX[zX[7]]++)
-                 if (typeof XX[-zX[13]][XX[zX[14]][XX[zX[7]]]] === zX[16]) continue XX;
-               return XX[-zX[13]]
+             CC: for (lC = wC[1]; lC < oC[wC[12]]; lC++) try {
+               var aC;
+               for (CC = oC[lC](), aC = wC[1]; aC < DC[wC[12]]; aC++)
+                 if (typeof CC[DC[aC]] === wC[13]) continue CC;
+               return CC
```

#### 1711. `bundles/bloxd.io/main.js` (Changed code · before: `L26153-L26155` → after: `L27310-L27312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27310-L27312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L27310-L27312) · [Before (L26153-L26155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L26153-L26155)

```diff
-             return XX[-zX[13]] || this
-           }() || {}, bX = eX.TextDecoder, QX = eX.Uint8Array, TX = eX.bd, uX = eX.String || String, jX = eX.Array || Array, SX = function(...XX) {
-             return pX(XX[zX[12]] = zX[2], XX[zX[28]] = new jX(128), XX[zX[0]] = uX[zX[24]] || uX.fromCharCode, XX[-zX[18]] = []),
+             return CC || this
+           }() || {}, iC = yC.TextDecoder, XC = yC.Uint8Array, RC = yC.Yb, EC = yC.String || String, xC = yC.Array || Array, nC = function(...CC) {
+             return jC(CC[wC[12]] = wC[1], CC[wC[23]] = new xC(128), CC[wC[24]] = EC[wC[20]] || EC.fromCharCode, CC[wC[15]] = []),
```

#### 1712. `bundles/bloxd.io/main.js` (Changed code · before: `L26157-L26158` → after: `L27314-L27315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27314-L27315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L27314-L27315) · [Before (L26157-L26158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L26157-L26158)

```diff
-                 for (pX(RX[zX[12]] = zX[0], RX[zX[0]] = zX[17], RX[zX[21]] = zX[17], RX[zX[20]] = RX[zX[2]][zX[12]], XX[-zX[18]][zX[12]] = zX[2]), RX[zX[19]] = zX[2]; RX[zX[19]] < RX[zX[20]];) pX(RX[zX[21]] = RX[zX[2]][RX[zX[19]]++], RX[zX[21]] <= 127 ? RX[zX[0]] = RX[zX[21]] : R … [truncated]
-                 return XX[-zX[18]].join("")
+                 for (jC(DC[wC[12]] = wC[2], DC[-wC[18]] = wC[14], DC[-wC[17]] = wC[14], DC[-wC[16]] = DC[wC[1]][wC[12]], CC[wC[15]][wC[12]] = wC[1]), DC[wC[15]] = wC[1]; DC[wC[15]] < DC[-wC[16]];) jC(DC[-wC[17]] = DC[wC[1]][DC[wC[15]]++], DC[-wC[17]] <= 127 ? DC[-wC[18]] = DC[-wC … [truncated]
+                 return CC[wC[15]].join("")
```

#### 1713. `bundles/bloxd.io/main.js` (Changed code · before: `L26160` → after: `L27317-L27318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27317-L27318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L27317-L27318) · [Before (L26160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L26160)

```diff
-           }()), WX(97) in JX && function(...XX) {
+           }());
+           {
```

#### 1714. `bundles/bloxd.io/main.js` (Changed code · before: `L26162` → after: `L27320-L27329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27320-L27329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L27320-L27329) · [Before (L26162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L26162)

```diff
-               return XX[zX[12]] = zX[0], XX[zX[2]][zX[0]] * zX[30] + (XX[zX[2]][zX[2]] < zX[2] ? zX[29] | XX[zX[2]][zX[2]] : XX[zX[2]][zX[2]])
+               for (jC(CC[wC[12]] = wC[2], CC[-wC[26]] = '09u72<x/[@#)POA,1BvQ|icWr3XpLRC8emDdaho+wj`$T&z%{]G}Zy>:~H6E!k.FV;*4lM"K(_N5Y^gItn?JUbfsS=q', CC[wC[23]] = "" + (CC[wC[1]] || ""), CC[-wC[18]] = CC[wC[23]].length, CC[wC[35]] = [], CC[wC[30]] = wC[1], CC[wC[8]] = wC[1], CC[ … [truncated]
+                 if (CC[wC[27]] = CC[-wC[26]].indexOf(CC[wC[23]][CC[-wC[25]]]), CC[wC[27]] !== -wC[2])
+                   if (CC[-wC[28]] < wC[1]) CC[-wC[28]] = CC[wC[27]];
+                   else {
+                     jC(CC[-wC[28]] += CC[wC[27]] * wC[29], CC[wC[30]] |= CC[-wC[28]] << CC[wC[8]], CC[wC[8]] += (CC[-wC[28]] & wC[31]) > wC[32] ? wC[33] : wC[34]);
+                     do {
+                       jC(CC[wC[35]].push(CC[wC[30]] & wC[11]), CC[wC[30]] >>= wC[3], CC[wC[8]] -= wC[3])
+                     } while (CC[wC[8]] > wC[7]);
+                     CC[-wC[28]] = -wC[2]
+                   } return CC[-wC[28]] > -wC[2] && CC[wC[35]].push((CC[wC[30]] | CC[-wC[28]] << CC[wC[8]]) & wC[11]), uC(CC[wC[35]])
```

#### 1715. `bundles/bloxd.io/main.js` (Changed code · before: `L26166-L26182` → after: `L27333-L27337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27333-L27337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L27333-L27337) · [Before (L26166-L26182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L26166-L26182)

```diff
-               switch (XX[zX[12]] = zX[0], ((XX[zX[2]] & zX[29]) !== zX[2]) * zX[0] + (XX[zX[2]] < zX[2]) * zX[14]) {
-                 case zX[2]:
-                   return [XX[zX[2]] % zX[29], Math.trunc(XX[zX[2]] / zX[30])];
-                 case zX[0]:
-                   return [XX[zX[2]] % zX[29] - zX[29], Math.trunc(XX[zX[2]] / zX[30]) + zX[0]];
-                 case zX[14]:
-                   return [((XX[zX[2]] + zX[29]) % zX[29] + zX[29]) % zX[29], Math.round(XX[zX[2]] / zX[30])];
-                 case zX[4]:
-                   return [XX[zX[2]] % zX[29], Math.trunc(XX[zX[2]] / zX[30])]
-               }
-             }
-             XX[zX[12]] = zX[2], pX(XX[zX[28]] = RX([zX[14], zX[19]]), XX[zX[0]] = RX([zX[0], zX[14]]), XX[zX[31]] = XX[zX[28]] + XX[zX[0]], XX[zX[32]] = XX[zX[31]] - XX[zX[0]], XX[-zX[33]] = XX[zX[32]] * zX[14], XX[-zX[34]] = XX[-zX[33]] / zX[14], console.log(CX(XX[zX[31]])), con … [truncated]
-           }();
-           {
-             const XX = window[WX(zX[47])];
-             window[WX(zX[47])] = function() {
- ... (1 more removed lines; see GitHub link above)
+               return CC[wC[12]] = wC[2], typeof QC[CC[wC[1]]] === wC[13] ? QC[CC[wC[1]]] = SC(rC[CC[wC[1]]]) : QC[CC[wC[1]]]
+             }
+             const sC = window[BC(wC[36])];
+             window[BC(wC[36])] = function() {
+               return (0, PC.o)() && (0, KC.i)(), sC(...arguments)
```

#### 1716. `bundles/bloxd.io/main.js` (Changed code · before: `L26189` → after: `L27344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L27344) · [Before (L26189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L26189)

```diff
-         }, , , , , (XX, RX, CX) => {
+         }, , , , , , , (CC, DC, lC) => {
```

#### 1717. `bundles/bloxd.io/main.js` (Changed code · before: `L26192` → after: `L27347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L27347) · [Before (L26192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L26192)

```diff
-             e: () => nX,
+             d: () => PC,
```

#### 1718. `bundles/bloxd.io/main.js` (Changed code · before: `L26194` → after: `L27349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L27349) · [Before (L26194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L26194)

```diff
-             g: () => aX
+             i: () => aC
```

#### 1719. `bundles/bloxd.io/main.js` (Changed code · before: `L26197` → after: `L27352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L27352) · [Before (L26197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L26197)

```diff
-             const hX = [0, 1, 8, 255, 139, "c", "d", 68, "length", 41, "undefined", void 0, 2, 3, "b", "a", 63, 6, "fromCodePoint", 7, 12, "push", 204, 37, 121, 64, 247, 45, "i", 91, 196, 145, 8191, 88, 13, 14, 4, 5, 176, 98, 78, 28, 137, 99, 158, "j", 10, "v2", 65, 160, 9, 201,  … [truncated]
+             const hC = [1, "b", 0, 8, 3, "i", "g", 107, "f", "d", 255, "length", 77, 99, 4, "undefined", "a", void 0, 82, 70, 63, 6, "fromCodePoint", 7, 12, "push", "v2", "h", 125, 9, 91, "e", 8191, 88, 13, 14, 195, 193, 5, 2, 76, "c", !1, !0, 245, 226, 67, 72, 35, "ty", 111, 93, … [truncated]
```

#### 1720. `bundles/bloxd.io/main.js` (Changed code · before: `L26199-L26205` → after: `L27354-L27358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27354-L27358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L27354-L27358) · [Before (L26199-L26205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L26199-L26205)

```diff
-             function PX(CX) {
-               return typeof XX[CX] === hX[10] ? XX[CX] = function(XX) {
-                 var RX, CX, fX, aX, nX, AX, oX;
-                 for (QX(RX = "" + (XX || ""), CX = RX.length, fX = [], aX = hX[0], nX = hX[0], AX = -hX[1]), oX = hX[0]; oX < CX; oX++) {
-                   var iX = 'IyMSckPNtfisGZoARFx7VuU*m{5@3T/(:#v+B|2wjan[z$>1<J=DbpY)h_dQ4&e]r."^W;XK6Cl?O9EH}`8,q!gL%0~'.indexOf(RX[oX]);
-                   if (iX !== -hX[1])
-                     if (AX < hX[0]) AX = iX;
+             function kC(...lC) {
+               return lC[hC[11]] = hC[0], typeof CC[lC[hC[2]]] === hC[15] ? CC[lC[hC[2]]] = function(...CC) {
+                 for (XC(CC[hC[11]] = hC[0], CC[hC[0]] = '7kWMDpifsVTeSGYNE(HJ^t1=XuQo4[%`lPKcRZ?;,j<y#g:zU{A9@$mqIb+O2])B_}waCF>v6n".xLd*&|h0/83!5r~', CC[hC[1]] = "" + (CC[hC[2]] || ""), CC[hC[4]] = CC[hC[1]].length, CC[hC[9]] = [], CC[-hC[7]] = hC[2], CC[hC[8]] = hC[2], CC[hC[6] … [truncated]
+                   if (CC[hC[5]] = CC[hC[0]].indexOf(CC[hC[1]][CC[hC[3]]]), CC[hC[5]] !== -hC[0])
+                     if (CC[hC[6]] < hC[2]) CC[hC[6]] = CC[hC[5]];
```

#### 1721. `bundles/bloxd.io/main.js` (Changed code · before: `L26207` → after: `L27360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L27360) · [Before (L26207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L26207)

```diff
-                       QX(AX += iX * hX[29], aX |= AX << nX, nX += (AX & hX[32]) > hX[33] ? hX[34] : hX[35]);
+                       XC(CC[hC[6]] += CC[hC[5]] * hC[30], CC[-hC[7]] |= CC[hC[6]] << CC[hC[8]], CC[hC[8]] += (CC[hC[6]] & hC[32]) > hC[33] ? hC[34] : hC[35]);
```

#### 1722. `bundles/bloxd.io/main.js` (Changed code · before: `L26209-L26215` → after: `L27362-L27366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27362-L27366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L27362-L27366) · [Before (L26209-L26215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L26209-L26215)

```diff
-                         QX(fX.push(aX & hX[3]), aX >>= hX[2], nX -= hX[2])
-                       } while (nX > hX[19]);
-                       AX = -hX[1]
-                     }
-                 }
-                 return AX > -hX[1] && fX.push((aX | AX << nX) & hX[3]), GX(fX)
-               }(RX[CX]) : XX[CX]
+                         XC(CC[hC[9]].push(CC[-hC[7]] & hC[10]), CC[-hC[7]] >>= hC[3], CC[hC[8]] -= hC[3])
+                       } while (CC[hC[8]] > hC[23]);
+                       CC[hC[6]] = -hC[0]
+                     } return CC[hC[6]] > -hC[0] && CC[hC[9]].push((CC[-hC[7]] | CC[hC[6]] << CC[hC[8]]) & hC[10]), QC(CC[hC[9]])
+               }(DC[lC[hC[2]]]) : CC[lC[hC[2]]]
```

#### 1723. `bundles/bloxd.io/main.js` (Changed code · before: `L26219` → after: `L27370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L27370) · [Before (L26219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L26219)

```diff
-               return typeof AX !== hX[10] && AX ? (new AX).decode(new oX(XX)) : typeof iX !== hX[10] && iX ? iX.from(XX).toString("utf-8") : dX(XX)
+               return typeof AC !== hC[15] && AC ? (new AC).decode(new KC(CC)) : typeof LC !== hC[15] && LC ? LC.from(CC).toString("utf-8") : cC(CC)
```

#### 1724. `bundles/bloxd.io/main.js` (Changed code · before: `L26223-L26224` → after: `L27374-L27375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27374-L27375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L27374-L27375) · [Before (L26223-L26224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L26223-L26224)

```diff
-             QX(XX = {}, RX = ['"|9Ng_~v]pmPFBC7kl9Nl4)Z2d&"S8`j,w]OQvA7exlJ12QadKTcw!I', "YDQiU_]*:xe>8J@a|<XO28Ut%V8xvZ|{>FTl,=cnEtS?}AgjdfoOaWRt&x", "X|%Ya}Fy", "U.rD.BW}4tg:yBA5}Su(9`0*+ffP&c)aeC~D$]2/#GF;94u+DV]f", ",ok)w8}PxG]Xso`jnKyDq,0*0o:(e|gvFDS", "KD=:O,Rt0.O9Bcl{hfb9w … [truncated]
-               QX(XX[hX[8]] = hX[0], XX[hX[7]] = [function() {
+             XC(CC = {}, DC = ["^[kmpqGk", "*i`VVUdX7b8asR_%GZ=4S", "J22f7/++_2anZ]_Rji_iy&Gz(SGq8&o</97V72Zc`H", "kb)@O9(cHV0sG2AK9U]f?na9kV,T{UD?", '"CliD6JjrYKX/0ZuO}$"XvJJKb"$)|>XoKJ68g#%kmBkyQrjW2W', "@Kqxcc$=o)wL507H", "19%@k2pu:I9eQ|7=@MUit0|c:s=KAGx;u^MpZO;zqG)n6O9o`2$4fq; … [truncated]
+               XC(CC[hC[11]] = hC[2], CC[hC[13]] = [function() {
```

#### 1725. `bundles/bloxd.io/main.js` (Changed code · before: `L26232` → after: `L27383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L27383) · [Before (L26232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L26232)

```diff
-               }], XX[hX[4]] = hX[11], XX[hX[5]] = []);
+               }], CC[hC[0]] = hC[17], CC[hC[12]] = []);
```

#### 1726. `bundles/bloxd.io/main.js` (Changed code · before: `L26234` → after: `L27385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L27385) · [Before (L26234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L26234)

```diff
-                 QX(XX[hX[4]] = Object, XX[hX[5]][hX[21]]("".__proto__.constructor.name))
+                 XC(CC[hC[0]] = Object, CC[hC[12]][hC[25]]("".__proto__.constructor.name))
```

#### 1727. `bundles/bloxd.io/main.js` (Changed code · before: `L26236-L26239` → after: `L27387-L27390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27387-L27390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L27387-L27390) · [Before (L26236-L26239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L26236-L26239)

```diff
-               XX: for (XX[hX[6]] = hX[0]; XX[hX[6]] < XX[hX[7]][hX[8]]; XX[hX[6]]++) try {
-                 for (XX[hX[4]] = XX[hX[7]][XX[hX[6]]](), XX[-hX[9]] = hX[0]; XX[-hX[9]] < XX[hX[5]][hX[8]]; XX[-hX[9]]++)
-                   if (typeof XX[hX[4]][XX[hX[5]][XX[-hX[9]]]] === hX[10]) continue XX;
-                 return XX[hX[4]]
+               CC: for (CC[hC[4]] = hC[2]; CC[hC[4]] < CC[hC[13]][hC[11]]; CC[hC[4]]++) try {
+                 for (CC[hC[0]] = CC[hC[13]][CC[hC[4]]](), CC[hC[14]] = hC[2]; CC[hC[14]] < CC[hC[12]][hC[11]]; CC[hC[14]]++)
+                   if (typeof CC[hC[0]][CC[hC[12]][CC[hC[14]]]] === hC[15]) continue CC;
+                 return CC[hC[0]]
```

#### 1728. `bundles/bloxd.io/main.js` (Changed code · before: `L26241-L26243` → after: `L27392-L27394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27392-L27394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L27392-L27394) · [Before (L26241-L26243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L26241-L26243)

```diff
-               return XX[hX[4]] || this
-             }() || {}, AX = CX.TextDecoder, oX = CX.Uint8Array, iX = CX.bd, LX = CX.String || String, cX = CX.Array || Array, dX = function(...XX) {
-               return QX(XX[hX[8]] = hX[0], XX[-hX[22]] = new cX(128), XX[hX[23]] = LX[hX[18]] || LX.fromCharCode, XX[hX[12]] = []),
+               return CC[hC[0]] || this
+             }() || {}, AC = lC.TextDecoder, KC = lC.Uint8Array, LC = lC.Yb, vC = lC.String || String, bC = lC.Array || Array, cC = function(...CC) {
+               return XC(CC[hC[11]] = hC[2], CC[hC[16]] = new bC(hC[56]), CC[hC[1]] = vC[hC[22]] || vC.fromCharCode, CC[hC[18]] = []),
```

#### 1729. `bundles/bloxd.io/main.js` (Changed code · before: `L26245-L26312` → after: `L27396-L27397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27396-L27397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L27396-L27397) · [Before (L26245-L26312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L26245-L26312)

```diff
-                   for (QX(RX[hX[8]] = hX[1], RX[hX[15]] = hX[11], RX[hX[14]] = hX[11], RX[hX[13]] = RX[hX[0]][hX[8]], XX[hX[12]][hX[8]] = hX[0]), RX[hX[6]] = hX[0]; RX[hX[6]] < RX[hX[13]];) QX(RX[hX[14]] = RX[hX[0]][RX[hX[6]]++], RX[hX[14]] <= 127 ? RX[hX[15]] = RX[hX[14]] : RX[h … [truncated]
-                   return XX[hX[12]].join("")
-                 }
-             }()), PX(89) in NX && function(...XX) {
-               XX[hX[8]] = hX[0];
-               const RX = require("big-integer");
-               QX(XX[hX[25]] = class {
-                 static randomPrime(...XX) {
-                   XX[hX[8]] = hX[1];
-                   const CX = RX.one.shiftLeft(XX[hX[0]] - hX[1]),
-                     fX = RX.one.shiftLeft(XX[hX[0]]).prev();
-                   for (; hX[59];) {
-                     let XX = RX.randBetween(CX, fX);
-                     if (XX.isProbablePrime(256)) return XX
-                   }
-                 }
- ... (52 more removed lines; see GitHub link above)
+                   for (XC(DC[hC[11]] = hC[0], DC[hC[16]] = hC[17], DC[hC[1]] = hC[17], DC[hC[4]] = DC[hC[2]][hC[11]], CC[hC[18]][hC[11]] = hC[2]), DC[-hC[19]] = hC[2]; DC[-hC[19]] < DC[hC[4]];) XC(DC[hC[1]] = DC[hC[2]][DC[-hC[19]]++], DC[hC[1]] <= hC[55] ? DC[hC[16]] = DC[hC[1]]  … [truncated]
+                   return CC[hC[18]].join("")
```

#### 1730. `bundles/bloxd.io/main.js` (Changed code · before: `L26314-L26325` → after: `L27399-L27402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27399-L27402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L27399-L27402) · [Before (L26314-L26325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L26314-L26325)

```diff
-                 return AX > -hX[1] && fX.push((aX | AX << nX) & hX[3]), GX(fX)
-               }(RX[CX]) : XX[CX]
-             }(hX[29]) in NX && function(...XX) {
-               QX(XX[hX[8]] = hX[0], XX[-hX[40]] = function(...XX) {
-                 if (QX(XX[hX[8]] = hX[1], XX[hX[1]] = XX[hX[0]].length), XX[hX[1]] < hX[12]) return hX[0];
-                 if (QX(XX[hX[12]] = Math.max(...XX[hX[0]]), XX[hX[5]] = Math.min(...XX[hX[0]])), XX[hX[12]] === XX[hX[5]]) return hX[0];
-                 for (QX(XX[hX[42]] = Array(XX[hX[1]] - hX[1]).fill(Number.MAX_SAFE_INTEGER), XX[hX[43]] = Array(XX[hX[1]] - hX[1]).fill(Number.MIN_SAFE_INTEGER), XX[hX[17]] = Math.ceil((XX[hX[12]] - XX[hX[5]]) / (XX[hX[1]] - hX[1])), XX[hX[41]] = hX[0]), XX[hX[2]] = hX[0]; XX[hX[ … [truncated]
-                 for (QX(XX[hX[45]] = Number.MIN_SAFE_INTEGER, XX[hX[46]] = XX[hX[5]]), XX[hX[44]] = hX[0]; XX[hX[44]] < XX[hX[1]] - hX[1]; XX[hX[44]]++) XX[hX[42]][XX[hX[44]]] === Number.MAX_SAFE_INTEGER && XX[hX[43]][XX[hX[44]]] === Number.MIN_SAFE_INTEGER || QX(XX[hX[45]] = Mat … [truncated]
-                 return XX[hX[45]] = Math.max(XX[hX[45]], XX[hX[12]] - XX[hX[46]]), XX[hX[45]]
-               }, console.log(XX[-hX[40]]))
-             }(), eX);
-             const bX = globalThis[PX(92)];
+             }());
+             let yC = hC[26];
+             oC = () => yC;
+             const iC = globalThis[kC(87)];
```

#### 1731. `bundles/bloxd.io/main.js` (Changed code · before: `L26327-L26346` → after: `L27404-L27405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27404-L27405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/main.js#L27404-L27405) · [Before (L26327-L26346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/main.js#L26327-L26346)

```diff
-                 if (eX === hX[47]) {
-                   function CX(...XX) {
-                     for (QX(XX[hX[8]] = hX[1], XX[hX[15]] = 'uHZcbODId6X|{5r[v/AP:*f+e4QGYwJx3yK;m(%UL.Bkt@=TWgpEi>j7}q9C]1&F^R,S!`2<Nzl_oh?Ma8n)0#$V~"s', XX[-hX[48]] = "" + (XX[hX[0]] || ""), XX[hX[13]] = XX[-hX[48]].length, XX[hX[6]] = [], XX[hX[37]] = hX[0], XX[-hX[38]] = hX[0 … [truncated]
-                       if (XX[hX[50]] = XX[hX[15]].indexOf(XX[-hX[48]][XX[hX[49]]]), XX[hX[50]] !== -hX[1])
-                         if (XX[hX[51]] < hX[0]) XX[hX[51]] = XX[hX[50]];
-                         else {
-                           QX(XX[hX[51]] += XX[hX[50]] * hX[29], XX[hX[37]] |= XX[hX[51]] << XX[-hX[38]], XX[-hX[38]] += (XX[hX[51]] & hX[32]) > hX[33] ? hX[34] : hX[35]);
-                           do {
-                             QX(XX[hX[6]].push(XX[hX[37]] & hX[3]), XX[hX[37]] >>= hX[2], XX[-hX[38]] -= hX[2])
-                           } while (XX[-hX[38]] > hX[19]);
-                           XX[hX[51]] = -hX[1]
-                         } return XX[hX[51]] > -hX[1] && XX[hX[6]].push((XX[hX[37]] | XX[hX[51]] << XX[-hX[38]]) & hX[3]), GX(XX[hX[6]])
-                   }
- 
-                   function fX(...fX) {
-                     return fX[hX[8]] = hX[1], typeof XX[fX[hX[0]]] === hX[10] ? XX[fX[hX[0]]] = CX(RX[fX[hX[0]]]) : XX[fX[hX[0]]]
- ... (4 more removed lines; see GitHub link above)
+                 yC === hC[26] && (yC = "v3")
+               }), hC[43]) {
```
