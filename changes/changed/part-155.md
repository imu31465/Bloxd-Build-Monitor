# Changed — Bundle Modifications Report (Part 155 / 156)

- **Updated at**: `2026-11-29T13:25 JST`
- **Part**: `155 / 156` (**408** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 154](part-154.md) · [Part 156 →](part-156.md)

## `bloxd.io` · `bundles/bloxd.io/main.js` (75ii39.2d2d305d → rsoc6a.fa9d956b · continued)

- **File**: `bundles/bloxd.io/main.js` (1760 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6)

#### 1314. `bundles/bloxd.io/main.js` (Changed code · before: `L23357-L23358` → after: `L23357-L23358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23357-L23358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L23357-L23358) · [Before (L23357-L23358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L23357-L23358)

```diff
-                   const cJ = null !== (JJ = this.userContexts.get(this.currentUserContextType)) && void 0 !== JJ ? JJ : DZ;
-                   (0, IZ.i)(null !== (ZJ = this.userContexts.get(this.currentUserContextType)) && void 0 !== ZJ ? ZJ : null), jJ.j.ph("userContextUpdated", cJ), this.isCurrentUserContextUpdating = !1, this.shouldPublishUpdate = !1, null !== this.currentUserContextType && this.onC … [truncated]
+                   const CX = null !== (XX = this.userContexts.get(this.currentUserContextType)) && void 0 !== XX ? XX : IR;
+                   (0, uR.h)(null !== (RX = this.userContexts.get(this.currentUserContextType)) && void 0 !== RX ? RX : null), TX.j.ed("userContextUpdated", CX), this.isCurrentUserContextUpdating = !1, this.shouldPublishUpdate = !1, null !== this.currentUserContextType && this.onC … [truncated]
```

#### 1315. `bundles/bloxd.io/main.js` (Changed code · before: `L23368` → after: `L23368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L23368) · [Before (L23368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L23368)

```diff
-                   return null !== (JJ = this.userContexts.get(this.currentUserContextType)) && void 0 !== JJ ? JJ : null
+                   return null !== (XX = this.userContexts.get(this.currentUserContextType)) && void 0 !== XX ? XX : null
```

#### 1316. `bundles/bloxd.io/main.js` (Changed code · before: `L23370` → after: `L23370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L23370) · [Before (L23370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L23370)

```diff
-                 loadGuest: () => this.getOrCreateUserContext(xJ.c.ANONYMOUS, YZ.LOGIN),
+                 loadGuest: () => this.getOrCreateUserContext(iX.e.ANONYMOUS, mR.LOGIN),
```

#### 1317. `bundles/bloxd.io/main.js` (Changed code · before: `L23375` → after: `L23375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L23375) · [Before (L23375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L23375)

```diff
-                   const eJ = await this.getOrCreateUserContext(xJ.c.ANONYMOUS, YZ.LOGIN);
+                   const fX = await this.getOrCreateUserContext(iX.e.ANONYMOUS, mR.LOGIN);
```

#### 1318. `bundles/bloxd.io/main.js` (Changed code · before: `L23403` → after: `L23403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L23403) · [Before (L23403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L23403)

```diff
-               this.isCurrentUserContextUpdating || (this.isCurrentUserContextUpdating = !0, jJ.j.ph("userContextIsUpdating"))
+               this.isCurrentUserContextUpdating || (this.isCurrentUserContextUpdating = !0, TX.j.ed("userContextIsUpdating"))
```

#### 1319. `bundles/bloxd.io/main.js` (Changed code · before: `L23422` → after: `L23422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L23422) · [Before (L23422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L23422)

```diff
-               return await this.synchronize((async () => this.currentUserContextType !== xJ.c.ANONYMOUS ? (console.log("CrazyGames login on CrazyGames ignored: the player is", this.currentUserContextType), "done") : this.hadCrazyGamesUser ? (console.log("CrazyGames login on Crazy … [truncated]
+               return await this.synchronize((async () => this.currentUserContextType !== iX.e.ANONYMOUS ? (console.log("CrazyGames login on CrazyGames ignored: the player is", this.currentUserContextType), "done") : this.hadCrazyGamesUser ? (console.log("CrazyGames login on Crazy … [truncated]
```

#### 1320. `bundles/bloxd.io/main.js` (Changed code · before: `L23428` → after: `L23428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L23428) · [Before (L23428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L23428)

```diff
-                 throw console.error(`Failed to set current user context to ${JJ}:`, ZJ.message), cJ !== YZ.LINK && DJ.g.reloadIfScheduled(), this.currentUserContextType === JJ ? this.updateCurrentUserContext(null) : this.updateCurrentUserContext(this.currentUserContextType), ZJ
+                 throw console.error(`Failed to set current user context to ${XX}:`, RX.message), CX !== mR.LINK && IX.f.reloadIfScheduled(), this.currentUserContextType === XX ? this.updateCurrentUserContext(null) : this.updateCurrentUserContext(this.currentUserContextType), RX
```

#### 1321. `bundles/bloxd.io/main.js` (Changed code · before: `L23440` → after: `L23440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L23440) · [Before (L23440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L23440)

```diff
-               null !== ZJ && (0, iJ.e)(ZJ) && await Jc().refresh.refreshIfDue(ZJ, this.userContexts.get(ZJ));
+               null !== RX && (0, cX.c)(RX) && await XC().refresh.refreshIfDue(RX, this.userContexts.get(RX));
```

#### 1322. `bundles/bloxd.io/main.js` (Changed code · before: `L23443` → after: `L23443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L23443) · [Before (L23443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L23443)

```diff
-                 if ((0, iJ.e)(this.currentUserContextType)) return this.userContexts.get(this.currentUserContextType);
+                 if ((0, cX.c)(this.currentUserContextType)) return this.userContexts.get(this.currentUserContextType);
```

#### 1323. `bundles/bloxd.io/main.js` (Changed code · before: `L23449` → after: `L23449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L23449) · [Before (L23449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L23449)

```diff
-                   throw console.error("Failed to get current user context:", JJ.message), DJ.g.reloadIfScheduled(), this.updateCurrentUserContext(null), JJ
+                   throw console.error("Failed to get current user context:", XX.message), IX.f.reloadIfScheduled(), this.updateCurrentUserContext(null), XX
```

#### 1324. `bundles/bloxd.io/main.js` (Changed code · before: `L23471` → after: `L23471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L23471) · [Before (L23471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L23471)

```diff
-               return null !== (cJ = this.tryGetUserContext(JJ)) && void 0 !== cJ ? cJ : await this.createUserContext(JJ, ZJ, eJ)
+               return null !== (CX = this.tryGetUserContext(XX)) && void 0 !== CX ? CX : await this.createUserContext(XX, RX, fX)
```

#### 1325. `bundles/bloxd.io/main.js` (Changed code · before: `L23475` → after: `L23475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L23475) · [Before (L23475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L23475)

```diff
-               return ZJ && !((0, iJ.e)(JJ) ? ZJ.isPastHardExpiry() : ZJ.hasExpired()) ? ZJ : null
+               return RX && !((0, cX.c)(XX) ? RX.isPastHardExpiry() : RX.hasExpired()) ? RX : null
```

#### 1326. `bundles/bloxd.io/main.js` (Changed code · before: `L23480-L23481` → after: `L23480-L23481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23480-L23481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L23480-L23481) · [Before (L23480-L23481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L23480-L23481)

```diff
-               if (ZJ === YZ.LINK && JJ === this.currentUserContextType) throw new Error(`Cannot link to the same user context type: ${JJ}`);
-               if ((0, iJ.e)(JJ)) throw new Error(`${JJ} logs in only through GameAccountLogin`);
+               if (RX === mR.LINK && XX === this.currentUserContextType) throw new Error(`Cannot link to the same user context type: ${XX}`);
+               if ((0, cX.c)(XX)) throw new Error(`${XX} logs in only through GameAccountLogin`);
```

#### 1327. `bundles/bloxd.io/main.js` (Changed code · before: `L23485` → after: `L23485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L23485) · [Before (L23485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L23485)

```diff
-                       return this.getOrCreateUserContext(xJ.c.ANONYMOUS, ZJ);
+                       return this.getOrCreateUserContext(iX.e.ANONYMOUS, RX);
```

#### 1328. `bundles/bloxd.io/main.js` (Changed code · before: `L23490` → after: `L23490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L23490) · [Before (L23490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L23490)

```diff
-                 nJ = JJ === xJ.c.CRAZY_GAMES;
+                 nX = XX === iX.e.CRAZY_GAMES;
```

#### 1329. `bundles/bloxd.io/main.js` (Changed code · before: `L23493` → after: `L23493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L23493) · [Before (L23493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L23493)

```diff
-                   case xJ.c.ANONYMOUS:
+                   case iX.e.ANONYMOUS:
```

#### 1330. `bundles/bloxd.io/main.js` (Changed code · before: `L23495-L23497` → after: `L23495-L23497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23495-L23497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L23495-L23497) · [Before (L23495-L23497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L23495-L23497)

```diff
-                   case xJ.c.GOOGLE:
-                   case xJ.c.APPLE:
-                   case xJ.c.MICROSOFT: {
+                   case iX.e.GOOGLE:
+                   case iX.e.APPLE:
+                   case iX.e.MICROSOFT: {
```

#### 1331. `bundles/bloxd.io/main.js` (Changed code · before: `L23500` → after: `L23500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L23500) · [Before (L23500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L23500)

```diff
-                         const cJ = await YJ.l.firebase();
+                         const CX = await mX.i.firebase();
```

#### 1332. `bundles/bloxd.io/main.js` (Changed code · before: `L23518` → after: `L23518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L23518) · [Before (L23518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L23518)

```diff
-                           return eJ ? "auth/popup-closed-by-user" === cJ.code || "auth/cancelled-popup-request" === cJ.code ? (nJ = !1, sJ = cJ.code, WJ = "QJ") : (sJ = (0, gZ.C)(cJ.code.replace("auth/", "").replaceAll("-", " ")), "auth/popup-blocked" === cJ.code && (WJ = "popup_ … [truncated]
+                           return fX ? "auth/popup-closed-by-user" === CX.code || "auth/cancelled-popup-request" === CX.code ? (nX = !1, aX = CX.code, AX = "MX") : (aX = (0, eR.F)(CX.code.replace("auth/", "").replaceAll("-", " ")), "auth/popup-blocked" === CX.code && (AX = "popup_ … [truncated]
```

#### 1333. `bundles/bloxd.io/main.js` (Changed code · before: `L23534` → after: `L23534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L23534) · [Before (L23534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L23534)

```diff
-                   case xJ.c.DISCORD: {
+                   case iX.e.DISCORD: {
```

#### 1334. `bundles/bloxd.io/main.js` (Changed code · before: `L23539` → after: `L23539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L23539) · [Before (L23539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L23539)

```diff
-                         const ZJ = await YJ.l.discordActivity();
+                         const RX = await mX.i.discordActivity();
```

#### 1335. `bundles/bloxd.io/main.js` (Changed code · before: `L23556` → after: `L23556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L23556) · [Before (L23556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L23556)

```diff
-                           return await Ac(`${KJ.clientSideServerUrls.indexUrl}/index/discord/log-event`, {
+                           return await zC(`${qX.clientSideServerUrls.indexUrl}/index/discord/log-event`, {
```

#### 1336. `bundles/bloxd.io/main.js` (Changed code · before: `L23584` → after: `L23584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L23584) · [Before (L23584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L23584)

```diff
-                         const ZJ = await YJ.l.discord(),
+                         const RX = await mX.i.discord(),
```

#### 1337. `bundles/bloxd.io/main.js` (Changed code · before: `L23595` → after: `L23595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L23595) · [Before (L23595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L23595)

```diff
-                           throw new hc(xJ.c.DISCORD, null !== (nJ = null === WJ || void 0 === WJ ? void 0 : WJ.error) && void 0 !== nJ ? nJ : null === WJ || void 0 === WJ ? void 0 : WJ.message, {
+                           throw new dC(iX.e.DISCORD, null !== (nX = null === AX || void 0 === AX ? void 0 : AX.error) && void 0 !== nX ? nX : null === AX || void 0 === AX ? void 0 : AX.message, {
```

#### 1338. `bundles/bloxd.io/main.js` (Changed code · before: `L23598` → after: `L23598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L23598) · [Before (L23598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L23598)

```diff
-                             failure: JJ ? "QJ" : "failed"
+                             failure: XX ? "MX" : "failed"
```

#### 1339. `bundles/bloxd.io/main.js` (Changed code · before: `L23609` → after: `L23609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L23609) · [Before (L23609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L23609)

```diff
-                       if (!JJ) throw new hc(xJ.c.DISCORD, "No Discord token");
+                       if (!XX) throw new dC(iX.e.DISCORD, "No Discord token");
```

#### 1340. `bundles/bloxd.io/main.js` (Changed code · before: `L23612` → after: `L23612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L23612) · [Before (L23612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L23612)

```diff
-                         sJ = (await YJ.l.discordActivity()).getInstanceId()
+                         aX = (await mX.i.discordActivity()).getInstanceId()
```

#### 1341. `bundles/bloxd.io/main.js` (Changed code · before: `L23635` → after: `L23635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L23635) · [Before (L23635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L23635)

```diff
-                         } = await Ac(`${KJ.clientSideServerUrls.indexUrl}/index/discord/login`, {
+                         } = await zC(`${qX.clientSideServerUrls.indexUrl}/index/discord/login`, {
```

#### 1342. `bundles/bloxd.io/main.js` (Changed code · before: `L23643` → after: `L23643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L23643) · [Before (L23643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L23643)

```diff
-                           error: (0, LZ.u)(JJ, "An error occurred when logging in with Discord! Please report on discord what steps you took to get this error message.")
+                           error: (0, SR.r)(XX, "An error occurred when logging in with Discord! Please report on discord what steps you took to get this error message.")
```

#### 1343. `bundles/bloxd.io/main.js` (Changed code · before: `L23645` → after: `L23645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L23645) · [Before (L23645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L23645)

```diff
-                       if (gJ) throw new hc(xJ.c.DISCORD, gJ, {
+                       if (eX) throw new dC(iX.e.DISCORD, eX, {
```

#### 1344. `bundles/bloxd.io/main.js` (Changed code · before: `L23651` → after: `L23651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L23651) · [Before (L23651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L23651)

```diff
-                         const ZJ = await YJ.l.discordActivity();
+                         const RX = await mX.i.discordActivity();
```

#### 1345. `bundles/bloxd.io/main.js` (Changed code · before: `L23654-L23655` → after: `L23654-L23655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23654-L23655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L23654-L23655) · [Before (L23654-L23655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L23654-L23655)

```diff
-                         if (cJ instanceof Error) throw new hc(xJ.c.DISCORD, `Discord authentication failed: ${cJ.message}`);
-                         if (!1 === cJ) throw new hc(xJ.c.DISCORD, "Discord authentication failed for some unknown reason");
+                         if (CX instanceof Error) throw new dC(iX.e.DISCORD, `Discord authentication failed: ${CX.message}`);
+                         if (!1 === CX) throw new dC(iX.e.DISCORD, "Discord authentication failed for some unknown reason");
```

#### 1346. `bundles/bloxd.io/main.js` (Changed code · before: `L23660-L23661` → after: `L23660-L23661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23660-L23661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L23660-L23661) · [Before (L23660-L23661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L23660-L23661)

```diff
-                       return nJ["3PSIDMCPP"] = CJ, new yZ(xJ.c.DISCORD, {
-                         authProvider: xJ.g.DISCORD,
+                       return nX["3PSIDMCPP"] = GX, new DR(iX.e.DISCORD, {
+                         authProvider: iX.i.DISCORD,
```

#### 1347. `bundles/bloxd.io/main.js` (Changed code · before: `L23663` → after: `L23663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L23663) · [Before (L23663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L23663)

```diff
-                       }, PJ, FJ, iJ, nJ, tJ, hJ, !(0, rJ.isDiscordClient)(), pJ, null !== jJ && void 0 !== jJ ? jJ : [], null !== IJ && void 0 !== IJ ? IJ : null, null !== AJ && void 0 !== AJ ? AJ : null, null !== bJ && void 0 !== bJ ? bJ : [], null !== HJ && void 0 !== HJ ? HJ : … [truncated]
+                       }, oX, LX, cX, nX, NX, dX, !(0, HX.isDiscordClient)(), bX, null !== TX && void 0 !== TX ? TX : [], null !== uX && void 0 !== uX ? uX : null, null !== zX && void 0 !== zX ? zX : null, null !== WX && void 0 !== WX ? WX : [], null !== JX && void 0 !== JX ? JX : … [truncated]
```

#### 1348. `bundles/bloxd.io/main.js` (Changed code · before: `L23666-L23667` → after: `L23666-L23667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23666-L23667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L23666-L23667) · [Before (L23666-L23667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L23666-L23667)

```diff
-                   case xJ.c.CRAZY_GAMES: {
-                     const JJ = await YJ.l.crazyGames();
+                   case iX.e.CRAZY_GAMES: {
+                     const XX = await mX.i.crazyGames();
```

#### 1349. `bundles/bloxd.io/main.js` (Changed code · before: `L23672-L23673` → after: `L23672-L23673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23672-L23673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L23672-L23673) · [Before (L23672-L23673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L23672-L23673)

```diff
-                       if (!JJ) throw new hc(xJ.c.CRAZY_GAMES, "No CrazyGames token");
-                       return await pc(xJ.c.CRAZY_GAMES, "/index/crazy-games/context", {
+                       if (!XX) throw new dC(iX.e.CRAZY_GAMES, "No CrazyGames token");
+                       return await bC(iX.e.CRAZY_GAMES, "/index/crazy-games/context", {
```

#### 1350. `bundles/bloxd.io/main.js` (Changed code · before: `L23676` → after: `L23676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L23676) · [Before (L23676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L23676)

```diff
-                     }(cJ, nJ), PJ = WJ.includes(xJ.c.ANONYMOUS), FJ = nJ.availableUserContextTypes.includes(xJ.c.CRAZY_GAMES), iJ = eJ ? null === (0, fJ.b)() : fJ.e;
+                     }(CX, nX), oX = AX.includes(iX.e.ANONYMOUS), LX = nX.availableUserContextTypes.includes(iX.e.CRAZY_GAMES), cX = fX ? null === (0, OX.c)() : OX.f;
```

#### 1351. `bundles/bloxd.io/main.js` (Changed code · before: `L23678-L23679` → after: `L23678-L23679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23678-L23679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L23678-L23679) · [Before (L23678-L23679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L23678-L23679)

```diff
-                     if (iJ ? (console.log("CrazyGames user type: first time"), hJ = !0) : PJ || FJ ? (console.log("CrazyGames user type: automatic tie required"), hJ = !0) : (console.log("CrazyGames user type: account not yet tied and requires prompt"), hJ = await JJ.doesUserWant … [truncated]
-                       failure: "QJ"
+                     if (cX ? (console.log("CrazyGames user type: first time"), dX = !0) : oX || LX ? (console.log("CrazyGames user type: automatic tie required"), dX = !0) : (console.log("CrazyGames user type: account not yet tied and requires prompt"), dX = await XX.doesUserWant … [truncated]
+                       failure: "MX"
```

#### 1352. `bundles/bloxd.io/main.js` (Changed code · before: `L23683-L23684` → after: `L23683-L23684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23683-L23684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L23683-L23684) · [Before (L23683-L23684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L23683-L23684)

```diff
-                       if (!JJ) throw new hc(xJ.c.CRAZY_GAMES, "No CrazyGames token");
-                       return await qc(xJ.c.CRAZY_GAMES, "/index/crazy-games/login", {
+                       if (!XX) throw new dC(iX.e.CRAZY_GAMES, "No CrazyGames token");
+                       return await QC(iX.e.CRAZY_GAMES, "/index/crazy-games/login", {
```

#### 1353. `bundles/bloxd.io/main.js` (Changed code · before: `L23691` → after: `L23691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L23691) · [Before (L23691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L23691)

```diff
-                   case xJ.c.MSN: {
+                   case iX.e.MSN: {
```

#### 1354. `bundles/bloxd.io/main.js` (Changed code · before: `L23695-L23696` → after: `L23695-L23696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23695-L23696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L23695-L23696) · [Before (L23695-L23696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L23695-L23696)

```diff
-                     }, WJ = (await pc(xJ.c.MSN, "/index/msn/context", nJ, eJ)).includes(xJ.c.ANONYMOUS);
-                     return await qc(xJ.c.MSN, "/index/msn/login", {
+                     }, AX = (await bC(iX.e.MSN, "/index/msn/context", nX, fX)).includes(iX.e.ANONYMOUS);
+                     return await QC(iX.e.MSN, "/index/msn/login", {
```

#### 1355. `bundles/bloxd.io/main.js` (Changed code · before: `L23698` → after: `L23698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L23698) · [Before (L23698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L23698)

```diff
-                       preferMsnName: fJ.e && !WJ,
+                       preferMsnName: OX.f && !AX,
```

#### 1356. `bundles/bloxd.io/main.js` (Changed code · before: `L23703` → after: `L23703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L23703) · [Before (L23703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L23703)

```diff
-                     throw new Error(`Unknown user context type: ${JJ}`)
+                     throw new Error(`Unknown user context type: ${XX}`)
```

#### 1357. `bundles/bloxd.io/main.js` (Changed code · before: `L23708` → after: `L23708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L23708) · [Before (L23708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L23708)

```diff
-                 throw this.userContexts.delete(JJ), new Error(`Failed to create ${JJ} user context: ${ZJ.message}`, {
+                 throw this.userContexts.delete(XX), new Error(`Failed to create ${XX} user context: ${RX.message}`, {
```

#### 1358. `bundles/bloxd.io/main.js` (Changed code · before: `L23716` → after: `L23716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L23716) · [Before (L23716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L23716)

```diff
-             return TZ ??= new kZ((JJ => oZ.runLoginJob(JJ)), TJ.e, wZ.d), TZ
+             return tR ??= new xR((XX => rR.runLoginJob(XX)), tX.e, jR.b), tR
```

#### 1359. `bundles/bloxd.io/main.js` (Changed code · before: `L23720` → after: `L23720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L23720) · [Before (L23720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L23720)

```diff
-               null !== ZJ.type && (jJ.j.unsubscribe(JJ), console.log(`Boot login: ${ZJ.type}, set ${Math.round(performance.now())} ms after page start`))
+               null !== RX.type && (TX.j.unsubscribe(XX), console.log(`Boot login: ${RX.type}, set ${Math.round(performance.now())} ms after page start`))
```

#### 1360. `bundles/bloxd.io/main.js` (Changed code · before: `L23726` → after: `L23726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L23726) · [Before (L23726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L23726)

```diff
-               const ZJ = (0, mJ.d)((0, mJ.g)());
+               const RX = (0, sX.g)((0, sX.j)());
```

#### 1361. `bundles/bloxd.io/main.js` (Changed code · before: `L23732` → after: `L23732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L23732) · [Before (L23732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L23732)

```diff
-                   token: MJ.f.turnstileLoadedPromise.then((() => MJ.f.getTurnstileToken(ZJ, "boot", cJ.signal))).then((JJ => (eJ.issuedAt = Date.now(), JJ))),
+                   token: kX.i.turnstileLoadedPromise.then((() => kX.i.getTurnstileToken(RX, "boot", CX.signal))).then((XX => (fX.issuedAt = Date.now(), XX))),
```

#### 1362. `bundles/bloxd.io/main.js` (Changed code · before: `L23735` → after: `L23735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L23735) · [Before (L23735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L23735)

```diff
-               eJ.token.catch((() => {})), (0, XJ.h)("a"), UJ = eJ
+               fX.token.catch((() => {})), (0, gX.g)("a"), EX = fX
```

#### 1363. `bundles/bloxd.io/main.js` (Changed code · before: `L23738-L23742` → after: `L23738-L23742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23738-L23742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L23738-L23742) · [Before (L23738-L23742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L23738-L23742)

```diff
-               WJ = await YJ.l.firebase();
-             null !== (null !== (JJ = await (null === WJ || void 0 === WJ ? void 0 : WJ.getCurrentUser(xJ.c.GOOGLE))) && void 0 !== JJ ? JJ : null) && nJ.push(xJ.c.GOOGLE);
-             null !== (null !== (ZJ = await (null === WJ || void 0 === WJ ? void 0 : WJ.getCurrentUser(xJ.c.APPLE))) && void 0 !== ZJ ? ZJ : null) && nJ.push(xJ.c.APPLE);
-             null !== (null !== (cJ = await (null === WJ || void 0 === WJ ? void 0 : WJ.getCurrentUser(xJ.c.MICROSOFT))) && void 0 !== cJ ? cJ : null) && nJ.push(xJ.c.MICROSOFT);
-             const PJ = await YJ.l.crazyGames();
+               AX = await mX.i.firebase();
+             null !== (null !== (XX = await (null === AX || void 0 === AX ? void 0 : AX.getCurrentUser(iX.e.GOOGLE))) && void 0 !== XX ? XX : null) && nX.push(iX.e.GOOGLE);
+             null !== (null !== (RX = await (null === AX || void 0 === AX ? void 0 : AX.getCurrentUser(iX.e.APPLE))) && void 0 !== RX ? RX : null) && nX.push(iX.e.APPLE);
+             null !== (null !== (CX = await (null === AX || void 0 === AX ? void 0 : AX.getCurrentUser(iX.e.MICROSOFT))) && void 0 !== CX ? CX : null) && nX.push(iX.e.MICROSOFT);
+             const oX = await mX.i.crazyGames();
```

#### 1364. `bundles/bloxd.io/main.js` (Changed code · before: `L23744-L23747` → after: `L23744-L23747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23744-L23747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L23744-L23747) · [Before (L23744-L23747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L23744-L23747)

```diff
-             null !== (null !== (eJ = await (null === PJ || void 0 === PJ ? void 0 : PJ.getCurrentUser().catch((JJ => (console.error("Failed to get the current CrazyGames user:", JJ), null))))) && void 0 !== eJ ? eJ : null) && nJ.push(xJ.c.CRAZY_GAMES);
-             const FJ = await YJ.l.discordActivity();
-             if (null !== FJ) nJ.push(xJ.c.DISCORD), oZ.getCurrentUserContext().then((JJ => {
-               if (JJ.type !== xJ.c.DISCORD) throw new Error(`Current user context is ${JJ.type} not ${xJ.c.DISCORD} in the Discord client`)
+             null !== (null !== (fX = await (null === oX || void 0 === oX ? void 0 : oX.getCurrentUser().catch((XX => (console.error("Failed to get the current CrazyGames user:", XX), null))))) && void 0 !== fX ? fX : null) && nX.push(iX.e.CRAZY_GAMES);
+             const LX = await mX.i.discordActivity();
+             if (null !== LX) nX.push(iX.e.DISCORD), rR.getCurrentUserContext().then((XX => {
+               if (XX.type !== iX.e.DISCORD) throw new Error(`Current user context is ${XX.type} not ${iX.e.DISCORD} in the Discord client`)
```

#### 1365. `bundles/bloxd.io/main.js` (Changed code · before: `L23749` → after: `L23749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L23749) · [Before (L23749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L23749)

```diff
-               JJ && jJ.j.ph("discordContextUpdated", JJ)
+               XX && TX.j.ed("discordContextUpdated", XX)
```

#### 1366. `bundles/bloxd.io/main.js` (Changed code · before: `L23754` → after: `L23754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L23754) · [Before (L23754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L23754)

```diff
-               (await YJ.l.discord()).hasCurrentUser() && nJ.push(xJ.c.DISCORD)
+               (await mX.i.discord()).hasCurrentUser() && nX.push(iX.e.DISCORD)
```

#### 1367. `bundles/bloxd.io/main.js` (Changed code · before: `L23756-L23757` → after: `L23756-L23757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23756-L23757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L23756-L23757) · [Before (L23756-L23757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L23756-L23757)

```diff
-             const iJ = await YJ.l.msn();
-             null !== (null !== (sJ = await (null === iJ || void 0 === iJ ? void 0 : iJ.getSignedInUser())) && void 0 !== sJ ? sJ : null) && nJ.push(xJ.c.MSN);
+             const cX = await mX.i.msn();
+             null !== (null !== (aX = await (null === cX || void 0 === cX ? void 0 : cX.getSignedInUser())) && void 0 !== aX ? aX : null) && nX.push(iX.e.MSN);
```

#### 1368. `bundles/bloxd.io/main.js` (Changed code · before: `L23763` → after: `L23763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L23763) · [Before (L23763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L23763)

```diff
-               console.error(`Failed to set initial user context to ${xJ}:`, hJ)
+               console.error(`Failed to set initial user context to ${iX}:`, dX)
```

#### 1369. `bundles/bloxd.io/main.js` (Changed code · before: `L23769` → after: `L23769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L23769) · [Before (L23769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L23769)

```diff
-           const cc = jJ.j.Fq("bloxdRequiresUpdate", (() => {
+           const CC = TX.j.eT("bloxdRequiresUpdate", (() => {
```

#### 1370. `bundles/bloxd.io/main.js` (Changed code · before: `L23777` → after: `L23777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L23777) · [Before (L23777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L23777)

```diff
-             jJ.j.Fq("updateBloxd", (() => {
+             TX.j.eT("updateBloxd", (() => {
```

#### 1371. `bundles/bloxd.io/main.js` (Changed code · before: `L23784` → after: `L23784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L23784) · [Before (L23784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L23784)

```diff
-               [WJ.J]: rJ.subsiteUsed
+               [AX.L]: HX.subsiteUsed
```

#### 1372. `bundles/bloxd.io/main.js` (Changed code · before: `L23790-L23791` → after: `L23790-L23791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23790-L23791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L23790-L23791) · [Before (L23790-L23791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L23790-L23791)

```diff
-                 const cJ = zJ.e.getItem(JJ);
-                 return (0, zJ.r)(cJ) ? cJ : ZJ[JJ.replaceAll("_", "").replace("Secure-", "")]
+                 const CX = VX.c.getItem(XX);
+                 return (0, VX.r)(CX) ? CX : RX[XX.replaceAll("_", "").replace("Secure-", "")]
```

#### 1373. `bundles/bloxd.io/main.js` (Changed code · before: `L23798` → after: `L23798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L23798) · [Before (L23798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L23798)

```diff
-                 "3PSIDMC": (0, mJ.g)(),
+                 "3PSIDMC": (0, sX.j)(),
```

#### 1374. `bundles/bloxd.io/main.js` (Changed code · before: `L23802-L23803` → after: `L23802-L23803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23802-L23803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L23802-L23803) · [Before (L23802-L23803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L23802-L23803)

```diff
-             sJ["3PSIDMCSP"] === ZJ["3PSIDMCSP"] && (sJ["3PSIDMCSP"] = (0, eJ.f)((0, uJ.e)(PJ.d))), (0, fJ.j)(sJ["3PSIDMC"]), qZ.c.markHomepageLoadEnd(), Zc && (await sc, Zc = !1), jJ.j.unsubscribe(cc);
-             const nJ = await Ac(`${KJ.clientSideServerUrls.indexUrl}/index/metrics/cookies`, {}, {
+             aX["3PSIDMCSP"] === RX["3PSIDMCSP"] && (aX["3PSIDMCSP"] = (0, fX.i)((0, vX.h)(oX.c))), (0, OX.p)(aX["3PSIDMC"]), QR.c.markHomepageLoadEnd(), RC && (await aC, RC = !1), TX.j.unsubscribe(CC);
+             const nX = await zC(`${qX.clientSideServerUrls.indexUrl}/index/metrics/cookies`, {}, {
```

#### 1375. `bundles/bloxd.io/main.js` (Changed code · before: `L23824` → after: `L23824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L23824) · [Before (L23824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L23824)

```diff
-             return sJ["3PSIDMCPP"] = RJ, new yZ(xJ.c.ANONYMOUS, null, WJ, FJ, iJ, sJ, null, hJ, JJ, CJ, null !== tJ && void 0 !== tJ ? tJ : [], null !== gJ && void 0 !== gJ ? gJ : null, null !== IJ && void 0 !== IJ ? IJ : null, null !== wJ && void 0 !== wJ ? wJ : [], null !== LJ  … [truncated]
+             return aX["3PSIDMCPP"] = PX, new DR(iX.e.ANONYMOUS, null, AX, LX, cX, aX, null, dX, XX, GX, null !== NX && void 0 !== NX ? NX : [], null !== eX && void 0 !== eX ? eX : null, null !== uX && void 0 !== uX ? uX : null, null !== jX && void 0 !== jX ? jX : [], null !== SX  … [truncated]
```

#### 1376. `bundles/bloxd.io/main.js` (Changed code · before: `L23828` → after: `L23828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L23828) · [Before (L23828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L23828)

```diff
-             (0, mJ.b)() === JJ && (0, fJ.g)()
+             (0, sX.d)() === XX && (0, OX.m)()
```

#### 1377. `bundles/bloxd.io/main.js` (Changed code · before: `L23839` → after: `L23839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L23839) · [Before (L23839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L23839)

```diff
-           class hc extends AZ.e {
+           class dC extends zR.d {
```

#### 1378. `bundles/bloxd.io/main.js` (Changed code · before: `L23843` → after: `L23843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L23843) · [Before (L23843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L23843)

```diff
-               eJ.forceSignOut && XZ[JJ](), eJ.showPopup && 0 === Fc && Sc(JJ, ZJ), super(`Failed to log in with ${JJ}: ${ZJ}`, null !== (cJ = eJ.failure) && void 0 !== cJ ? cJ : "failed", ZJ)
+               fX.forceSignOut && gR[XX](), fX.showPopup && 0 === LC && hC(XX, RX), super(`Failed to log in with ${XX}: ${RX}`, null !== (CX = fX.failure) && void 0 !== CX ? CX : "failed", RX)
```

#### 1379. `bundles/bloxd.io/main.js` (Changed code · before: `L23848` → after: `L23848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L23848) · [Before (L23848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L23848)

```diff
-             const cJ = xJ.g[JJ];
+             const CX = iX.i[XX];
```

#### 1380. `bundles/bloxd.io/main.js` (Changed code · before: `L23865` → after: `L23865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L23865) · [Before (L23865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L23865)

```diff
-             const nJ = (0, iJ.e)(JJ);
+             const nX = (0, cX.c)(XX);
```

#### 1381. `bundles/bloxd.io/main.js` (Changed code · before: `L23867` → after: `L23867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L23867) · [Before (L23867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L23867)

```diff
-             const PJ = await Ac(`${KJ.clientSideServerUrls.indexUrl}${UZ[JJ]}`, (async () => ({
+             const oX = await zC(`${qX.clientSideServerUrls.indexUrl}${ER[XX]}`, (async () => ({
```

#### 1382. `bundles/bloxd.io/main.js` (Changed code · before: `L23869` → after: `L23869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L23869) · [Before (L23869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L23869)

```diff
-                 throw WJ = new(vJ().AbortError)(JJ instanceof Error ? JJ : String(JJ)), WJ
+                 throw AX = new(BX().AbortError)(XX instanceof Error ? XX : String(XX)), AX
```

#### 1383. `bundles/bloxd.io/main.js` (Changed code · before: `L23876` → after: `L23876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L23876) · [Before (L23876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L23876)

```diff
-                 if (JJ === xJ.c.GAME_CENTER && (0, LZ.n)(ZJ)) throw ZJ
+                 if (XX === iX.e.GAME_CENTER && (0, SR.l)(RX)) throw RX
```

#### 1384. `bundles/bloxd.io/main.js` (Changed code · before: `L23881-L23882` → after: `L23881-L23882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23881-L23882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L23881-L23882) · [Before (L23881-L23882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L23881-L23882)

```diff
-               return console.error(`Bad response from the server when trying to login with ${JJ} Firebase:`, ZJ), {
-                 error: (0, LZ.u)(ZJ, `An error occurred on ${JJ} login! Please report on discord what steps you took to get this error message.`)
+               return console.error(`Bad response from the server when trying to login with ${XX} Firebase:`, RX), {
+                 error: (0, SR.r)(RX, `An error occurred on ${XX} login! Please report on discord what steps you took to get this error message.`)
```

#### 1385. `bundles/bloxd.io/main.js` (Changed code · before: `L23885` → after: `L23885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L23885) · [Before (L23885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L23885)

```diff
-             if (PJ.error && nJ) throw new LZ.i(`The index server refused the ${JJ} credential: ${PJ.error}`);
+             if (oX.error && nX) throw new SR.e(`The index server refused the ${XX} credential: ${oX.error}`);
```

#### 1386. `bundles/bloxd.io/main.js` (Changed code · before: `L23914` → after: `L23914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L23914) · [Before (L23914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L23914)

```diff
-             console.log(`Successfully logged in with ${JJ}:`, ZJ.accountId);
+             console.log(`Successfully logged in with ${XX}:`, RX.accountId);
```

#### 1387. `bundles/bloxd.io/main.js` (Changed code · before: `L23917` → after: `L23917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L23917) · [Before (L23917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L23917)

```diff
-               authProvider: xJ.g[JJ],
+               authProvider: iX.i[XX],
```

#### 1388. `bundles/bloxd.io/main.js` (Changed code · before: `L23919` → after: `L23919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L23919) · [Before (L23919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L23919)

```diff
-             }, WJ, PJ, RJ, bJ, hJ, FJ, !0, CJ, null !== gJ && void 0 !== gJ ? gJ : [], null !== pJ && void 0 !== pJ ? pJ : null, null !== IJ && void 0 !== IJ ? IJ : null, null !== wJ && void 0 !== wJ ? wJ : [], null !== LJ && void 0 !== LJ ? LJ : SJ, !0 === AJ, !0 === tJ, null != … [truncated]
+             }, AX, oX, PX, WX, dX, LX, !0, GX, null !== eX && void 0 !== eX ? eX : [], null !== bX && void 0 !== bX ? bX : null, null !== uX && void 0 !== uX ? uX : null, null !== jX && void 0 !== jX ? jX : [], null !== SX && void 0 !== SX ? SX : hX, !0 === zX, !0 === NX, null != … [truncated]
```

#### 1389. `bundles/bloxd.io/main.js` (Changed code · before: `L23922` → after: `L23922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L23922) · [Before (L23922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L23922)

```diff
-             const ZJ = await YJ.l.crazyGames();
+             const RX = await mX.i.crazyGames();
```

#### 1390. `bundles/bloxd.io/main.js` (Changed code · before: `L23928-L23929` → after: `L23928-L23929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23928-L23929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L23928-L23929) · [Before (L23928-L23929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L23928-L23929)

```diff
-               const JJ = (0, AZ.o)(eJ);
-               throw new hc(xJ.c.CRAZY_GAMES, null !== JJ ? eJ.message : "Unknown error. Please report on Discord what steps you took to get this error message.", {
+               const XX = (0, zR.h)(fX);
+               throw new dC(iX.e.CRAZY_GAMES, null !== XX ? fX.message : "Unknown error. Please report on Discord what steps you took to get this error message.", {
```

#### 1391. `bundles/bloxd.io/main.js` (Changed code · before: `L23932` → after: `L23932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L23932) · [Before (L23932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L23932)

```diff
-                 failure: null !== JJ && void 0 !== JJ ? JJ : "failed"
+                 failure: null !== XX && void 0 !== XX ? XX : "failed"
```

#### 1392. `bundles/bloxd.io/main.js` (Changed code · before: `L23938` → after: `L23938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L23938) · [Before (L23938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L23938)

```diff
-             const ZJ = await YJ.l.msn();
+             const RX = await mX.i.msn();
```

#### 1393. `bundles/bloxd.io/main.js` (Changed code · before: `L23942` → after: `L23942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L23942) · [Before (L23942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L23942)

```diff
-             if (!JJ) throw new hc(xJ.c.MSN, "Not signed in to MSN Play");
+             if (!XX) throw new dC(iX.e.MSN, "Not signed in to MSN Play");
```

#### 1394. `bundles/bloxd.io/main.js` (Changed code · before: `L23948` → after: `L23948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L23948) · [Before (L23948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L23948)

```diff
-               throw new hc(xJ.c.MSN, JJ ? "MSN Play couldn't sign you in. Please try again later." : String(null !== (eJ = null === sJ || void 0 === sJ ? void 0 : sJ.message) && void 0 !== eJ ? eJ : sJ), {
+               throw new dC(iX.e.MSN, XX ? "MSN Play couldn't sign you in. Please try again later." : String(null !== (fX = null === aX || void 0 === aX ? void 0 : aX.message) && void 0 !== fX ? fX : aX), {
```

#### 1395. `bundles/bloxd.io/main.js` (Changed code · before: `L23950` → after: `L23950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L23950) · [Before (L23950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L23950)

```diff
-                 failure: void 0 === (null === sJ || void 0 === sJ ? void 0 : sJ.code) ? "QJ" : "failed"
+                 failure: void 0 === (null === aX || void 0 === aX ? void 0 : aX.code) ? "MX" : "failed"
```

#### 1396. `bundles/bloxd.io/main.js` (Changed code · before: `L23955` → after: `L23955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L23955) · [Before (L23955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L23955)

```diff
-             const sJ = xJ.g[JJ],
+             const aX = iX.i[XX],
```

#### 1397. `bundles/bloxd.io/main.js` (Changed code · before: `L23960` → after: `L23960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L23960) · [Before (L23960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L23960)

```diff
-               } = await Ac(`${KJ.clientSideServerUrls.indexUrl}${ZJ}`, cJ, {
+               } = await zC(`${qX.clientSideServerUrls.indexUrl}${RX}`, CX, {
```

#### 1398. `bundles/bloxd.io/main.js` (Changed code · before: `L23962-L23963` → after: `L23962-L23963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23962-L23963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L23962-L23963) · [Before (L23962-L23963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L23962-L23963)

```diff
-               }, nJ).catch((JJ => (console.error(`Bad response from the server when trying to get ${sJ} context:`, JJ), {
-                 error: `An error occurred when logging in with ${sJ}! Please report on discord what steps you took to get this error message.`
+               }, nX).catch((XX => (console.error(`Bad response from the server when trying to get ${aX} context:`, XX), {
+                 error: `An error occurred when logging in with ${aX}! Please report on discord what steps you took to get this error message.`
```

#### 1399. `bundles/bloxd.io/main.js` (Changed code · before: `L23972` → after: `L23972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L23972) · [Before (L23972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L23972)

```diff
-             const nJ = xJ.g[JJ],
+             const nX = iX.i[XX],
```

#### 1400. `bundles/bloxd.io/main.js` (Changed code · before: `L23993` → after: `L23993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L23993) · [Before (L23993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L23993)

```diff
-               } = await Ac(`${KJ.clientSideServerUrls.indexUrl}${ZJ}`, cJ, {
+               } = await zC(`${qX.clientSideServerUrls.indexUrl}${RX}`, CX, {
```

#### 1401. `bundles/bloxd.io/main.js` (Changed code · before: `L23995-L23996` → after: `L23995-L23996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23995-L23996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L23995-L23996) · [Before (L23995-L23996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L23995-L23996)

```diff
-               }, WJ, nc()).catch((JJ => (console.error(`Bad response from the server when trying to login with ${nJ}:`, JJ), {
-                 error: (0, LZ.u)(JJ, `An error occurred when logging in with ${nJ}! Please report on discord what steps you took to get this error message.`)
+               }, AX, nC()).catch((XX => (console.error(`Bad response from the server when trying to login with ${nX}:`, XX), {
+                 error: (0, SR.r)(XX, `An error occurred when logging in with ${nX}! Please report on discord what steps you took to get this error message.`)
```

#### 1402. `bundles/bloxd.io/main.js` (Changed code · before: `L24003` → after: `L24003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L24003) · [Before (L24003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L24003)

```diff
-             return console.log(`Successfully logged in with ${nJ}!`), void 0 !== EJ && oJ.d.holdWebGpuForAccountLoss(EJ), WJ["3PSIDMCPP"] = CJ, new yZ(JJ, {
+             return console.log(`Successfully logged in with ${nX}!`), void 0 !== ZX && rX.d.holdWebGpuForAccountLoss(ZX), AX["3PSIDMCPP"] = GX, new DR(XX, {
```

#### 1403. `bundles/bloxd.io/main.js` (Changed code · before: `L24006` → after: `L24006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L24006) · [Before (L24006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L24006)

```diff
-             }, FJ, iJ, hJ, WJ, tJ, RJ, !0, pJ, null !== jJ && void 0 !== jJ ? jJ : [], null !== IJ && void 0 !== IJ ? IJ : null, null !== AJ && void 0 !== AJ ? AJ : null, null !== bJ && void 0 !== bJ ? bJ : [], null !== HJ && void 0 !== HJ ? HJ : SJ, !1, !0 === qJ, null !== wJ && … [truncated]
+             }, LX, cX, dX, AX, NX, PX, !0, bX, null !== TX && void 0 !== TX ? TX : [], null !== uX && void 0 !== uX ? uX : null, null !== zX && void 0 !== zX ? zX : null, null !== WX && void 0 !== WX ? WX : [], null !== JX && void 0 !== JX ? JX : hX, !1, !0 === QX, null !== jX && … [truncated]
```

#### 1404. `bundles/bloxd.io/main.js` (Changed code · before: `L24011-L24012` → after: `L24011-L24012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24011-L24012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L24011-L24012) · [Before (L24011-L24012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L24011-L24012)

```diff
-             oZ.setCurrentUserContext(xJ.c.ANONYMOUS, JJ, YZ.LOGIN).catch((JJ => {
-               console.error("Failed to set current user context to anonymous:", JJ.message), DJ.g.isReloading || jJ.j.ph("unrecoverableError", "Can't connect to Bloxd!\n\nThis might be the server restarting.\n\nIf this happens repeatedly, please report on Discord what steps you t … [truncated]
+             rR.setCurrentUserContext(iX.e.ANONYMOUS, XX, mR.LOGIN).catch((XX => {
+               console.error("Failed to set current user context to anonymous:", XX.message), IX.f.isReloading || TX.j.ed("unrecoverableError", "Can't connect to Bloxd!\n\nThis might be the server restarting.\n\nIf this happens repeatedly, please report on Discord what steps you t … [truncated]
```

#### 1405. `bundles/bloxd.io/main.js` (Changed code · before: `L24037` → after: `L24037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L24037) · [Before (L24037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L24037)

```diff
-             const hJ = new tZ.e,
+             const dX = new NR.d,
```

#### 1406. `bundles/bloxd.io/main.js` (Changed code · before: `L24050` → after: `L24050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L24050) · [Before (L24050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L24050)

```diff
-                 if (sJ === wc.json) SJ = async () => (0, CZ.h)(JJ, await FJ(), xJ, eJ);
+                 if (aX === jC.json) hX = async () => (0, GR.i)(XX, await LX(), iX, fX);
```

#### 1407. `bundles/bloxd.io/main.js` (Changed code · before: `L24054-L24055` → after: `L24054-L24055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24054-L24055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L24054-L24055) · [Before (L24054-L24055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L24054-L24055)

```diff
-                   } = await cJ.e(164).then((() => cJ(7753))), eJ = ZJ(await FJ()).toString("base64");
-                   SJ = () => (0, CZ.d)(JJ, eJ, xJ)
+                   } = await CX.e(164).then((() => CX(7654))), fX = RX(await LX()).toString("base64");
+                   hX = () => (0, GR.e)(XX, fX, iX)
```

#### 1408. `bundles/bloxd.io/main.js` (Changed code · before: `L24065-L24067` → after: `L24065-L24067`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24065-L24067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L24065-L24067) · [Before (L24065-L24067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L24065-L24067)

```diff
-                     DJ.g.schedule();
-                     const JJ = (0, BJ.t)(yJ.d.get().getCurrentLanguageCode(), "general:updatedReloading");
-                     return new WJ.b(RJ.status, JJ, JJ, null)
+                     IX.f.schedule();
+                     const XX = (0, wX.z)(DX.d.get().getCurrentLanguageCode(), "general:updatedReloading");
+                     return new AX.e(PX.status, XX, XX, null)
```

#### 1409. `bundles/bloxd.io/main.js` (Changed code · before: `L24072` → after: `L24072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L24072) · [Before (L24072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L24072)

```diff
-                     return new WJ.b(RJ.status, RJ.status.toString(), null !== (CJ = JJ.errorMessageForUser) && void 0 !== CJ ? CJ : null, null !== (tJ = JJ.errorMessageTranslationParams) && void 0 !== tJ ? tJ : null, JJ)
+                     return new AX.e(PX.status, PX.status.toString(), null !== (GX = XX.errorMessageForUser) && void 0 !== GX ? GX : null, null !== (NX = XX.errorMessageTranslationParams) && void 0 !== NX ? NX : null, XX)
```

#### 1410. `bundles/bloxd.io/main.js` (Changed code · before: `L24075` → after: `L24075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L24075) · [Before (L24075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L24075)

```diff
-                 throw new WJ.b(RJ.status, `${RJ.status} ${new URL(JJ,location.href).pathname}`, null, null, null, (0, tZ.f)(RJ))
+                 throw new AX.e(PX.status, `${PX.status} ${new URL(XX,location.href).pathname}`, null, null, null, (0, NR.g)(PX))
```

#### 1411. `bundles/bloxd.io/main.js` (Changed code · before: `L24077` → after: `L24077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L24077) · [Before (L24077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L24077)

```diff
-             if (SJ instanceof WJ.b) throw SJ;
+             if (hX instanceof AX.e) throw hX;
```

#### 1412. `bundles/bloxd.io/main.js` (Changed code · before: `L24095` → after: `L24095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L24095) · [Before (L24095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L24095)

```diff
-         }, , , , JJ => {
+         }, , XX => {
```

#### 1413. `bundles/bloxd.io/main.js` (Changed code · before: `L24128` → after: `L24128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L24128) · [Before (L24128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L24128)

```diff
-             this.bh = JJ, this.context = ZJ, this.once = cJ || !1
+             this.zd = XX, this.context = RX, this.once = CX || !1
```

#### 1414. `bundles/bloxd.io/main.js` (Changed code · before: `L24134-L24135` → after: `L24134-L24135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24134-L24135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L24134-L24135) · [Before (L24134-L24135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L24134-L24135)

```diff
-               xJ = cJ ? cJ + ZJ : ZJ;
-             return JJ._events[xJ] ? JJ._events[xJ].bh ? JJ._events[xJ] = [JJ._events[xJ], PJ] : JJ._events[xJ].push(PJ) : (JJ._events[xJ] = PJ, JJ._eventsCount++), JJ
+               iX = CX ? CX + RX : RX;
+             return XX._events[iX] ? XX._events[iX].zd ? XX._events[iX] = [XX._events[iX], oX] : XX._events[iX].push(oX) : (XX._events[iX] = oX, XX._eventsCount++), XX
```

#### 1415. `bundles/bloxd.io/main.js` (Changed code · before: `L24139` → after: `L24139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L24139) · [Before (L24139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L24139)

```diff
-             0 === --JJ._eventsCount ? JJ._events = new eJ : delete JJ._events[ZJ]
+             0 === --XX._eventsCount ? XX._events = new fX : delete XX._events[RX]
```

#### 1416. `bundles/bloxd.io/main.js` (Changed code · before: `L24151` → after: `L24151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L24151) · [Before (L24151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L24151)

```diff
-             var ZJ = cJ ? cJ + JJ : JJ,
+             var RX = CX ? CX + XX : XX,
```

#### 1417. `bundles/bloxd.io/main.js` (Changed code · before: `L24154-L24155` → after: `L24154-L24155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24154-L24155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L24154-L24155) · [Before (L24154-L24155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L24154-L24155)

```diff
-             if (eJ.bh) return [eJ.bh];
-             for (var sJ = 0, nJ = eJ.length, WJ = new Array(nJ); sJ < nJ; sJ++) WJ[sJ] = eJ[sJ].bh;
+             if (fX.zd) return [fX.zd];
+             for (var aX = 0, nX = fX.length, AX = new Array(nX); aX < nX; aX++) AX[aX] = fX[aX].zd;
```

#### 1418. `bundles/bloxd.io/main.js` (Changed code · before: `L24158` → after: `L24158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L24158) · [Before (L24158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L24158)

```diff
-             var ZJ = cJ ? cJ + JJ : JJ,
+             var RX = CX ? CX + XX : XX,
```

#### 1419. `bundles/bloxd.io/main.js` (Changed code · before: `L24160` → after: `L24160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L24160) · [Before (L24160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L24160)

```diff
-             return eJ ? eJ.bh ? 1 : eJ.length : 0
+             return fX ? fX.zd ? 1 : fX.length : 0
```

#### 1420. `bundles/bloxd.io/main.js` (Changed code · before: `L24162` → after: `L24162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L24162) · [Before (L24162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L24162)

```diff
-             var PJ = cJ ? cJ + JJ : JJ;
+             var oX = CX ? CX + XX : XX;
```

#### 1421. `bundles/bloxd.io/main.js` (Changed code · before: `L24166-L24167` → after: `L24166-L24167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24166-L24167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L24166-L24167) · [Before (L24166-L24167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L24166-L24167)

```diff
-             if (iJ.bh) {
-               switch (iJ.once && this.removeListener(JJ, iJ.bh, void 0, !0), hJ) {
+             if (cX.zd) {
+               switch (cX.once && this.removeListener(XX, cX.zd, void 0, !0), dX) {
```

#### 1422. `bundles/bloxd.io/main.js` (Changed code · before: `L24169` → after: `L24169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L24169) · [Before (L24169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L24169)

```diff
-                   return iJ.bh.call(iJ.context), !0;
+                   return cX.zd.call(cX.context), !0;
```

#### 1423. `bundles/bloxd.io/main.js` (Changed code · before: `L24171` → after: `L24171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L24171) · [Before (L24171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L24171)

```diff
-                   return iJ.bh.call(iJ.context, ZJ), !0;
+                   return cX.zd.call(cX.context, RX), !0;
```

#### 1424. `bundles/bloxd.io/main.js` (Changed code · before: `L24173` → after: `L24173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L24173) · [Before (L24173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L24173)

```diff
-                   return iJ.bh.call(iJ.context, ZJ, eJ), !0;
+                   return cX.zd.call(cX.context, RX, fX), !0;
```

#### 1425. `bundles/bloxd.io/main.js` (Changed code · before: `L24175` → after: `L24175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L24175) · [Before (L24175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L24175)

```diff
-                   return iJ.bh.call(iJ.context, ZJ, eJ, sJ), !0;
+                   return cX.zd.call(cX.context, RX, fX, aX), !0;
```

#### 1426. `bundles/bloxd.io/main.js` (Changed code · before: `L24177` → after: `L24177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L24177) · [Before (L24177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L24177)

```diff
-                   return iJ.bh.call(iJ.context, ZJ, eJ, sJ, nJ), !0;
+                   return cX.zd.call(cX.context, RX, fX, aX, nX), !0;
```

#### 1427. `bundles/bloxd.io/main.js` (Changed code · before: `L24179` → after: `L24179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L24179) · [Before (L24179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L24179)

```diff
-                   return iJ.bh.call(iJ.context, ZJ, eJ, sJ, nJ, WJ), !0
+                   return cX.zd.call(cX.context, RX, fX, aX, nX, AX), !0
```

#### 1428. `bundles/bloxd.io/main.js` (Changed code · before: `L24182` → after: `L24182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L24182) · [Before (L24182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L24182)

```diff
-               iJ.bh.apply(iJ.context, xJ)
+               cX.zd.apply(cX.context, iX)
```

#### 1429. `bundles/bloxd.io/main.js` (Changed code · before: `L24185` → after: `L24185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L24185) · [Before (L24185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L24185)

```diff
-               for (FJ = 0; FJ < RJ; FJ++) switch (iJ[FJ].once && this.removeListener(JJ, iJ[FJ].bh, void 0, !0), hJ) {
+               for (LX = 0; LX < PX; LX++) switch (cX[LX].once && this.removeListener(XX, cX[LX].zd, void 0, !0), dX) {
```

#### 1430. `bundles/bloxd.io/main.js` (Changed code · before: `L24187` → after: `L24187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L24187) · [Before (L24187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L24187)

```diff
-                   iJ[FJ].bh.call(iJ[FJ].context);
+                   cX[LX].zd.call(cX[LX].context);
```

#### 1431. `bundles/bloxd.io/main.js` (Changed code · before: `L24190` → after: `L24190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L24190) · [Before (L24190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L24190)

```diff
-                   iJ[FJ].bh.call(iJ[FJ].context, ZJ);
+                   cX[LX].zd.call(cX[LX].context, RX);
```

#### 1432. `bundles/bloxd.io/main.js` (Changed code · before: `L24193` → after: `L24193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L24193) · [Before (L24193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L24193)

```diff
-                   iJ[FJ].bh.call(iJ[FJ].context, ZJ, eJ);
+                   cX[LX].zd.call(cX[LX].context, RX, fX);
```

#### 1433. `bundles/bloxd.io/main.js` (Changed code · before: `L24196` → after: `L24196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L24196) · [Before (L24196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L24196)

```diff
-                   iJ[FJ].bh.call(iJ[FJ].context, ZJ, eJ, sJ);
+                   cX[LX].zd.call(cX[LX].context, RX, fX, aX);
```

#### 1434. `bundles/bloxd.io/main.js` (Changed code · before: `L24201` → after: `L24201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L24201) · [Before (L24201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L24201)

```diff
-                   iJ[FJ].bh.apply(iJ[FJ].context, xJ)
+                   cX[LX].zd.apply(cX[LX].context, iX)
```

#### 1435. `bundles/bloxd.io/main.js` (Changed code · before: `L24210` → after: `L24210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L24210) · [Before (L24210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L24210)

```diff
-             var nJ = cJ ? cJ + JJ : JJ;
+             var nX = CX ? CX + XX : XX;
```

#### 1436. `bundles/bloxd.io/main.js` (Changed code · before: `L24214` → after: `L24214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L24214) · [Before (L24214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L24214)

```diff
-             if (PJ.bh) PJ.bh !== ZJ || sJ && !PJ.once || eJ && PJ.context !== eJ || WJ(this, nJ);
+             if (oX.zd) oX.zd !== RX || aX && !oX.once || fX && oX.context !== fX || AX(this, nX);
```

#### 1437. `bundles/bloxd.io/main.js` (Changed code · before: `L24216-L24217` → after: `L24216-L24217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24216-L24217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L24216-L24217) · [Before (L24216-L24217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L24216-L24217)

```diff
-               for (var xJ = 0, FJ = [], iJ = PJ.length; xJ < iJ; xJ++)(PJ[xJ].bh !== ZJ || sJ && !PJ[xJ].once || eJ && PJ[xJ].context !== eJ) && FJ.push(PJ[xJ]);
-               FJ.length ? this._events[nJ] = 1 === FJ.length ? FJ[0] : FJ : WJ(this, nJ)
+               for (var iX = 0, LX = [], cX = oX.length; iX < cX; iX++)(oX[iX].zd !== RX || aX && !oX[iX].once || fX && oX[iX].context !== fX) && LX.push(oX[iX]);
+               LX.length ? this._events[nX] = 1 === LX.length ? LX[0] : LX : AX(this, nX)
```

#### 1438. `bundles/bloxd.io/main.js` (Changed code · before: `L24220` → after: `L24220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L24220) · [Before (L24220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L24220)

```diff
-           }, PJ.prototype.Aq = function(JJ) {
+           }, oX.prototype.qT = function(XX) {
```

#### 1439. `bundles/bloxd.io/main.js` (Changed code · before: `L24222` → after: `L24222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L24222) · [Before (L24222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L24222)

```diff
-             return JJ ? (ZJ = cJ ? cJ + JJ : JJ, this._events[ZJ] && WJ(this, ZJ)) : (this._events = new eJ, this._eventsCount = 0), this
+             return XX ? (RX = CX ? CX + XX : XX, this._events[RX] && AX(this, RX)) : (this._events = new fX, this._eventsCount = 0), this
```

#### 1440. `bundles/bloxd.io/main.js` (Changed code · before: `L24224-L24225` → after: `L24224-L24225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24224-L24225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L24224-L24225) · [Before (L24224-L24225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L24224-L24225)

```diff
-         }, , , , , , , , (JJ, ZJ, cJ) => {
-           const eJ = cJ(1160),
+         }, , , , , , , , , (XX, RX, CX) => {
+           const fX = CX(1242),
```

#### 1441. `bundles/bloxd.io/main.js` (Changed code · before: `L24245` → after: `L24245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L24245) · [Before (L24245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L24245)

```diff
-                 if (!(FJ instanceof Error)) return void WJ(new TypeError(`Non-error was thrown: "${FJ}". You should only throw errors.`));
+                 if (!(LX instanceof Error)) return void AX(new TypeError(`Non-error was thrown: "${LX}". You should only throw errors.`));
```

#### 1442. `bundles/bloxd.io/main.js` (Changed code · before: `L24268` → after: `L24266-L24268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24266-L24268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L24266-L24268) · [Before (L24268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L24268)

```diff
-           var eJ = cJ(1178);
+           XX.exports = CX(1244)
+         }, , (XX, RX, CX) => {
+           var fX = CX(1249);
```

#### 1443. `bundles/bloxd.io/main.js` (Changed code · before: `L24313` → after: `L24313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L24313) · [Before (L24313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L24313)

```diff
-         }, , , , , , , , , JJ => {
+         }, , , , , XX => {
```

#### 1444. `bundles/bloxd.io/main.js` (Changed code · before: `L24363` → after: `L24363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L24363) · [Before (L24363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L24363)

```diff
-         }, , , (JJ, ZJ, cJ) => {
+         }, , , , , (XX, RX, CX) => {
```

#### 1445. `bundles/bloxd.io/main.js` (Changed code · before: `L24367` → after: `L24367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L24367) · [Before (L24367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L24367)

```diff
-           var eJ = cJ(31);
+           var fX = CX(34);
```

#### 1446. `bundles/bloxd.io/main.js` (Changed code · before: `L24380` → after: `L24380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L24380) · [Before (L24380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L24380)

```diff
-                 WJ - PJ >= 1e3 && (PJ = WJ, xJ = 0), (xJ < 2 || 32 * (nJ === cJ.length && (ZJ(cJ), nJ = 0), cJ[nJ++] / 2 ** 32) * (xJ / 2) ** 2 < 1) && ((0, eJ.o)() && (sJ = "2 "), xJ += JJ() - WJ)
+                 AX - oX >= 1e3 && (oX = AX, iX = 0), (iX < 2 || 32 * (nX === CX.length && (RX(CX), nX = 0), CX[nX++] / 2 ** 32) * (iX / 2) ** 2 < 1) && ((0, fX.p)() && (aX = "2 "), iX += XX() - AX)
```

#### 1447. `bundles/bloxd.io/main.js` (Changed code · before: `L24385` → after: `L24385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L24385) · [Before (L24385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L24385)

```diff
-         }, , , , , , , , (JJ, ZJ, cJ) => {
+         }, , , , , , (XX, RX, CX) => {
```

#### 1448. `bundles/bloxd.io/main.js` (Changed code · before: `L24387` → after: `L24387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L24387) · [Before (L24387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L24387)

```diff
-             e: () => gJ
+             d: () => eX
```

#### 1449. `bundles/bloxd.io/main.js` (Changed code · before: `L24389-L24390` → after: `L24389-L24390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24389-L24390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L24389-L24390) · [Before (L24389-L24390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L24389-L24390)

```diff
-           var eJ = cJ(80),
-             sJ = cJ(1191);
+           var fX = CX(104),
+             aX = CX(1262);
```

#### 1450. `bundles/bloxd.io/main.js` (Changed code · before: `L24412` → after: `L24412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L24412) · [Before (L24412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L24412)

```diff
-                   of JJ.reverse()) cJ.insertBefore(ZJ, null !== eJ && eJ.parentNode === cJ ? eJ : null);
+                   of XX.reverse()) CX.insertBefore(RX, null !== fX && fX.parentNode === CX ? fX : null);
```

#### 1451. `bundles/bloxd.io/main.js` (Changed code · before: `L24423` → after: `L24423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L24423) · [Before (L24423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L24423)

```diff
-             const cJ = null !== (JJ = (new Error).stack) && void 0 !== JJ ? JJ : "";
+             const CX = null !== (XX = (new Error).stack) && void 0 !== XX ? XX : "";
```

#### 1452. `bundles/bloxd.io/main.js` (Changed code · before: `L24499` → after: `L24499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L24499) · [Before (L24499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L24499)

```diff
-                   }), 0)))), gJ.call(this, JJ, null !== (sJ = nJ) && void 0 !== sJ ? sJ : ZJ, cJ)
+                   }), 0)))), eX.call(this, XX, null !== (aX = nX) && void 0 !== aX ? aX : RX, CX)
```

#### 1453. `bundles/bloxd.io/main.js` (Changed code · before: `L24504` → after: `L24504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L24504) · [Before (L24504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L24504)

```diff
-                   }(JJ, ZJ)) && void 0 !== eJ ? eJ : ZJ, cJ)
+                   }(XX, RX)) && void 0 !== fX ? fX : RX, CX)
```

#### 1454. `bundles/bloxd.io/main.js` (Changed code · before: `L24575` → after: `L24575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L24575) · [Before (L24575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L24575)

```diff
-                 window.onRecaptchaLoaded = JJ, (0, sJ.c)(`https://www.recaptcha.net/recaptcha/api.js?onload=onRecaptchaLoaded&render=${iJ}`, {}, !1).catch((JJ => {
+                 window.onRecaptchaLoaded = XX, (0, aX.c)(`https://www.recaptcha.net/recaptcha/api.js?onload=onRecaptchaLoaded&render=${cX}`, {}, !1).catch((XX => {
```

#### 1455. `bundles/bloxd.io/main.js` (Changed code · before: `L24588` → after: `L24588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L24588) · [Before (L24588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L24588)

```diff
-                 sJ(new Error(`Recaptcha didn't ${cJ} within ${ZJ} ms`))
+                 aX(new Error(`Recaptcha didn't ${CX} within ${RX} ms`))
```

#### 1456. `bundles/bloxd.io/main.js` (Changed code · before: `L24613` → after: `L24613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L24613) · [Before (L24613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L24613)

```diff
-             gJ = eJ.featureFlags.useRecaptcha ? tJ : {
+             eX = fX.featureFlags.useRecaptcha ? NX : {
```

#### 1457. `bundles/bloxd.io/main.js` (Changed code · before: `L24622-L24623` → after: `L24622-L24623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24622-L24623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L24622-L24623) · [Before (L24622-L24623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L24622-L24623)

```diff
-           var eJ = cJ(18),
-             sJ = cJ(16);
+           var fX = CX(27),
+             aX = CX(23);
```

#### 1458. `bundles/bloxd.io/main.js` (Changed code · before: `L24632` → after: `L24632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L24632) · [Before (L24632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L24632)

```diff
-                   WJ(new Error(`Failed to load script ${JJ}`, {
+                   AX(new Error(`Failed to load script ${XX}`, {
```

#### 1459. `bundles/bloxd.io/main.js` (Changed code · before: `L24646-L24648` → after: `L24646-L24648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24646-L24648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L24646-L24648) · [Before (L24646-L24648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L24646-L24648)

```diff
-             d: () => QJ,
-             f: () => LJ,
-             e: () => CJ
+             b: () => MX,
+             i: () => SX,
+             f: () => GX
```

#### 1460. `bundles/bloxd.io/main.js` (Changed code · before: `L24650-L24660` → after: `L24650-L24660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24650-L24660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L24650-L24660) · [Before (L24650-L24660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L24650-L24660)

```diff
-           var eJ = cJ(45),
-             sJ = cJ(80),
-             nJ = cJ(1201),
-             WJ = cJ(1369),
-             PJ = cJ(1302),
-             xJ = cJ(1325),
-             FJ = cJ(1191),
-             iJ = cJ(1334),
-             hJ = cJ(1358),
-             SJ = cJ(1362),
-             RJ = cJ(1317);
+           var fX = CX(58),
+             aX = CX(104),
+             nX = CX(1275),
+             AX = CX(1442),
+             oX = CX(1353),
+             iX = CX(1385),
+             LX = CX(1262),
+             cX = CX(1406),
+             dX = CX(1424),
+             hX = CX(1433),
+             PX = CX(1373);
```

#### 1461. `bundles/bloxd.io/main.js` (Changed code · before: `L24675` → after: `L24675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L24675) · [Before (L24675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L24675)

```diff
-           const gJ = new WJ.b;
+           const eX = new AX.c;
```

#### 1462. `bundles/bloxd.io/main.js` (Changed code · before: `L24699` → after: `L24699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L24699) · [Before (L24699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L24699)

```diff
-                   console.error(JJ), (0, iJ.ft)(JJ), ZJ(JJ)
+                   console.error(XX), (0, cX.KN)(XX), RX(XX)
```

#### 1463. `bundles/bloxd.io/main.js` (Changed code · before: `L24729` → after: `L24729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L24729) · [Before (L24729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L24729)

```diff
-             pJ ? arguments.length > 0 && void 0 !== arguments[0] && arguments[0] && "shown" === bJ ? ZJ = "silent" : "shown" !== bJ && (ZJ = JJ ? IJ ? "shown" : "silent" : bJ) : ZJ = "hidden", (0, SJ.e)(JJ && jJ > 0), ZJ !== bJ && function(JJ) {
+             bX ? arguments.length > 0 && void 0 !== arguments[0] && arguments[0] && "shown" === WX ? RX = "silent" : "shown" !== WX && (RX = XX ? uX ? "shown" : "silent" : WX) : RX = "hidden", (0, hX.b)(XX && TX > 0), RX !== WX && function(XX) {
```

#### 1464. `bundles/bloxd.io/main.js` (Changed code · before: `L24742` → after: `L24742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L24742) · [Before (L24742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L24742)

```diff
-                 "silent" === JJ ? ZJ.setAttribute("inert", "") : ZJ.removeAttribute("inert"), "shown" === JJ && (0, hJ.g)()
+                 "silent" === XX ? RX.setAttribute("inert", "") : RX.removeAttribute("inert"), "shown" === XX && (0, dX.f)()
```

#### 1465. `bundles/bloxd.io/main.js` (Changed code · before: `L24744` → after: `L24744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L24744) · [Before (L24744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L24744)

```diff
-               "shown" === JJ ? (0, xJ.v)(CJ) : (0, xJ.t)(CJ)
+               "shown" === XX ? (0, iX.q)(GX) : (0, iX.o)(GX)
```

#### 1466. `bundles/bloxd.io/main.js` (Changed code · before: `L24763` → after: `L24763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L24763) · [Before (L24763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L24763)

```diff
-               } = (0, nJ.y)(), ZJ = "turnstile-widget", cJ = async () => {
+               } = (0, nX.E)(), RX = "turnstile-widget", CX = async () => {
```

#### 1467. `bundles/bloxd.io/main.js` (Changed code · before: `L24779` → after: `L24779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L24779) · [Before (L24779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L24779)

```diff
-                       (0, hJ.e)(), cJ === aJ && (IJ = !0, EJ())
+                       (0, dX.b)(), CX === pX && (uX = !0, ZX())
```

#### 1468. `bundles/bloxd.io/main.js` (Changed code · before: `L24782` → after: `L24782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L24782) · [Before (L24782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L24782)

```diff
-                       (0, hJ.j)(ZJ), JJ.reject(new Error(`Turnstile Error: ${ZJ}`))
+                       (0, dX.i)(RX), XX.reject(new Error(`Turnstile Error: ${RX}`))
```

#### 1469. `bundles/bloxd.io/main.js` (Changed code · before: `L24786` → after: `L24786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L24786) · [Before (L24786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L24786)

```diff
-                   HJ = window.turnstile.render(`#${ZJ}`, eJ), (0, hJ.n)(JJ.trigger)
+                   JX = window.turnstile.render(`#${RX}`, fX), (0, dX.k)(XX.trigger)
```

#### 1470. `bundles/bloxd.io/main.js` (Changed code · before: `L24788` → after: `L24788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L24788) · [Before (L24788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L24788)

```diff
-                   (0, iJ.ft)(sJ), JJ.reject(sJ instanceof Error ? sJ : new Error(String(sJ)))
+                   (0, cX.KN)(aX), XX.reject(aX instanceof Error ? aX : new Error(String(aX)))
```

#### 1471. `bundles/bloxd.io/main.js` (Changed code · before: `L24799` → after: `L24799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L24799) · [Before (L24799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L24799)

```diff
-                   for (;;) await cJ(), gJ.Yh() && (pJ = !1, EJ())
+                   for (;;) await CX(), eX.yd() && (bX = !1, ZX())
```

#### 1472. `bundles/bloxd.io/main.js` (Changed code · before: `L24824` → after: `L24824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L24824) · [Before (L24824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L24824)

```diff
-         }, , (JJ, ZJ, cJ) => {
+         }, , , , , (XX, RX, CX) => {
```

#### 1473. `bundles/bloxd.io/main.js` (Changed code · before: `L24826-L24827` → after: `L24826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L24826) · [Before (L24826-L24827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L24826-L24827)

```diff
-             b: () => LJ,
-             c: () => wJ,
+             d: () => SX,
```

#### 1474. `bundles/bloxd.io/main.js` (Changed code · before: `L24829` → after: `L24828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L24828) · [Before (L24829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L24829)

```diff
-             h: () => tJ,
+             g: () => TX,
```

#### 1475. `bundles/bloxd.io/main.js` (Changed code · before: `L24831-L24834` → after: `L24830-L24833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24830-L24833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L24830-L24833) · [Before (L24831-L24834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L24831-L24834)

```diff
-             l: () => IJ,
-             p: () => CJ.h,
-             w: () => gJ,
-             q: () => bJ,
+             m: () => bX,
+             p: () => uX,
+             q: () => GX.h,
+             B: () => eX,
```

#### 1476. `bundles/bloxd.io/main.js` (Changed code · before: `L24836-L24837` → after: `L24835-L24837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24835-L24837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L24835-L24837) · [Before (L24836-L24837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L24836-L24837)

```diff
-             t: () => qJ,
-             y: () => YJ
+             v: () => zX,
+             z: () => QX,
+             E: () => mX
```

#### 1477. `bundles/bloxd.io/main.js` (Changed code · before: `L24839-L24840` → after: `L24839-L24840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24839-L24840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L24839-L24840) · [Before (L24839-L24840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L24839-L24840)

```diff
-           var eJ = cJ(45),
-             sJ = cJ(56);
+           var fX = CX(58),
+             aX = CX(82);
```

#### 1478. `bundles/bloxd.io/main.js` (Changed code · before: `L24842` → after: `L24842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L24842) · [Before (L24842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L24842)

```diff
-           var WJ = cJ(1208);
+           var AX = CX(1281);
```

#### 1479. `bundles/bloxd.io/main.js` (Changed code · before: `L24845-L24850` → after: `L24845-L24850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24845-L24850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L24845-L24850) · [Before (L24845-L24850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L24845-L24850)

```diff
-           var FJ = cJ(1215),
-             iJ = cJ(1278),
-             hJ = cJ(640),
-             SJ = cJ(365),
-             RJ = cJ(378),
-             CJ = cJ(1294);
+           var LX = CX(1288),
+             cX = CX(1335),
+             dX = CX(685),
+             hX = CX(381),
+             PX = CX(395),
+             GX = CX(1344);
```

#### 1480. `bundles/bloxd.io/main.js` (Changed code · before: `L24852` → after: `L24852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L24852) · [Before (L24852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L24852)

```diff
-             [iJ.c.ARABIC]: {
+             [cX.b.ARABIC]: {
```

#### 1481. `bundles/bloxd.io/main.js` (Changed code · before: `L24854` → after: `L24854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L24854) · [Before (L24854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L24854)

```diff
-               translationsUrl: `${FJ.clientSideServerUrls.staticUrl}/translations/ar.json`
+               translationsUrl: `${LX.clientSideServerUrls.staticUrl}/translations/ar.json`
```

#### 1482. `bundles/bloxd.io/main.js` (Changed code · before: `L24856` → after: `L24856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L24856) · [Before (L24856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L24856)

```diff
-             [iJ.c.GERMAN]: {
+             [cX.b.GERMAN]: {
```

#### 1483. `bundles/bloxd.io/main.js` (Changed code · before: `L24858` → after: `L24858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L24858) · [Before (L24858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L24858)

```diff
-               translationsUrl: `${FJ.clientSideServerUrls.staticUrl}/translations/de.json`
+               translationsUrl: `${LX.clientSideServerUrls.staticUrl}/translations/de.json`
```

#### 1484. `bundles/bloxd.io/main.js` (Changed code · before: `L24860` → after: `L24860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L24860) · [Before (L24860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L24860)

```diff
-             [iJ.c.ENGLISH]: {
+             [cX.b.ENGLISH]: {
```

#### 1485. `bundles/bloxd.io/main.js` (Changed code · before: `L24867` → after: `L24867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L24867) · [Before (L24867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L24867)

```diff
-             [iJ.c.SPANISH]: {
+             [cX.b.SPANISH]: {
```

#### 1486. `bundles/bloxd.io/main.js` (Changed code · before: `L24869` → after: `L24869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L24869) · [Before (L24869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L24869)

```diff
-               translationsUrl: `${FJ.clientSideServerUrls.staticUrl}/translations/es.json`
+               translationsUrl: `${LX.clientSideServerUrls.staticUrl}/translations/es.json`
```

#### 1487. `bundles/bloxd.io/main.js` (Changed code · before: `L24871` → after: `L24871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L24871) · [Before (L24871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L24871)

```diff
-             [iJ.c.FRENCH]: {
+             [cX.b.FRENCH]: {
```

#### 1488. `bundles/bloxd.io/main.js` (Changed code · before: `L24873` → after: `L24873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L24873) · [Before (L24873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L24873)

```diff
-               translationsUrl: `${FJ.clientSideServerUrls.staticUrl}/translations/fr.json`
+               translationsUrl: `${LX.clientSideServerUrls.staticUrl}/translations/fr.json`
```

#### 1489. `bundles/bloxd.io/main.js` (Changed code · before: `L24875` → after: `L24875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L24875) · [Before (L24875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L24875)

```diff
-             [iJ.c.HINDI]: {
+             [cX.b.HINDI]: {
```

#### 1490. `bundles/bloxd.io/main.js` (Changed code · before: `L24877` → after: `L24877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L24877) · [Before (L24877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L24877)

```diff
-               translationsUrl: `${FJ.clientSideServerUrls.staticUrl}/translations/hi.json`
+               translationsUrl: `${LX.clientSideServerUrls.staticUrl}/translations/hi.json`
```

#### 1491. `bundles/bloxd.io/main.js` (Changed code · before: `L24879` → after: `L24879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L24879) · [Before (L24879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L24879)

```diff
-             [iJ.c.INDONESIAN]: {
+             [cX.b.INDONESIAN]: {
```

#### 1492. `bundles/bloxd.io/main.js` (Changed code · before: `L24881` → after: `L24881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L24881) · [Before (L24881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L24881)

```diff
-               translationsUrl: `${FJ.clientSideServerUrls.staticUrl}/translations/id.json`
+               translationsUrl: `${LX.clientSideServerUrls.staticUrl}/translations/id.json`
```

#### 1493. `bundles/bloxd.io/main.js` (Changed code · before: `L24883` → after: `L24883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L24883) · [Before (L24883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L24883)

```diff
-             [iJ.c.ITALIAN]: {
+             [cX.b.ITALIAN]: {
```

#### 1494. `bundles/bloxd.io/main.js` (Changed code · before: `L24885` → after: `L24885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L24885) · [Before (L24885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L24885)

```diff
-               translationsUrl: `${FJ.clientSideServerUrls.staticUrl}/translations/it.json`
+               translationsUrl: `${LX.clientSideServerUrls.staticUrl}/translations/it.json`
```

#### 1495. `bundles/bloxd.io/main.js` (Changed code · before: `L24887` → after: `L24887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L24887) · [Before (L24887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L24887)

```diff
-             [iJ.c.JAPANESE]: {
+             [cX.b.JAPANESE]: {
```

#### 1496. `bundles/bloxd.io/main.js` (Changed code · before: `L24889` → after: `L24889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L24889) · [Before (L24889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L24889)

```diff
-               translationsUrl: `${FJ.clientSideServerUrls.staticUrl}/translations/ja.json`
+               translationsUrl: `${LX.clientSideServerUrls.staticUrl}/translations/ja.json`
```

#### 1497. `bundles/bloxd.io/main.js` (Changed code · before: `L24891` → after: `L24891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L24891) · [Before (L24891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L24891)

```diff
-             [iJ.c.DUTCH]: {
+             [cX.b.DUTCH]: {
```

#### 1498. `bundles/bloxd.io/main.js` (Changed code · before: `L24893` → after: `L24893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L24893) · [Before (L24893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L24893)

```diff
-               translationsUrl: `${FJ.clientSideServerUrls.staticUrl}/translations/nl.json`
+               translationsUrl: `${LX.clientSideServerUrls.staticUrl}/translations/nl.json`
```

#### 1499. `bundles/bloxd.io/main.js` (Changed code · before: `L24895` → after: `L24895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L24895) · [Before (L24895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L24895)

```diff
-             [iJ.c.PORTUGUESE]: {
+             [cX.b.PORTUGUESE]: {
```

#### 1500. `bundles/bloxd.io/main.js` (Changed code · before: `L24897` → after: `L24897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L24897) · [Before (L24897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L24897)

```diff
-               translationsUrl: `${FJ.clientSideServerUrls.staticUrl}/translations/pt.json`
+               translationsUrl: `${LX.clientSideServerUrls.staticUrl}/translations/pt.json`
```

#### 1501. `bundles/bloxd.io/main.js` (Changed code · before: `L24899` → after: `L24899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L24899) · [Before (L24899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L24899)

```diff
-             [iJ.c.PORTUGUESE_BRAZILIAN]: {
+             [cX.b.PORTUGUESE_BRAZILIAN]: {
```

#### 1502. `bundles/bloxd.io/main.js` (Changed code · before: `L24901` → after: `L24901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L24901) · [Before (L24901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L24901)

```diff
-               translationsUrl: `${FJ.clientSideServerUrls.staticUrl}/translations/pt-br.json`
+               translationsUrl: `${LX.clientSideServerUrls.staticUrl}/translations/pt-br.json`
```

#### 1503. `bundles/bloxd.io/main.js` (Changed code · before: `L24903` → after: `L24903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L24903) · [Before (L24903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L24903)

```diff
-             [iJ.c.RUSSIAN]: {
+             [cX.b.RUSSIAN]: {
```

#### 1504. `bundles/bloxd.io/main.js` (Changed code · before: `L24905` → after: `L24905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L24905) · [Before (L24905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L24905)

```diff
-               translationsUrl: `${FJ.clientSideServerUrls.staticUrl}/translations/ru.json`
+               translationsUrl: `${LX.clientSideServerUrls.staticUrl}/translations/ru.json`
```

#### 1505. `bundles/bloxd.io/main.js` (Changed code · before: `L24907` → after: `L24907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L24907) · [Before (L24907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L24907)

```diff
-             [iJ.c.TAMIL]: {
+             [cX.b.TAMIL]: {
```

#### 1506. `bundles/bloxd.io/main.js` (Changed code · before: `L24909` → after: `L24909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L24909) · [Before (L24909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L24909)

```diff
-               translationsUrl: `${FJ.clientSideServerUrls.staticUrl}/translations/ta.json`
+               translationsUrl: `${LX.clientSideServerUrls.staticUrl}/translations/ta.json`
```

#### 1507. `bundles/bloxd.io/main.js` (Changed code · before: `L24911` → after: `L24911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L24911) · [Before (L24911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L24911)

```diff
-             [iJ.c.TURKISH]: {
+             [cX.b.TURKISH]: {
```

#### 1508. `bundles/bloxd.io/main.js` (Changed code · before: `L24913` → after: `L24913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L24913) · [Before (L24913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L24913)

```diff
-               translationsUrl: `${FJ.clientSideServerUrls.staticUrl}/translations/tr.json`
+               translationsUrl: `${LX.clientSideServerUrls.staticUrl}/translations/tr.json`
```

#### 1509. `bundles/bloxd.io/main.js` (Changed code · before: `L24915` → after: `L24915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L24915) · [Before (L24915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L24915)

```diff
-             [iJ.c.VIETNAMESE]: {
+             [cX.b.VIETNAMESE]: {
```

#### 1510. `bundles/bloxd.io/main.js` (Changed code · before: `L24917` → after: `L24917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L24917) · [Before (L24917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L24917)

```diff
-               translationsUrl: `${FJ.clientSideServerUrls.staticUrl}/translations/vi.json`
+               translationsUrl: `${LX.clientSideServerUrls.staticUrl}/translations/vi.json`
```

#### 1511. `bundles/bloxd.io/main.js` (Changed code · before: `L24919` → after: `L24919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L24919) · [Before (L24919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L24919)

```diff
-             [iJ.c.CHINESE_SIMPLIFIED]: {
+             [cX.b.CHINESE_SIMPLIFIED]: {
```

#### 1512. `bundles/bloxd.io/main.js` (Changed code · before: `L24921` → after: `L24921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L24921) · [Before (L24921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L24921)

```diff
-               translationsUrl: `${FJ.clientSideServerUrls.staticUrl}/translations/zh-Hans.json`
+               translationsUrl: `${LX.clientSideServerUrls.staticUrl}/translations/zh-Hans.json`
```

#### 1513. `bundles/bloxd.io/main.js` (Changed code · before: `L24923` → after: `L24923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L24923) · [Before (L24923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L24923)

```diff
-             [iJ.c.CHINESE_TRADITIONAL]: {
+             [cX.b.CHINESE_TRADITIONAL]: {
```

#### 1514. `bundles/bloxd.io/main.js` (Changed code · before: `L24925` → after: `L24925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L24925) · [Before (L24925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L24925)

```diff
-               translationsUrl: `${FJ.clientSideServerUrls.staticUrl}/translations/zh-Hant.json`
+               translationsUrl: `${LX.clientSideServerUrls.staticUrl}/translations/zh-Hant.json`
```

#### 1515. `bundles/bloxd.io/main.js` (Changed code · before: `L24927` → after: `L24927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L24927) · [Before (L24927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L24927)

```diff
-             [iJ.c.POLISH]: {
+             [cX.b.POLISH]: {
```

#### 1516. `bundles/bloxd.io/main.js` (Changed code · before: `L24929` → after: `L24929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L24929) · [Before (L24929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L24929)

```diff
-               translationsUrl: `${FJ.clientSideServerUrls.staticUrl}/translations/pl.json`
+               translationsUrl: `${LX.clientSideServerUrls.staticUrl}/translations/pl.json`
```

#### 1517. `bundles/bloxd.io/main.js` (Changed code · before: `L24931` → after: `L24931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L24931) · [Before (L24931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L24931)

```diff
-             [iJ.c.UKRAINIAN]: {
+             [cX.b.UKRAINIAN]: {
```

#### 1518. `bundles/bloxd.io/main.js` (Changed code · before: `L24933` → after: `L24933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L24933) · [Before (L24933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L24933)

```diff
-               translationsUrl: `${FJ.clientSideServerUrls.staticUrl}/translations/uk.json`
+               translationsUrl: `${LX.clientSideServerUrls.staticUrl}/translations/uk.json`
```

#### 1519. `bundles/bloxd.io/main.js` (Changed code · before: `L24956` → after: `L24956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L24956) · [Before (L24956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L24956)

```diff
-             return jJ(JJ, ZJ) ? JJ : iJ.c.ENGLISH
+             return TX(XX, RX) ? XX : cX.b.ENGLISH
```

#### 1520. `bundles/bloxd.io/main.js` (Changed code · before: `L24964` → after: `L24964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L24964) · [Before (L24964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L24964)

```diff
-             Object.assign(tJ[iJ.c.ENGLISH].translations, JJ)
+             Object.assign(NX[cX.b.ENGLISH].translations, XX)
```

#### 1521. `bundles/bloxd.io/main.js` (Changed code · before: `L24980-L24981` → after: `L24980-L24981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24980-L24981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L24980-L24981) · [Before (L24980-L24981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L24980-L24981)

```diff
-             const cJ = JJ.map((JJ => "string" === typeof JJ ? JJ : `[[${JJ.icon}]]`)).join("");
-             return ZJ ? cJ : (0, SJ.ub)(cJ)
+             const CX = XX.map((XX => "string" === typeof XX ? XX : `[[${XX.icon}]]`)).join("");
+             return RX ? CX : (0, hX.zb)(CX)
```

#### 1522. `bundles/bloxd.io/main.js` (Changed code · before: `L25003` → after: `L25003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L25003) · [Before (L25003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L25003)

```diff
-                 const sJ = tJ[iJ.c.ENGLISH];
+                 const aX = NX[cX.b.ENGLISH];
```

#### 1523. `bundles/bloxd.io/main.js` (Changed code · before: `L25016` → after: `L25016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L25016) · [Before (L25016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L25016)

```diff
-             if (!WJ) return console.error(`Missing translation key: ${ZJ}`), [ZJ];
+             if (!AX) return console.error(`Missing translation key: ${RX}`), [RX];
```

#### 1524. `bundles/bloxd.io/main.js` (Changed code · before: `L25020-L25021` → after: `L25020-L25021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25020-L25021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L25020-L25021) · [Before (L25020-L25021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L25020-L25021)

```diff
-               hJ = cJ => (0, RJ.mb)(IJ(JJ, ZJ), Number(cJ));
-             return (0, SJ.ic)(nJ).map((JJ => "string" === typeof JJ ? (JJ => {
+               dX = CX => (0, PX.vb)(uX(XX, RX), Number(CX));
+             return (0, hX.pc)(nX).map((XX => "string" === typeof XX ? (XX => {
```

#### 1525. `bundles/bloxd.io/main.js` (Changed code · before: `L25026` → after: `L25026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L25026) · [Before (L25026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L25026)

```diff
-                   WJ = String(null !== (nJ = null === cJ || void 0 === cJ ? void 0 : cJ[JJ]) && void 0 !== nJ ? nJ : ""),
+                   AX = String(null !== (nX = null === CX || void 0 === CX ? void 0 : CX[XX]) && void 0 !== nX ? nX : ""),
```

#### 1526. `bundles/bloxd.io/main.js` (Changed code · before: `L25028` → after: `L25028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L25028) · [Before (L25028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L25028)

```diff
-                 let iJ, SJ = null === PJ ? WJ : hJ(PJ[1]);
+                 let cX, hX = null === oX ? AX : dX(oX[1]);
```

#### 1527. `bundles/bloxd.io/main.js` (Changed code · before: `L25034` → after: `L25034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L25034) · [Before (L25034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L25034)

```diff
-                   SJ = SJ.replace(`$t(${JJ})`, ZJ)
+                   hX = hX.replace(`$t(${XX})`, RX)
```

#### 1528. `bundles/bloxd.io/main.js` (Changed code · before: `L25036` → after: `L25036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L25036) · [Before (L25036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L25036)

```diff
-                 eJ = eJ.replace(`{{${JJ}}}`, SJ)
+                 fX = fX.replace(`{{${XX}}}`, hX)
```

#### 1529. `bundles/bloxd.io/main.js` (Changed code · before: `L25044` → after: `L25044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L25044) · [Before (L25044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L25044)

```diff
-             return (0, hJ.G)(JJ.translations) && (0, hJ.G)(JJ.translationFetchInFlightPromise) ? (JJ.translationFetchInFlightPromise = fetch(JJ.translationsUrl).then((async ZJ => ZJ.ok ? ZJ.json() : (console.error(`Error fetching translations from ${JJ.translationsUrl}`), {}))).c … [truncated]
+             return (0, dX.E)(XX.translations) && (0, dX.E)(XX.translationFetchInFlightPromise) ? (XX.translationFetchInFlightPromise = fetch(XX.translationsUrl).then((async RX => RX.ok ? RX.json() : (console.error(`Error fetching translations from ${XX.translationsUrl}`), {}))).c … [truncated]
```

#### 1530. `bundles/bloxd.io/main.js` (Changed code · before: `L25046` → after: `L25046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L25046) · [Before (L25046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L25046)

```diff
-             })), JJ.translationFetchInFlightPromise) : null !== (ZJ = JJ.translationFetchInFlightPromise) && void 0 !== ZJ ? ZJ : Promise.resolve()
+             })), XX.translationFetchInFlightPromise) : null !== (RX = XX.translationFetchInFlightPromise) && void 0 !== RX ? RX : Promise.resolve()
```

#### 1531. `bundles/bloxd.io/main.js` (Changed code · before: `L25062` → after: `L25062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L25062) · [Before (L25062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L25062)

```diff
-             return QJ(tJ[JJ].translations ? JJ : iJ.c.ENGLISH)
+             return MX(NX[XX].translations ? XX : cX.b.ENGLISH)
```

#### 1532. `bundles/bloxd.io/main.js` (Changed code · before: `L25091` → after: `L25091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L25091) · [Before (L25091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L25091)

```diff
-         }, , , , , , , JJ => {
+         }, , , , , , XX => {
```

#### 1533. `bundles/bloxd.io/main.js` (Changed code · before: `L25097-L25104` → after: `L25097-L25104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25097-L25104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L25097-L25104) · [Before (L25097-L25104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L25097-L25104)

```diff
-           var eJ = cJ(1273),
-             sJ = cJ(211),
-             nJ = cJ(1233),
-             WJ = cJ(119),
-             PJ = cJ(1220),
-             xJ = cJ(1247),
-             FJ = cJ(31),
-             iJ = cJ(1229);
+           var fX = CX(1332),
+             aX = CX(225),
+             nX = CX(1303),
+             AX = CX(148),
+             oX = CX(1293),
+             iX = CX(1314),
+             LX = CX(34),
+             cX = CX(1298);
```

#### 1534. `bundles/bloxd.io/main.js` (Changed code · before: `L25111` → after: `L25111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L25111) · [Before (L25111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L25111)

```diff
-               "number" === typeof eJ && Number.isInteger(eJ) && eJ >= 1 && eJ <= JJ ? this.index = eJ : (null !== eJ && console.warn(`Stored static server ${String(eJ)} is not one of 1-${JJ}; picking again`), this.index = 1 + Math.floor(cJ() * JJ), ZJ.setItem(hJ, this.index))
+               "number" === typeof fX && Number.isInteger(fX) && fX >= 1 && fX <= XX ? this.index = fX : (null !== fX && console.warn(`Stored static server ${String(fX)} is not one of 1-${XX}; picking again`), this.index = 1 + Math.floor(CX() * XX), RX.setItem(dX, this.index))
```

#### 1535. `bundles/bloxd.io/main.js` (Changed code · before: `L25122` → after: `L25122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L25122) · [Before (L25122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L25122)

```diff
-               null !== eJ ? console.warn(`Static server ${this.index} failed its check twice (${eJ}); static server ${cJ} from the next page load`) : this.storage.setItem(hJ, this.index)
+               null !== fX ? console.warn(`Static server ${this.index} failed its check twice (${fX}); static server ${CX} from the next page load`) : this.storage.setItem(dX, this.index)
```

#### 1536. `bundles/bloxd.io/main.js` (Changed code · before: `L25126` → after: `L25126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L25126) · [Before (L25126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L25126)

```diff
-             const ZJ = await (0, iJ.h)(`${JJ}/version`, {
+             const RX = await (0, cX.r)(`${XX}/version`, {
```

#### 1537. `bundles/bloxd.io/main.js` (Changed code · before: `L25129` → after: `L25129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L25129) · [Before (L25129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L25129)

```diff
-             return null === ZJ ? "no answer" : ZJ >= 200 && ZJ < 300 ? null : `HTTP ${ZJ}`
+             return null === RX ? "no answer" : RX >= 200 && RX < 300 ? null : `HTTP ${RX}`
```

#### 1538. `bundles/bloxd.io/main.js` (Changed code · before: `L25131` → after: `L25131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L25131) · [Before (L25131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L25131)

```diff
-           var CJ = cJ(259);
+           var GX = CX(266);
```

#### 1539. `bundles/bloxd.io/main.js` (Changed code · before: `L25136` → after: `L25136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L25136) · [Before (L25136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L25136)

```diff
-                 const JJ = new SJ((0, sJ.g)() ? 1 : 8, FJ.k);
+                 const XX = new hX((0, aX.f)() ? 1 : 8, LX.k);
```

#### 1540. `bundles/bloxd.io/main.js` (Changed code · before: `L25138-L25139` → after: `L25138-L25139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25138-L25139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L25138-L25139) · [Before (L25138-L25139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L25138-L25139)

```diff
-                 let ZJ = `https://static${JJ.index}.bloxd.io`;
-                 return (0, WJ.isDiscordClient)() ? ZJ = `https://${PJ.e.discordDomain}/bloxd-static/${JJ.index}` : (0, sJ.g)() && (ZJ = `https://static${JJ.index}.preprod.bloxd.io`), (0, CJ.d)((() => {
+                 let RX = `https://static${XX.index}.bloxd.io`;
+                 return (0, AX.isDiscordClient)() ? RX = `https://${oX.e.discordDomain}/bloxd-static/${XX.index}` : (0, aX.f)() && (RX = `https://static${XX.index}.preprod.bloxd.io`), (0, GX.c)((() => {
```

#### 1541. `bundles/bloxd.io/main.js` (Changed code · before: `L25142` → after: `L25142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L25142) · [Before (L25142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L25142)

```diff
-               })(), this.s3Url = PJ.e.urls.s3, this.texturePackUrl = (0, WJ.isDiscordClient)() ? `https://${PJ.e.discordDomain}/texture-pack` : "https://raw.githubusercontent.com/Bloxdy/texturePacks/main/_json", this.wsUrlPrefix = (0, sJ.n)() ? "ws://" : "wss://"
+               })(), this.s3Url = oX.e.urls.s3, this.texturePackUrl = (0, AX.isDiscordClient)() ? `https://${oX.e.discordDomain}/texture-pack` : "https://raw.githubusercontent.com/Bloxdy/texturePacks/main/_json", this.wsUrlPrefix = (0, aX.n)() ? "ws://" : "wss://"
```

#### 1542. `bundles/bloxd.io/main.js` (Changed code · before: `L25145` → after: `L25145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L25145) · [Before (L25145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L25145)

```diff
-               return (0, WJ.isDiscordClient)() ? `https://${PJ.e.discordDomain}/social/${JJ}` : (0, nJ.E)(JJ)
+               return (0, AX.isDiscordClient)() ? `https://${oX.e.discordDomain}/social/${XX}` : (0, nX.J)(XX)
```

#### 1543. `bundles/bloxd.io/main.js` (Changed code · before: `L25152` → after: `L25152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L25152) · [Before (L25152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L25152)

```diff
-                   const ZJ = (0, xJ.V)(JJ);
+                   const RX = (0, iX.R)(XX);
```

#### 1544. `bundles/bloxd.io/main.js` (Changed code · before: `L25158` → after: `L25158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L25158) · [Before (L25158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L25158)

```diff
-                   return `game/${eJ}/${cJ}`
+                   return `game/${fX}/${CX}`
```

#### 1545. `bundles/bloxd.io/main.js` (Changed code · before: `L25160-L25163` → after: `L25160-L25163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25160-L25163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L25160-L25163) · [Before (L25160-L25163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L25160-L25163)

```diff
-                 if (null === cJ) return console.error("Invalid gameServerUrl for Discord client:", JJ), eJ.b.error("Badly formatted IP. Please report this error on Discord.");
-                 ZJ = `wss://${PJ.e.discordDomain}/${cJ}`
-               } else ZJ = `${tJ.wsUrlPrefix}${JJ}`;
-               return eJ.b.value(ZJ)
+                 if (null === CX) return console.error("Invalid gameServerUrl for Discord client:", XX), fX.d.error("Badly formatted IP. Please report this error on Discord.");
+                 RX = `wss://${oX.e.discordDomain}/${CX}`
+               } else RX = `${NX.wsUrlPrefix}${XX}`;
+               return fX.d.value(RX)
```

#### 1546. `bundles/bloxd.io/main.js` (Changed code · before: `L25173-L25176` → after: `L25173-L25176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25173-L25176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L25173-L25176) · [Before (L25173-L25176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L25173-L25176)

```diff
-           var eJ = cJ(365),
-             sJ = cJ(186),
-             nJ = cJ(194),
-             WJ = cJ(211);
+           var fX = CX(381),
+             aX = CX(210),
+             nX = CX(216),
+             AX = CX(225);
```

#### 1547. `bundles/bloxd.io/main.js` (Changed code · before: `L25178` → after: `L25178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L25178) · [Before (L25178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L25178)

```diff
-           var xJ = cJ(119);
+           var iX = CX(148);
```

#### 1548. `bundles/bloxd.io/main.js` (Changed code · before: `L25181` → after: `L25181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L25181) · [Before (L25181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L25181)

```diff
-               this.uh = JJ, this.clientEnvironment = void 0, this.discordClientID = void 0, this.discordEmojiId = void 0, this.discordDomain = void 0, this.urls = void 0, this.discordRoutePrefix = ".proxy", this.clientEnvironment = this.getClientEnvironment(), this.discordClientI … [truncated]
+               this.kd = XX, this.clientEnvironment = void 0, this.discordClientID = void 0, this.discordEmojiId = void 0, this.discordDomain = void 0, this.urls = void 0, this.discordRoutePrefix = ".proxy", this.clientEnvironment = this.getClientEnvironment(), this.discordClientI … [truncated]
```

#### 1549. `bundles/bloxd.io/main.js` (Changed code · before: `L25190` → after: `L25190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L25190) · [Before (L25190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L25190)

```diff
-               return PJ ? eJ.b.LOCAL : this.uh.isPreprod ? eJ.b.PREPROD : eJ.b.PRODUCTION
+               return oX ? fX.d.LOCAL : this.kd.isPreprod ? fX.d.PREPROD : fX.d.PRODUCTION
```

#### 1550. `bundles/bloxd.io/main.js` (Changed code · before: `L25194` → after: `L25194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L25194) · [Before (L25194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L25194)

```diff
-               return null !== (JJ = this.uh.client) && void 0 !== JJ && JJ.isDiscord ? `https://${this.discordDomain}/index` : WJ.e ? "https://bloxd.io" : (0, WJ.n)() ? `http://${nJ.b.localDomain}:${WJ.k.indexServerPort}` : this.uh.urls.productionIndexUrl()
+               return null !== (XX = this.kd.client) && void 0 !== XX && XX.isDiscord ? `https://${this.discordDomain}/index` : AX.d ? "https://bloxd.io" : (0, AX.n)() ? `http://${nX.b.localDomain}:${AX.j.indexServerPort}` : this.kd.urls.productionIndexUrl()
```

#### 1551. `bundles/bloxd.io/main.js` (Changed code · before: `L25198` → after: `L25198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L25198) · [Before (L25198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L25198)

```diff
-               return null !== (ZJ = this.uh.client) && void 0 !== ZJ && ZJ.isDiscord ? `https://${this.discordDomain}/s3` : PJ && nJ.b.useLocalDatabase ? `${JJ}/local-s3/bloxdhop` : "https://cdn.bloxd.io"
+               return null !== (RX = this.kd.client) && void 0 !== RX && RX.isDiscord ? `https://${this.discordDomain}/s3` : oX && nX.b.useLocalDatabase ? `${XX}/local-s3/bloxdhop` : "https://cdn.bloxd.io"
```

#### 1552. `bundles/bloxd.io/main.js` (Changed code · before: `L25214-L25215` → after: `L25214-L25215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25214-L25215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L25214-L25215) · [Before (L25214-L25215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L25214-L25215)

```diff
-                   console.warn(`The ${JJ} environment variable is improperly formatted in production mode. Any Discord integrations will break as a consequence.`)
-                 } else console.warn(`The ${JJ} environment variable is missing in production mode. Any Discord integrations will break as a consequence.`);
+                   console.warn(`The ${XX} environment variable is improperly formatted in production mode. Any Discord integrations will break as a consequence.`)
+                 } else console.warn(`The ${XX} environment variable is missing in production mode. Any Discord integrations will break as a consequence.`);
```

#### 1553. `bundles/bloxd.io/main.js` (Changed code · before: `L25218` → after: `L25218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L25218) · [Before (L25218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L25218)

```diff
-               return this.uh.isPreprod ? sJ.h.discordPreprodId : sJ.h.discordProductionId
+               return this.kd.isPreprod ? aX.d.discordPreprodId : aX.d.discordProductionId
```

#### 1554. `bundles/bloxd.io/main.js` (Changed code · before: `L25224` → after: `L25224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L25224) · [Before (L25224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L25224)

```diff
-             isPreprod: (0, WJ.g)(),
+             isPreprod: (0, AX.f)(),
```

#### 1555. `bundles/bloxd.io/main.js` (Changed code · before: `L25232` → after: `L25232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L25232) · [Before (L25232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L25232)

```diff
-         }, , , , , , , , , (JJ, ZJ, cJ) => {
+         }, , , , , (XX, RX, CX) => {
```

#### 1556. `bundles/bloxd.io/main.js` (Changed code · before: `L25234-L25237` → after: `L25234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L25234) · [Before (L25234-L25237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L25234-L25237)

```diff
-             c: () => FJ,
-             e: () => nJ,
-             f: () => sJ,
-             g: () => xJ,
+             d: () => LX,
```

#### 1557. `bundles/bloxd.io/main.js` (Changed code · before: `L25240` → after: `L25237-L25240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25237-L25240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L25237-L25240) · [Before (L25240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L25240)

```diff
-             n: () => PJ
+             o: () => iX,
+             r: () => cX,
+             s: () => AX,
+             u: () => oX
```

#### 1558. `bundles/bloxd.io/main.js` (Changed code · before: `L25250` → after: `L25250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L25250) · [Before (L25250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L25250)

```diff
-             const cJ = null !== (ZJ = null === JJ || void 0 === JJ ? void 0 : JJ.reason) && void 0 !== ZJ ? ZJ : JJ && eJ.get(JJ);
+             const CX = null !== (RX = null === XX || void 0 === XX ? void 0 : XX.reason) && void 0 !== RX ? RX : XX && fX.get(XX);
```

#### 1559. `bundles/bloxd.io/main.js` (Changed code · before: `L25312` → after: `L25312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L25312) · [Before (L25312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L25312)

```diff
-         }, , , , (JJ, ZJ, cJ) => {
+         }, , , , , (XX, RX, CX) => {
```

#### 1560. `bundles/bloxd.io/main.js` (Changed code · before: `L25315` → after: `L25316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L25316) · [Before (L25315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L25315)

```diff
-             i: () => bJ,
+             g: () => mX,
```

#### 1561. `bundles/bloxd.io/main.js` (Changed code · before: `L25319-L25321` → after: `L25320-L25322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25320-L25322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L25320-L25322) · [Before (L25319-L25321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L25319-L25321)

```diff
-             s: () => pJ,
-             w: () => kJ,
-             x: () => wJ,
+             p: () => xX,
+             r: () => jX,
+             v: () => yX,
```

#### 1562. `bundles/bloxd.io/main.js` (Changed code · before: `L25325-L25331` → after: `L25325-L25331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25325-L25331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L25325-L25331) · [Before (L25325-L25331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L25325-L25331)

```diff
-             C: () => vJ,
-             E: () => AJ,
-             G: () => EJ,
-             K: () => QJ,
-             O: () => aJ,
-             S: () => VJ,
-             T: () => MJ
+             F: () => BX,
+             J: () => zX,
+             L: () => ZX,
+             P: () => MX,
+             T: () => pX,
+             V: () => UX,
+             Y: () => kX
```

#### 1563. `bundles/bloxd.io/main.js` (Changed code · before: `L25333-L25336` → after: `L25333-L25336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25333-L25336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L25333-L25336) · [Before (L25333-L25336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L25333-L25336)

```diff
-           var eJ = cJ(1241),
-             sJ = cJ(211),
-             nJ = cJ(640),
-             WJ = cJ(194);
+           var fX = CX(1310),
+             aX = CX(225),
+             nX = CX(685),
+             AX = CX(216);
```

#### 1564. `bundles/bloxd.io/main.js` (Changed code · before: `L25354` → after: `L25354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L25354) · [Before (L25354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L25354)

```diff
-               return void 0 === ZJ ? JJ : `[${JJ}${ZJ}]`
+               return void 0 === RX ? XX : `[${XX}${RX}]`
```

#### 1565. `bundles/bloxd.io/main.js` (Changed code · before: `L25358` → after: `L25358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L25358) · [Before (L25358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L25358)

```diff
-             hJ = new RegExp(`^[0-9A-Z]?(?:${FJ(["anal","ass","bum","butt","cok","coon","cox","crap","cum","fak","hoar","hore","jap","kum","lust","mong","muff","nob","poon","scat","sob","spac","spic","tit"])})$`);
+             dX = new RegExp(`^[0-9A-Z]?(?:${LX(["anal","ass","bum","butt","cok","coon","cox","crap","cum","fak","hoar","hore","jap","kum","lust","mong","muff","nob","poon","scat","sob","spac","spic","tit"])})$`);
```

#### 1566. `bundles/bloxd.io/main.js` (Changed code · before: `L25363` → after: `L25363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L25363) · [Before (L25363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L25363)

```diff
-           var RJ = cJ(620);
+           var PX = CX(658);
```

#### 1567. `bundles/bloxd.io/main.js` (Changed code · before: `L25367` → after: `L25367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L25367) · [Before (L25367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L25367)

```diff
-             return !(0, nJ.G)(JJ) && Date.now() - JJ < CJ
+             return !(0, nX.E)(XX) && Date.now() - XX < GX
```

#### 1568. `bundles/bloxd.io/main.js` (Changed code · before: `L25369` → after: `L25369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L25369) · [Before (L25369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L25369)

```diff
-           const gJ = Object.values(sJ.k.socialServerPorts);
+           const eX = Object.values(aX.j.socialServerPorts);
```

#### 1569. `bundles/bloxd.io/main.js` (Changed code · before: `L25376` → after: `L25376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L25376) · [Before (L25376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L25376)

```diff
-             return (0, RJ.e)(JJ) ? jJ : qJ
+             return (0, PX.e)(XX) ? TX : QX
```

#### 1570. `bundles/bloxd.io/main.js` (Changed code · before: `L25384` → after: `L25384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L25384) · [Before (L25384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L25384)

```diff
-             const ZJ = Object.keys(sJ.k.socialServerPorts).map((JJ => Number(JJ)));
+             const RX = Object.keys(aX.j.socialServerPorts).map((XX => Number(XX)));
```

#### 1571. `bundles/bloxd.io/main.js` (Changed code · before: `L25389` → after: `L25389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L25389) · [Before (L25389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L25389)

```diff
-             return (0, sJ.n)() ? `http://${WJ.b.localDomain}:${sJ.k.socialServerPorts[JJ]}` : (0, sJ.g)() ? `https://social${JJ}.preprod.bloxd.io` : `https://social${JJ}.bloxd.io`
+             return (0, aX.n)() ? `http://${AX.b.localDomain}:${aX.j.socialServerPorts[XX]}` : (0, aX.f)() ? `https://social${XX}.preprod.bloxd.io` : `https://social${XX}.bloxd.io`
```

#### 1572. `bundles/bloxd.io/main.js` (Changed code · before: `L25393` → after: `L25393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L25393) · [Before (L25393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L25393)

```diff
-             return `social_updates_${JJ}`
+             return `social_updates_${XX}`
```

#### 1573. `bundles/bloxd.io/main.js` (Changed code · before: `L25411` → after: `L25411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L25411) · [Before (L25411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L25411)

```diff
-             if ((0, nJ.G)(JJ)) return ZJ.push("Party Code is empty"), ZJ;
+             if ((0, nX.E)(XX)) return RX.push("Party Code is empty"), RX;
```

#### 1574. `bundles/bloxd.io/main.js` (Changed code · before: `L25414` → after: `L25414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L25414) · [Before (L25414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L25414)

```diff
-             return Object.keys(sJ.k.socialServerPorts).includes(String(cJ)) || ZJ.push("First digit of Party Code must be valid Social Server index"), 0 === ZJ.length && SJ(JJ) && ZJ.push(dJ), ZJ
+             return Object.keys(aX.j.socialServerPorts).includes(String(CX)) || RX.push("First digit of Party Code must be valid Social Server index"), 0 === RX.length && hX(XX) && RX.push(yX), RX
```

#### 1575. `bundles/bloxd.io/main.js` (Changed code · before: `L25419-L25420` → after: `L25419-L25420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25419-L25420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L25419-L25420) · [Before (L25419-L25420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L25419-L25420)

```diff
-             const cJ = Object.keys(sJ.k.socialServerPorts),
-               nJ = (0, eJ.c)(JJ, 0, Object.keys(sJ.k.socialServerPorts).length),
+             const CX = Object.keys(aX.j.socialServerPorts),
+               nX = (0, fX.c)(XX, 0, Object.keys(aX.j.socialServerPorts).length),
```

#### 1576. `bundles/bloxd.io/main.js` (Changed code · before: `L25425` → after: `L25425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L25425) · [Before (L25425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L25425)

```diff
-               const JJ = `${WJ}${((xJ+eJ)%PJ).toString(36).toUpperCase()}`;
+               const XX = `${AX}${((iX+fX)%oX).toString(36).toUpperCase()}`;
```

#### 1577. `bundles/bloxd.io/main.js` (Changed code · before: `L25428` → after: `L25428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L25428) · [Before (L25428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L25428)

```diff
-             throw new Error(`Every Party Code with prefix ${WJ} is profane`)
+             throw new Error(`Every Party Code with prefix ${AX} is profane`)
```

#### 1578. `bundles/bloxd.io/main.js` (Changed code · before: `L25430` → after: `L25430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L25430) · [Before (L25430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L25430)

```diff
-         }, , , , , , , , (JJ, ZJ, cJ) => {
+         }, , , , , , , (XX, RX, CX) => {
```

#### 1579. `bundles/bloxd.io/main.js` (Changed code · before: `L25442` → after: `L25442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L25442) · [Before (L25442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L25442)

```diff
-         }, , , , , , (JJ, ZJ, cJ) => {
+         }, , , , (XX, RX, CX) => {
```

#### 1580. `bundles/bloxd.io/main.js` (Changed code · before: `L25445` → after: `L25446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L25446) · [Before (L25445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L25445)

```diff
-             F: () => AJ,
+             E: () => bX,
```

#### 1581. `bundles/bloxd.io/main.js` (Changed code · before: `L25447-L25448` → after: `L25448-L25449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25448-L25449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L25448-L25449) · [Before (L25447-L25448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L25447-L25448)

```diff
-             K: () => tJ,
-             N: () => eZ,
+             H: () => fR,
+             L: () => FX,
```

#### 1582. `bundles/bloxd.io/main.js` (Changed code · before: `L25452-L25454` → after: `L25453-L25455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25453-L25455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L25453-L25455) · [Before (L25452-L25454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L25452-L25454)

```diff
-             V: () => bJ,
-             X: () => gJ,
-             Y: () => dJ,
+             U: () => eX,
+             W: () => yX,
+             _: () => oR,
```

#### 1583. `bundles/bloxd.io/main.js` (Changed code · before: `L25456` → after: `L25457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L25457) · [Before (L25456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L25456)

```diff
-             bb: () => YJ,
+             b: () => qX,
```

#### 1584. `bundles/bloxd.io/main.js` (Changed code · before: `L25458-L25459` → after: `L25459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L25459) · [Before (L25458-L25459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L25458-L25459)

```diff
-             e: () => OJ,
-             eb: () => VJ,
+             cb: () => UX,
```

#### 1585. `bundles/bloxd.io/main.js` (Changed code · before: `L25462-L25468` → after: `L25463-L25466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25463-L25466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L25463-L25466) · [Before (L25462-L25468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L25462-L25468)

```diff
-             hb: () => aJ,
-             j: () => xZ,
-             k: () => QJ,
-             kb: () => HJ,
-             mb: () => wJ,
-             n: () => WZ,
-             nb: () => uJ,
+             jb: () => JX,
+             l: () => iR,
+             lb: () => jX,
+             m: () => MX,
```

#### 1586. `bundles/bloxd.io/main.js` (Changed code · before: `L25472-L25474` → after: `L25471-L25474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25471-L25474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L25471-L25474) · [Before (L25472-L25474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L25472-L25474)

```diff
-             sb: () => vJ,
-             v: () => lJ,
-             z: () => kJ
+             t: () => CR,
+             u: () => lX,
+             ub: () => BX,
+             x: () => xX
```

#### 1587. `bundles/bloxd.io/main.js` (Changed code · before: `L25476-L25487` → after: `L25476-L25487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25476-L25487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L25476-L25487) · [Before (L25476-L25487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L25476-L25487)

```diff
-           var eJ = cJ(1088),
-             sJ = cJ(1250),
-             nJ = cJ(829),
-             WJ = cJ(378),
-             PJ = cJ(1084),
-             xJ = cJ(1259),
-             FJ = cJ(640),
-             iJ = cJ(1266),
-             hJ = cJ(631),
-             SJ = cJ(365),
-             RJ = cJ(646),
-             CJ = cJ(202);
+           var fX = CX(1166),
+             aX = CX(1317),
+             nX = CX(879),
+             AX = CX(395),
+             oX = CX(1157),
+             iX = CX(1323),
+             LX = CX(685),
+             cX = CX(1329),
+             dX = CX(663),
+             hX = CX(381),
+             PX = CX(691),
+             GX = CX(219);
```

#### 1588. `bundles/bloxd.io/main.js` (Changed code · before: `L25492` → after: `L25492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L25492) · [Before (L25492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L25492)

```diff
-             return !(0, FJ.G)((0, WJ.He)(JJ))
+             return !(0, LX.E)((0, AX.Ze)(XX))
```

#### 1589. `bundles/bloxd.io/main.js` (Changed code · before: `L25501` → after: `L25501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L25501) · [Before (L25501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L25501)

```diff
-             return !pJ(ZJ) || null === (cJ = null === (eJ = (0, nJ.o)(JJ)) || void 0 === eJ ? void 0 : eJ.canJoinPublicRequestedLobbyName) || void 0 === cJ || cJ
+             return !bX(RX) || null === (CX = null === (fX = (0, nX.m)(XX)) || void 0 === fX ? void 0 : fX.canJoinPublicRequestedLobbyName) || void 0 === CX || CX
```

#### 1590. `bundles/bloxd.io/main.js` (Changed code · before: `L25505` → after: `L25505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L25505) · [Before (L25505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L25505)

```diff
-             return sJ.n.lobbyNameIsGuild(JJ) ? eJ.d.DISCORD_GUILD : sJ.j.lobbyNameIsDm(JJ) ? eJ.d.DISCORD_DM : eJ.d.STANDARD
+             return aX.i.lobbyNameIsGuild(XX) ? fX.b.DISCORD_GUILD : aX.e.lobbyNameIsDm(XX) ? fX.b.DISCORD_DM : fX.b.STANDARD
```

#### 1591. `bundles/bloxd.io/main.js` (Changed code · before: `L25511` → after: `L25511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L25511) · [Before (L25511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L25511)

```diff
-               const sJ = (0, WJ.He)(JJ);
+               const aX = (0, AX.Ze)(XX);
```

#### 1592. `bundles/bloxd.io/main.js` (Changed code · before: `L25515-L25516` → after: `L25515-L25516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25515-L25516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L25515-L25516) · [Before (L25515-L25516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L25515-L25516)

```diff
-                 const nJ = (null !== (ZJ = null === (cJ = JJ.match(/^0+\d/)) || void 0 === cJ || null === (eJ = cJ[0]) || void 0 === eJ ? void 0 : eJ.length) && void 0 !== ZJ ? ZJ : 1) - 1;
-                 JJ = `${"0".repeat(nJ)}${sJ}`
+                 const nX = (null !== (RX = null === (CX = XX.match(/^0+\d/)) || void 0 === CX || null === (fX = CX[0]) || void 0 === fX ? void 0 : fX.length) && void 0 !== RX ? RX : 1) - 1;
+                 XX = `${"0".repeat(nX)}${aX}`
```

#### 1593. `bundles/bloxd.io/main.js` (Changed code · before: `L25528` → after: `L25528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L25528) · [Before (L25528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L25528)

```diff
-             "string" === typeof sJ && (qJ(sJ) && "" !== sJ.trim() && wJ(sJ) === sJ && (WJ = sJ, !(0, CJ.e)(WJ)) || eJ.push("Lobby name is not valid"));
+             "string" === typeof aX && (QX(aX) && "" !== aX.trim() && jX(aX) === aX && (AX = aX, !(0, GX.h)(AX)) || fX.push("Lobby name is not valid"));
```

#### 1594. `bundles/bloxd.io/main.js` (Changed code · before: `L25532` → after: `L25532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L25532) · [Before (L25532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L25532)

```diff
-             if (null === (ZJ = null === (cJ = (0, nJ.o)(PJ)) || void 0 === cJ ? void 0 : cJ.canCreateCustomLobbies) || void 0 === ZJ || ZJ || eJ.push("This game does not support creating custom lobbies"), JJ.listedOptions.emojis && (xJ = JJ.listedOptions.emojis, /^[\p{Emoji}]{1,3 … [truncated]
+             if (null === (RX = null === (CX = (0, nX.m)(oX)) || void 0 === CX ? void 0 : CX.canCreateCustomLobbies) || void 0 === RX || RX || fX.push("This game does not support creating custom lobbies"), XX.listedOptions.emojis && (iX = XX.listedOptions.emojis, /^[\p{Emoji}]{1,3 … [truncated]
```

#### 1595. `bundles/bloxd.io/main.js` (Changed code · before: `L25535` → after: `L25535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L25535) · [Before (L25535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L25535)

```diff
-               JJ.worldOptions.voidDeathHeight && (ZJ < iJ.D || ZJ > iJ.A) && eJ.push(`Void Death Height must be between ${iJ.D} and ${iJ.A}`), JJ.worldOptions.worldBorder && (cJ < iJ.H || cJ > iJ.C) && eJ.push(`World Border must be between ${iJ.H} and ${iJ.C}`), JJ.worldOptions.w … [truncated]
+               XX.worldOptions.voidDeathHeight && (RX < cX.H || RX > cX.D) && fX.push(`Void Death Height must be between ${cX.H} and ${cX.D}`), XX.worldOptions.worldBorder && (CX < cX.I || CX > cX.F) && fX.push(`World Border must be between ${cX.I} and ${cX.F}`), XX.worldOptions.w … [truncated]
```

#### 1596. `bundles/bloxd.io/main.js` (Changed code · before: `L25541` → after: `L25541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L25541) · [Before (L25541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L25541)

```diff
-             return JJ !== eJ.j && (void 0 !== (0, CJ.b)(nJ.d, JJ) || (0, PJ.k)(JJ))
+             return XX !== fX.f && (void 0 !== (0, GX.d)(nX.c, XX) || (0, oX.j)(XX))
```

#### 1597. `bundles/bloxd.io/main.js` (Changed code · before: `L25547` → after: `L25547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L25547) · [Before (L25547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L25547)

```diff
-               const cJ = /^[a-z]+:\/\//i.test(JJ) ? JJ : `https://${JJ}`;
+               const CX = /^[a-z]+:\/\//i.test(XX) ? XX : `https://${XX}`;
```

#### 1598. `bundles/bloxd.io/main.js` (Changed code · before: `L25556` → after: `L25556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L25556) · [Before (L25556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L25556)

```diff
-             const WJ = Object.values(SJ.f).find((JJ => JJ === `${sJ}.${nJ}`));
+             const AX = Object.values(hX.f).find((XX => XX === `${aX}.${nX}`));
```

#### 1599. `bundles/bloxd.io/main.js` (Changed code · before: `L25579` → after: `L25579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L25579) · [Before (L25579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L25579)

```diff
-             } : ZJ && (0, xJ.b)(JJ).length < xJ.s ? {
+             } : RX && (0, iX.e)(XX).length < iX.w ? {
```

#### 1600. `bundles/bloxd.io/main.js` (Changed code · before: `L25582` → after: `L25582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L25582) · [Before (L25582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L25582)

```diff
-                 min: String(xJ.s)
+                 min: String(iX.w)
```

#### 1601. `bundles/bloxd.io/main.js` (Changed code · before: `L25596` → after: `L25596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L25596) · [Before (L25596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L25596)

```diff
-                     if ("string" !== typeof ZJ.type) throw new Error(`Unknown schema type. typeof schema.type: ${typeof ZJ.type}. schema.type: ${ZJ.type}`);
+                     if ("string" !== typeof RX.type) throw new Error(`Unknown schema type. typeof schema.type: ${typeof RX.type}. schema.type: ${RX.type}`);
```

#### 1602. `bundles/bloxd.io/main.js` (Changed code · before: `L25649` → after: `L25649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L25649) · [Before (L25649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L25649)

```diff
-           const TJ = [1, "b", 0, 41, 59, 206, 11, 5, 6, 157, 8, 255, "length", 85, 3, 152, 4, "undefined", "a", void 0, 170, "c", 2, 63, "fromCodePoint", 7, 12, "push", 234, "d"];
+           const tX = [0, 1, 8, 255, "length", 2, 3, "a", 143, "undefined", void 0, 10, "d", 195, 63, 6, "fromCodePoint", 7, 12, "push", 72, 81, "c"];
```

#### 1603. `bundles/bloxd.io/main.js` (Changed code · before: `L25652-L25664` → after: `L25652-L25667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25652-L25667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L25652-L25667) · [Before (L25652-L25664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L25652-L25664)

```diff
-             for (ZZ(JJ[TJ[12]] = TJ[0], JJ[TJ[0]] = 'mU{[&X.=Vu2t+_(x%FGhf1^}O"Z)KL56eqcRWQ9@7H,3dj>vw!/4;#~8y<S:Tzl$A`*|]?YBIEbgnNaiMokCDPJrsp0', JJ[TJ[1]] = "" + (JJ[TJ[2]] || ""), JJ[TJ[4]] = JJ[TJ[1]].length, JJ[TJ[9]] = [], JJ[TJ[7]] = TJ[2], JJ[TJ[8]] = TJ[2], JJ[TJ[6]] = - … [truncated]
-               if (JJ[TJ[5]] = JJ[TJ[0]].indexOf(JJ[TJ[1]][JJ[TJ[3]]]), JJ[TJ[5]] !== -TJ[0])
-                 if (JJ[TJ[6]] < TJ[2]) JJ[TJ[6]] = JJ[TJ[5]];
-                 else {
-                   ZZ(JJ[TJ[6]] += 91 * JJ[TJ[5]], JJ[TJ[7]] |= JJ[TJ[6]] << JJ[TJ[8]], JJ[TJ[8]] += (8191 & JJ[TJ[6]]) > 88 ? 13 : 14);
-                   do {
-                     ZZ(JJ[TJ[9]].push(JJ[TJ[7]] & TJ[11]), JJ[TJ[7]] >>= TJ[10], JJ[TJ[8]] -= TJ[10])
-                   } while (JJ[TJ[8]] > TJ[25]);
-                   JJ[TJ[6]] = -TJ[0]
-                 } return JJ[TJ[6]] > -TJ[0] && JJ[TJ[9]].push((JJ[TJ[7]] | JJ[TJ[6]] << JJ[TJ[8]]) & TJ[11]),
-               function(...JJ) {
-                 return JJ[TJ[12]] = TJ[0], typeof BJ !== TJ[17] && BJ ? (new BJ).decode(new rJ(JJ[TJ[2]])) : typeof mJ !== TJ[17] && mJ ? mJ.from(JJ[TJ[2]]).toString("utf-8") : UJ(JJ[TJ[2]])
-               }(JJ[TJ[9]])
+             return XX[tX[4]] = tX[1], typeof YX[XX[tX[0]]] === tX[9] ? YX[XX[tX[0]]] = function(XX) {
+               var RX, CX, fX, aX, nX, AX, oX;
+               for (RR(RX = "" + (XX || ""), CX = RX.length, fX = [], aX = tX[0], nX = tX[0], AX = -tX[1]), oX = tX[0]; oX < CX; oX++) {
+                 var iX = 'q_c~wKl/$)a=W1I,<ifRDMFO{]t`Xj%|PA*dhpNg#soHBrQ+@9Tk}7UuY:nC0eZz(E;G8LVvS!m"J&>.2?^36xy[54b'.indexOf(RX[oX]);
+                 if (iX !== -tX[1])
+                   if (AX < tX[0]) AX = iX;
+                   else {
+                     RR(AX += 91 * iX, aX |= AX << nX, nX += (8191 & AX) > 88 ? 13 : 14);
+                     do {
+                       RR(fX.push(aX & tX[3]), aX >>= tX[2], nX -= tX[2])
+                     } while (nX > tX[17]);
+                     AX = -tX[1]
+                   }
+               }
+               return AX > -tX[1] && fX.push((aX | AX << nX) & tX[3]), XR(fX)
+             }(DX[XX[tX[0]]]) : YX[XX[tX[0]]]
```

#### 1604. `bundles/bloxd.io/main.js` (Changed code · before: `L25667-L25668` → after: `L25670-L25671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25670-L25671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L25670-L25671) · [Before (L25667-L25668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L25667-L25668)

```diff
-           function JZ(...JJ) {
-             return JJ[TJ[12]] = TJ[0], typeof NJ[JJ[TJ[2]]] === TJ[17] ? NJ[JJ[TJ[2]]] = oJ(yJ[JJ[TJ[2]]]) : NJ[JJ[TJ[2]]]
+           function XR(XX) {
+             return typeof wX !== tX[9] && wX ? (new wX).decode(new HX(XX)) : typeof sX !== tX[9] && sX ? sX.from(XX).toString("utf-8") : EX(XX)
```

#### 1605. `bundles/bloxd.io/main.js` (Changed code · before: `L25687` → after: `L25690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L25690) · [Before (L25687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L25687)

```diff
-             return JJ > 999999 ? `${(JJ/1e6).toFixed(ZJ)}m` : JJ > 999 ? `${(JJ/1e3).toFixed(ZJ)}k` : JJ.toString()
+             return XX > 999999 ? `${(XX/1e6).toFixed(RX)}m` : XX > 999 ? `${(XX/1e3).toFixed(RX)}k` : XX.toString()
```

#### 1606. `bundles/bloxd.io/main.js` (Changed code · before: `L25689-L25690` → after: `L25692-L25693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25692-L25693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L25692-L25693) · [Before (L25689-L25690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L25689-L25690)

```diff
-           ZZ(NJ = {}, yJ = ['<~x;)BDJ[hE"V@7G5`}n)', '%4"gC?F#v$#R6Zc}d]18xWVWv*At.Q?hBm', '|j*#^BTb!<_8KBC):u,e?TFR"(>!uTd9(<L8Wg`4YhBKP&', ";79&XWBUK`De7)q,j7u4??Gbixd?rYU6<wm~_wP_o<2II&>7,`6.", "nla;^nV>|h`U(Xb6Z>42", "iYoVoC2W9h.]OC:H.R/I[bFU", "V!]2i<r}U~r$dv5,9}CeDCJMn(YEf: … [truncated]
-             ZZ(JJ[TJ[12]] = TJ[2], JJ[TJ[15]] = [function() {
+           RR(YX = {}, DX = ["QHy|<J*2BIVPdIdf", '(!g)9k]djfsdcp~pZIwmm@z1+MgXB3jju*dPT8Ks8)ri`NqHoO_"1', "P~4lK.Zf(,~<$,>t", ",9/))Zg_>=||W~2*}W|JBYIc", "pO(UR3R+if!P,^.tTELtC7!_", "3rpX;61]+M=8HIN]W9u!`Uq", 'E8|}nSH+^,i"|`h|I)U|4!4xoZeCledirOLmde":8)FDPvgf,W~&{', "Q8tk&:X{r7=SEh … [truncated]
+             RR(XX[tX[4]] = tX[0], XX[tX[7]] = [function() {
```

#### 1607. `bundles/bloxd.io/main.js` (Changed code · before: `L25698` → after: `L25701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L25701) · [Before (L25698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L25698)

```diff
-             }], JJ[TJ[1]] = TJ[19], JJ[-TJ[13]] = []);
+             }], XX[tX[1]] = tX[10], XX[tX[5]] = []);
```

#### 1608. `bundles/bloxd.io/main.js` (Changed code · before: `L25700` → after: `L25703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L25703) · [Before (L25700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L25700)

```diff
-               ZZ(JJ[TJ[1]] = Object, JJ[-TJ[13]][TJ[27]]("".__proto__.constructor.name))
+               RR(XX[tX[1]] = Object, XX[tX[5]][tX[19]]("".__proto__.constructor.name))
```

#### 1609. `bundles/bloxd.io/main.js` (Changed code · before: `L25702-L25704` → after: `L25705-L25707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25705-L25707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L25705-L25707) · [Before (L25702-L25704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L25702-L25704)

```diff
-             JJ: for (JJ[TJ[14]] = TJ[2]; JJ[TJ[14]] < JJ[TJ[15]][TJ[12]]; JJ[TJ[14]]++) try {
-               for (JJ[TJ[1]] = JJ[TJ[15]][JJ[TJ[14]]](), JJ[TJ[16]] = TJ[2]; JJ[TJ[16]] < JJ[-TJ[13]][TJ[12]]; JJ[TJ[16]]++)
-                 if (typeof JJ[TJ[1]][JJ[-TJ[13]][JJ[TJ[16]]]] === TJ[17]) continue JJ;
+             XX: for (XX[tX[6]] = tX[0]; XX[tX[6]] < XX[tX[7]][tX[4]]; XX[tX[6]]++) try {
+               for (XX[tX[1]] = XX[tX[7]][XX[tX[6]]](), XX[-tX[8]] = tX[0]; XX[-tX[8]] < XX[tX[5]][tX[4]]; XX[-tX[8]]++)
+                 if (typeof XX[tX[1]][XX[tX[5]][XX[-tX[8]]]] === tX[9]) continue XX;
```

#### 1610. `bundles/bloxd.io/main.js` (Changed code · before: `L25708-L25709` → after: `L25711-L25712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25711-L25712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L25711-L25712) · [Before (L25708-L25709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L25708-L25709)

```diff
-           }() || {}, BJ = DJ.TextDecoder, rJ = DJ.Uint8Array, mJ = DJ.qh, fJ = DJ.String || String, XJ = DJ.Array || Array, UJ = function(...JJ) {
-             return ZZ(JJ[TJ[12]] = TJ[2], JJ[TJ[18]] = new XJ(128), JJ[-TJ[28]] = fJ[TJ[24]] || fJ.fromCharCode, JJ[TJ[20]] = []),
+           }() || {}, wX = IX.TextDecoder, HX = IX.Uint8Array, sX = IX.bd, OX = IX.String || String, gX = IX.Array || Array, EX = function(...XX) {
+             return RR(XX[tX[4]] = tX[0], XX[-tX[20]] = new gX(128), XX[tX[21]] = OX[tX[16]] || OX.fromCharCode, XX[tX[11]] = []),
```

#### 1611. `bundles/bloxd.io/main.js` (Changed code · before: `L25711-L25712` → after: `L25714-L25715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25714-L25715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L25714-L25715) · [Before (L25711-L25712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L25711-L25712)

```diff
-                 for (ZZ(ZJ[TJ[12]] = TJ[0], ZJ[TJ[18]] = TJ[19], ZJ[TJ[22]] = TJ[19], ZJ[TJ[21]] = ZJ[TJ[2]][TJ[12]], JJ[TJ[20]][TJ[12]] = TJ[2]), ZJ[TJ[16]] = TJ[2]; ZJ[TJ[16]] < ZJ[TJ[21]];) ZZ(ZJ[TJ[22]] = ZJ[TJ[2]][ZJ[TJ[16]]++], ZJ[TJ[22]] <= 127 ? ZJ[TJ[18]] = ZJ[TJ[22]] :  … [truncated]
-                 return JJ[TJ[20]].join("")
+                 for (RR(RX[tX[4]] = tX[1], RX[tX[7]] = tX[10], RX[tX[1]] = tX[10], RX[tX[13]] = RX[tX[0]][tX[4]], XX[tX[11]][tX[4]] = tX[0]), RX[tX[12]] = tX[0]; RX[tX[12]] < RX[tX[13]];) RR(RX[tX[1]] = RX[tX[0]][RX[tX[12]]++], RX[tX[1]] <= 127 ? RX[tX[7]] = RX[tX[1]] : RX[tX[1]] … [truncated]
+                 return XX[tX[11]].join("")
```

#### 1612. `bundles/bloxd.io/main.js` (Changed code · before: `L25714` → after: `L25717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L25717) · [Before (L25714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L25714)

```diff
-           }()), lJ = Math[JZ(81)](111 * Math[JZ(82)](RJ[TJ[29]] * (RJ[TJ[29]] - TJ[0]))) + 165;
+           }()), lX = Math[rX(94)](111 * Math[rX(95)](PX[tX[22]] * (PX[tX[22]] - tX[1]))) + 165;
```

#### 1613. `bundles/bloxd.io/main.js` (Changed code · before: `L25729-L25751` → after: `L25732-L25754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25732-L25754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L25732-L25754) · [Before (L25729-L25751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L25729-L25751)

```diff
-             cJ: "texture",
-             eJ: "minLifeTime",
-             sJ: "maxLifeTime",
-             nJ: "minEmitPower",
-             WJ: "maxEmitPower",
-             PJ: "minSize",
-             xJ: "maxSize",
-             FJ: "gravity",
-             iJ: "velocityGradients",
-             hJ: "timeFraction",
-             SJ: "factor",
-             RJ: "factor2",
-             CJ: "colorGradients",
-             tJ: "minColor",
-             gJ: "maxColor",
-             pJ: "color",
- ... (7 more removed lines; see GitHub link above)
+             CX: "texture",
+             fX: "minLifeTime",
+             aX: "maxLifeTime",
+             nX: "minEmitPower",
+             AX: "maxEmitPower",
+             oX: "minSize",
+             iX: "maxSize",
+             LX: "gravity",
+             cX: "velocityGradients",
+             dX: "timeFraction",
+             hX: "factor",
+             PX: "factor2",
+             GX: "colorGradients",
+             NX: "minColor",
+             eX: "maxColor",
+             bX: "color",
+ ... (7 more added lines; see GitHub link above)
```

#### 1614. `bundles/bloxd.io/main.js` (Changed code · before: `L25755` → after: `L25758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L25758) · [Before (L25755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L25755)

```diff
-             return sZ(JJ, (JJ => nZ[JJ] ? nZ[JJ] : (console.error(`Unknown particle system option key: ${JJ}.`), JJ)))
+             return aR(XX, (XX => nR[XX] ? nR[XX] : (console.error(`Unknown particle system option key: ${XX}.`), XX)))
```

#### 1615. `bundles/bloxd.io/main.js` (Changed code · before: `L25769-L25772` → after: `L25774-L25775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25774-L25775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L25774-L25775) · [Before (L25769-L25772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L25769-L25772)

```diff
-             f: () => nJ,
-             j: () => WJ,
-             n: () => PJ,
-             r: () => xJ
+             i: () => oX,
+             m: () => iX
```

#### 1616. `bundles/bloxd.io/main.js` (Changed code · before: `L25774` → after: `L25777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L25777) · [Before (L25774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L25774)

```diff
-           var eJ = cJ(365);
+           var fX = CX(381);
```

#### 1617. `bundles/bloxd.io/main.js` (Changed code · before: `L25792` → after: `L25795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L25795) · [Before (L25792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L25792)

```diff
-               return `${JJ}-${ZJ=ZJ.padStart(this.MIN_SNOWFLAKE_LENGTH,"0")}`
+               return `${XX}-${RX=RX.padStart(this.MIN_SNOWFLAKE_LENGTH,"0")}`
```

#### 1618. `bundles/bloxd.io/main.js` (Changed code · before: `L25801` → after: `L25804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L25804) · [Before (L25801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L25801)

```diff
-                   throw new Error(`Failed to parse Discord-context parameters: ${JSON.stringify(JJ)}`)
+                   throw new Error(`Failed to parse Discord-context parameters: ${JSON.stringify(XX)}`)
```

#### 1619. `bundles/bloxd.io/main.js` (Changed code · before: `L25851-L25853` → after: `L25854-L25856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25854-L25856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L25854-L25856) · [Before (L25851-L25853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L25851-L25853)

```diff
-             [eJ.b.LOCAL]: "http://localhost:3000/auth-callback/discord",
-             [eJ.b.PREPROD]: "https://preprod.bloxd.io/auth-callback/discord",
-             [eJ.b.PRODUCTION]: "https://bloxd.io/auth-callback/discord"
+             [fX.d.LOCAL]: "http://localhost:3000/auth-callback/discord",
+             [fX.d.PREPROD]: "https://preprod.bloxd.io/auth-callback/discord",
+             [fX.d.PRODUCTION]: "https://bloxd.io/auth-callback/discord"
```

#### 1620. `bundles/bloxd.io/main.js` (Changed code · before: `L25855` → after: `L25858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L25858) · [Before (L25855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L25855)

```diff
-         }, , , , , , , , , (JJ, ZJ, cJ) => {
+         }, , , , , , (XX, RX, CX) => {
```

#### 1621. `bundles/bloxd.io/main.js` (Changed code · before: `L25857` → after: `L25860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L25860) · [Before (L25857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L25857)

```diff
-             b: () => WJ,
+             e: () => AX,
```

#### 1622. `bundles/bloxd.io/main.js` (Changed code · before: `L25859-L25862` → after: `L25862-L25864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25862-L25864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L25862-L25864) · [Before (L25859-L25862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L25859-L25862)

```diff
-             h: () => iJ,
-             k: () => PJ,
-             l: () => xJ,
-             o: () => FJ,
+             i: () => cX,
+             m: () => oX,
+             q: () => iX,
```

#### 1623. `bundles/bloxd.io/main.js` (Changed code · before: `L25864` → after: `L25866-L25867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25866-L25867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L25866-L25867) · [Before (L25864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L25864)

```diff
-             s: () => nJ
+             v: () => aX,
+             w: () => nX
```

#### 1624. `bundles/bloxd.io/main.js` (Changed code · before: `L25879` → after: `L25882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L25882) · [Before (L25879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L25879)

```diff
-             return ZJ.length >= nJ ? ZJ : null
+             return RX.length >= nX ? RX : null
```

#### 1625. `bundles/bloxd.io/main.js` (Changed code · before: `L25883` → after: `L25886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L25886) · [Before (L25883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L25883)

```diff
-             return cJ ? `/${JJ}/${ZJ}/${encodeURIComponent(cJ)}` : `/${JJ}/${ZJ}`
+             return CX ? `/${XX}/${RX}/${encodeURIComponent(CX)}` : `/${XX}/${RX}`
```

#### 1626. `bundles/bloxd.io/main.js` (Changed code · before: `L25892` → after: `L25895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L25895) · [Before (L25892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L25892)

```diff
-             return JJ.urlId ? xJ("player", JJ.urlId, null !== (ZJ = PJ(JJ.name)) && void 0 !== ZJ ? ZJ : JJ.name) : `/player/${encodeURIComponent(JJ.name)}`
+             return XX.urlId ? iX("player", XX.urlId, null !== (RX = oX(XX.name)) && void 0 !== RX ? RX : XX.name) : `/player/${encodeURIComponent(XX.name)}`
```

#### 1627. `bundles/bloxd.io/main.js` (Changed code · before: `L25917` → after: `L25920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L25920) · [Before (L25917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L25917)

```diff
-         }, , , , , , , (JJ, ZJ, cJ) => {
+         }, , , , , , (XX, RX, CX) => {
```

#### 1628. `bundles/bloxd.io/main.js` (Changed code · before: `L25924-L25926` → after: `L25927-L25930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25927-L25930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L25927-L25930) · [Before (L25924-L25926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L25924-L25926)

```diff
-             L: () => WJ,
-             b: () => PJ,
-             d: () => SJ,
+             K: () => LX,
+             N: () => AX,
+             c: () => oX,
+             g: () => hX,
```

#### 1629. `bundles/bloxd.io/main.js` (Changed code · before: `L25928-L25932` → after: `L25932-L25934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25932-L25934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L25932-L25934) · [Before (L25928-L25932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L25928-L25932)

```diff
-             j: () => CJ,
-             k: () => iJ,
-             l: () => nJ,
-             n: () => hJ,
-             p: () => xJ,
+             i: () => GX,
+             m: () => cX,
+             q: () => nX,
```

#### 1630. `bundles/bloxd.io/main.js` (Changed code · before: `L25934` → after: `L25936-L25937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25936-L25937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L25936-L25937) · [Before (L25934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L25934)

```diff
-             v: () => eJ,
+             w: () => iX,
+             y: () => TX,
```

#### 1631. `bundles/bloxd.io/main.js` (Changed code · before: `L25948` → after: `L25951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L25951) · [Before (L25948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L25948)

```diff
-               return null !== (eJ = null === JJ || void 0 === JJ ? void 0 : JJ[cJ]) && void 0 !== eJ ? eJ : ""
+               return null !== (fX = null === XX || void 0 === XX ? void 0 : XX[CX]) && void 0 !== fX ? fX : ""
```

#### 1632. `bundles/bloxd.io/main.js` (Changed code · before: `L25968` → after: `L25971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L25971) · [Before (L25968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L25968)

```diff
-         }, , , , , , , (JJ, ZJ, cJ) => {
+         }, , , (XX, RX, CX) => {
```

#### 1633. `bundles/bloxd.io/main.js` (Changed code · before: `L25970` → after: `L25973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L25973) · [Before (L25970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L25970)

```diff
-             b: () => sJ
+             d: () => aX
```

#### 1634. `bundles/bloxd.io/main.js` (Changed code · before: `L26043` → after: `L26046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L26046) · [Before (L26043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L26043)

```diff
-         }, , , , , (JJ, ZJ, cJ) => {
+         }, , , (XX, RX, CX) => {
```

#### 1635. `bundles/bloxd.io/main.js` (Changed code · before: `L26045` → after: `L26048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L26048) · [Before (L26045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L26045)

```diff
-             c: () => xJ,
+             b: () => iX,
```

#### 1636. `bundles/bloxd.io/main.js` (Changed code · before: `L26049` → after: `L26052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L26052) · [Before (L26049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L26049)

```diff
-           var eJ = cJ(22),
+           var fX = CX(29),
```

#### 1637. `bundles/bloxd.io/main.js` (Changed code · before: `L26051-L26053` → after: `L26054-L26056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26054-L26056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L26054-L26056) · [Before (L26051-L26053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L26051-L26053)

```diff
-             nJ = cJ(31),
-             WJ = cJ(640),
-             PJ = cJ(1287);
+             nX = CX(34),
+             AX = CX(685),
+             oX = CX(1340);
```

#### 1638. `bundles/bloxd.io/main.js` (Changed code · before: `L26066` → after: `L26069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L26069) · [Before (L26066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L26066)

```diff
-               if ((0, WJ.G)(cJ) || ZJ.push(cJ), "undefined" !== typeof navigator) {
+               if ((0, AX.E)(CX) || RX.push(CX), "undefined" !== typeof navigator) {
```

#### 1639. `bundles/bloxd.io/main.js` (Changed code · before: `L26072` → after: `L26075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L26075) · [Before (L26072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L26072)

```diff
-               const eJ = null !== (JJ = this.getBestLanguageCodeFromCandidates(ZJ)) && void 0 !== JJ ? JJ : xJ.ENGLISH;
+               const fX = null !== (XX = this.getBestLanguageCodeFromCandidates(RX)) && void 0 !== XX ? XX : iX.ENGLISH;
```

#### 1640. `bundles/bloxd.io/main.js` (Changed code · before: `L26080` → after: `L26083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L26083) · [Before (L26080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L26080)

```diff
-               null !== ZJ ? this.setCurrentLanguageCode(ZJ) : console.error(`Failed set language: could not infer language from "${JJ}"`)
+               null !== RX ? this.setCurrentLanguageCode(RX) : console.error(`Failed set language: could not infer language from "${XX}"`)
```

#### 1641. `bundles/bloxd.io/main.js` (Changed code · before: `L26110` → after: `L26113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L26113) · [Before (L26110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L26110)

```diff
-           const AJ = [214, 0, 1, "h", 93, 43, 139, 29, 4, "f", "d", 8, 255, "length", "b", 2, 158, 152, "undefined", void 0, 168, 3, 106, 67, 63, 6, "fromCodePoint", 7, 12, "push", "c", 91, 8191, 88, 13, 14, !1, !0, 117];
+           const zX = [1, 208, 0, 193, 3, "i", "g", "e", "f", 191, 8, 255, "length", 239, 2, 169, "undefined", void 0, 111, 4, 67, "b", 63, 6, "fromCodePoint", 7, 12, "push", "a", 33554432, 67108864, "c", "d", 156, 65, 18, 28, 51, 91, 8191, 88, 13, 14, 125, 243, 69, 5, 99];
```

#### 1642. `bundles/bloxd.io/main.js` (Changed code · before: `L26112-L26116` → after: `L26115-L26119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26115-L26119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L26115-L26119) · [Before (L26112-L26116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L26112-L26116)

```diff
-           function bJ(...JJ) {
-             return JJ[AJ[13]] = AJ[2], typeof CJ[JJ[AJ[1]]] === AJ[18] ? CJ[JJ[AJ[1]]] = function(...JJ) {
-               for (HJ(JJ[AJ[13]] = AJ[2], JJ[-AJ[5]] = 'HuaknPcDhKoJp9Uef+~(83%V@=CXG4`y)S|ImZ{Y>;MFz]E"*idB&<qtA/R,!vO[Nx.0LrW7jT^}b:w5$s#l16?_Qg2', JJ[AJ[0]] = "" + (JJ[AJ[1]] || ""), JJ[AJ[4]] = JJ[AJ[0]].length, JJ[AJ[10]] = [], JJ[AJ[8]] = AJ[1], JJ[AJ[9]] = AJ[1], JJ[AJ[7]] … [truncated]
-                 if (JJ[AJ[6]] = JJ[-AJ[5]].indexOf(JJ[AJ[0]][JJ[AJ[3]]]), JJ[AJ[6]] !== -AJ[2])
-                   if (JJ[AJ[7]] < AJ[1]) JJ[AJ[7]] = JJ[AJ[6]];
+           function WX(XX) {
+             return typeof GX[XX] === zX[16] ? GX[XX] = function(...XX) {
+               for (pX(XX[zX[12]] = zX[0], XX[zX[0]] = 'K{.|$;v*^]w/&1>_z#5<[u}49+:y!FWkVDISnRPpLfoCMcsZrQBH)=gYjU~@q0,E`td3T?eNmAGJ(X726"baix8lhO%', XX[zX[1]] = "" + (XX[zX[2]] || ""), XX[zX[4]] = XX[zX[1]].length, XX[zX[9]] = [], XX[zX[7]] = zX[2], XX[zX[8]] = zX[2], XX[zX[6]] = … [truncated]
+                 if (XX[zX[5]] = XX[zX[0]].indexOf(XX[zX[1]][XX[-zX[3]]]), XX[zX[5]] !== -zX[0])
+                   if (XX[zX[6]] < zX[2]) XX[zX[6]] = XX[zX[5]];
```

#### 1643. `bundles/bloxd.io/main.js` (Changed code · before: `L26118` → after: `L26121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L26121) · [Before (L26118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L26118)

```diff
-                     HJ(JJ[AJ[7]] += JJ[AJ[6]] * AJ[31], JJ[AJ[8]] |= JJ[AJ[7]] << JJ[AJ[9]], JJ[AJ[9]] += (JJ[AJ[7]] & AJ[32]) > AJ[33] ? AJ[34] : AJ[35]);
+                     pX(XX[zX[6]] += XX[zX[5]] * zX[38], XX[zX[7]] |= XX[zX[6]] << XX[zX[8]], XX[zX[8]] += (XX[zX[6]] & zX[39]) > zX[40] ? zX[41] : zX[42]);
```

#### 1644. `bundles/bloxd.io/main.js` (Changed code · before: `L26120-L26124` → after: `L26123-L26127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26123-L26127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L26123-L26127) · [Before (L26120-L26124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L26120-L26124)

```diff
-                       HJ(JJ[AJ[10]].push(JJ[AJ[8]] & AJ[12]), JJ[AJ[8]] >>= AJ[11], JJ[AJ[9]] -= AJ[11])
-                     } while (JJ[AJ[9]] > AJ[27]);
-                     JJ[AJ[7]] = -AJ[2]
-                   } return JJ[AJ[7]] > -AJ[2] && JJ[AJ[10]].push((JJ[AJ[8]] | JJ[AJ[7]] << JJ[AJ[9]]) & AJ[12]), EJ(JJ[AJ[10]])
-             }(tJ[JJ[AJ[1]]]) : CJ[JJ[AJ[1]]]
+                       pX(XX[zX[9]].push(XX[zX[7]] & zX[11]), XX[zX[7]] >>= zX[10], XX[zX[8]] -= zX[10])
+                     } while (XX[zX[8]] > zX[25]);
+                     XX[zX[6]] = -zX[0]
+                   } return XX[zX[6]] > -zX[0] && XX[zX[9]].push((XX[zX[7]] | XX[zX[6]] << XX[zX[8]]) & zX[11]), ZX(XX[zX[9]])
+             }(NX[XX]) : GX[XX]
```

#### 1645. `bundles/bloxd.io/main.js` (Changed code · before: `L26128` → after: `L26131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L26131) · [Before (L26128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L26128)

```diff
-             return JJ[AJ[13]] = AJ[2], typeof pJ !== AJ[18] && pJ ? (new pJ).decode(new qJ(JJ[AJ[1]])) : typeof jJ !== AJ[18] && jJ ? jJ.from(JJ[AJ[1]]).toString("utf-8") : LJ(JJ[AJ[1]])
+             return XX[zX[12]] = zX[0], typeof bX !== zX[16] && bX ? (new bX).decode(new QX(XX[zX[2]])) : typeof TX !== zX[16] && TX ? TX.from(XX[zX[2]]).toString("utf-8") : SX(XX[zX[2]])
```

#### 1646. `bundles/bloxd.io/main.js` (Changed code · before: `L26130-L26158` → after: `L26133-L26182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26133-L26182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L26133-L26182) · [Before (L26130-L26158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L26130-L26158)

```diff
-           if (HJ(CJ = {}, tJ = ["_BuX0OJ=;O*OYU[M3>}h", "7klhQSL`FODfAeX+f>%nzZ`&CO#:XkN+&/`n&:XD6ND}w=4V>OI^|iZs*p", "lTZy!WA><R:u>l3>CxKw,E54@9s%IC!I,k6DdAV<oxi,yCdGv+yb4T}u", 'z8vot|k(=8rnufS`DEjqbmW@.(.:5{ryni"GLO_5T+/&9m"XGu', "J)2hR!Ks931^NkiY(7zyWdm`U3", '<qNih|"(Zqsh/m~|8 … [truncated]
-               HJ(JJ[AJ[13]] = AJ[1], JJ[-AJ[16]] = [function() {
-                 return globalThis
-               }, function() {
-                 return global
-               }, function() {
-                 return window
-               }, function() {
-                 return new Function("return this")()
-               }], JJ[AJ[14]] = AJ[19], JJ[AJ[15]] = []);
-               try {
-                 HJ(JJ[AJ[14]] = Object, JJ[AJ[15]][AJ[29]]("".__proto__.constructor.name))
-               } catch (tJ) {}
-               JJ: for (JJ[AJ[10]] = AJ[1]; JJ[AJ[10]] < JJ[-AJ[16]][AJ[13]]; JJ[AJ[10]]++) try {
-                 for (JJ[AJ[14]] = JJ[-AJ[16]][JJ[AJ[10]]](), JJ[AJ[17]] = AJ[1]; JJ[AJ[17]] < JJ[AJ[15]][AJ[13]]; JJ[AJ[17]]++)
-                   if (typeof JJ[AJ[14]][JJ[AJ[15]][JJ[AJ[17]]]] === AJ[18]) continue JJ;
- ... (13 more removed lines; see GitHub link above)
+ 
+           function JX() {}
+           pX(GX = {}, NX = ["4qp(rQ<<#_(=g1|R|]s$G,D<S]", 'Bt0krjq6sduv&|~fhrMkbPAf^t#?7"t4C,v]giEF1>B!R$Lk(tR$', "Evi;_niI>uQQ{", "+CfJ.rF=X=AX{", 'zL:y@HN1"&ube+XpP[ckl):.', "Qk,(fAo9r5q)l:<[9TrvQiDZ@[({VNm:2eDyUq<<A[i&J>1", 'ie0!5)qs"E?Q0q1', 'p:jgA"b~|UC*#rfp0,om%A<=l~{.;z%F` … [truncated]
+             pX(XX[zX[12]] = zX[2], XX[zX[15]] = [function() {
+               return globalThis
+             }, function() {
+               return global
+             }, function() {
+               return window
+             }, function() {
+               return new Function("return this")()
+             }], XX[-zX[13]] = zX[17], XX[zX[14]] = []);
+             try {
+               pX(XX[-zX[13]] = Object, XX[zX[14]][zX[27]]("".__proto__.constructor.name))
+             } catch (NX) {}
+             XX: for (XX[zX[4]] = zX[2]; XX[zX[4]] < XX[zX[15]][zX[12]]; XX[zX[4]]++) try {
+ ... (34 more added lines; see GitHub link above)
```

#### 1647. `bundles/bloxd.io/main.js` (Changed code · before: `L26165` → after: `L26189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L26189) · [Before (L26165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L26165)

```diff
-         }, , , , , , , , , (JJ, ZJ, cJ) => {
+         }, , , , , (XX, RX, CX) => {
```

#### 1648. `bundles/bloxd.io/main.js` (Changed code · before: `L26170` → after: `L26194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L26194) · [Before (L26170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L26170)

```diff
-             h: () => sJ
+             g: () => aX
```

#### 1649. `bundles/bloxd.io/main.js` (Changed code · before: `L26173` → after: `L26197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L26197) · [Before (L26173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L26173)

```diff
-             const SJ = [1, 246, 0, "h", "c", 9, 111, 104, 6, 4, 8, 255, "length", "f", 143, 129, 216, "undefined", "a", void 0, 84, 191, "b", 63, "fromCodePoint", 7, 12, "push", 202, 91, 8191, 88, 13, 14, 42, 3, 5, 66, 2, "i", "j", "v2", 213, "g", "e", "d", 127, 144, 178, 21, 128 … [truncated]
+             const hX = [0, 1, 8, 255, 139, "c", "d", 68, "length", 41, "undefined", void 0, 2, 3, "b", "a", 63, 6, "fromCodePoint", 7, 12, "push", 204, 37, 121, 64, 247, 45, "i", 91, 196, 145, 8191, 88, 13, 14, 4, 5, 176, 98, 78, 28, 137, 99, 158, "j", 10, "v2", 65, 160, 9, 201,  … [truncated]
```

#### 1650. `bundles/bloxd.io/main.js` (Changed code · before: `L26176-L26179` → after: `L26200-L26205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26200-L26205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L26200-L26205) · [Before (L26176-L26179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L26176-L26179)

```diff
-               return typeof JJ[cJ] === SJ[17] ? JJ[cJ] = function(...JJ) {
-                 for (qJ(JJ[SJ[12]] = SJ[0], JJ[SJ[0]] = '|JF$lD2?c/W_L#B3dbr[z~T)QwP>1O;pH7{NZ@4sjIA:8Gf&`kiM+oK6mx9gCY}Su(,ht!.0RVX<E%e=U*5qy^n"v]a', JJ[SJ[1]] = "" + (JJ[SJ[2]] || ""), JJ[SJ[4]] = JJ[SJ[1]].length, JJ[SJ[9]] = [], JJ[SJ[7]] = SJ[2], JJ[SJ[8]] = SJ[2], JJ[SJ[6]] … [truncated]
-                   if (JJ[SJ[5]] = JJ[SJ[0]].indexOf(JJ[SJ[1]][JJ[SJ[3]]]), JJ[SJ[5]] !== -SJ[0])
-                     if (JJ[SJ[6]] < SJ[2]) JJ[SJ[6]] = JJ[SJ[5]];
+               return typeof XX[CX] === hX[10] ? XX[CX] = function(XX) {
+                 var RX, CX, fX, aX, nX, AX, oX;
+                 for (QX(RX = "" + (XX || ""), CX = RX.length, fX = [], aX = hX[0], nX = hX[0], AX = -hX[1]), oX = hX[0]; oX < CX; oX++) {
+                   var iX = 'IyMSckPNtfisGZoARFx7VuU*m{5@3T/(:#v+B|2wjan[z$>1<J=DbpY)h_dQ4&e]r."^W;XK6Cl?O9EH}`8,q!gL%0~'.indexOf(RX[oX]);
+                   if (iX !== -hX[1])
+                     if (AX < hX[0]) AX = iX;
```

#### 1651. `bundles/bloxd.io/main.js` (Changed code · before: `L26181` → after: `L26207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L26207) · [Before (L26181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L26181)

```diff
-                       qJ(JJ[SJ[6]] += JJ[SJ[5]] * SJ[29], JJ[SJ[7]] |= JJ[SJ[6]] << JJ[SJ[8]], JJ[SJ[8]] += (JJ[SJ[6]] & SJ[30]) > SJ[31] ? SJ[32] : SJ[33]);
+                       QX(AX += iX * hX[29], aX |= AX << nX, nX += (AX & hX[32]) > hX[33] ? hX[34] : hX[35]);
```

#### 1652. `bundles/bloxd.io/main.js` (Changed code · before: `L26183-L26186` → after: `L26209-L26214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26209-L26214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L26209-L26214) · [Before (L26183-L26186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L26183-L26186)

```diff
-                         qJ(JJ[SJ[9]].push(JJ[SJ[7]] & SJ[11]), JJ[SJ[7]] >>= SJ[10], JJ[SJ[8]] -= SJ[10])
-                       } while (JJ[SJ[8]] > SJ[25]);
-                       JJ[SJ[6]] = -SJ[0]
-                     } return JJ[SJ[6]] > -SJ[0] && JJ[SJ[9]].push((JJ[SJ[7]] | JJ[SJ[6]] << JJ[SJ[8]]) & SJ[11]), CJ(JJ[SJ[9]])
+                         QX(fX.push(aX & hX[3]), aX >>= hX[2], nX -= hX[2])
+                       } while (nX > hX[19]);
+                       AX = -hX[1]
+                     }
+                 }
+                 return AX > -hX[1] && fX.push((aX | AX << nX) & hX[3]), GX(fX)
```

#### 1653. `bundles/bloxd.io/main.js` (Changed code · before: `L26190-L26191` → after: `L26218-L26219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26218-L26219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L26218-L26219) · [Before (L26190-L26191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L26190-L26191)

```diff
-             function CJ(...JJ) {
-               return JJ[SJ[12]] = SJ[0], typeof WJ !== SJ[17] && WJ ? (new WJ).decode(new PJ(JJ[SJ[2]])) : typeof xJ !== SJ[17] && xJ ? xJ.from(JJ[SJ[2]]).toString("utf-8") : hJ(JJ[SJ[2]])
+             function GX(XX) {
+               return typeof AX !== hX[10] && AX ? (new AX).decode(new oX(XX)) : typeof iX !== hX[10] && iX ? iX.from(XX).toString("utf-8") : dX(XX)
```

#### 1654. `bundles/bloxd.io/main.js` (Changed code · before: `L26195-L26196` → after: `L26223-L26224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26223-L26224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L26223-L26224) · [Before (L26195-L26196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L26195-L26196)

```diff
-             qJ(JJ = {}, ZJ = [",KQ>nx???", "G(62*},nRzGQtghr:}V2JC6IyuN=;@(b%BP>bxw!7/:$J", "G(yX$`.fBS;WfkL", "IX.?,`x&Z#9Uekm{LJ", "zzrHg{$w$K_>J`]d4M;+o@|", "Qtj;6=f+/}9UN.c43KT7omI<~[XVZ0H;%zyO:kd9@K%lJ", '|jFR:m&N_z$#[i7pnM@ls&7?"uglOd6{8(!E<!M<9z2FX*]N"B$', "Jx<c_*uf@9RVq&< … [truncated]
-               qJ(JJ[SJ[12]] = SJ[2], JJ[SJ[16]] = [function() {
+             QX(XX = {}, RX = ['"|9Ng_~v]pmPFBC7kl9Nl4)Z2d&"S8`j,w]OQvA7exlJ12QadKTcw!I', "YDQiU_]*:xe>8J@a|<XO28Ut%V8xvZ|{>FTl,=cnEtS?}AgjdfoOaWRt&x", "X|%Ya}Fy", "U.rD.BW}4tg:yBA5}Su(9`0*+ffP&c)aeC~D$]2/#GF;94u+DV]f", ",ok)w8}PxG]Xso`jnKyDq,0*0o:(e|gvFDS", "KD=:O,Rt0.O9Bcl{hfb9w … [truncated]
+               QX(XX[hX[8]] = hX[0], XX[hX[7]] = [function() {
```

#### 1655. `bundles/bloxd.io/main.js` (Changed code · before: `L26204` → after: `L26232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L26232) · [Before (L26204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L26204)

```diff
-               }], JJ[SJ[13]] = SJ[19], JJ[SJ[14]] = []);
+               }], XX[hX[4]] = hX[11], XX[hX[5]] = []);
```

#### 1656. `bundles/bloxd.io/main.js` (Changed code · before: `L26206` → after: `L26234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L26234) · [Before (L26206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L26206)

```diff
-                 qJ(JJ[SJ[13]] = Object, JJ[SJ[14]][SJ[27]]("".__proto__.constructor.name))
+                 QX(XX[hX[4]] = Object, XX[hX[5]][hX[21]]("".__proto__.constructor.name))
```

#### 1657. `bundles/bloxd.io/main.js` (Changed code · before: `L26208-L26211` → after: `L26236-L26239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26236-L26239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L26236-L26239) · [Before (L26208-L26211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L26208-L26211)

```diff
-               JJ: for (JJ[SJ[15]] = SJ[2]; JJ[SJ[15]] < JJ[SJ[16]][SJ[12]]; JJ[SJ[15]]++) try {
-                 for (JJ[SJ[13]] = JJ[SJ[16]][JJ[SJ[15]]](), JJ[SJ[9]] = SJ[2]; JJ[SJ[9]] < JJ[SJ[14]][SJ[12]]; JJ[SJ[9]]++)
-                   if (typeof JJ[SJ[13]][JJ[SJ[14]][JJ[SJ[9]]]] === SJ[17]) continue JJ;
-                 return JJ[SJ[13]]
+               XX: for (XX[hX[6]] = hX[0]; XX[hX[6]] < XX[hX[7]][hX[8]]; XX[hX[6]]++) try {
+                 for (XX[hX[4]] = XX[hX[7]][XX[hX[6]]](), XX[-hX[9]] = hX[0]; XX[-hX[9]] < XX[hX[5]][hX[8]]; XX[-hX[9]]++)
+                   if (typeof XX[hX[4]][XX[hX[5]][XX[-hX[9]]]] === hX[10]) continue XX;
+                 return XX[hX[4]]
```

#### 1658. `bundles/bloxd.io/main.js` (Changed code · before: `L26213-L26215` → after: `L26241-L26243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26241-L26243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L26241-L26243) · [Before (L26213-L26215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L26213-L26215)

```diff
-               return JJ[SJ[13]] || this
-             }() || {}, WJ = cJ.TextDecoder, PJ = cJ.Uint8Array, xJ = cJ.qh, FJ = cJ.String || String, iJ = cJ.Array || Array, hJ = function(...JJ) {
-               return qJ(JJ[SJ[12]] = SJ[2], JJ[SJ[18]] = new iJ(SJ[50]), JJ[-SJ[28]] = FJ[SJ[24]] || FJ.fromCharCode, JJ[SJ[4]] = []),
+               return XX[hX[4]] || this
+             }() || {}, AX = CX.TextDecoder, oX = CX.Uint8Array, iX = CX.bd, LX = CX.String || String, cX = CX.Array || Array, dX = function(...XX) {
+               return QX(XX[hX[8]] = hX[0], XX[-hX[22]] = new cX(128), XX[hX[23]] = LX[hX[18]] || LX.fromCharCode, XX[hX[12]] = []),
```

#### 1659. `bundles/bloxd.io/main.js` (Changed code · before: `L26217-L26218` → after: `L26245-L26246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26245-L26246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L26245-L26246) · [Before (L26217-L26218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L26217-L26218)

```diff
-                   for (qJ(ZJ[SJ[12]] = SJ[0], ZJ[SJ[18]] = SJ[19], ZJ[SJ[22]] = SJ[19], ZJ[-SJ[21]] = ZJ[SJ[2]][SJ[12]], JJ[SJ[4]][SJ[12]] = SJ[2]), ZJ[-SJ[20]] = SJ[2]; ZJ[-SJ[20]] < ZJ[-SJ[21]];) qJ(ZJ[SJ[22]] = ZJ[SJ[2]][ZJ[-SJ[20]]++], ZJ[SJ[22]] <= SJ[46] ? ZJ[SJ[18]] = ZJ[S … [truncated]
-                   return JJ[SJ[4]].join("")
+                   for (QX(RX[hX[8]] = hX[1], RX[hX[15]] = hX[11], RX[hX[14]] = hX[11], RX[hX[13]] = RX[hX[0]][hX[8]], XX[hX[12]][hX[8]] = hX[0]), RX[hX[6]] = hX[0]; RX[hX[6]] < RX[hX[13]];) QX(RX[hX[14]] = RX[hX[0]][RX[hX[6]]++], RX[hX[14]] <= 127 ? RX[hX[15]] = RX[hX[14]] : RX[h … [truncated]
+                   return XX[hX[12]].join("")
```

#### 1660. `bundles/bloxd.io/main.js` (Changed code · before: `L26220-L26237` → after: `L26248-L26258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26248-L26258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L26248-L26258) · [Before (L26220-L26237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L26220-L26237)

```diff
-             }());
-             let gJ = SJ[41];
-             eJ = () => gJ;
-             const pJ = globalThis[RJ(122)];
-             if (qJ(nJ = (...cJ) => (cJ[SJ[12]] = SJ[2], function(cJ) {
-                 return typeof JJ[cJ] === SJ[17] ? JJ[cJ] = function(JJ) {
-                   var ZJ, cJ, eJ, sJ, nJ, WJ, PJ;
-                   for (qJ(ZJ = "" + (JJ || ""), cJ = ZJ.length, eJ = [], sJ = SJ[2], nJ = SJ[2], WJ = -SJ[0]), PJ = SJ[2]; PJ < cJ; PJ++) {
-                     var xJ = '.CeHkZPmoDpXLYI$NBf/);t=4@S](6z5+j*lqg"vK8Md79A#JO3r~RQ>u|Ws_Ec{^x2?T!FV}aU0<1b&niG`h,w[:%y'.indexOf(ZJ[PJ]);
-                     if (xJ !== -SJ[0])
-                       if (WJ < SJ[2]) WJ = xJ;
-                       else {
-                         qJ(WJ += xJ * SJ[29], sJ |= WJ << nJ, nJ += (WJ & SJ[30]) > SJ[31] ? SJ[32] : SJ[33]);
-                         do {
-                           qJ(eJ.push(sJ & SJ[11]), sJ >>= SJ[10], nJ -= SJ[10])
-                         } while (nJ > SJ[25]);
- ... (2 more removed lines; see GitHub link above)
+             }()), PX(89) in NX && function(...XX) {
+               XX[hX[8]] = hX[0];
+               const RX = require("big-integer");
+               QX(XX[hX[25]] = class {
+                 static randomPrime(...XX) {
+                   XX[hX[8]] = hX[1];
+                   const CX = RX.one.shiftLeft(XX[hX[0]] - hX[1]),
+                     fX = RX.one.shiftLeft(XX[hX[0]]).prev();
+                   for (; hX[59];) {
+                     let XX = RX.randBetween(CX, fX);
+                     if (XX.isProbablePrime(256)) return XX
```

#### 1661. `bundles/bloxd.io/main.js` (Changed code · before: `L26239-L26272` → after: `L26260-L26311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26260-L26311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L26260-L26311) · [Before (L26239-L26272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L26239-L26272)

```diff
-                   return WJ > -SJ[0] && eJ.push((sJ | WJ << nJ) & SJ[11]), CJ(eJ)
-                 }(ZJ[cJ]) : JJ[cJ]
-               }(123) in tJ && function(...JJ) {
-                 JJ[SJ[12]] = SJ[2]
-               }(), pJ), sJ = (...cJ) => {
-                 if (cJ[SJ[12]] = SJ[2], function(...cJ) {
-                     return cJ[SJ[12]] = SJ[0], typeof JJ[cJ[SJ[2]]] === SJ[17] ? JJ[cJ[SJ[2]]] = function(...JJ) {
-                       for (qJ(JJ[SJ[12]] = SJ[0], JJ[SJ[0]] = '[0{WU"uvZ2N;wP]1GL7t4E&I<>MmShHF,QToqi?fY$jd+|J6}_)%x`Rsy*ne@kDCl3B9~cb(!g:V5r.8a=/XAO#Kz^p', JJ[-SJ[34]] = "" + (JJ[SJ[2]] || ""), JJ[SJ[4]] = JJ[-SJ[34]].length, JJ[-SJ[37]] = [], JJ[SJ[36]] = SJ[2], JJ[SJ[8]] = SJ[ … [truncated]
-                         if (JJ[SJ[5]] = JJ[SJ[0]].indexOf(JJ[-SJ[34]][JJ[SJ[35]]]), JJ[SJ[5]] !== -SJ[0])
-                           if (JJ[SJ[25]] < SJ[2]) JJ[SJ[25]] = JJ[SJ[5]];
-                           else {
-                             qJ(JJ[SJ[25]] += JJ[SJ[5]] * SJ[29], JJ[SJ[36]] |= JJ[SJ[25]] << JJ[SJ[8]], JJ[SJ[8]] += (JJ[SJ[25]] & SJ[30]) > SJ[31] ? SJ[32] : SJ[33]);
-                             do {
-                               qJ(JJ[-SJ[37]].push(JJ[SJ[36]] & SJ[11]), JJ[SJ[36]] >>= SJ[10], JJ[SJ[8]] -= SJ[10])
-                             } while (JJ[SJ[8]] > SJ[25]);
-                             JJ[SJ[25]] = -SJ[0]
- ... (18 more removed lines; see GitHub link above)
+                 }
+                 static generate(...XX) {
+                   XX[hX[8]] = hX[1];
+                   const CX = RX(65537);
+                   let fX, aX;
+                   XX[hX[1]] = hX[11];
+                   do {
+                     QX(fX = this.randomPrime(XX[hX[0]] / hX[12]), aX = this.randomPrime(XX[hX[0]] / hX[12]), XX[hX[1]] = RX.lcm(fX.prev(), aX.prev()))
+                   } while (RX.gcd(CX, XX[hX[1]]).notEquals(hX[1]) || fX.minus(aX).abs().shiftRight(XX[hX[0]] / hX[12] - hX[70]).isZero());
+                   return {
+                     e: CX,
+                     n: fX.multiply(aX),
+                     d: CX.modInv(XX[hX[1]])
+                   }
+                 }
+                 static encrypt(...XX) {
+ ... (36 more added lines; see GitHub link above)
```

#### 1662. `bundles/bloxd.io/main.js` (Changed code · before: `L26274-L26289` → after: `L26313-L26327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26313-L26327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L26313-L26327) · [Before (L26274-L26289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L26274-L26289)

```diff
-                     cJ[SJ[12]] = SJ[2];
-                     const nJ = require("path"),
-                       {
-                         version: WJ
-                       } = require("../../package"),
-                       {
-                         version: PJ
-                       } = require("@redacted/enterprise-plugin/package"),
-                       {
-                         version: xJ
-                       } = require("@redacted/components/package"),
-                       {
-                         sdkVersion: FJ
-                       } = require("@redacted/enterprise-plugin");
-                     require("../utils/isStandaloneExecutable"), require("./resolve-local-redacted-path"), nJ.resolve(__dirname, sJ(125) + sJ(126) + SJ[51])
-                   }(), gJ === SJ[41]) {
+                 }
+                 return AX > -hX[1] && fX.push((aX | AX << nX) & hX[3]), GX(fX)
+               }(RX[CX]) : XX[CX]
+             }(hX[29]) in NX && function(...XX) {
+               QX(XX[hX[8]] = hX[0], XX[-hX[40]] = function(...XX) {
+                 if (QX(XX[hX[8]] = hX[1], XX[hX[1]] = XX[hX[0]].length), XX[hX[1]] < hX[12]) return hX[0];
+                 if (QX(XX[hX[12]] = Math.max(...XX[hX[0]]), XX[hX[5]] = Math.min(...XX[hX[0]])), XX[hX[12]] === XX[hX[5]]) return hX[0];
+                 for (QX(XX[hX[42]] = Array(XX[hX[1]] - hX[1]).fill(Number.MAX_SAFE_INTEGER), XX[hX[43]] = Array(XX[hX[1]] - hX[1]).fill(Number.MIN_SAFE_INTEGER), XX[hX[17]] = Math.ceil((XX[hX[12]] - XX[hX[5]]) / (XX[hX[1]] - hX[1])), XX[hX[41]] = hX[0]), XX[hX[2]] = hX[0]; XX[hX[ … [truncated]
+                 for (QX(XX[hX[45]] = Number.MIN_SAFE_INTEGER, XX[hX[46]] = XX[hX[5]]), XX[hX[44]] = hX[0]; XX[hX[44]] < XX[hX[1]] - hX[1]; XX[hX[44]]++) XX[hX[42]][XX[hX[44]]] === Number.MAX_SAFE_INTEGER && XX[hX[43]][XX[hX[44]]] === Number.MIN_SAFE_INTEGER || QX(XX[hX[45]] = Mat … [truncated]
+                 return XX[hX[45]] = Math.max(XX[hX[45]], XX[hX[12]] - XX[hX[46]]), XX[hX[45]]
+               }, console.log(XX[-hX[40]]))
+             }(), eX);
+             const bX = globalThis[PX(92)];
+             if (QX(nX = () => bX, aX = () => {
+                 if (eX === hX[47]) {
```

#### 1663. `bundles/bloxd.io/main.js` (Changed code · before: `L26291-L26293` → after: `L26329-L26331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26329-L26331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L26329-L26331) · [Before (L26291-L26293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L26291-L26293)

```diff
-                     for (qJ(JJ[SJ[12]] = SJ[0], JJ[SJ[0]] = 'O=2yX&0U)#@V^/,z`G~KAeB[Hr$xClR6inw;Nd]h:%aZMvbEY.I_tg<sDoFq"J}P4u7|{>j?9c1Q35k8!(*fTWpmSL+', JJ[SJ[22]] = "" + (JJ[SJ[2]] || ""), JJ[-SJ[42]] = JJ[SJ[22]].length, JJ[SJ[45]] = [], JJ[SJ[44]] = SJ[2], JJ[SJ[8]] = SJ[2], … [truncated]
-                       if (JJ[SJ[39]] = JJ[SJ[0]].indexOf(JJ[SJ[22]][JJ[SJ[3]]]), JJ[SJ[39]] !== -SJ[0])
-                         if (JJ[SJ[43]] < SJ[2]) JJ[SJ[43]] = JJ[SJ[39]];
+                     for (QX(XX[hX[8]] = hX[1], XX[hX[15]] = 'uHZcbODId6X|{5r[v/AP:*f+e4QGYwJx3yK;m(%UL.Bkt@=TWgpEi>j7}q9C]1&F^R,S!`2<Nzl_oh?Ma8n)0#$V~"s', XX[-hX[48]] = "" + (XX[hX[0]] || ""), XX[hX[13]] = XX[-hX[48]].length, XX[hX[6]] = [], XX[hX[37]] = hX[0], XX[-hX[38]] = hX[0 … [truncated]
+                       if (XX[hX[50]] = XX[hX[15]].indexOf(XX[-hX[48]][XX[hX[49]]]), XX[hX[50]] !== -hX[1])
+                         if (XX[hX[51]] < hX[0]) XX[hX[51]] = XX[hX[50]];
```

#### 1664. `bundles/bloxd.io/main.js` (Changed code · before: `L26295` → after: `L26333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L26333) · [Before (L26295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L26295)

```diff
-                           qJ(JJ[SJ[43]] += JJ[SJ[39]] * SJ[29], JJ[SJ[44]] |= JJ[SJ[43]] << JJ[SJ[8]], JJ[SJ[8]] += (JJ[SJ[43]] & SJ[30]) > SJ[31] ? SJ[32] : SJ[33]);
+                           QX(XX[hX[51]] += XX[hX[50]] * hX[29], XX[hX[37]] |= XX[hX[51]] << XX[-hX[38]], XX[-hX[38]] += (XX[hX[51]] & hX[32]) > hX[33] ? hX[34] : hX[35]);
```

#### 1665. `bundles/bloxd.io/main.js` (Changed code · before: `L26297-L26300` → after: `L26335-L26338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26335-L26338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L26335-L26338) · [Before (L26297-L26300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L26297-L26300)

```diff
-                             qJ(JJ[SJ[45]].push(JJ[SJ[44]] & SJ[11]), JJ[SJ[44]] >>= SJ[10], JJ[SJ[8]] -= SJ[10])
-                           } while (JJ[SJ[8]] > SJ[25]);
-                           JJ[SJ[43]] = -SJ[0]
-                         } return JJ[SJ[43]] > -SJ[0] && JJ[SJ[45]].push((JJ[SJ[44]] | JJ[SJ[43]] << JJ[SJ[8]]) & SJ[11]), CJ(JJ[SJ[45]])
+                             QX(XX[hX[6]].push(XX[hX[37]] & hX[3]), XX[hX[37]] >>= hX[2], XX[-hX[38]] -= hX[2])
+                           } while (XX[-hX[38]] > hX[19]);
+                           XX[hX[51]] = -hX[1]
+                         } return XX[hX[51]] > -hX[1] && XX[hX[6]].push((XX[hX[37]] | XX[hX[51]] << XX[-hX[38]]) & hX[3]), GX(XX[hX[6]])
```

#### 1666. `bundles/bloxd.io/main.js` (Changed code · before: `L26304` → after: `L26342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L26342) · [Before (L26304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L26304)

```diff
-                     return cJ[SJ[12]] = SJ[0], typeof JJ[cJ[SJ[2]]] === SJ[17] ? JJ[cJ[SJ[2]]] = eJ(ZJ[cJ[SJ[2]]]) : JJ[cJ[SJ[2]]]
+                     return fX[hX[8]] = hX[1], typeof XX[fX[hX[0]]] === hX[10] ? XX[fX[hX[0]]] = CX(RX[fX[hX[0]]]) : XX[fX[hX[0]]]
```

#### 1667. `bundles/bloxd.io/main.js` (Changed code · before: `L26306-L26337` → after: `L26344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L26344) · [Before (L26306-L26337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L26306-L26337)

```diff
- 
-                   function nJ() {
-                     function cJ(cJ) {
-                       return typeof JJ[cJ] === SJ[17] ? JJ[cJ] = function(...JJ) {
-                         for (qJ(JJ[SJ[12]] = SJ[0], JJ[SJ[0]] = '<8$Dd:O05v*;jUuA1QnY{S=_>!@bzJ6,T9pPrMswL%yH#)NBV&fG34.t2WmXEIh+"a/o?l]CK(7R|[^`qxFekZc~g}i', JJ[SJ[38]] = "" + (JJ[SJ[2]] || ""), JJ[SJ[47]] = JJ[SJ[38]].length, JJ[SJ[49]] = [], JJ[SJ[44]] = SJ[2], JJ[SJ[48]] = SJ … [truncated]
-                           if (JJ[SJ[5]] = JJ[SJ[0]].indexOf(JJ[SJ[38]][JJ[SJ[10]]]), JJ[SJ[5]] !== -SJ[0])
-                             if (JJ[SJ[25]] < SJ[2]) JJ[SJ[25]] = JJ[SJ[5]];
-                             else {
-                               qJ(JJ[SJ[25]] += JJ[SJ[5]] * SJ[29], JJ[SJ[44]] |= JJ[SJ[25]] << JJ[SJ[48]], JJ[SJ[48]] += (JJ[SJ[25]] & SJ[30]) > SJ[31] ? SJ[32] : SJ[33]);
-                               do {
-                                 qJ(JJ[SJ[49]].push(JJ[SJ[44]] & SJ[11]), JJ[SJ[44]] >>= SJ[10], JJ[SJ[48]] -= SJ[10])
-                               } while (JJ[SJ[48]] > SJ[25]);
-                               JJ[SJ[25]] = -SJ[0]
-                             } return JJ[SJ[25]] > -SJ[0] && JJ[SJ[49]].push((JJ[SJ[44]] | JJ[SJ[25]] << JJ[SJ[48]]) & SJ[11]), CJ(JJ[SJ[49]])
-                       }(ZJ[cJ]) : JJ[cJ]
-                     }
- ... (16 more removed lines; see GitHub link above)
+                   fX(93), eX = "v3"
```

#### 1668. `bundles/bloxd.io/main.js` (Changed code · before: `L26339` → after: `L26346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L26346) · [Before (L26339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L26339)

```diff
-               }), SJ[57]) {
+               }), hX[59]) {
```

#### 1669. `bundles/bloxd.io/main.js` (Changed code · before: `L26341-L26343` → after: `L26348-L26350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26348-L26350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L26348-L26350) · [Before (L26341-L26343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L26341-L26343)

```diff
-                 for (qJ(JJ[SJ[12]] = SJ[0], JJ[SJ[18]] = 'Ku~5AW#$+mhea{CHOSs]&jikU;/^DNLyBfd,.!pgnXVZ}t[qR%Qz>b0|o34T1)vM*wE2GPlrYF:Jc97(?=`@8"x6_<I', JJ[SJ[22]] = "" + (JJ[SJ[2]] || ""), JJ[SJ[53]] = JJ[SJ[22]].length, JJ[SJ[31]] = [], JJ[SJ[44]] = SJ[2], JJ[SJ[8]] = SJ[2], JJ[ … [truncated]
-                   if (JJ[-SJ[54]] = JJ[SJ[18]].indexOf(JJ[SJ[22]][JJ[-SJ[52]]]), JJ[-SJ[54]] !== -SJ[0])
-                     if (JJ[SJ[43]] < SJ[2]) JJ[SJ[43]] = JJ[-SJ[54]];
+                 for (QX(XX[hX[8]] = hX[1], XX[hX[15]] = '!JfgYjspct>,E=_K/:xIlR1u*r3e|(oGm7UzC5)#^iLnBQd%T}A$8Pw60.`V~k[DaMvZF{4H2N9h"+yX?;q<@O]&WSb', XX[hX[14]] = "" + (XX[hX[0]] || ""), XX[hX[13]] = XX[hX[14]].length, XX[-hX[62]] = [], XX[hX[61]] = hX[0], XX[hX[55]] = hX[0], XX … [truncated]
+                   if (XX[hX[50]] = XX[hX[15]].indexOf(XX[hX[14]][XX[hX[60]]]), XX[hX[50]] !== -hX[1])
+                     if (XX[hX[53]] < hX[0]) XX[hX[53]] = XX[hX[50]];
```

#### 1670. `bundles/bloxd.io/main.js` (Changed code · before: `L26345` → after: `L26352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L26352) · [Before (L26345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L26345)

```diff
-                       qJ(JJ[SJ[43]] += JJ[-SJ[54]] * SJ[29], JJ[SJ[44]] |= JJ[SJ[43]] << JJ[SJ[8]], JJ[SJ[8]] += (JJ[SJ[43]] & SJ[30]) > SJ[31] ? SJ[32] : SJ[33]);
+                       QX(XX[hX[53]] += XX[hX[50]] * hX[29], XX[hX[61]] |= XX[hX[53]] << XX[hX[55]], XX[hX[55]] += (XX[hX[53]] & hX[32]) > hX[33] ? hX[34] : hX[35]);
```

#### 1671. `bundles/bloxd.io/main.js` (Changed code · before: `L26347-L26350` → after: `L26354-L26357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26354-L26357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L26354-L26357) · [Before (L26347-L26350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L26347-L26350)

```diff
-                         qJ(JJ[SJ[31]].push(JJ[SJ[44]] & SJ[11]), JJ[SJ[44]] >>= SJ[10], JJ[SJ[8]] -= SJ[10])
-                       } while (JJ[SJ[8]] > SJ[25]);
-                       JJ[SJ[43]] = -SJ[0]
-                     } return JJ[SJ[43]] > -SJ[0] && JJ[SJ[31]].push((JJ[SJ[44]] | JJ[SJ[43]] << JJ[SJ[8]]) & SJ[11]), CJ(JJ[SJ[31]])
+                         QX(XX[-hX[62]].push(XX[hX[61]] & hX[3]), XX[hX[61]] >>= hX[2], XX[hX[55]] -= hX[2])
+                       } while (XX[hX[55]] > hX[19]);
+                       XX[hX[53]] = -hX[1]
+                     } return XX[hX[53]] > -hX[1] && XX[-hX[62]].push((XX[hX[61]] | XX[hX[53]] << XX[hX[55]]) & hX[3]), GX(XX[-hX[62]])
```

#### 1672. `bundles/bloxd.io/main.js` (Changed code · before: `L26354-L26371` → after: `L26361-L26390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26361-L26390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L26361-L26390) · [Before (L26354-L26371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L26354-L26371)

```diff
-                 return cJ[SJ[12]] = SJ[0], typeof JJ[cJ[SJ[2]]] === SJ[17] ? JJ[cJ[SJ[2]]] = jJ(ZJ[cJ[SJ[2]]]) : JJ[cJ[SJ[2]]]
-               }
-               let wJ = window[RJ(130)];
-               Object[IJ(SJ[58]) + IJ(SJ[59]) + SJ[60]](window, IJ(133), {
-                 [IJ(SJ[62])]: (...cJ) => (cJ[SJ[12]] = SJ[2], function(...cJ) {
-                   return cJ[SJ[12]] = SJ[0], typeof JJ[cJ[SJ[2]]] === SJ[17] ? JJ[cJ[SJ[2]]] = function(JJ) {
-                     var ZJ, cJ, eJ, sJ, nJ, WJ, PJ;
-                     for (qJ(ZJ = "" + (JJ || ""), cJ = ZJ.length, eJ = [], sJ = SJ[2], nJ = SJ[2], WJ = -SJ[0]), PJ = SJ[2]; PJ < cJ; PJ++) {
-                       var xJ = 'y.[$^*!?~D:zVmI;7OL3=R1CErBut(s+a#p/Q,"8qvJ{&flgGHkMWA%dN<K]6S5X}j9P@2wh>YcU`_TFxobnZ|40ie)'.indexOf(ZJ[PJ]);
-                       if (xJ !== -SJ[0])
-                         if (WJ < SJ[2]) WJ = xJ;
-                         else {
-                           qJ(WJ += xJ * SJ[29], sJ |= WJ << nJ, nJ += (WJ & SJ[30]) > SJ[31] ? SJ[32] : SJ[33]);
-                           do {
-                             qJ(eJ.push(sJ & SJ[11]), sJ >>= SJ[10], nJ -= SJ[10])
-                           } while (nJ > SJ[25]);
- ... (2 more removed lines; see GitHub link above)
+                 return CX[hX[8]] = hX[1], typeof XX[CX[hX[0]]] === hX[10] ? XX[CX[hX[0]]] = TX(RX[CX[hX[0]]]) : XX[CX[hX[0]]]
+               }
+ 
+               function jX(...XX) {
+                 function RX(...XX) {
+                   return XX[hX[8]] = hX[1], XX[hX[0]][hX[1]] * hX[64] + (XX[hX[0]][hX[0]] < hX[0] ? hX[63] | XX[hX[0]][hX[0]] : XX[hX[0]][hX[0]])
+                 }
+ 
+                 function CX(...XX) {
+                   switch (XX[hX[8]] = hX[1], ((XX[hX[0]] & hX[63]) !== hX[0]) * hX[1] + (XX[hX[0]] < hX[0]) * hX[12]) {
+                     case hX[0]:
+                       return [XX[hX[0]] % hX[63], Math.trunc(XX[hX[0]] / hX[64])];
+                     case hX[1]:
+                       return [XX[hX[0]] % hX[63] - hX[63], Math.trunc(XX[hX[0]] / hX[64]) + hX[1]];
+                     case hX[12]:
+                       return [((XX[hX[0]] + hX[63]) % hX[63] + hX[63]) % hX[63], Math.round(XX[hX[0]] / hX[64])];
+ ... (14 more added lines; see GitHub link above)
```

#### 1673. `bundles/bloxd.io/main.js` (Changed code · before: `L26373-L26386` → after: `L26392-L26394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26392-L26394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L26392-L26394) · [Before (L26373-L26386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L26373-L26386)

```diff
-                     return WJ > -SJ[0] && eJ.push((sJ | WJ << nJ) & SJ[11]), CJ(eJ)
-                   }(ZJ[cJ[SJ[2]]]) : JJ[cJ[SJ[2]]]
-                 }(135) + "s" in tJ && function() {
-                   var JJ = function(...JJ) {
-                     if (qJ(JJ[SJ[12]] = SJ[0], JJ[SJ[18]] = JJ[SJ[2]].length), JJ[SJ[18]] < SJ[38]) return SJ[2];
-                     if (qJ(JJ[SJ[22]] = Math.max(...JJ[SJ[2]]), JJ[SJ[4]] = Math.min(...JJ[SJ[2]])), JJ[SJ[22]] === JJ[SJ[4]]) return SJ[2];
-                     for (qJ(JJ[SJ[9]] = Array(JJ[SJ[18]] - SJ[0]).fill(Number.MAX_SAFE_INTEGER), JJ[SJ[36]] = Array(JJ[SJ[18]] - SJ[0]).fill(Number.MIN_SAFE_INTEGER), JJ[SJ[8]] = Math.ceil((JJ[SJ[22]] - JJ[SJ[4]]) / (JJ[SJ[18]] - SJ[0])), JJ[SJ[25]] = SJ[2]), JJ[SJ[10]] = SJ[2];  … [truncated]
-                     for (qJ(JJ[SJ[5]] = Number.MIN_SAFE_INTEGER, JJ[SJ[56]] = JJ[SJ[4]]), JJ[SJ[55]] = SJ[2]; JJ[SJ[55]] < JJ[SJ[18]] - SJ[0]; JJ[SJ[55]]++) JJ[SJ[9]][JJ[SJ[55]]] === Number.MAX_SAFE_INTEGER && JJ[SJ[36]][JJ[SJ[55]]] === Number.MIN_SAFE_INTEGER || qJ(JJ[SJ[5]] = M … [truncated]
-                     return JJ[SJ[5]] = Math.max(JJ[SJ[5]], JJ[SJ[22]] - JJ[SJ[56]]), JJ[SJ[5]]
-                   };
-                   console.log(JJ)
-                 }(), wJ),
-                 [IJ(SJ[52])]: JJ => {
-                   gJ === SJ[41] && (gJ = "v6"), wJ = JJ
+                     uX(102) in NX && RX(), eX = "v6"
+                   }
+                   SX = XX[hX[0]]
```

#### 1674. `bundles/bloxd.io/main.js` (Changed code · before: `L26388` → after: `L26396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L26396) · [Before (L26388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L26388)

```diff
-                 [IJ(SJ[63]) + IJ(SJ[64])]: SJ[57]
+                 [uX(hX[78]) + uX(hX[79])]: hX[59]
```

#### 1675. `bundles/bloxd.io/main.js` (Changed code · before: `L26390-L26394` → after: `L26398-L26473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26398-L26473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L26398-L26473) · [Before (L26390-L26394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L26390-L26394)

```diff
-               let LJ = window[IJ(SJ[61])];
-               Object[IJ(SJ[58]) + IJ(SJ[59]) + SJ[60]](window, IJ(SJ[61]), {
-                 [IJ(SJ[62])]: () => LJ,
-                 [IJ(SJ[52])]: JJ => {
-                   gJ === SJ[41] && (gJ = "v5"), LJ = JJ
+               let zX = window[uX(hX[73])];
+               Object[uX(hX[39]) + uX(hX[43]) + hX[72]](window, uX(hX[73]), {
+                 [uX(hX[70])]: () => zX,
+                 [uX(hX[74])]: (...CX) => {
+                   function fX(...CX) {
+                     return CX[hX[8]] = hX[1], typeof XX[CX[hX[0]]] === hX[10] ? XX[CX[hX[0]]] = function(XX) {
+                       var RX, CX, fX, aX, nX, AX, oX;
+                       for (QX(RX = "" + (XX || ""), CX = RX.length, fX = [], aX = hX[0], nX = hX[0], AX = -hX[1]), oX = hX[0]; oX < CX; oX++) {
+                         var iX = '%=8s@6OHbnPeVXG~u<7#>"3Irvq}|Ri0{h&T]Sg.4tC^dNc(9oz!E`lyL2)mkM[JAfKp+/:?ZW5xQ;1B$FUw,ja*D_Y'.indexOf(RX[oX]);
+                         if (iX !== -hX[1])
+                           if (AX < hX[0]) AX = iX;
+                           else {
+                             QX(AX += iX * hX[29], aX |= AX << nX, nX += (AX & hX[32]) > hX[33] ? hX[34] : hX[35]);
+                             do {
+                               QX(fX.push(aX & hX[3]), aX >>= hX[2], nX -= hX[2])
+                             } while (nX > hX[19]);
+ ... (60 more added lines; see GitHub link above)
```

#### 1676. `bundles/bloxd.io/main.js` (Changed code · before: `L26396` → after: `L26475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L26475) · [Before (L26396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L26396)

```diff
-                 [IJ(SJ[63]) + IJ(SJ[64])]: SJ[57]
+                 [uX(hX[78]) + uX(hX[79])]: hX[59]
```

#### 1677. `bundles/bloxd.io/main.js` (Changed code · before: `L26404` → after: `L26483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L26483) · [Before (L26404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L26404)

```diff
-         }, , , , , , , (JJ, ZJ, cJ) => {
+         }, , , , (XX, RX, CX) => {
```

#### 1678. `bundles/bloxd.io/main.js` (Changed code · before: `L26407` → after: `L26486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L26486) · [Before (L26407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L26407)

```diff
-             f: () => WJ,
+             e: () => AX,
```

#### 1679. `bundles/bloxd.io/main.js` (Changed code · before: `L26410-L26411` → after: `L26489-L26490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26489-L26490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L26489-L26490) · [Before (L26410-L26411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L26410-L26411)

```diff
-           var eJ = cJ(1297),
-             sJ = cJ(80);
+           var fX = CX(1348),
+             aX = CX(104);
```

#### 1680. `bundles/bloxd.io/main.js` (Changed code · before: `L26419` → after: `L26498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L26498) · [Before (L26419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L26419)

```diff
-             return null !== (cJ = nJ(JJ, ZJ)) && void 0 !== cJ ? cJ : (0, eJ.e)(JJ, !sJ.featureFlags.canSeeRealPlayerNames)
+             return null !== (CX = nX(XX, RX)) && void 0 !== CX ? CX : (0, fX.d)(XX, !aX.featureFlags.canSeeRealPlayerNames)
```

#### 1681. `bundles/bloxd.io/main.js` (Changed code · before: `L26427` → after: `L26506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L26506) · [Before (L26427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L26427)

```diff
-                 cJ[eJ] = "object" === typeof sJ && null !== sJ && "entityName" in sJ ? WJ(sJ.entityName, ZJ) : String(null !== sJ && void 0 !== sJ ? sJ : "")
+                 CX[fX] = "object" === typeof aX && null !== aX && "entityName" in aX ? AX(aX.entityName, RX) : String(null !== aX && void 0 !== aX ? aX : "")
```

#### 1682. `bundles/bloxd.io/main.js` (Changed code · before: `L26431` → after: `L26510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L26510) · [Before (L26431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L26431)

```diff
-         }, , , (JJ, ZJ, cJ) => {
+         }, , , , (XX, RX, CX) => {
```

#### 1683. `bundles/bloxd.io/main.js` (Changed code · before: `L26433` → after: `L26512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L26512) · [Before (L26433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L26433)

```diff
-             e: () => SJ,
+             d: () => hX,
```

#### 1684. `bundles/bloxd.io/main.js` (Changed code · before: `L26435` → after: `L26514-L26515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26514-L26515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L26514-L26515) · [Before (L26435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L26435)

```diff
-             l: () => WJ,
+             j: () => AX,
+             m: () => nX,
```

#### 1685. `bundles/bloxd.io/main.js` (Changed code · before: `L26440-L26441` → after: `L26519-L26520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26519-L26520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L26519-L26520) · [Before (L26440-L26441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L26440-L26441)

```diff
-           var eJ = cJ(378),
-             sJ = cJ(1241);
+           var fX = CX(395),
+             aX = CX(1310);
```

#### 1686. `bundles/bloxd.io/main.js` (Changed code · before: `L26448` → after: `L26527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L26527) · [Before (L26448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L26448)

```diff
-             return `${(0,eJ.qc)(eJ.Xd)}${(0,eJ.qc)(eJ.$d)}${JJ}`
+             return `${(0,fX.uc)(fX.ke)}${(0,fX.uc)(fX.oe)}${XX}`
```

#### 1687. `bundles/bloxd.io/main.js` (Changed code · before: `L26457-L26461` → after: `L26536-L26540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26536-L26540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L26536-L26540) · [Before (L26457-L26461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L26457-L26461)

```diff
-               xJ = null === ZJ ? nJ : `${nJ}:${ZJ}`,
-               FJ = null === ZJ ? WJ : `${WJ}:${ZJ}`,
-               iJ = (0, sJ.c)(xJ, 0, eJ.Xd.length),
-               hJ = (0, sJ.c)(FJ, 0, eJ.$d.length),
-               SJ = `${eJ.Xd[iJ]}${eJ.$d[hJ]}`;
+               iX = null === RX ? nX : `${nX}:${RX}`,
+               LX = null === RX ? AX : `${AX}:${RX}`,
+               cX = (0, aX.c)(iX, 0, fX.ke.length),
+               dX = (0, aX.c)(LX, 0, fX.oe.length),
+               hX = `${fX.ke[cX]}${fX.oe[dX]}`;
```

#### 1688. `bundles/bloxd.io/main.js` (Changed code · before: `L26463` → after: `L26542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L26542) · [Before (L26463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L26463)

```diff
-             return `${SJ}${(0,sJ.c)(`${JJ}:${ZJ}`,0,Math.pow(10,PJ))}`
+             return `${hX}${(0,aX.c)(`${XX}:${RX}`,0,Math.pow(10,oX))}`
```

#### 1689. `bundles/bloxd.io/main.js` (Changed code · before: `L26479-L26482` → after: `L26558-L26561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26558-L26561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L26558-L26561) · [Before (L26479-L26482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L26479-L26482)

```diff
-           eJ.Xd.forEach((JJ => {
-             if (JJ.length > 7) throw new Error(`random name adjective ${JJ} is too long`)
-           })), eJ.$d.forEach((JJ => {
-             if (JJ.length > 7) throw new Error(`random name noun ${JJ} is too long`)
+           fX.ke.forEach((XX => {
+             if (XX.length > 7) throw new Error(`random name adjective ${XX} is too long`)
+           })), fX.oe.forEach((XX => {
+             if (XX.length > 7) throw new Error(`random name noun ${XX} is too long`)
```

#### 1690. `bundles/bloxd.io/main.js` (Changed code · before: `L26488-L26489` → after: `L26567-L26568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26567-L26568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L26567-L26568) · [Before (L26488-L26489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L26488-L26489)

```diff
-           var eJ = cJ(45),
-             sJ = cJ(1116),
+           var fX = CX(58),
+             aX = CX(1189),
```

#### 1691. `bundles/bloxd.io/main.js` (Changed code · before: `L26491-L26494` → after: `L26570-L26573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26570-L26573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L26570-L26573) · [Before (L26491-L26494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L26491-L26494)

```diff
-             WJ = cJ(1308),
-             PJ = cJ(16),
-             xJ = cJ(1312),
-             FJ = cJ(1317);
+             AX = CX(1356),
+             oX = CX(23),
+             iX = CX(1364),
+             LX = CX(1373);
```

#### 1692. `bundles/bloxd.io/main.js` (Changed code · before: `L26510` → after: `L26589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L26589) · [Before (L26510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L26510)

```diff
-             (0, WJ.r)("popup", gJ, CJ ? null : cJ);
+             (0, AX.q)("popup", eX, GX ? null : CX);
```

#### 1693. `bundles/bloxd.io/main.js` (Changed code · before: `L26518` → after: `L26597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L26597) · [Before (L26518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L26518)

```diff
-               const cJ = (0, xJ.b)((cJ => {
+               const CX = (0, iX.d)((CX => {
```

#### 1694. `bundles/bloxd.io/main.js` (Changed code · before: `L26523` → after: `L26602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L26602) · [Before (L26523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L26523)

```diff
-                 if (JJ.style.setProperty("--visible-top", `${eJ}px`), JJ.style.setProperty("--visible-height", `${sJ}px`), sJ !== ZJ) {
+                 if (XX.style.setProperty("--visible-top", `${fX}px`), XX.style.setProperty("--visible-height", `${aX}px`), aX !== RX) {
```

#### 1695. `bundles/bloxd.io/main.js` (Changed code · before: `L26548` → after: `L26627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L26627) · [Before (L26548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L26548)

```diff
-                   className: `MiddleScreenPopup AnimFadeInScaleUp SmallTextLight ${hJ}`,
+                   className: `MiddleScreenPopup AnimFadeInScaleUp SmallTextLight ${dX}`,
```

#### 1696. `bundles/bloxd.io/main.js` (Changed code · before: `L26554` → after: `L26633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L26633) · [Before (L26554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L26554)

```diff
-         }, , , , , , (JJ, ZJ, cJ) => {
+         }, , , (XX, RX, CX) => {
```

#### 1697. `bundles/bloxd.io/main.js` (Changed code · before: `L26557-L26562` → after: `L26636-L26641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26636-L26641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L26636-L26641) · [Before (L26557-L26562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L26557-L26562)

```diff
-             d: () => PJ,
-             g: () => SJ,
-             j: () => hJ,
-             k: () => RJ,
-             o: () => sJ,
-             r: () => tJ
+             f: () => oX,
+             h: () => hX,
+             i: () => dX,
+             m: () => PX,
+             p: () => aX,
+             q: () => NX
```

#### 1698. `bundles/bloxd.io/main.js` (Changed code · before: `L26564` → after: `L26643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L26643) · [Before (L26564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L26564)

```diff
-           var eJ = cJ(45);
+           var fX = CX(58);
```

#### 1699. `bundles/bloxd.io/main.js` (Changed code · before: `L26569` → after: `L26648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L26648) · [Before (L26569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L26569)

```diff
-               return null === ZJ ? JJ.id : "string" === typeof ZJ ? ZJ : ZJ()
+               return null === RX ? XX.id : "string" === typeof RX ? RX : RX()
```

#### 1700. `bundles/bloxd.io/main.js` (Changed code · before: `L26600` → after: `L26679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L26679) · [Before (L26600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L26600)

```diff
-             PJ.current || (CJ++, PJ.current = `${JJ}-${CJ}`);
+             oX.current || (GX++, oX.current = `${XX}-${GX}`);
```

#### 1701. `bundles/bloxd.io/main.js` (Changed code · before: `L26621` → after: `L26700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L26700) · [Before (L26621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L26621)

```diff
-                   return "function" === typeof JJ ? JJ() : null !== JJ && void 0 !== JJ ? JJ : cJ
+                   return "function" === typeof XX ? XX() : null !== XX && void 0 !== XX ? XX : CX
```

#### 1702. `bundles/bloxd.io/main.js` (Changed code · before: `L26627` → after: `L26706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L26706) · [Before (L26627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L26627)

```diff
-         }, , , , (JJ, ZJ, cJ) => {
+         }, , , , , , , , (XX, RX, CX) => {
```

#### 1703. `bundles/bloxd.io/main.js` (Changed code · before: `L26643` → after: `L26722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L26722) · [Before (L26643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L26643)

```diff
-             b: () => eJ
+             d: () => fX
```

#### 1704. `bundles/bloxd.io/main.js` (Changed code · before: `L26645-L26649` → after: `L26724-L26728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26724-L26728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L26724-L26728) · [Before (L26645-L26649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L26645-L26649)

```diff
-         }, , , , , (JJ, ZJ, cJ) => {
-           JJ.exports = cJ(1321)
-         }, , , , (JJ, ZJ, cJ) => {
-           cJ(51);
-           var eJ = cJ(45),
+         }, , , , , , , , , (XX, RX, CX) => {
+           XX.exports = CX(1381)
+         }, , , , , , , , (XX, RX, CX) => {
+           CX(73);
+           var fX = CX(58),
```

#### 1705. `bundles/bloxd.io/main.js` (Changed code · before: `L26683-L26684` → after: `L26762-L26763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26762-L26763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L26762-L26763) · [Before (L26683-L26684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L26683-L26684)

```diff
-             d: () => nJ,
-             f: () => tJ,
+             c: () => nX,
+             e: () => NX,
```

#### 1706. `bundles/bloxd.io/main.js` (Changed code · before: `L26686-L26691` → after: `L26765-L26770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26765-L26770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L26765-L26770) · [Before (L26686-L26691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L26686-L26691)

```diff
-             j: () => SJ,
-             n: () => iJ,
-             p: () => gJ,
-             t: () => hJ,
-             v: () => FJ,
-             w: () => RJ
+             k: () => hX,
+             l: () => cX,
+             m: () => eX,
+             o: () => dX,
+             q: () => LX,
+             r: () => PX
```

#### 1707. `bundles/bloxd.io/main.js` (Changed code · before: `L26693-L26694` → after: `L26772-L26773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26772-L26773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L26772-L26773) · [Before (L26693-L26694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L26693-L26694)

```diff
-           var eJ = cJ(1329),
-             sJ = cJ(1332);
+           var fX = CX(1393),
+             aX = CX(1400);
```

#### 1708. `bundles/bloxd.io/main.js` (Changed code · before: `L26702` → after: `L26781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L26781) · [Before (L26702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L26702)

```diff
-             WJ.set(JJ, ZJ), (0, sJ.N)().pointerUnlockRequestsChanged(), PJ.callEach(ZJ, "a pointer unlock request listener")
+             AX.set(XX, RX), (0, aX.M)().pointerUnlockRequestsChanged(), oX.callEach(RX, "a pointer unlock request listener")
```

#### 1709. `bundles/bloxd.io/main.js` (Changed code · before: `L26710` → after: `L26789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L26789) · [Before (L26710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L26710)

```diff
-             WJ.delete(JJ), (0, sJ.N)().pointerUnlockRequestsChanged(), xJ.callEach(void 0, "a pointer unlock removal listener")
+             AX.delete(XX), (0, aX.M)().pointerUnlockRequestsChanged(), iX.callEach(void 0, "a pointer unlock removal listener")
```

#### 1710. `bundles/bloxd.io/main.js` (Changed code · before: `L26739` → after: `L26818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L26818) · [Before (L26739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L26739)

```diff
-         }, , , , (JJ, ZJ, cJ) => {
+         }, , , , , , , , (XX, RX, CX) => {
```

#### 1711. `bundles/bloxd.io/main.js` (Changed code · before: `L26762` → after: `L26841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L26841) · [Before (L26762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L26762)

```diff
-                   console.error(`Error in ${ZJ}:`, sJ)
+                   console.error(`Error in ${RX}:`, aX)
```

#### 1712. `bundles/bloxd.io/main.js` (Changed code · before: `L26776` → after: `L26855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L26855) · [Before (L26776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L26776)

```diff
-         }, , , (JJ, ZJ, cJ) => {
+         }, , , , , , , (XX, RX, CX) => {
```

#### 1713. `bundles/bloxd.io/main.js` (Changed code · before: `L26778-L26786` → after: `L26857-L26866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26857-L26866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L26857-L26866) · [Before (L26778-L26786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L26778-L26786)

```diff
-             A: () => VJ,
-             E: () => RJ,
-             H: () => GJ,
-             L: () => CJ,
-             N: () => iJ,
-             O: () => nJ,
-             Q: () => zJ,
-             S: () => FJ,
-             U: () => WJ,
+             B: () => UX,
+             D: () => PX,
+             G: () => FX,
+             I: () => GX,
+             M: () => cX,
+             P: () => nX,
+             T: () => VX,
+             W: () => LX,
+             Z: () => AX,
+             b: () => bX,
```

#### 1714. `bundles/bloxd.io/main.js` (Changed code · before: `L26789-L26791` → after: `L26869-L26871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26869-L26871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L26869-L26871) · [Before (L26789-L26791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L26789-L26791)

```diff
-             i: () => kJ,
-             m: () => tJ,
-             n: () => jJ,
+             j: () => NX,
+             k: () => TX,
+             o: () => QX,
```

#### 1715. `bundles/bloxd.io/main.js` (Changed code · before: `L26793` → after: `L26873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L26873) · [Before (L26793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L26793)

```diff
-             q: () => LJ,
+             s: () => jX,
```

#### 1716. `bundles/bloxd.io/main.js` (Changed code · before: `L26795-L26796` → after: `L26875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L26875) · [Before (L26795-L26796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L26795-L26796)

```diff
-             w: () => IJ,
-             z: () => QJ
+             y: () => MX
```

#### 1717. `bundles/bloxd.io/main.js` (Changed code · before: `L26798-L26799` → after: `L26877-L26878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26877-L26878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L26877-L26878) · [Before (L26798-L26799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L26798-L26799)

```diff
-           var eJ = cJ(18),
-             sJ = cJ(1329);
+           var fX = CX(27),
+             aX = CX(1393);
```

#### 1718. `bundles/bloxd.io/main.js` (Changed code · before: `L26802` → after: `L26881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L26881) · [Before (L26802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L26802)

```diff
-             JJ.left = ZJ ? `${ZJ.rect.left}px` : "0px", JJ.top = ZJ ? `${ZJ.rect.top}px` : "0px", JJ.right = ZJ ? "auto" : "0px", JJ.bottom = ZJ ? "auto" : "0px", JJ.width = ZJ ? `${ZJ.bufferSize.width}px` : "", JJ.height = ZJ ? `${ZJ.bufferSize.height}px` : cJ
+             XX.left = RX ? `${RX.rect.left}px` : "0px", XX.top = RX ? `${RX.rect.top}px` : "0px", XX.right = RX ? "auto" : "0px", XX.bottom = RX ? "auto" : "0px", XX.width = RX ? `${RX.bufferSize.width}px` : "", XX.height = RX ? `${RX.bufferSize.height}px` : CX
```

#### 1719. `bundles/bloxd.io/main.js` (Changed code · before: `L26808` → after: `L26887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L26887) · [Before (L26808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L26808)

```diff
-             JJ.transformOrigin = "0 0", JJ.transform = 1 !== cJ || 1 !== eJ ? `scale(${cJ}, ${eJ})` : ""
+             XX.transformOrigin = "0 0", XX.transform = 1 !== CX || 1 !== fX ? `scale(${CX}, ${fX})` : ""
```

#### 1720. `bundles/bloxd.io/main.js` (Changed code · before: `L26817` → after: `L26896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L26896) · [Before (L26817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L26817)

```diff
-               PJ = JJ ? ZJ : null
+               oX = XX ? RX : null
```

#### 1721. `bundles/bloxd.io/main.js` (Changed code · before: `L26846` → after: `L26925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L26925) · [Before (L26846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L26846)

```diff
-             eJ.j.ph("gamePlayable")
+             fX.j.ed("gamePlayable")
```
