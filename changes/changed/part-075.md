# Changed — Bundle Modifications Report (Part 075 / 076)

- **Updated at**: `2026-12-01T00:53 JST`
- **Part**: `75 / 76` (**392** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 074](part-074.md) · [Part 076 →](part-076.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/main.js` (1yqdn.8419f1e1 → u1vbvt.471173eb · continued)

- **File**: `bundles/preprod.bloxd.io/main.js` (1778 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78)

#### 1270. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22925` → after: `L23787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L23787) · [Before (L22925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L22925)

```diff
-                 return (0, ni.f)(WW.accountId) ? {
+                 return (0, eD.e)(CC.accountId) ? {
```

#### 1271. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22932-L22933` → after: `L23794-L23795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23794-L23795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L23794-L23795) · [Before (L22932-L22933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L22932-L22933)

```diff
-                 const OW = (0, Si.p)(EW);
-                 return "switchNeedsConfirm" === (null === OW || void 0 === OW ? void 0 : OW.errorCode) ? this.offerSwitch(WW, iW, OW.name) : null !== OW ? console.log(`The index server refused the silent ${WW} login: ${OW.errorCode}`) : console.warn(`Failed to log in with ${WW} a … [truncated]
+                 const lC = (0, sD.s)(aC);
+                 return "switchNeedsConfirm" === (null === lC || void 0 === lC ? void 0 : lC.errorCode) ? this.offerSwitch(CC, DC, lC.name) : null !== lC ? console.log(`The index server refused the silent ${CC} login: ${lC.errorCode}`) : console.warn(`Failed to log in with ${CC} a … [truncated]
```

#### 1272. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22940-L22941` → after: `L23802-L23803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23802-L23803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L23802-L23803) · [Before (L22940-L22941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L22940-L22941)

```diff
-                   const OW = !(0, yi.o)() && ei(iW);
-                   return OW || console.log(`Dropping a late ${WW} sign-in`), OW
+                   const lC = !(0, TD.q)() && JD(DC);
+                   return lC || console.log(`Dropping a late ${CC} sign-in`), lC
```

#### 1273. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22946` → after: `L23808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L23808) · [Before (L22946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L22946)

```diff
-               QW.d.set({
+               NC.e.set({
```

#### 1274. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22951` → after: `L23813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L23813) · [Before (L22951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L22951)

```diff
-                     QW.d.set({
+                     NC.e.set({
```

#### 1275. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22953` → after: `L23815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L23815) · [Before (L22953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L22953)

```diff
-                     }), (0, ni.m)(iW.accountId, !0);
+                     }), (0, eD.k)(DC.accountId, !0);
```

#### 1276. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22959` → after: `L23821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L23821) · [Before (L22959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L22959)

```diff
-                     }) || console.log(`Didn't switch to the ${WW} account: the player is no longer a guest on the homepage`)
+                     }) || console.log(`Didn't switch to the ${CC} account: the player is no longer a guest on the homepage`)
```

#### 1277. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22962` → after: `L23824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L23824) · [Before (L22962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L22962)

```diff
-                     QW.d.set({
+                     NC.e.set({
```

#### 1278. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22964` → after: `L23826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L23826) · [Before (L22964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L22964)

```diff
-                     }), (0, ni.m)(iW.accountId, !1)
+                     }), (0, eD.k)(DC.accountId, !1)
```

#### 1279. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22970` → after: `L23832-L23834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23832-L23834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L23832-L23834) · [Before (L22970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L22970)

```diff
-           var gi = OW(1972);
+           var VD = lC(2129),
+             HD = lC(1727);
+           const WD = `${LC.c.CRAZY_GAMES}:login:cg_page`;
```

#### 1280. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22978` → after: `L23842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L23842) · [Before (L22978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L22978)

```diff
-                     "offHomepage" === WW && OW()
+                     "offHomepage" === DC ? lC() : "loggedIn" === DC && CC.reportLoggedIn()
```

#### 1281. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22990-L22991` → after: `L23854-L23861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23854-L23861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L23854-L23861) · [Before (L22990-L22991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L22990-L22991)

```diff
-               isOnHomepage: Ji.c,
-               whenOnHomepage: Ji.e
+               isOnHomepage: MD.e,
+               whenOnHomepage: MD.i,
+               reportLoggedIn: () => {
+                 (0, HD.reportAnalyticsClick)({
+                   id: "auth.login_done",
+                   value: WD
+                 })
+               }
```

#### 1282. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22999` → after: `L23873-L23878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23873-L23878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L23873-L23878) · [Before (L22999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L22999)

```diff
-             if ((0, rW.f)("pending"), await FW.d.ready, WW.buysTrafficCodeWithAppCheck()) return (0, rW.f)("appCheck"), ti(OW);
+             if ((0, gC.j)("pending"), await YC.d.ready, hl && CC.buysTrafficCodeWithAppCheck() && await (GD ??= new Promise((CC => {
+                 const DC = setTimeout(CC, 6e3);
+                 BD.b.then((() => {
+                   clearTimeout(DC), CC()
+                 }))
+               })), GD), CC.buysTrafficCodeWithAppCheck()) return (0, gC.j)("appCheck"), vD(lC);
```

#### 1283. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23004` → after: `L23883-L23884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23883-L23884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L23883-L23884) · [Before (L23004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L23004)

```diff
-                   b: null
+                   b: null,
+                   w: null
```

#### 1284. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23007` → after: `L23887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L23887) · [Before (L23007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L23007)

```diff
-               EW = vW();
+               aC = (0, TC.o)();
```

#### 1285. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23009` → after: `L23889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L23889) · [Before (L23009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L23009)

```diff
-               (0, rW.f)("a");
+               (0, gC.j)("a");
```

#### 1286. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23020` → after: `L23901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L23901) · [Before (L23020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L23020)

```diff
-               mW.x.a = await (null !== OW && void 0 !== OW ? OW : gW.i.turnstileLoadedPromise.then((() => gW.i.getTurnstileToken(WW.whamm, iW)))).catch((WW => (console.error("Failed to get token via method A:", WW), nW.i.setItem(eW, (Date.now() + 6048e5).toString()), null)))
+               oC.x.a = await (null !== lC && void 0 !== lC ? lC : dC.g.whenTurnstileLoaded().then((() => dC.g.getTurnstileToken(CC.whamm, DC)))).catch((CC => (console.error("Failed to get token via method A:", CC), (0, dC.c)(CC) || (0, TC.q)(), null)))
```

#### 1287. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23022` → after: `L23903-L23904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23903-L23904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L23903-L23904) · [Before (L23022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L23022)

```diff
-             null === mW.x.a && ((0, rW.f)(EW ? "a_b" : "b"), mW.x.b = await uW.d.getRecaptchaToken().catch((WW => (console.error("Failed to get token via method B:", WW), null))));
+             var PC, KC;
+             null !== oC.x.a ? oC.x.w = null !== (PC = null === (KC = (0, MC.c)()) || void 0 === KC ? void 0 : KC.id) && void 0 !== PC ? PC : null : ((0, gC.j)(aC ? "a_b" : "b"), oC.x.b = await gD());
```

#### 1288. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23024-L23026` → after: `L23906-L23919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23906-L23919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L23906-L23919) · [Before (L23024-L23026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L23024-L23026)

```diff
-             for (const LW in mW.x)(0, XW.K)(mW.x[LW]) && delete mW.x[LW];
-             if (0 === Object.keys(mW.x).length) throw new li.d("No anti-bot token, as both methods failed");
-             const PW = await Zi(mW.x, OW);
+             for (const AC in oC.x)(0, JC.O)(oC.x[AC]) && delete oC.x[AC];
+             if (0 === Object.keys(oC.x).length) throw new hD.c("No anti-bot token, as both methods failed");
+             let vC;
+             try {
+               vC = await bD(oC.x, lC)
+             } catch (bC) {
+               if ((0, JC.O)(oC.x.w) || !(bC instanceof AC.e) || 400 !== bC.httpCode) throw bC;
+               console.error("The index refused a code for the page's extra Turnstile widget's token:", bC), (0, gC.j)("a_b");
+               const CC = await gD();
+               if (null === CC) throw new hD.c("No anti-bot token, as the index refused the Turnstile widget and method B failed");
+               return vC = await bD({
+                 b: CC
+               }, lC), (0, oD.s)("a_b"), vC
+             }
```

#### 1289. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23053` → after: `L23946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L23946) · [Before (L23053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L23053)

```diff
-               return !!dW(iW, Date.now()) && (WW(), this.hasDoneOneTimeCleanup = !0, !0)
+               return !!(0, TC.k)(DC, Date.now()) && (CC(), this.hasDoneOneTimeCleanup = !0, !0)
```

#### 1290. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23058` → after: `L23951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L23951) · [Before (L23058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L23058)

```diff
-               this.storageKey = void 0, this.cache = {}, this.hadFreshCodeAtBoot = void 0, this.storageKey = "trafficCode_cache";
+               this.storageKey = void 0, this.cache = {}, this.hadFreshCodeAtBoot = void 0, this.hadAccountCodeAtBoot = void 0, this.storageKey = "trafficCode_cache";
```

#### 1291. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23062` → after: `L23955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L23955) · [Before (L23062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L23062)

```diff
-                 const OW = JSON.parse(null !== (iW = nW.i.getItem(this.storageKey)) && void 0 !== iW ? iW : "{}");
+                 const lC = JSON.parse(null !== (DC = ZC.i.getItem(this.storageKey)) && void 0 !== DC ? DC : "{}");
```

#### 1292. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23073-L23075` → after: `L23966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L23966) · [Before (L23073-L23075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L23073-L23075)

```diff
-               this.hadFreshCodeAtBoot = ! function(WW, iW) {
-                 return "object" !== typeof WW || null === WW || !Object.values(WW).some((WW => "number" === typeof(null === WW || void 0 === WW ? void 0 : WW.createdAt) && !dW(WW.createdAt, iW)))
-               }(WW, Date.now()), Wi.b || vW() && this.hadFreshCodeAtBoot || uW.d.preload()
+               this.hadFreshCodeAtBoot = !(0, TC.g)(CC, Date.now()), this.hadAccountCodeAtBoot = (0, TC.e)(CC), pC.d || (0, TC.o)() && this.hadFreshCodeAtBoot || UC.d.preload()
```

#### 1293. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23080` → after: `L23971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L23971) · [Before (L23080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L23080)

```diff
-               let EW = null !== (OW = this.cache[mW]) && void 0 !== OW ? OW : null;
+               let aC = null !== (lC = this.cache[oC]) && void 0 !== lC ? lC : null;
```

#### 1294. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23094` → after: `L23985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L23985) · [Before (L23094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L23094)

```diff
-               return null === WW.whamm ? null : `whamm_${btoa(WW.whamm)}_${btoa(WW.type)}`
+               return null === CC.whamm ? null : (0, TC.u)(CC.whamm, CC.type)
```

#### 1295. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23104` → after: `L23995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L23995) · [Before (L23104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L23104)

```diff
-               null !== (null !== (iW = this.cache[OW]) && void 0 !== iW ? iW : null) && (delete this.cache[OW], await this.onCacheUpdated())
+               null !== (null !== (DC = this.cache[lC]) && void 0 !== DC ? DC : null) && (delete this.cache[lC], await this.onCacheUpdated())
```

#### 1296. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23114` → after: `L24005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L24005) · [Before (L23114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L23114)

```diff
-               mW = [iW[0], iW[1], iW[2], WW ? OW : null, OW];
+               oC = [DC[0], DC[1], DC[2], CC ? lC : null, lC];
```

#### 1297. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23119` → after: `L24010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L24010) · [Before (L23119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L23119)

```diff
-           }), 6e4), sW.l.subscribe("leaveGame", (() => {
+           }), 6e4), RC.h.subscribe("leaveGame", (() => {
```

#### 1298. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23123-L23130` → after: `L24014-L24027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24014-L24027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L24014-L24027) · [Before (L23123-L23130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L23123-L23130)

```diff
-             constructor(WW, iW, OW, EW, NW, PW, LW, cW, wW, tW, ZW, xW, lW, AW, bW, jW, UW, kW) {
-               let sW = arguments.length > 18 && void 0 !== arguments[18] ? arguments[18] : null;
-               this.type = WW, this.loggedInInfo = iW, this.playerName = OW, this.cosmetics = EW, this.ranks = NW, this.requiresTrafficCode = wW, this.countryCode = bW, this.appTrafficCodeOn = jW, this.ranksMayChange = UW, this.metricsCookies = void 0, this.whamm = void 0, this._s … [truncated]
-                 ...PW
-               }, this._newPlayerDeal = kW, this._gifting = sW, this.whamm = null !== LW && void 0 !== LW ? LW : function(WW) {
-                 var iW;
-                 return WW["3PSIDMC"] ? null === (iW = (0, mW.d)(WW["3PSIDMC"])) || void 0 === iW ? void 0 : iW.x : null
-               }(this.metricsCookies), this._superRankInfo = tW, this._ownedCosmeticPacks = ZW, this._dailyDrop = xW, this._availableUserContextTypes = cW, this.personalWorldLobbyName = lW, this.recentlyPlayedGames = AW, this.applyPendingJoin(), this.prefetchTrafficCode("context")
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

#### 1299. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23160` → after: `L24060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L24060) · [Before (L23160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L23160)

```diff
-               Date.now() - (null !== mW && void 0 !== mW ? mW : EW) >= 3e5 || NW()(PW, this.recentlyPlayedGames) ? nW.i.removeItem("pendingRecentlyPlayedJoin") : this.recentlyPlayedGames = PW
+               Date.now() - (null !== oC && void 0 !== oC ? oC : aC) >= 3e5 || PC()(AC, this.recentlyPlayedGames) ? ZC.i.removeItem("pendingRecentlyPlayedJoin") : this.recentlyPlayedGames = AC
```

#### 1300. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23164` → after: `L24064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L24064) · [Before (L23164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L23164)

```diff
-                 WW === this && sW.l.iZ("userContextUpdated", WW)
+                 CC === this && RC.h.zb("userContextUpdated", CC)
```

#### 1301. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23175` → after: `L24075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L24075) · [Before (L23175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L23175)

```diff
-               return Wi.b && this.appTrafficCodeOn && FW.d.supports("appCheck")
+               return pC.d && this.appTrafficCodeOn && YC.d.supports("appCheck")
```

#### 1302. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23199` → after: `L24099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L24099) · [Before (L23199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L23199)

```diff
-               return this.isLoggedIn() && (0, wW.e)(this.availableUserContextTypes)
+               return this.isLoggedIn() && (0, vC.c)(this.availableUserContextTypes)
```

#### 1303. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23248` → after: `L24148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L24148) · [Before (L23248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L23248)

```diff
-               return (0, UW.E)(this.ranks, this.getPlayerName(), ZW.d)
+               return (0, iC.u)(this.ranks, this.getPlayerName(), cC.b)
```

#### 1304. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23256` → after: `L24156-L24164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24156-L24164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L24156-L24164) · [Before (L23256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L23256)

```diff
-               return gW.i.showWidgetPopupWhile(WW), (0, Ei.p)(WW), WW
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

#### 1305. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23279` → after: `L24190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L24190) · [Before (L23279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L23279)

```diff
-           }, null, [], !1, null, [], null, null, [], xW, !1, !1, null);
+           }, null, [], !1, null, [], null, null, [], 0, hC, !1, !1, null);
```

#### 1306. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23291-L23292` → after: `L24202-L24203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24202-L24203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L24202-L24203) · [Before (L23291-L23292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L23291-L23292)

```diff
-             DW.h.firebase().then((iW => null === iW || void 0 === iW ? void 0 : iW.signOut(WW))).catch((WW => {
-               console.error("Failed to sign out of Firebase:", WW), (0, si.ub)(new Error("Failed to sign out of Firebase"), {
+             IC.j.firebase().then((DC => null === DC || void 0 === DC ? void 0 : DC.signOut(CC))).catch((CC => {
+               console.error("Failed to sign out of Firebase:", CC), (0, XD.sr)(new Error("Failed to sign out of Firebase"), {
```

#### 1307. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23303` → after: `L24214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L24214) · [Before (L23303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L23303)

```diff
-                 DW.h.discord().then((WW => {
+                 IC.j.discord().then((CC => {
```

#### 1308. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23332` → after: `L24243-L24245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24243-L24245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L24243-L24245) · [Before (L23332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L23332)

```diff
-               this.currentUserContextIsSetPromise = void 0, this.onCurrentUserContextIsSet = void 0, this.currentUserContextType = null, this.userContexts = new Map, this.isCurrentUserContextUpdating = !1, this.isMakingCrazyGamesContext = !1, this.hadCrazyGamesUser = !1, this.sho … [truncated]
+               this.currentUserContextIsSetPromise = void 0, this.onCurrentUserContextIsSet = void 0, this.currentUserContextType = null, this.userContexts = new Map, this.isCurrentUserContextUpdating = !1, this.isMakingCrazyGamesContext = !1, this.hadCrazyGamesUser = !1, this.sho … [truncated]
+                 this.onFirstUserContext = CC
+               })), this.pQueue = new SC({
```

#### 1309. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23340-L23341` → after: `L24253-L24254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24253-L24254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L24253-L24254) · [Before (L23340-L23341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L23340-L23341)

```diff
-                   const OW = null !== (WW = this.userContexts.get(this.currentUserContextType)) && void 0 !== WW ? WW : Gi;
-                   (0, Mi.h)(null !== (iW = this.userContexts.get(this.currentUserContextType)) && void 0 !== iW ? iW : null), sW.l.iZ("userContextUpdated", OW), this.isCurrentUserContextUpdating = !1, this.shouldPublishUpdate = !1, null !== this.currentUserContextType && this.onC … [truncated]
+                   const lC = null !== (CC = this.userContexts.get(this.currentUserContextType)) && void 0 !== CC ? CC : ll;
+                   lC.prefetchDeferredTrafficCode(), (0, xD.o)(null !== (DC = this.userContexts.get(this.currentUserContextType)) && void 0 !== DC ? DC : null), RC.h.zb("userContextUpdated", lC), this.isCurrentUserContextUpdating = !1, this.shouldPublishUpdate = !1, null !== this. … [truncated]
```

#### 1310. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23351` → after: `L24264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L24264) · [Before (L23351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L23351)

```diff
-                   return null !== (WW = this.userContexts.get(this.currentUserContextType)) && void 0 !== WW ? WW : null
+                   return null !== (CC = this.userContexts.get(this.currentUserContextType)) && void 0 !== CC ? CC : null
```

#### 1311. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23372` → after: `L24285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L24285) · [Before (L23372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L23372)

```diff
-                   this.userContexts.set(WW.type, WW), nW.i.setItem("recentlyPlayedGames", WW.getRecentlyPlayedGames()), this.updateCurrentUserContext(WW.type)
+                   this.userContexts.set(CC.type, CC), this.onFirstUserContext(CC), ZC.i.setItem("recentlyPlayedGames", CC.getRecentlyPlayedGames()), this.updateCurrentUserContext(CC.type)
```

#### 1312. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23386` → after: `L24299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L24299) · [Before (L23386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L23386)

```diff
-               this.isCurrentUserContextUpdating || (this.isCurrentUserContextUpdating = !0, sW.l.iZ("userContextIsUpdating"))
+               this.isCurrentUserContextUpdating || (this.isCurrentUserContextUpdating = !0, RC.h.zb("userContextIsUpdating"))
```

#### 1313. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23405` → after: `L24318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L24318) · [Before (L23405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L23405)

```diff
-               return await this.synchronize((async () => this.currentUserContextType !== cW.c.ANONYMOUS ? (console.log("CrazyGames login on CrazyGames ignored: the player is", this.currentUserContextType), "done") : this.hadCrazyGamesUser ? (console.log("CrazyGames login on Crazy … [truncated]
+               return await this.synchronize((async () => this.currentUserContextType !== LC.c.ANONYMOUS ? (console.log("CrazyGames login on CrazyGames ignored: the player is", this.currentUserContextType), "ignored") : this.hadCrazyGamesUser ? (console.log("CrazyGames login on Cr … [truncated]
```

#### 1314. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23411` → after: `L24324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L24324) · [Before (L23411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L23411)

```diff
-                 throw console.error(`Failed to set current user context to ${WW}:`, iW.message), OW !== Vi.LINK && qW.f.reloadIfScheduled(), this.currentUserContextType === WW ? this.updateCurrentUserContext(null) : this.updateCurrentUserContext(this.currentUserContextType), iW
+                 throw console.error(`Failed to set current user context to ${CC}:`, DC.message), lC !== fD.LINK && VC.h.reloadIfScheduled(), this.currentUserContextType === CC ? this.updateCurrentUserContext(null) : this.updateCurrentUserContext(this.currentUserContextType), DC
```

#### 1315. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23423` → after: `L24341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L24341) · [Before (L23423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L23423)

```diff
-               null !== iW && (0, tW.d)(iW) && await OO().refresh.refreshIfDue(iW, this.userContexts.get(iW));
+               null !== DC && (0, bC.c)(DC) && await cl().refresh.refreshIfDue(DC, this.userContexts.get(DC));
```

#### 1316. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23426` → after: `L24344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L24344) · [Before (L23426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L23426)

```diff
-                 if ((0, tW.d)(this.currentUserContextType)) return this.userContexts.get(this.currentUserContextType);
+                 if ((0, bC.c)(this.currentUserContextType)) return this.userContexts.get(this.currentUserContextType);
```

#### 1317. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23432` → after: `L24350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L24350) · [Before (L23432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L23432)

```diff
-                   throw console.error("Failed to get current user context:", WW.message), qW.f.reloadIfScheduled(), this.updateCurrentUserContext(null), WW
+                   throw console.error("Failed to get current user context:", CC.message), VC.h.reloadIfScheduled(), this.updateCurrentUserContext(null), CC
```

#### 1318. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23454` → after: `L24383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L24383) · [Before (L23454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L23454)

```diff
-               return null !== (OW = this.tryGetUserContext(WW)) && void 0 !== OW ? OW : await this.createUserContext(WW, iW, mW)
+               return null !== (lC = this.tryGetUserContext(CC)) && void 0 !== lC ? lC : await this.createUserContext(CC, DC, oC)
```

#### 1319. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23458` → after: `L24387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L24387) · [Before (L23458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L23458)

```diff
-               return iW && !((0, tW.d)(WW) ? iW.isPastHardExpiry() : iW.hasExpired()) ? iW : null
+               return DC && !((0, bC.c)(CC) ? DC.isPastHardExpiry() : DC.hasExpired()) ? DC : null
```

#### 1320. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23462-L23464` → after: `L24391-L24394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24391-L24394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L24391-L24394) · [Before (L23462-L23464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L23462-L23464)

```diff
-                 mW = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-               if (iW === Vi.LINK && WW === this.currentUserContextType) throw new Error(`Cannot link to the same user context type: ${WW}`);
-               if ((0, tW.d)(WW)) throw new Error(`${WW} logs in only through GameAccountLogin`);
+                 oC = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
+                 aC = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
+               if (DC === fD.LINK && CC === this.currentUserContextType) throw new Error(`Cannot link to the same user context type: ${CC}`);
+               if ((0, bC.c)(CC)) throw new Error(`${CC} logs in only through GameAccountLogin`);
```

#### 1321. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23477` → after: `L24407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L24407) · [Before (L23477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L23477)

```diff
-                     return await cO(!(0, GW.isDiscordClient)());
+                     return await Xl(!(0, WC.isDiscordClient)(), aC, pC.d && ND.hadAccountCodeAtBoot);
```

#### 1322. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23483` → after: `L24413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L24413) · [Before (L23483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L23483)

```diff
-                         const OW = await DW.h.firebase();
+                         const lC = await IC.j.firebase();
```

#### 1323. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23499` → after: `L24429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L24429) · [Before (L23499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L23499)

```diff
-                           let EW, NW = iW || !(0, oW.isMobileApp)(),
+                           let aC, PC, AC = DC || !(0, fC.isMobileApp)(),
```

#### 1324. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23501` → after: `L24431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L24431) · [Before (L23501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L23501)

```diff
-                           return mW ? "auth/popup-closed-by-user" === OW.code || "auth/cancelled-popup-request" === OW.code ? (NW = !1, EW = OW.code, PW = "uW") : (EW = (0, ji.A)(OW.code.replace("auth/", "").replaceAll("-", " ")), "auth/popup-blocked" === OW.code && (PW = "popup_ … [truncated]
+                           return oC ? "auth/popup-closed-by-user" === lC.code || "auth/cancelled-popup-request" === lC.code ? (AC = !1, aC = lC.code, KC = "sign_in_closed") : (aC = (0, rD.w)(lC.code.replace("auth/", "").replaceAll("-", " ")), "auth/popup-blocked" === lC.code ? KC … [truncated]
```

#### 1325. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23504` → after: `L24434-L24435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24434-L24435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L24434-L24435) · [Before (L23504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L23504)

```diff
-                             failure: PW
+                             failure: KC,
+                             providerCode: PC
```

#### 1326. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23515` → after: `L24446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L24446) · [Before (L23515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L23515)

```diff
-                     return await jO(WW, new gi.c(LW), PW, iW)
+                     return await Sl(CC, new VD.d(KC), AC, DC)
```

#### 1327. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23519` → after: `L24450-L24451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24450-L24451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L24450-L24451) · [Before (L23519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L23519)

```diff
-                     let OW, mW = null;
+                     let lC, oC = null,
+                       aC = !1;
```

#### 1328. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23522` → after: `L24454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L24454) · [Before (L23522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L23522)

```diff
-                         const iW = await DW.h.discordActivity();
+                         const DC = await IC.j.discordActivity();
```

#### 1329. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23539` → after: `L24471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L24471) · [Before (L23539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L23539)

```diff
-                           return await TO(`${fW.clientSideServerUrls.indexUrl}/index/discord/log-event`, {
+                           return await el(`${tC.clientSideServerUrls.indexUrl}/index/discord/log-event`, {
```

#### 1330. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23541` → after: `L24473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L24473) · [Before (L23541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L23541)

```diff
-                             bloxdClientEnvironment: Ui.d.clientEnvironment,
+                             bloxdClientEnvironment: yD.c.clientEnvironment,
```

#### 1331. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23545` → after: `L24477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L24477) · [Before (L23545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L23545)

```diff
-                           }, mW.getMetricsCookies())
+                           }, oC.getMetricsCookies()).catch(ZD.i)
```

#### 1332. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23552` → after: `L24484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L24484) · [Before (L23552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L23552)

```diff
-                             confirmText: (0, CW.p)(EW),
+                             confirmText: (0, FC.m)(aC),
```

#### 1333. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23567` → after: `L24499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L24499) · [Before (L23567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L23567)

```diff
-                         const iW = await DW.h.discord(),
+                         const DC = await IC.j.discord(),
```

#### 1334. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23569-L23570` → after: `L24501-L24511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24501-L24511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L24501-L24511) · [Before (L23569-L23570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L23569-L23570)

```diff
-                           mW = await iW.getCurrentUser(OW);
-                         if (null !== mW) return mW;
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

#### 1335. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23577-L23578` → after: `L24518-L24520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24518-L24520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L24518-L24520) · [Before (L23577-L23578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L23577-L23578)

```diff
-                           const WW = (null === PW || void 0 === PW ? void 0 : PW.name) === tO;
-                           throw new lO(cW.c.DISCORD, null !== (NW = null === PW || void 0 === PW ? void 0 : PW.error) && void 0 !== NW ? NW : null === PW || void 0 === PW ? void 0 : PW.message, {
+                           const CC = (null === AC || void 0 === AC ? void 0 : AC.name) === El,
+                             DC = (0, ZD.e)(AC);
+                           throw new wl(LC.c.DISCORD, DC ? ZD.d : null !== (PC = null === AC || void 0 === AC ? void 0 : AC.error) && void 0 !== PC ? PC : null === AC || void 0 === AC ? void 0 : AC.message, {
```

#### 1336. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23581` → after: `L24523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L24523) · [Before (L23581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L23581)

```diff
-                             failure: WW ? "uW" : "failed"
+                             failure: CC ? "sign_in_closed" : DC ? "server" : "failed"
```

#### 1337. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23585` → after: `L24527-L24528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24527-L24528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L24527-L24528) · [Before (L23585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L23585)

```diff
-                           accessToken: EW
+                           accessToken: aC,
+                           newSession: !0
```

#### 1338. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23588` → after: `L24531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L24531) · [Before (L23588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L23588)

```diff
-                       OW = iW.accessToken
+                       lC = DC.accessToken, aC = DC.newSession
```

#### 1339. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23591` → after: `L24534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L24534) · [Before (L23591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L23591)

```diff
-                     return await async function(WW, iW, OW, mW) {
+                     return await async function(CC, DC, lC, oC, aC) {
```

#### 1340. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23595` → after: `L24538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L24538) · [Before (L23595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L23595)

```diff
-                         EW = (await DW.h.discordActivity()).getInstanceId()
+                         PC = (await IC.j.discordActivity()).getInstanceId()
```

#### 1341. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23597-L23627` → after: `L24540-L24573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24540-L24573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L24540-L24573) · [Before (L23597-L23627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L23597-L23627)

```diff
-                       const NW = iW.getMetricsCookies(),
-                         {
-                           anonymizedAccountInfo: PW,
-                           name: LW,
-                           cosmetics: wW,
-                           ranks: tW,
-                           availableUserContextTypes: ZW,
-                           guilds: lW,
-                           "3PSIDMCPP": AW,
-                           whamm: bW,
-                           error: jW,
-                           superRankInfo: UW,
-                           ranksMayChange: kW,
-                           ownedCosmeticPacks: sW,
-                           dailyDrop: MW,
-                           newPlayerDeal: KW,
- ... (15 more removed lines; see GitHub link above)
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
+ ... (18 more added lines; see GitHub link above)
```

#### 1342. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23629` → after: `L24575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L24575) · [Before (L23629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L23629)

```diff
-                         forceSignOut: mW === Vi.LINK,
+                         forceSignOut: oC === fD.LINK || aC && vC,
```

#### 1343. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23634` → after: `L24580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L24580) · [Before (L23634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L23634)

```diff
-                         const iW = await DW.h.discordActivity();
+                         const DC = await IC.j.discordActivity();
```

#### 1344. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23637` → after: `L24583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L24583) · [Before (L23637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L23637)

```diff
-                         if (OW instanceof Error) throw new lO(cW.c.DISCORD, `Discord authentication failed: ${OW.message}`);
+                         if (lC instanceof Error) throw new wl(LC.c.DISCORD, `Discord authentication failed: ${lC.message}`);
```

#### 1345. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23642` → after: `L24588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L24588) · [Before (L23642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L23642)

```diff
-                       console.log("Successfully logged in with Discord!"), (0, GW.isDiscordClient)() && QW.d.holdWebGpuForAccountLoss(TW);
+                       console.log("Successfully logged in with Discord!"), (0, WC.isDiscordClient)() && NC.e.holdWebGpuForAccountLoss(ZC);
```

#### 1346. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23644` → after: `L24590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L24590) · [Before (L23644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L23644)

```diff
-                         authProvider: cW.g.DISCORD,
+                         authProvider: LC.f.DISCORD,
```

#### 1347. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23646-L23647` → after: `L24592-L24593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24592-L24593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L24592-L24593) · [Before (L23646-L23647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L23646-L23647)

```diff
-                       }, LW, wW, tW, NW, bW, ZW, !(0, GW.isDiscordClient)(), UW, null !== sW && void 0 !== sW ? sW : [], null !== MW && void 0 !== MW ? MW : null, null !== YW && void 0 !== YW ? YW : null, null !== yW && void 0 !== yW ? yW : [], null !== JW && void 0 !== JW ? JW : … [truncated]
-                     }(OW, NW, mW, iW)
+                       }, cC, kC, QC, KC, XC, rC, !(0, WC.isDiscordClient)(), EC, null !== nC && void 0 !== nC ? nC : [], null !== wC && void 0 !== wC ? wC : null, null !== SC && void 0 !== SC ? SC : null, null !== BC && void 0 !== BC ? BC : [], null !== sC && void 0 !== sC ? sC : … [truncated]
+                     }(lC, KC, oC, DC, aC)
```

#### 1348. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23650-L23652` → after: `L24596-L24598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24596-L24598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L24596-L24598) · [Before (L23650-L23652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L23650-L23652)

```diff
-                     const WW = await DW.h.crazyGames();
-                     if (null === WW) throw Error("CrazyGames SDK is not available.");
-                     const [OW, NW] = await Promise.all([UO((() => {
+                     const CC = await IC.j.crazyGames();
+                     if (null === CC) throw (0, UD.m)();
+                     const [lC, aC] = await Promise.all([Bl(CC, (() => {
```

#### 1349. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23659` → after: `L24605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L24605) · [Before (L23659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L23659)

```diff
-                     }(OW, NW), LW = PW.includes(cW.c.ANONYMOUS), wW = NW.availableUserContextTypes.includes(cW.c.CRAZY_GAMES), tW = mW ? null === (0, aW.d)() : aW.f;
+                     }(lC, aC), KC = AC.includes(LC.c.ANONYMOUS), vC = aC.availableUserContextTypes.includes(LC.c.CRAZY_GAMES), bC = oC ? null === (0, GC.b)() : GC.c;
```

#### 1350. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23662` → after: `L24608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L24608) · [Before (L23662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L23662)

```diff
-                       failure: "uW"
+                       failure: "sign_in_closed"
```

#### 1351. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23681` → after: `L24627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L24627) · [Before (L23681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L23681)

```diff
-                       preferMsnName: aW.f && !PW,
+                       preferMsnName: GC.c && !AC,
```

#### 1352. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23686` → after: `L24632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L24632) · [Before (L23686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L23686)

```diff
-                     throw new Error(`Unknown user context type: ${WW}`)
+                     throw new Error(`Unknown user context type: ${CC}`)
```

#### 1353. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23690-L23691` → after: `L24636-L24637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24636-L24637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L24636-L24637) · [Before (L23690-L23691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L23690-L23691)

```diff
-               })).then((iW => (this.userContexts.set(WW, iW), nW.i.setItem("recentlyPlayedGames", iW.getRecentlyPlayedGames()), iW))).catch((iW => {
-                 throw this.userContexts.delete(WW), new Error(`Failed to create ${WW} user context: ${iW.message}`, {
+               })).then((DC => (this.userContexts.set(CC, DC), ZC.i.setItem("recentlyPlayedGames", DC.getRecentlyPlayedGames()), this.onFirstUserContext(DC), DC))).catch((DC => {
+                 throw this.userContexts.delete(CC), new Error(`Failed to create ${CC} user context: ${DC.message}`, {
```

#### 1354. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23699-L23700` → after: `L24645-L24648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24645-L24648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L24645-L24648) · [Before (L23699-L23700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L23699-L23700)

```diff
-             return WO ??= new vi((WW => iO.runLoginJob(WW)), FW.d, Ki.d), WO
-           }! function() {
+             return vl ??= new OD((CC => bl.runLoginJob(CC)), YC.d, BD.b), vl
+           }
+           const hl = "mobileIos" === WC.siteUsed;
+           ! function() {
```

#### 1355. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23702-L23703` → after: `L24650-L24651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24650-L24651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L24650-L24651) · [Before (L23702-L23703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L23702-L23703)

```diff
-             const WW = sW.l.subscribe("userContextUpdated", (iW => {
-               null !== iW.type && (sW.l.unsubscribe(WW), console.log(`Boot login: ${iW.type}, set ${Math.round(performance.now())} ms after page start`))
+             const CC = RC.h.subscribe("userContextUpdated", (DC => {
+               null !== DC.type && (RC.h.unsubscribe(CC), console.log(`Boot login: ${DC.type}, set ${Math.round(performance.now())} ms after page start`))
```

#### 1356. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23707-L23709` → after: `L24655-L24657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24655-L24657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L24655-L24657) · [Before (L23707-L23709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L23707-L23709)

```diff
-             ! function(WW) {
-               if (null !== zW || WW || (0, oW.isMobileApp)() || (0, GW.isDiscordClient)() || !vW()) return;
-               const iW = (0, IW.h)((0, IW.j)());
+             (function(CC) {
+               if (null !== zC || CC || (0, fC.isMobileApp)() || (0, WC.isDiscordClient)() || !(0, TC.o)()) return;
+               const DC = (0, mC.d)((0, mC.g)());
```

#### 1357. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23715-L23716` → after: `L24663-L24665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24663-L24665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L24663-L24665) · [Before (L23715-L23716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L23715-L23716)

```diff
-                   token: gW.i.turnstileLoadedPromise.then((() => gW.i.getTurnstileToken(iW, "boot", OW.signal))).then((WW => (mW.issuedAt = Date.now(), WW))),
-                   issuedAt: null
+                   token: dC.g.whenTurnstileLoaded().then((() => dC.g.getTurnstileToken(DC, "boot", lC.signal))).then((CC => (oC.issuedAt = Date.now(), CC))),
+                   issuedAt: null,
+                   timedOut: !1
```

#### 1358. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23718-L23719` → after: `L24667-L24674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24667-L24674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L24667-L24674) · [Before (L23718-L23719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L23718-L23719)

```diff
-               mW.token.catch((() => {})), (0, rW.f)("a"), zW = mW
-             }(Xi.hadFreshCodeAtBoot);
+               oC.token.catch((CC => {
+                 oC.timedOut = (0, dC.c)(CC)
+               })), (0, gC.j)("a"), zC = oC
+             })(ND.hadFreshCodeAtBoot), hl && queueMicrotask((() => {
+               bl.loadGuestAtBootStart().catch((CC => {
+                 console.error("Failed to load the guest user context at boot:", CC)
+               }))
+             }));
```

#### 1359. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23721-L23725` → after: `L24676-L24680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24676-L24680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L24676-L24680) · [Before (L23721-L23725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L23721-L23725)

```diff
-               PW = await DW.h.firebase();
-             null !== (null !== (WW = await (null === PW || void 0 === PW ? void 0 : PW.getCurrentUser(cW.c.GOOGLE))) && void 0 !== WW ? WW : null) && NW.push(cW.c.GOOGLE);
-             null !== (null !== (iW = await (null === PW || void 0 === PW ? void 0 : PW.getCurrentUser(cW.c.APPLE))) && void 0 !== iW ? iW : null) && NW.push(cW.c.APPLE);
-             null !== (null !== (OW = await (null === PW || void 0 === PW ? void 0 : PW.getCurrentUser(cW.c.MICROSOFT))) && void 0 !== OW ? OW : null) && NW.push(cW.c.MICROSOFT);
-             const LW = await DW.h.crazyGames();
+               AC = await IC.j.firebase();
+             null !== (null !== (CC = await (null === AC || void 0 === AC ? void 0 : AC.getCurrentUser(LC.c.GOOGLE))) && void 0 !== CC ? CC : null) && PC.push(LC.c.GOOGLE);
+             null !== (null !== (DC = await (null === AC || void 0 === AC ? void 0 : AC.getCurrentUser(LC.c.APPLE))) && void 0 !== DC ? DC : null) && PC.push(LC.c.APPLE);
+             null !== (null !== (lC = await (null === AC || void 0 === AC ? void 0 : AC.getCurrentUser(LC.c.MICROSOFT))) && void 0 !== lC ? lC : null) && PC.push(LC.c.MICROSOFT);
+             const KC = await IC.j.crazyGames();
```

#### 1360. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23727-L23728` → after: `L24682-L24683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24682-L24683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L24682-L24683) · [Before (L23727-L23728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L23727-L23728)

```diff
-             null !== (null !== (mW = await (null === LW || void 0 === LW ? void 0 : LW.getCurrentUser().catch((WW => (console.error("Failed to get the current CrazyGames user:", WW), null))))) && void 0 !== mW ? mW : null) && NW.push(cW.c.CRAZY_GAMES);
-             const wW = await DW.h.discordActivity();
+             null !== (null !== (oC = await (null === KC || void 0 === KC ? void 0 : KC.getCurrentUser().catch((CC => (console.error("Failed to get the current CrazyGames user:", CC), null))))) && void 0 !== oC ? oC : null) && PC.push(LC.c.CRAZY_GAMES);
+             const vC = await IC.j.discordActivity();
```

#### 1361. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23730` → after: `L24685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L24685) · [Before (L23730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L23730)

```diff
-               if (WW.type !== cW.c.DISCORD) throw new Error(`Current user context is ${WW.type} not ${cW.c.DISCORD} in the Discord client`)
+               if (CC.type !== LC.c.DISCORD) throw new Error(`Current user context is ${CC.type} not ${LC.c.DISCORD} in the Discord client`)
```

#### 1362. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23732` → after: `L24687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L24687) · [Before (L23732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L23732)

```diff
-               WW && sW.l.iZ("discordContextUpdated", WW)
+               CC && RC.h.zb("discordContextUpdated", CC)
```

#### 1363. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23737` → after: `L24692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L24692) · [Before (L23737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L23737)

```diff
-               (await DW.h.discord()).hasCurrentUser() && NW.push(cW.c.DISCORD)
+               (await IC.j.discord()).hasCurrentUser() && PC.push(LC.c.DISCORD)
```

#### 1364. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23739-L23740` → after: `L24694-L24696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24694-L24696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L24694-L24696) · [Before (L23739-L23740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L23739-L23740)

```diff
-             const tW = await DW.h.msn();
-             null !== (null !== (EW = await (null === tW || void 0 === tW ? void 0 : tW.getSignedInUser())) && void 0 !== EW ? EW : null) && NW.push(cW.c.MSN);
+             const bC = await IC.j.msn();
+             null !== (null !== (aC = await (null === bC || void 0 === bC ? void 0 : bC.getSignedInUser())) && void 0 !== aC ? aC : null) && PC.push(LC.c.MSN);
+             hl && (0 === PC.length && await YC.d.ready, iD.b.markHomepageLoadEnd());
```

#### 1365. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23746` → after: `L24702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L24702) · [Before (L23746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L23746)

```diff
-               console.error(`Failed to set initial user context to ${cW}:`, ZW)
+               console.error(`Failed to set initial user context to ${LC}:`, cC)
```

#### 1366. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23752` → after: `L24708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L24708) · [Before (L23752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L23752)

```diff
-           const EO = sW.l.dU("bloxdRequiresUpdate", (() => {
+           const Ql = RC.h.yR("bloxdRequiresUpdate", (() => {
```

#### 1367. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23760` → after: `L24716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L24716) · [Before (L23760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L23760)

```diff
-             sW.l.dU("updateBloxd", (() => {
+             RC.h.yR("updateBloxd", (() => {
```

#### 1368. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23767` → after: `L24723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L24723) · [Before (L23767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L23767)

```diff
-               [PW.N]: GW.subsiteUsed
+               [AC.H]: WC.subsiteUsed
```

#### 1369. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23774` → after: `L24732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L24732) · [Before (L23774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L23774)

```diff
-                 return (0, nW.o)(OW) ? OW : iW[WW.replaceAll("_", "").replace("Secure-", "")]
+                 return (0, ZC.p)(DC) ? DC : aC[CC.replaceAll("_", "").replace("Secure-", "")]
```

#### 1370. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23781` → after: `L24739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L24739) · [Before (L23781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L23781)

```diff
-                 "3PSIDMC": (0, IW.j)(),
+                 "3PSIDMC": (0, mC.g)(),
```

#### 1371. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23785-L23787` → after: `L24743-L24745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24743-L24745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L24743-L24745) · [Before (L23785-L23787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L23785-L23787)

```diff
-             EW["3PSIDMCSP"] === iW["3PSIDMCSP"] && (EW["3PSIDMCSP"] = (0, mW.e)((0, VW.h)(LW.d))), (0, aW.o)(EW["3PSIDMC"]), ki.d.markHomepageLoadEnd(), mO && (await PO, mO = !1), sW.l.unsubscribe(EO);
-             const NW = await TO(`${fW.clientSideServerUrls.indexUrl}/index/metrics/cookies`, {}, {
-                 retries: 3
+             AC["3PSIDMCSP"] === aC["3PSIDMCSP"] && (AC["3PSIDMCSP"] = (0, oC.e)((0, eC.k)(KC.c))), (0, GC.i)(AC["3PSIDMC"]), DC || iD.b.markHomepageLoadEnd(), kl && (await yl, kl = !1), RC.h.unsubscribe(Ql);
+             const vC = await el(`${tC.clientSideServerUrls.indexUrl}/index/metrics/cookies`, {}, {
+                 retries: DC ? 0 : 3
```

#### 1372. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23807` → after: `L24766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L24766) · [Before (L23807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L23807)

```diff
-             return EW["3PSIDMCPP"] = lW, new Ri(cW.c.ANONYMOUS, null, PW, wW, tW, EW, null, ZW, WW, AW, null !== bW && void 0 !== bW ? bW : [], null !== jW && void 0 !== jW ? jW : null, null !== MW && void 0 !== MW ? MW : null, null !== KW && void 0 !== KW ? KW : [], null !== SW  … [truncated]
+             return AC["3PSIDMCPP"] = rC, new Dl(LC.c.ANONYMOUS, null, bC, cC, kC, AC, null, QC, CC, yC, null !== iC && void 0 !== iC ? iC : [], null !== XC && void 0 !== XC ? XC : null, null !== nC && void 0 !== nC ? nC : null, null !== wC && void 0 !== wC ? wC : [], null !== uC  … [truncated]
```

#### 1373. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23811` → after: `L24770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L24770) · [Before (L23811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L23811)

```diff
-             (0, IW.d)() === WW && (0, aW.k)()
+             (0, mC.b)() === CC && (0, GC.g)()
```

#### 1374. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23822` → after: `L24781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L24781) · [Before (L23822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L23822)

```diff
-           class lO extends Yi.d {
+           class wl extends UD.b {
```

#### 1375. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23826` → after: `L24785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L24785) · [Before (L23826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L23826)

```diff
-               mW.forceSignOut && Fi[WW](), mW.showPopup && 0 === ZO && AO(WW, iW), super(`Failed to log in with ${WW}: ${iW}`, null !== (OW = mW.failure) && void 0 !== OW ? OW : "failed", iW)
+               oC.forceSignOut && Kl[CC](), oC.showPopup && 0 === xl && ul(CC, DC), super(`Failed to log in with ${CC}: ${DC}`, null !== (lC = oC.failure) && void 0 !== lC ? lC : "failed", DC, oC.providerCode)
```

#### 1376. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23831` → after: `L24790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L24790) · [Before (L23831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L23831)

```diff
-             const OW = cW.g[WW];
+             const lC = LC.f[CC];
```

#### 1377. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23848` → after: `L24807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L24807) · [Before (L23848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L23848)

```diff
-             const NW = (0, tW.d)(WW);
+             const PC = (0, bC.c)(CC);
```

#### 1378. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23850` → after: `L24809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L24809) · [Before (L23850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L23850)

```diff
-             const LW = await TO(`${fW.clientSideServerUrls.indexUrl}${Qi[WW]}`, (async () => ({
+             const KC = await el(`${tC.clientSideServerUrls.indexUrl}${Ll[CC]}`, (async () => ({
```

#### 1379. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23852` → after: `L24811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L24811) · [Before (L23852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L23852)

```diff
-                 throw PW = new(HW().AbortError)(WW instanceof Error ? WW : String(WW)), PW
+                 throw AC = new(sC().AbortError)(CC instanceof Error ? CC : String(CC)), AC
```

#### 1380. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23859` → after: `L24818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L24818) · [Before (L23859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L23859)

```diff
-                 if (WW === cW.c.GAME_CENTER && (0, Si.j)(iW)) throw iW
+                 if (CC === LC.c.GAME_CENTER && (0, sD.n)(DC)) throw DC
```

#### 1381. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23864-L23865` → after: `L24823-L24824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24823-L24824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L24823-L24824) · [Before (L23864-L23865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L23864-L23865)

```diff
-               return console.error(`Bad response from the server when trying to login with ${WW} Firebase:`, iW), {
-                 error: (0, Si.m)(iW, `An error occurred on ${WW} login! Please report on discord what steps you took to get this error message.`)
+               return console.error(`Bad response from the server when trying to login with ${CC} Firebase:`, DC), {
+                 error: (0, sD.r)(DC, `An error occurred on ${CC} login! Please report on discord what steps you took to get this error message.`)
```

#### 1382. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23868` → after: `L24827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L24827) · [Before (L23868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L23868)

```diff
-             if (LW.error && NW) throw new Si.f(`The index server refused the ${WW} credential: ${LW.error}`);
+             if (KC.error && PC) throw new sD.e(`The index server refused the ${CC} credential: ${KC.error}`);
```

#### 1383. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23897` → after: `L24857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L24857) · [Before (L23897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L23897)

```diff
-             console.log(`Successfully logged in with ${WW}:`, iW.accountId);
+             console.log(`Successfully logged in with ${CC}:`, DC.accountId);
```

#### 1384. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23900` → after: `L24860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L24860) · [Before (L23900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L23900)

```diff
-               authProvider: cW.g[WW],
+               authProvider: LC.f[CC],
```

#### 1385. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23902` → after: `L24862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L24862) · [Before (L23902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L23902)

```diff
-             }, PW, LW, lW, yW, ZW, wW, !0, AW, null !== jW && void 0 !== jW ? jW : [], null !== UW && void 0 !== UW ? UW : null, null !== MW && void 0 !== MW ? MW : null, null !== KW && void 0 !== KW ? KW : [], null !== SW && void 0 !== SW ? SW : xW, !0 === YW, !0 === bW, null != … [truncated]
+             }, AC, KC, kC, jC, cC, vC, !0, QC, null !== yC && void 0 !== yC ? yC : [], null !== iC && void 0 !== iC ? iC : null, null !== EC && void 0 !== EC ? EC : null, null !== xC && void 0 !== xC ? xC : [], null !== nC && void 0 !== nC ? nC : 0, null !== wC && void 0 !== wC ? … [truncated]
```

#### 1386. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23904-L23915` → after: `L24864-L24893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24864-L24893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L24864-L24893) · [Before (L23904-L23915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L23904-L23915)

```diff
-           async function UO(WW) {
-             const iW = await DW.h.crazyGames();
-             if (null === iW) throw Error("CrazyGames SDK is not available.");
-             let OW = await iW.getCurrentUser();
-             if (null === OW) try {
-               OW = await iW.signInWithPopup()
-             } catch (mW) {
-               const WW = (0, Yi.j)(mW);
-               throw new lO(cW.c.CRAZY_GAMES, null !== WW ? mW.message : "Unknown error. Please report on Discord what steps you took to get this error message.", {
-                 forceSignOut: !0,
-                 showPopup: null === WW,
-                 failure: null !== WW && void 0 !== WW ? WW : "failed"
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

#### 1387. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23917-L23918` → after: `L24895-L24896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24895-L24896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L24895-L24896) · [Before (L23917-L23918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L23917-L23918)

```diff
-             }
-             return null !== OW && WW(), await iW.getCurrentUserToken()
+             });
+             return "already" === oC && DC(), aC
```

#### 1388. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23921` → after: `L24899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L24899) · [Before (L23921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L23921)

```diff
-             const iW = await DW.h.msn();
+             const DC = await IC.j.msn();
```

#### 1389. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23931` → after: `L24909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L24909) · [Before (L23931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L23931)

```diff
-               throw new lO(cW.c.MSN, WW ? "MSN Play couldn't sign you in. Please try again later." : String(null !== (mW = null === EW || void 0 === EW ? void 0 : EW.message) && void 0 !== mW ? mW : EW), {
+               throw new wl(LC.c.MSN, CC ? "MSN Play couldn't sign you in. Please try again later." : String(null !== (oC = null === aC || void 0 === aC ? void 0 : aC.message) && void 0 !== oC ? oC : aC), {
```

#### 1390. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23933` → after: `L24911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L24911) · [Before (L23933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L23933)

```diff
-                 failure: void 0 === (null === EW || void 0 === EW ? void 0 : EW.code) ? "uW" : "failed"
+                 failure: void 0 === (null === aC || void 0 === aC ? void 0 : aC.code) ? "sign_in_closed" : "failed"
```

#### 1391. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23938` → after: `L24916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L24916) · [Before (L23938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L23938)

```diff
-             const EW = cW.g[WW],
+             const aC = LC.f[CC],
```

#### 1392. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23943` → after: `L24921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L24921) · [Before (L23943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L23943)

```diff
-               } = await TO(`${fW.clientSideServerUrls.indexUrl}${iW}`, OW, {
+               } = await el(`${tC.clientSideServerUrls.indexUrl}${DC}`, lC, {
```

#### 1393. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23945-L23946` → after: `L24923-L24924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24923-L24924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L24923-L24924) · [Before (L23945-L23946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L23945-L23946)

```diff
-               }, NW).catch((WW => (console.error(`Bad response from the server when trying to get ${EW} context:`, WW), {
-                 error: `An error occurred when logging in with ${EW}! Please report on discord what steps you took to get this error message.`
+               }, PC).catch((CC => (console.error(`Bad response from the server when trying to get ${aC} context:`, CC), {
+                 error: `An error occurred when logging in with ${aC}! Please report on discord what steps you took to get this error message.`
```

#### 1394. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23955` → after: `L24933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L24933) · [Before (L23955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L23955)

```diff
-             const NW = cW.g[WW],
+             const PC = LC.f[CC],
```

#### 1395. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23976` → after: `L24955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L24955) · [Before (L23976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L23976)

```diff
-               } = await TO(`${fW.clientSideServerUrls.indexUrl}${iW}`, OW, {
+               } = await el(`${tC.clientSideServerUrls.indexUrl}${DC}`, lC, {
```

#### 1396. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23978-L23979` → after: `L24957-L24958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24957-L24958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L24957-L24958) · [Before (L23978-L23979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L23978-L23979)

```diff
-               }, PW, LO()).catch((WW => (console.error(`Bad response from the server when trying to login with ${NW}:`, WW), {
-                 error: (0, Si.m)(WW, `An error occurred when logging in with ${NW}! Please report on discord what steps you took to get this error message.`)
+               }, AC, il()).catch((CC => (console.error(`Bad response from the server when trying to login with ${PC}:`, CC), {
+                 error: (0, sD.r)(CC, `An error occurred when logging in with ${PC}! Please report on discord what steps you took to get this error message.`)
```

#### 1397. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23986` → after: `L24965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L24965) · [Before (L23986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L23986)

```diff
-             return console.log(`Successfully logged in with ${NW}!`), void 0 !== TW && QW.d.holdWebGpuForAccountLoss(TW), PW["3PSIDMCPP"] = AW, new Ri(WW, {
+             return console.log(`Successfully logged in with ${PC}!`), void 0 !== SC && NC.e.holdWebGpuForAccountLoss(SC), AC["3PSIDMCPP"] = QC, new Dl(CC, {
```

#### 1398. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23989` → after: `L24968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L24968) · [Before (L23989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L23989)

```diff
-             }, wW, tW, ZW, PW, bW, lW, !0, UW, null !== sW && void 0 !== sW ? sW : [], null !== MW && void 0 !== MW ? MW : null, null !== YW && void 0 !== YW ? YW : null, null !== yW && void 0 !== yW ? yW : [], null !== JW && void 0 !== JW ? JW : xW, !1, !0 === kW, null !== KW && … [truncated]
+             }, vC, bC, cC, AC, rC, kC, !0, iC, null !== RC && void 0 !== RC ? RC : [], null !== EC && void 0 !== EC ? EC : null, null !== wC && void 0 !== wC ? wC : null, null !== uC && void 0 !== uC ? uC : [], null !== jC && void 0 !== jC ? jC : 0, null !== BC && void 0 !== BC ? … [truncated]
```

#### 1399. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23995` → after: `L24974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L24974) · [Before (L23995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L23995)

```diff
-               console.error("Failed to set current user context to anonymous:", WW.message), qW.f.isReloading || sW.l.iZ("unrecoverableError", "Can't connect to Bloxd!\n\nThis might be the server restarting.\n\nIf this happens repeatedly, please report on Discord what steps you t … [truncated]
+               console.error("Failed to set current user context to anonymous:", CC.message), VC.h.isReloading || RC.h.zb("unrecoverableError", "Can't connect to Bloxd!\n\nThis might be the server restarting.\n\nIf this happens repeatedly, please report on Discord what steps you t … [truncated]
```

#### 1400. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24020` → after: `L24999-L25000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24999-L25000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L24999-L25000) · [Before (L24020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L24020)

```diff
-             const ZW = new bi.c,
+             const cC = !KC,
+               hC = new QD.b,
```

#### 1401. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24033` → after: `L25013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L25013) · [Before (L24033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L24033)

```diff
-                 if (EW === YO.json) xW = async () => (0, Ai.f)(WW, await wW(), cW, mW);
+                 if (aC === Ml.json) kC = async () => (0, kD.h)(CC, await vC(), LC, oC);
```

#### 1402. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24037-L24038` → after: `L25017-L25018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25017-L25018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L25017-L25018) · [Before (L24037-L24038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L24037-L24038)

```diff
-                   } = await OW.e(164).then((() => OW(7676))), mW = iW(await wW()).toString("base64");
-                   xW = () => (0, Ai.b)(WW, mW, cW)
+                   } = await lC.e(160).then((() => lC(7918))), oC = DC(await vC()).toString("base64");
+                   kC = () => (0, kD.d)(CC, oC, LC)
```

#### 1403. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24045` → after: `L25025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L25025) · [Before (L24045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L24045)

```diff
-                 if (401 === lW.status) tW = !0;
+                 if (401 === QC.status && cC) bC = !0, KC = null;
```

#### 1404. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24048-L24050` → after: `L25028-L25030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25028-L25030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L25028-L25030) · [Before (L24048-L24050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L24048-L24050)

```diff
-                     qW.f.schedule();
-                     const WW = (0, RW.u)(BW.e.get().getCurrentLanguageCode(), "general:updatedReloading");
-                     return new PW.c(lW.status, WW, WW, null)
+                     VC.h.schedule();
+                     const CC = (0, HC.A)(OC.e.get().getCurrentLanguageCode(), "general:updatedReloading");
+                     return new AC.e(QC.status, CC, CC, null)
```

#### 1405. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24055` → after: `L25035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L25035) · [Before (L24055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L24055)

```diff
-                     return new PW.c(lW.status, lW.status.toString(), null !== (AW = WW.errorMessageForUser) && void 0 !== AW ? AW : null, null !== (bW = WW.errorMessageTranslationParams) && void 0 !== bW ? bW : null, WW)
+                     return new AC.e(QC.status, QC.status.toString(), null !== (rC = CC.errorMessageForUser) && void 0 !== rC ? rC : null, null !== (yC = CC.errorMessageTranslationParams) && void 0 !== yC ? yC : null, CC)
```

#### 1406. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24058` → after: `L25038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L25038) · [Before (L24058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L24058)

```diff
-                 throw new PW.c(lW.status, `${lW.status} ${new URL(WW,location.href).pathname}`, null, null, null, (0, bi.d)(lW))
+                 throw new AC.e(QC.status, `${QC.status} ${new URL(CC,location.href).pathname}`, null, null, null, (0, QD.c)(QC))
```

#### 1407. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24060` → after: `L25040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L25040) · [Before (L24060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L24060)

```diff
-             if (xW instanceof PW.c) throw xW;
+             if (kC instanceof AC.e) throw kC;
```

#### 1408. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24078` → after: `L25058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L25058) · [Before (L24078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L24078)

```diff
-         }, , WW => {
+         }, , , , CC => {
```

#### 1409. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24111` → after: `L25091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L25091) · [Before (L24111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L24111)

```diff
-             this.cZ = WW, this.context = iW, this.once = OW || !1
+             this.oc = CC, this.context = DC, this.once = lC || !1
```

#### 1410. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24117-L24118` → after: `L25097-L25098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25097-L25098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L25097-L25098) · [Before (L24117-L24118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L24117-L24118)

```diff
-               cW = OW ? OW + iW : iW;
-             return WW._events[cW] ? WW._events[cW].cZ ? WW._events[cW] = [WW._events[cW], LW] : WW._events[cW].push(LW) : (WW._events[cW] = LW, WW._eventsCount++), WW
+               LC = lC ? lC + DC : DC;
+             return CC._events[LC] ? CC._events[LC].oc ? CC._events[LC] = [CC._events[LC], KC] : CC._events[LC].push(KC) : (CC._events[LC] = KC, CC._eventsCount++), CC
```

#### 1411. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24122` → after: `L25102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L25102) · [Before (L24122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L24122)

```diff
-             0 === --WW._eventsCount ? WW._events = new mW : delete WW._events[iW]
+             0 === --CC._eventsCount ? CC._events = new oC : delete CC._events[DC]
```

#### 1412. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24134` → after: `L25114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L25114) · [Before (L24134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L24134)

```diff
-             var iW = OW ? OW + WW : WW,
+             var DC = lC ? lC + CC : CC,
```

#### 1413. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24137-L24138` → after: `L25117-L25118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25117-L25118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L25117-L25118) · [Before (L24137-L24138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L24137-L24138)

```diff
-             if (mW.cZ) return [mW.cZ];
-             for (var EW = 0, NW = mW.length, PW = new Array(NW); EW < NW; EW++) PW[EW] = mW[EW].cZ;
+             if (oC.oc) return [oC.oc];
+             for (var aC = 0, PC = oC.length, AC = new Array(PC); aC < PC; aC++) AC[aC] = oC[aC].oc;
```

#### 1414. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24141` → after: `L25121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L25121) · [Before (L24141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L24141)

```diff
-             var iW = OW ? OW + WW : WW,
+             var DC = lC ? lC + CC : CC,
```

#### 1415. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24143` → after: `L25123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L25123) · [Before (L24143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L24143)

```diff
-             return mW ? mW.cZ ? 1 : mW.length : 0
+             return oC ? oC.oc ? 1 : oC.length : 0
```

#### 1416. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24145` → after: `L25125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L25125) · [Before (L24145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L24145)

```diff
-             var LW = OW ? OW + WW : WW;
+             var KC = lC ? lC + CC : CC;
```

#### 1417. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24149-L24150` → after: `L25129-L25130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25129-L25130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L25129-L25130) · [Before (L24149-L24150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L24149-L24150)

```diff
-             if (tW.cZ) {
-               switch (tW.once && this.removeListener(WW, tW.cZ, void 0, !0), ZW) {
+             if (bC.oc) {
+               switch (bC.once && this.removeListener(CC, bC.oc, void 0, !0), cC) {
```

#### 1418. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24152` → after: `L25132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L25132) · [Before (L24152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L24152)

```diff
-                   return tW.cZ.call(tW.context), !0;
+                   return bC.oc.call(bC.context), !0;
```

#### 1419. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24154` → after: `L25134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L25134) · [Before (L24154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L24154)

```diff
-                   return tW.cZ.call(tW.context, iW), !0;
+                   return bC.oc.call(bC.context, DC), !0;
```

#### 1420. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24156` → after: `L25136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L25136) · [Before (L24156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L24156)

```diff
-                   return tW.cZ.call(tW.context, iW, mW), !0;
+                   return bC.oc.call(bC.context, DC, oC), !0;
```

#### 1421. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24158` → after: `L25138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L25138) · [Before (L24158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L24158)

```diff
-                   return tW.cZ.call(tW.context, iW, mW, EW), !0;
+                   return bC.oc.call(bC.context, DC, oC, aC), !0;
```

#### 1422. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24160` → after: `L25140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L25140) · [Before (L24160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L24160)

```diff
-                   return tW.cZ.call(tW.context, iW, mW, EW, NW), !0;
+                   return bC.oc.call(bC.context, DC, oC, aC, PC), !0;
```

#### 1423. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24162` → after: `L25142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L25142) · [Before (L24162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L24162)

```diff
-                   return tW.cZ.call(tW.context, iW, mW, EW, NW, PW), !0
+                   return bC.oc.call(bC.context, DC, oC, aC, PC, AC), !0
```

#### 1424. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24165` → after: `L25145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L25145) · [Before (L24165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L24165)

```diff
-               tW.cZ.apply(tW.context, cW)
+               bC.oc.apply(bC.context, LC)
```

#### 1425. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24168` → after: `L25148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L25148) · [Before (L24168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L24168)

```diff
-               for (wW = 0; wW < lW; wW++) switch (tW[wW].once && this.removeListener(WW, tW[wW].cZ, void 0, !0), ZW) {
+               for (vC = 0; vC < kC; vC++) switch (bC[vC].once && this.removeListener(CC, bC[vC].oc, void 0, !0), cC) {
```

#### 1426. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24170` → after: `L25150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L25150) · [Before (L24170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L24170)

```diff
-                   tW[wW].cZ.call(tW[wW].context);
+                   bC[vC].oc.call(bC[vC].context);
```

#### 1427. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24173` → after: `L25153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L25153) · [Before (L24173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L24173)

```diff
-                   tW[wW].cZ.call(tW[wW].context, iW);
+                   bC[vC].oc.call(bC[vC].context, DC);
```

#### 1428. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24176` → after: `L25156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L25156) · [Before (L24176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L24176)

```diff
-                   tW[wW].cZ.call(tW[wW].context, iW, mW);
+                   bC[vC].oc.call(bC[vC].context, DC, oC);
```

#### 1429. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24179` → after: `L25159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L25159) · [Before (L24179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L24179)

```diff
-                   tW[wW].cZ.call(tW[wW].context, iW, mW, EW);
+                   bC[vC].oc.call(bC[vC].context, DC, oC, aC);
```

#### 1430. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24184` → after: `L25164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L25164) · [Before (L24184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L24184)

```diff
-                   tW[wW].cZ.apply(tW[wW].context, cW)
+                   bC[vC].oc.apply(bC[vC].context, LC)
```

#### 1431. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24193` → after: `L25173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L25173) · [Before (L24193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L24193)

```diff
-             var NW = OW ? OW + WW : WW;
+             var PC = lC ? lC + CC : CC;
```

#### 1432. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24197` → after: `L25177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L25177) · [Before (L24197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L24197)

```diff
-             if (LW.cZ) LW.cZ !== iW || EW && !LW.once || mW && LW.context !== mW || PW(this, NW);
+             if (KC.oc) KC.oc !== DC || aC && !KC.once || oC && KC.context !== oC || AC(this, PC);
```

#### 1433. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24199-L24200` → after: `L25179-L25180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25179-L25180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L25179-L25180) · [Before (L24199-L24200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L24199-L24200)

```diff
-               for (var cW = 0, wW = [], tW = LW.length; cW < tW; cW++)(LW[cW].cZ !== iW || EW && !LW[cW].once || mW && LW[cW].context !== mW) && wW.push(LW[cW]);
-               wW.length ? this._events[NW] = 1 === wW.length ? wW[0] : wW : PW(this, NW)
+               for (var LC = 0, vC = [], bC = KC.length; LC < bC; LC++)(KC[LC].oc !== DC || aC && !KC[LC].once || oC && KC[LC].context !== oC) && vC.push(KC[LC]);
+               vC.length ? this._events[PC] = 1 === vC.length ? vC[0] : vC : AC(this, PC)
```

#### 1434. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24203` → after: `L25183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L25183) · [Before (L24203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L24203)

```diff
-           }, LW.prototype.IU = function(WW) {
+           }, KC.prototype.Gy = function(CC) {
```

#### 1435. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24205` → after: `L25185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L25185) · [Before (L24205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L24205)

```diff
-             return WW ? (iW = OW ? OW + WW : WW, this._events[iW] && PW(this, iW)) : (this._events = new mW, this._eventsCount = 0), this
+             return CC ? (DC = lC ? lC + CC : CC, this._events[DC] && AC(this, DC)) : (this._events = new oC, this._eventsCount = 0), this
```

#### 1436. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24207-L24208` → after: `L25187-L25188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25187-L25188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L25187-L25188) · [Before (L24207-L24208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L24207-L24208)

```diff
-         }, , , , , , (WW, iW, OW) => {
-           const mW = OW(1132),
+         }, , , (CC, DC, lC) => {
+           const oC = lC(1260),
```

#### 1437. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24228` → after: `L25208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L25208) · [Before (L24228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L24228)

```diff
-                 if (!(wW instanceof Error)) return void PW(new TypeError(`Non-error was thrown: "${wW}". You should only throw errors.`));
+                 if (!(vC instanceof Error)) return void AC(new TypeError(`Non-error was thrown: "${vC}". You should only throw errors.`));
```

#### 1438. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24248-L24251` → after: `L25228-L25231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25228-L25231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L25228-L25231) · [Before (L24248-L24251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L24248-L24251)

```diff
-         }, , , , , , (WW, iW, OW) => {
-           WW.exports = OW(1140)
-         }, , , , , , , , (WW, iW, OW) => {
-           var mW = OW(1143);
+         }, , , , , , , , , (CC, DC, lC) => {
+           CC.exports = lC(1263)
+         }, , , (CC, DC, lC) => {
+           var oC = lC(1271);
```

#### 1439. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24296` → after: `L25276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L25276) · [Before (L24296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L24296)

```diff
-         }, , , WW => {
+         }, , , , , , , , CC => {
```

#### 1440. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24346` → after: `L25326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L25326) · [Before (L24346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L24346)

```diff
-         }, , , , , , (WW, iW, OW) => {
+         }, , , , , , , (CC, DC, lC) => {
```

#### 1441. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24350` → after: `L25330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L25330) · [Before (L24350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L24350)

```diff
-           var mW = OW(39);
+           var oC = lC(46);
```

#### 1442. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24363` → after: `L25343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L25343) · [Before (L24363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L24363)

```diff
-                 PW - LW >= 1e3 && (LW = PW, cW = 0), (cW < 2 || 32 * (NW === OW.length && (iW(OW), NW = 0), OW[NW++] / 2 ** 32) * (cW / 2) ** 2 < 1) && ((0, mW.m)() && (EW = "2 "), cW += WW() - PW)
+                 AC - KC >= 1e3 && (KC = AC, LC = 0), (LC < 2 || 32 * (PC === lC.length && (DC(lC), PC = 0), lC[PC++] / 2 ** 32) * (LC / 2) ** 2 < 1) && ((0, oC.o)() && (aC = "2 "), LC += CC() - AC)
```

#### 1443. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24368` → after: `L25348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L25348) · [Before (L24368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L24368)

```diff
-         }, , , , , , , (WW, iW, OW) => {
+         }, , , , , (CC, DC, lC) => {
```

#### 1444. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24372-L24373` → after: `L25352-L25353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25352-L25353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L25352-L25353) · [Before (L24372-L24373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L24372-L24373)

```diff
-           var mW = OW(100),
-             EW = OW(1162);
+           var oC = lC(125),
+             aC = lC(1290);
```

#### 1445. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24395` → after: `L25375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L25375) · [Before (L24395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L24395)

```diff
-                   of WW.reverse()) OW.insertBefore(iW, null !== mW && mW.parentNode === OW ? mW : null);
+                   of CC.reverse()) lC.insertBefore(DC, null !== oC && oC.parentNode === lC ? oC : null);
```

#### 1446. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24406` → after: `L25386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L25386) · [Before (L24406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L24406)

```diff
-             const OW = null !== (WW = (new Error).stack) && void 0 !== WW ? WW : "";
+             const lC = null !== (CC = (new Error).stack) && void 0 !== CC ? CC : "";
```

#### 1447. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24482` → after: `L25462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L25462) · [Before (L24482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L24482)

```diff
-                   }), 0)))), jW.call(this, WW, null !== (EW = NW) && void 0 !== EW ? EW : iW, OW)
+                   }), 0)))), yC.call(this, CC, null !== (aC = PC) && void 0 !== aC ? aC : DC, lC)
```

#### 1448. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24487` → after: `L25467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L25467) · [Before (L24487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L24487)

```diff
-                   }(WW, iW)) && void 0 !== mW ? mW : iW, OW)
+                   }(CC, DC)) && void 0 !== oC ? oC : DC, lC)
```

#### 1449. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24558` → after: `L25538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L25538) · [Before (L24558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L24558)

```diff
-                 window.onRecaptchaLoaded = WW, (0, EW.d)(`https://www.recaptcha.net/recaptcha/api.js?onload=onRecaptchaLoaded&render=${tW}`, {}, !1).catch((WW => {
+                 window.onRecaptchaLoaded = CC, (0, aC.b)(`https://www.recaptcha.net/recaptcha/api.js?onload=onRecaptchaLoaded&render=${bC}`, {}, !1).catch((CC => {
```

#### 1450. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24571` → after: `L25551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L25551) · [Before (L24571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L24571)

```diff
-                 EW(new Error(`Recaptcha didn't ${OW} within ${iW} ms`))
+                 aC(new Error(`Recaptcha didn't ${lC} within ${DC} ms`))
```

#### 1451. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24596` → after: `L25576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L25576) · [Before (L24596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L24596)

```diff
-             jW = mW.featureFlags.useRecaptcha ? bW : {
+             yC = oC.featureFlags.useRecaptcha ? rC : {
```

#### 1452. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24601` → after: `L25581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L25581) · [Before (L24601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L24601)

```diff
-         }, , , , , , (WW, iW, OW) => {
+         }, , , , , , , (CC, DC, lC) => {
```

#### 1453. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24603` → after: `L25583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L25583) · [Before (L24603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L24603)

```diff
-             d: () => NW
+             b: () => PC
```

#### 1454. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24605-L24606` → after: `L25585-L25586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25585-L25586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L25585-L25586) · [Before (L24605-L24606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L24605-L24606)

```diff
-           var mW = OW(27),
-             EW = OW(25);
+           var oC = lC(29),
+             aC = lC(22);
```

#### 1455. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24615` → after: `L25595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L25595) · [Before (L24615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L24615)

```diff
-                   PW(new Error(`Failed to load script ${WW}`, {
+                   AC(new Error(`Failed to load script ${CC}`, {
```

#### 1456. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24622` → after: `L25602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L25602) · [Before (L24622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L24622)

```diff
-               !OW || EW.d.get("requiredLibrariesLoaded") ? LW() : mW.l.subscribe("requiredLibrariesLoaded", (() => {
+               !lC || aC.e.get("requiredLibrariesLoaded") ? KC() : oC.h.subscribe("requiredLibrariesLoaded", (() => {
```

#### 1457. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24627` → after: `L25607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L25607) · [Before (L24627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L24627)

```diff
-         }, , , , , (WW, iW, OW) => {
+         }, , , , , , , , (CC, DC, lC) => {
```

#### 1458. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24629` → after: `L25609-L25661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25609-L25661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L25609-L25661) · [Before (L24629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L24629)

```diff
-             d: () => uW,
+             e: () => hC,
+             g: () => LC,
+             k: () => KC,
+             o: () => rC,
+             q: () => QC,
+             u: () => cC
+           });
+           var oC = lC(1301),
+             aC = lC(46),
+             PC = lC(125);
+           const AC = 2376e5;
+ 
+           function KC(CC, DC) {
+             return DC < CC || DC - CC > AC
+           }
+ 
+ ... (37 more added lines; see GitHub link above)
```

#### 1459. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24633-L24643` → after: `L25692-L25747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25692-L25747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L25692-L25747) · [Before (L24633-L24643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L24633-L24643)

```diff
-           var mW = OW(62),
-             EW = OW(100),
-             NW = OW(1172),
-             PW = OW(1335),
-             LW = OW(1267),
-             cW = OW(1294),
-             wW = OW(1162),
-             tW = OW(1303),
-             ZW = OW(1325),
-             xW = OW(1327),
-             lW = OW(1283);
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
+ ... (40 more added lines; see GitHub link above)
```

#### 1460. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24647` → after: `L25751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L25751) · [Before (L24647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L24647)

```diff
-               this.resolveInternal = WW, this.rejectInternal = iW, this.cData = OW, this.trigger = mW, this.settled = !1, this.onFulfilled = void 0, this.onFulfilledPromise = new Promise((WW => {
+               this.resolveInternal = CC, this.rejectInternal = DC, this.cData = lC, this.trigger = oC, this.settled = !1, this.outcome = "stopped", this.onFulfilled = void 0, this.onFulfilledPromise = new Promise((CC => {
```

#### 1461. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24652` → after: `L25756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L25756) · [Before (L24652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L24652)

```diff
-               this.settled = !0, this.resolveInternal(WW), this.onFulfilled()
+               this.outcome = this.settled ? this.outcome : "passed", this.settled = !0, this.resolveInternal(CC), this.onFulfilled()
```

#### 1462. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24655` → after: `L25759-L25760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25759-L25760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L25759-L25760) · [Before (L24655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L24655)

```diff
-               this.settled = !0, this.rejectInternal(WW), this.onFulfilled()
+               let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "failed";
+               this.outcome = this.settled ? this.outcome : DC, this.settled = !0, this.rejectInternal(CC), this.onFulfilled()
```

#### 1463. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24658` → after: `L25763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L25763) · [Before (L24658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L24658)

```diff
-           const jW = new PW.d;
+           const SC = new AC.c;
```

#### 1464. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24664` → after: `L25778-L25779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25778-L25779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L25778-L25779) · [Before (L24664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L24664)

```diff
-               turnstileLoadedPromise: Promise.resolve(),
+               turnstileReadyPromise: Promise.resolve(),
+               whenTurnstileLoaded: async () => {},
```

#### 1465. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24668-L24703` → after: `L25783-L25848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25783-L25848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L25783-L25848) · [Before (L24668-L24703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L24668-L24703)

```diff
-             SW = EW.featureFlags.useTurnstile ? {
-               turnstileLoadedPromise: new Promise(((WW, iW) => {
-                 window.onTurnstileLoaded = () => {
-                   WW()
-                 }, async function() {
-                   for (let iW = 1;; iW++) try {
-                     return void await (0, wW.d)("https://challenges.cloudflare.com/turnstile/v0/api.js?onload=onTurnstileLoaded", {}, !1)
-                   } catch (WW) {
-                     if (3 === iW) throw WW;
-                     await new Promise((WW => {
-                       setTimeout(WW, 1e3 * iW)
-                     }))
-                   }
-                 }().catch((WW => {
-                   console.error(WW), (0, tW.ub)(WW), iW(WW)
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

#### 1466. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24705-L24706` → after: `L25850-L25852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25850-L25852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L25850-L25852) · [Before (L24705-L24706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L24705-L24706)

```diff
-             } : KW,
-             YW = "turnstile-widget-popup";
+             }() : MC,
+             eC = "turnstile-widget-popup",
+             qC = "turnstile-widget";
```

#### 1467. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24712-L24728` → after: `L25858-L25879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25858-L25879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L25858-L25879) · [Before (L24712-L24728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L24712-L24728)

```diff
-             UW ? arguments.length > 0 && void 0 !== arguments[0] && arguments[0] && "shown" === yW ? iW = "silent" : "shown" !== yW && (iW = WW ? MW ? "shown" : "silent" : yW) : iW = "hidden", (0, xW.e)(WW && sW > 0), iW !== yW && function(WW) {
-               console.log("Setting turnstile widget popup state to", WW), yW = WW;
-               const iW = document.getElementById(YW);
-               if (iW) {
-                 const OW = function(WW) {
-                   const iW = "silent" === WW;
-                   return {
-                     display: "hidden" === WW ? "none" : "block",
-                     opacity: iW ? "0" : "",
-                     pointerEvents: iW ? "none" : ""
-                   }
-                 }(WW);
-                 for (const WW in OW) iW.style[WW] = OW[WW];
-                 "silent" === WW ? iW.setAttribute("inert", "") : iW.removeAttribute("inert"), "shown" === WW && (0, ZW.d)()
-               } else console.error(new Error("Turnstile widget popup not found"));
-               "shown" === WW ? (0, cW.y)(AW) : (0, cW.v)(AW)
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

#### 1468. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24746` → after: `L25897-L25898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25897-L25898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L25897-L25898) · [Before (L24746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L24746)

```diff
-               } = (0, NW.B)(), iW = "turnstile-widget", OW = async () => {
+               } = (0, PC.E)(), DC = async () => {
+                 var CC, DC;
```

#### 1469. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24752` → after: `L25904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L25904) · [Before (L24752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L24752)

```diff
-                     sitekey: "0x4AAAAAAAa4cz8QxEw-M2SE",
+                     sitekey: null !== (CC = null === (DC = (0, yC.c)()) || void 0 === DC ? void 0 : DC.siteKey) && void 0 !== CC ? CC : KC.h,
```

#### 1470. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24762` → after: `L25917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L25917) · [Before (L24762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L24762)

```diff
-                       (0, ZW.c)(), OW === hW && (MW = !0, TW())
+                       (0, hC.d)(), oC === OC && (UC = !0, FC())
```

#### 1471. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24765` → after: `L25920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L25920) · [Before (L24765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L24765)

```diff
-                       (0, ZW.i)(iW), WW.reject(new Error(`Turnstile Error: ${iW}`))
+                       (0, hC.q)(CC), lC.reject(new Error(`Turnstile Error: ${CC}`))
```

#### 1472. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24769` → after: `L25955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L25955) · [Before (L24769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L24769)

```diff
-                   JW = window.turnstile.render(`#${iW}`, mW), (0, ZW.l)(WW.trigger)
+                   JC = window.turnstile.render(`#${qC}`, aC), (0, hC.s)(lC.trigger)
```

#### 1473. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24771` → after: `L25957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L25957) · [Before (L24771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L24771)

```diff
-                   (0, tW.ub)(EW), WW.reject(EW instanceof Error ? EW : new Error(String(EW)))
+                   (0, cC.sr)(AC), lC.reject(AC instanceof Error ? AC : new Error(String(AC)))
```

#### 1474. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24773` → after: `L25959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L25959) · [Before (L24773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L24773)

```diff
-                 await WW.onFulfilledPromise,
+                 await lC.onFulfilledPromise, PC(lC.trigger, lC.outcome),
```

#### 1475. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24781-L24782` → after: `L25967-L25968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25967-L25968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L25967-L25968) · [Before (L24781-L24782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L24781-L24782)

```diff
-                 SW.turnstileLoadedPromise.then((async () => {
-                   for (;;) await OW(), jW.sZ() && (UW = !1, TW())
+                 IC.turnstileReadyPromise.then((async () => {
+                   for (;;) await DC(), SC.yc() && (BC = !1, FC())
```

#### 1476. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24790` → after: `L25976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L25976) · [Before (L24790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L24790)

```diff
-                 children: (0, lW.jsxs)(LW.d, {
+                 children: (0, wC.jsxs)(LC.b, {
```

#### 1477. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24807` → after: `L25993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L25993) · [Before (L24807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L24807)

```diff
-         }, , , , , (WW, iW, OW) => {
+         }, , , , , , , , (CC, DC, lC) => {
```

#### 1478. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24815-L24817` → after: `L25999-L26002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25999-L26002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L25999-L26002) · [Before (L24815-L24817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L24815-L24817)

```diff
-             o: () => AW.j,
-             y: () => jW,
-             p: () => yW,
+             n: () => iC,
+             o: () => EC,
+             s: () => QC.i,
+             B: () => yC,
```

#### 1479. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24819-L24820` → after: `L26004-L26006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26004-L26006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L26004-L26006) · [Before (L24819-L24820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L24819-L24820)

```diff
-             u: () => kW,
-             B: () => DW
+             w: () => wC,
+             A: () => XC,
+             E: () => qC
```

#### 1480. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24822-L24825` → after: `L26008-L26011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26008-L26011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L26008-L26011) · [Before (L24822-L24825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L24822-L24825)

```diff
-           var mW = OW(62),
-             EW = OW(80);
-           const NW = JSON.parse('{"general":{"autoPickupInventoryFull":"Inventory full!","submit":"Submit","chooseFolder":"Choose Folder","chooseZip":"Choose .zip","resume":"Resume","create":"Create","play":"Play","copy":"Copy","copied":"Copied","playerJoined":"{{name}} joined"," … [truncated]
-           var PW = OW(1181);
+           var oC = lC(81),
+             aC = lC(100);
+           const PC = JSON.parse('{"general":{"autoPickupInventoryFull":"Inventory full!","submit":"Submit","chooseFolder":"Choose Folder","chooseZip":"Choose .zip","resume":"Resume","create":"Create","play":"Play","copy":"Copy","copied":"Copied","playerJoined":"{{name}} joined"," … [truncated]
+           var AC = lC(1319);
```

#### 1481. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24828-L24833` → after: `L26014-L26019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26014-L26019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L26014-L26019) · [Before (L24828-L24833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L24828-L24833)

```diff
-           var wW = OW(1185),
-             tW = OW(1244),
-             ZW = OW(643),
-             xW = OW(327),
-             lW = OW(344),
-             AW = OW(1255);
+           var vC = lC(1321),
+             bC = lC(1386),
+             cC = lC(702),
+             hC = lC(368),
+             kC = lC(382),
+             QC = lC(1396);
```

#### 1482. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24835` → after: `L26021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L26021) · [Before (L24835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L24835)

```diff
-             [tW.b.ARABIC]: {
+             [bC.d.ARABIC]: {
```

#### 1483. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24837` → after: `L26023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L26023) · [Before (L24837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L24837)

```diff
-               translationsUrl: `${wW.clientSideServerUrls.staticUrl}/translations/ar.json`
+               translationsUrl: `${vC.clientSideServerUrls.staticUrl}/translations/ar.json`
```

#### 1484. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24839` → after: `L26025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L26025) · [Before (L24839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L24839)

```diff
-             [tW.b.GERMAN]: {
+             [bC.d.GERMAN]: {
```

#### 1485. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24841` → after: `L26027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L26027) · [Before (L24841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L24841)

```diff
-               translationsUrl: `${wW.clientSideServerUrls.staticUrl}/translations/de.json`
+               translationsUrl: `${vC.clientSideServerUrls.staticUrl}/translations/de.json`
```

#### 1486. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24843` → after: `L26029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L26029) · [Before (L24843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L24843)

```diff
-             [tW.b.ENGLISH]: {
+             [bC.d.ENGLISH]: {
```

#### 1487. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24850` → after: `L26036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L26036) · [Before (L24850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L24850)

```diff
-             [tW.b.SPANISH]: {
+             [bC.d.SPANISH]: {
```

#### 1488. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24852` → after: `L26038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L26038) · [Before (L24852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L24852)

```diff
-               translationsUrl: `${wW.clientSideServerUrls.staticUrl}/translations/es.json`
+               translationsUrl: `${vC.clientSideServerUrls.staticUrl}/translations/es.json`
```

#### 1489. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24854` → after: `L26040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L26040) · [Before (L24854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L24854)

```diff
-             [tW.b.FRENCH]: {
+             [bC.d.FRENCH]: {
```

#### 1490. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24856` → after: `L26042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L26042) · [Before (L24856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L24856)

```diff
-               translationsUrl: `${wW.clientSideServerUrls.staticUrl}/translations/fr.json`
+               translationsUrl: `${vC.clientSideServerUrls.staticUrl}/translations/fr.json`
```

#### 1491. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24858` → after: `L26044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L26044) · [Before (L24858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L24858)

```diff
-             [tW.b.HINDI]: {
+             [bC.d.HINDI]: {
```

#### 1492. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24860` → after: `L26046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L26046) · [Before (L24860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L24860)

```diff
-               translationsUrl: `${wW.clientSideServerUrls.staticUrl}/translations/hi.json`
+               translationsUrl: `${vC.clientSideServerUrls.staticUrl}/translations/hi.json`
```

#### 1493. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24862` → after: `L26048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L26048) · [Before (L24862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L24862)

```diff
-             [tW.b.INDONESIAN]: {
+             [bC.d.INDONESIAN]: {
```

#### 1494. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24864` → after: `L26050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L26050) · [Before (L24864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L24864)

```diff
-               translationsUrl: `${wW.clientSideServerUrls.staticUrl}/translations/id.json`
+               translationsUrl: `${vC.clientSideServerUrls.staticUrl}/translations/id.json`
```

#### 1495. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24866` → after: `L26052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L26052) · [Before (L24866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L24866)

```diff
-             [tW.b.ITALIAN]: {
+             [bC.d.ITALIAN]: {
```

#### 1496. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24868` → after: `L26054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L26054) · [Before (L24868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L24868)

```diff
-               translationsUrl: `${wW.clientSideServerUrls.staticUrl}/translations/it.json`
+               translationsUrl: `${vC.clientSideServerUrls.staticUrl}/translations/it.json`
```

#### 1497. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24870` → after: `L26056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L26056) · [Before (L24870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L24870)

```diff
-             [tW.b.JAPANESE]: {
+             [bC.d.JAPANESE]: {
```

#### 1498. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24872` → after: `L26058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L26058) · [Before (L24872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L24872)

```diff
-               translationsUrl: `${wW.clientSideServerUrls.staticUrl}/translations/ja.json`
+               translationsUrl: `${vC.clientSideServerUrls.staticUrl}/translations/ja.json`
```

#### 1499. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24874` → after: `L26060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L26060) · [Before (L24874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L24874)

```diff
-             [tW.b.DUTCH]: {
+             [bC.d.DUTCH]: {
```

#### 1500. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24876` → after: `L26062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L26062) · [Before (L24876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L24876)

```diff
-               translationsUrl: `${wW.clientSideServerUrls.staticUrl}/translations/nl.json`
+               translationsUrl: `${vC.clientSideServerUrls.staticUrl}/translations/nl.json`
```

#### 1501. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24878` → after: `L26064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L26064) · [Before (L24878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L24878)

```diff
-             [tW.b.PORTUGUESE]: {
+             [bC.d.PORTUGUESE]: {
```

#### 1502. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24880` → after: `L26066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L26066) · [Before (L24880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L24880)

```diff
-               translationsUrl: `${wW.clientSideServerUrls.staticUrl}/translations/pt.json`
+               translationsUrl: `${vC.clientSideServerUrls.staticUrl}/translations/pt.json`
```

#### 1503. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24882` → after: `L26068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L26068) · [Before (L24882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L24882)

```diff
-             [tW.b.PORTUGUESE_BRAZILIAN]: {
+             [bC.d.PORTUGUESE_BRAZILIAN]: {
```

#### 1504. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24884` → after: `L26070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L26070) · [Before (L24884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L24884)

```diff
-               translationsUrl: `${wW.clientSideServerUrls.staticUrl}/translations/pt-br.json`
+               translationsUrl: `${vC.clientSideServerUrls.staticUrl}/translations/pt-br.json`
```

#### 1505. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24886` → after: `L26072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L26072) · [Before (L24886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L24886)

```diff
-             [tW.b.RUSSIAN]: {
+             [bC.d.RUSSIAN]: {
```

#### 1506. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24888` → after: `L26074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L26074) · [Before (L24888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L24888)

```diff
-               translationsUrl: `${wW.clientSideServerUrls.staticUrl}/translations/ru.json`
+               translationsUrl: `${vC.clientSideServerUrls.staticUrl}/translations/ru.json`
```

#### 1507. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24890` → after: `L26076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L26076) · [Before (L24890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L24890)

```diff
-             [tW.b.TAMIL]: {
+             [bC.d.TAMIL]: {
```

#### 1508. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24892` → after: `L26078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L26078) · [Before (L24892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L24892)

```diff
-               translationsUrl: `${wW.clientSideServerUrls.staticUrl}/translations/ta.json`
+               translationsUrl: `${vC.clientSideServerUrls.staticUrl}/translations/ta.json`
```

#### 1509. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24894` → after: `L26080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L26080) · [Before (L24894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L24894)

```diff
-             [tW.b.TURKISH]: {
+             [bC.d.TURKISH]: {
```

#### 1510. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24896` → after: `L26082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L26082) · [Before (L24896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L24896)

```diff
-               translationsUrl: `${wW.clientSideServerUrls.staticUrl}/translations/tr.json`
+               translationsUrl: `${vC.clientSideServerUrls.staticUrl}/translations/tr.json`
```

#### 1511. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24898` → after: `L26084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L26084) · [Before (L24898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L24898)

```diff
-             [tW.b.VIETNAMESE]: {
+             [bC.d.VIETNAMESE]: {
```

#### 1512. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24900` → after: `L26086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L26086) · [Before (L24900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L24900)

```diff
-               translationsUrl: `${wW.clientSideServerUrls.staticUrl}/translations/vi.json`
+               translationsUrl: `${vC.clientSideServerUrls.staticUrl}/translations/vi.json`
```

#### 1513. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24902` → after: `L26088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L26088) · [Before (L24902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L24902)

```diff
-             [tW.b.CHINESE_SIMPLIFIED]: {
+             [bC.d.CHINESE_SIMPLIFIED]: {
```

#### 1514. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24904` → after: `L26090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L26090) · [Before (L24904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L24904)

```diff
-               translationsUrl: `${wW.clientSideServerUrls.staticUrl}/translations/zh-Hans.json`
+               translationsUrl: `${vC.clientSideServerUrls.staticUrl}/translations/zh-Hans.json`
```

#### 1515. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24906` → after: `L26092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L26092) · [Before (L24906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L24906)

```diff
-             [tW.b.CHINESE_TRADITIONAL]: {
+             [bC.d.CHINESE_TRADITIONAL]: {
```

#### 1516. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24908` → after: `L26094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L26094) · [Before (L24908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L24908)

```diff
-               translationsUrl: `${wW.clientSideServerUrls.staticUrl}/translations/zh-Hant.json`
+               translationsUrl: `${vC.clientSideServerUrls.staticUrl}/translations/zh-Hant.json`
```

#### 1517. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24910` → after: `L26096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L26096) · [Before (L24910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L24910)

```diff
-             [tW.b.POLISH]: {
+             [bC.d.POLISH]: {
```

#### 1518. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24912` → after: `L26098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L26098) · [Before (L24912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L24912)

```diff
-               translationsUrl: `${wW.clientSideServerUrls.staticUrl}/translations/pl.json`
+               translationsUrl: `${vC.clientSideServerUrls.staticUrl}/translations/pl.json`
```

#### 1519. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24914` → after: `L26100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L26100) · [Before (L24914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L24914)

```diff
-             [tW.b.UKRAINIAN]: {
+             [bC.d.UKRAINIAN]: {
```

#### 1520. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24916` → after: `L26102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L26102) · [Before (L24916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L24916)

```diff
-               translationsUrl: `${wW.clientSideServerUrls.staticUrl}/translations/uk.json`
+               translationsUrl: `${vC.clientSideServerUrls.staticUrl}/translations/uk.json`
```

#### 1521. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24939` → after: `L26125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L26125) · [Before (L24939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L24939)

```diff
-             return sW(WW, iW) ? WW : tW.b.ENGLISH
+             return RC(CC, DC) ? CC : bC.d.ENGLISH
```

#### 1522. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24947` → after: `L26133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L26133) · [Before (L24947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L24947)

```diff
-             Object.assign(bW[tW.b.ENGLISH].translations, WW)
+             Object.assign(rC[bC.d.ENGLISH].translations, CC)
```

#### 1523. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24963-L24964` → after: `L26149-L26150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26149-L26150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L26149-L26150) · [Before (L24963-L24964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L24963-L24964)

```diff
-             const OW = WW.map((WW => "string" === typeof WW ? WW : `[[${WW.icon}]]`)).join("");
-             return iW ? OW : (0, xW.vb)(OW)
+             const lC = CC.map((CC => "string" === typeof CC ? CC : `[[${CC.icon}]]`)).join("");
+             return DC ? lC : (0, hC.sb)(lC)
```

#### 1524. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24986` → after: `L26172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L26172) · [Before (L24986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L24986)

```diff
-                 const EW = bW[tW.b.ENGLISH];
+                 const aC = rC[bC.d.ENGLISH];
```

#### 1525. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24999` → after: `L26185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L26185) · [Before (L24999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L24999)

```diff
-             if (!PW) return console.error(`Missing translation key: ${iW}`), [iW];
+             if (!AC) return console.error(`Missing translation key: ${DC}`), [DC];
```

#### 1526. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25003-L25004` → after: `L26189-L26190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26189-L26190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L26189-L26190) · [Before (L25003-L25004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L25003-L25004)

```diff
-               ZW = OW => (0, lW.eb)(MW(WW, iW), Number(OW));
-             return (0, xW.kc)(NW).map((WW => "string" === typeof WW ? (WW => {
+               cC = lC => (0, kC.fb)(EC(CC, DC), Number(lC));
+             return (0, hC.fc)(PC).map((CC => "string" === typeof CC ? (CC => {
```

#### 1527. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25009` → after: `L26195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L26195) · [Before (L25009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L25009)

```diff
-                   PW = String(null !== (NW = null === OW || void 0 === OW ? void 0 : OW[WW]) && void 0 !== NW ? NW : ""),
+                   AC = String(null !== (PC = null === lC || void 0 === lC ? void 0 : lC[CC]) && void 0 !== PC ? PC : ""),
```

#### 1528. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25011` → after: `L26197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L26197) · [Before (L25011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L25011)

```diff
-                 let tW, xW = null === LW ? PW : ZW(LW[1]);
+                 let bC, hC = null === KC ? AC : cC(KC[1]);
```

#### 1529. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25017` → after: `L26203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L26203) · [Before (L25017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L25017)

```diff
-                   xW = xW.replace(`$t(${WW})`, iW)
+                   hC = hC.replace(`$t(${CC})`, DC)
```

#### 1530. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25019` → after: `L26205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L26205) · [Before (L25019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L25019)

```diff
-                 mW = mW.replace(`{{${WW}}}`, xW)
+                 oC = oC.replace(`{{${CC}}}`, hC)
```

#### 1531. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25027` → after: `L26213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L26213) · [Before (L25027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L25027)

```diff
-             return (0, ZW.K)(WW.translations) && (0, ZW.K)(WW.translationFetchInFlightPromise) ? (WW.translationFetchInFlightPromise = fetch(WW.translationsUrl).then((async iW => iW.ok ? iW.json() : (console.error(`Error fetching translations from ${WW.translationsUrl}`), {}))).c … [truncated]
+             return (0, cC.O)(CC.translations) && (0, cC.O)(CC.translationFetchInFlightPromise) ? (CC.translationFetchInFlightPromise = fetch(CC.translationsUrl).then((async DC => DC.ok ? DC.json() : (console.error(`Error fetching translations from ${CC.translationsUrl}`), {}))).c … [truncated]
```

#### 1532. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25029` → after: `L26215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L26215) · [Before (L25029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L25029)

```diff
-             })), WW.translationFetchInFlightPromise) : null !== (iW = WW.translationFetchInFlightPromise) && void 0 !== iW ? iW : Promise.resolve()
+             })), CC.translationFetchInFlightPromise) : null !== (DC = CC.translationFetchInFlightPromise) && void 0 !== DC ? DC : Promise.resolve()
```

#### 1533. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25045` → after: `L26231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L26231) · [Before (L25045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L25045)

```diff
-             return uW(bW[WW].translations ? WW : tW.b.ENGLISH)
+             return UC(rC[CC].translations ? CC : bC.d.ENGLISH)
```

#### 1534. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25065` → after: `L26251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L26251) · [Before (L25065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L25065)

```diff
-             (0, mW.useEffect)((() => (null === oW && (oW = eW().code, (0, tW.g)(gW), gW(tW.e.get().getCurrentLanguageCode())), dW.add(iW), iW(eW()), () => {
+             (0, oC.useEffect)((() => (null === TC && (TC = MC().code, (0, bC.i)(eC), eC(bC.e.get().getCurrentLanguageCode())), dC.add(DC), DC(MC()), () => {
```

#### 1535. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25074-L25076` → after: `L26260-L26262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26260-L26262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L26260-L26262) · [Before (L25074-L25076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L25074-L25076)

```diff
-         }, , , , , , , , , WW => {
-           WW.exports = JSON.parse('{"savePrompt":{"toastTitle":"Save your progress","toastAction":"Save","popupTitle":"Save your progress","popupBody":"You\'ve played {{minutes}} min. Guest progress is kept only in this browser.","popupBodyNoMinutes":"Guest progress is kept only  … [truncated]
-         }, , , , (WW, iW, OW) => {
+         }, , , , , , , CC => {
+           CC.exports = JSON.parse('{"savePrompt":{"toastTitle":"Save your progress","toastAction":"Save","popupTitle":"Save your progress","popupBody":"You\'ve played {{minutes}} min. Guest progress is kept only in this browser.","popupBodyNoMinutes":"Guest progress is kept only  … [truncated]
+         }, , (CC, DC, lC) => {
```

#### 1536. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25080-L25087` → after: `L26266-L26273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26266-L26273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L26266-L26273) · [Before (L25080-L25087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L25080-L25087)

```diff
-           var mW = OW(1239),
-             EW = OW(195),
-             NW = OW(1201),
-             PW = OW(136),
-             LW = OW(1189),
-             cW = OW(1217),
-             wW = OW(39),
-             tW = OW(1194);
+           var oC = lC(1378),
+             aC = lC(242),
+             PC = lC(1340),
+             AC = lC(157),
+             KC = lC(1323),
+             LC = lC(1355),
+             vC = lC(46),
+             bC = lC(1331);
```

#### 1537. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25094` → after: `L26280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L26280) · [Before (L25094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L25094)

```diff
-               "number" === typeof mW && Number.isInteger(mW) && mW >= 1 && mW <= WW ? this.index = mW : (null !== mW && console.warn(`Stored static server ${String(mW)} is not one of 1-${WW}; picking again`), this.index = 1 + Math.floor(OW() * WW), iW.setItem(ZW, this.index))
+               "number" === typeof oC && Number.isInteger(oC) && oC >= 1 && oC <= CC ? this.index = oC : (null !== oC && console.warn(`Stored static server ${String(oC)} is not one of 1-${CC}; picking again`), this.index = 1 + Math.floor(lC() * CC), DC.setItem(cC, this.index))
```

#### 1538. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25105` → after: `L26291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L26291) · [Before (L25105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L25105)

```diff
-               null !== mW ? console.warn(`Static server ${this.index} failed its check twice (${mW}); static server ${OW} from the next page load`) : this.storage.setItem(ZW, this.index)
+               null !== oC ? console.warn(`Static server ${this.index} failed its check twice (${oC}); static server ${lC} from the next page load`) : this.storage.setItem(cC, this.index)
```

#### 1539. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25109` → after: `L26295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L26295) · [Before (L25109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L25109)

```diff
-             const iW = await (0, tW.q)(`${WW}/version`, {
+             const DC = await (0, bC.o)(`${CC}/version`, {
```

#### 1540. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25112` → after: `L26298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L26298) · [Before (L25112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L25112)

```diff
-             return null === iW ? "no answer" : iW >= 200 && iW < 300 ? null : `HTTP ${iW}`
+             return null === DC ? "no answer" : DC >= 200 && DC < 300 ? null : `HTTP ${DC}`
```

#### 1541. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25114` → after: `L26300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L26300) · [Before (L25114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L25114)

```diff
-           var AW = OW(232);
+           var QC = lC(284);
```

#### 1542. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25117-L25119` → after: `L26303-L26305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26303-L26305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L26303-L26305) · [Before (L25117-L25119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L25117-L25119)

```diff
-               this.indexUrl = LW.d.urls.index, this.staticUrl = (() => {
-                 if ((0, EW.h)()) return "/no-cdn-static";
-                 const WW = new xW((0, EW.e)() ? 1 : 8, wW.i);
+               this.indexUrl = KC.c.urls.index, this.staticUrl = (() => {
+                 if ((0, aC.n)()) return "/no-cdn-static";
+                 const CC = new hC((0, aC.h)() ? 1 : 8, vC.i);
```

#### 1543. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25121-L25122` → after: `L26307-L26308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26307-L26308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L26307-L26308) · [Before (L25121-L25122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L25121-L25122)

```diff
-                 let iW = `https://static${WW.index}.bloxd.io`;
-                 return (0, PW.isDiscordClient)() ? iW = `https://${LW.d.discordDomain}/bloxd-static/${WW.index}` : (0, EW.e)() && (iW = `https://static${WW.index}.preprod.bloxd.io`), (0, AW.d)((() => {
+                 let DC = `https://static${CC.index}.bloxd.io`;
+                 return (0, AC.isDiscordClient)() ? DC = `https://${KC.c.discordDomain}/bloxd-static/${CC.index}` : (0, aC.h)() && (DC = `https://static${CC.index}.preprod.bloxd.io`), (0, QC.e)((() => {
```

#### 1544. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25125` → after: `L26311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L26311) · [Before (L25125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L25125)

```diff
-               })(), this.s3Url = LW.d.urls.s3, this.texturePackUrl = (0, PW.isDiscordClient)() ? `https://${LW.d.discordDomain}/texture-pack` : "https://raw.githubusercontent.com/Bloxdy/texturePacks/main/_json", this.wsUrlPrefix = (0, EW.h)() ? "ws://" : "wss://"
+               })(), this.s3Url = KC.c.urls.s3, this.texturePackUrl = (0, AC.isDiscordClient)() ? `https://${KC.c.discordDomain}/texture-pack` : "https://raw.githubusercontent.com/Bloxdy/texturePacks/main/_json", this.wsUrlPrefix = (0, aC.n)() ? "ws://" : "wss://"
```

#### 1545. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25128` → after: `L26314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L26314) · [Before (L25128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L25128)

```diff
-               return (0, PW.isDiscordClient)() ? `https://${LW.d.discordDomain}/social/${WW}` : (0, NW.H)(WW)
+               return (0, AC.isDiscordClient)() ? `https://${KC.c.discordDomain}/social/${CC}` : (0, PC.M)(CC)
```

#### 1546. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25134-L25135` → after: `L26320-L26321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26320-L26321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L26320-L26321) · [Before (L25134-L25135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L25134-L25135)

```diff
-                   if ((0, EW.h)()) return "game";
-                   const iW = (0, cW.fb)(WW);
+                   if ((0, aC.n)()) return "game";
+                   const DC = (0, LC.T)(CC);
```

#### 1547. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25141` → after: `L26327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L26327) · [Before (L25141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L25141)

```diff
-                   return `game/${mW}/${OW}`
+                   return `game/${oC}/${lC}`
```

#### 1548. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25143-L25146` → after: `L26329-L26332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26329-L26332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L26329-L26332) · [Before (L25143-L25146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L25143-L25146)

```diff
-                 if (null === OW) return console.error("Invalid gameServerUrl for Discord client:", WW), mW.b.error("Badly formatted IP. Please report this error on Discord.");
-                 iW = `wss://${LW.d.discordDomain}/${OW}`
-               } else iW = `${bW.wsUrlPrefix}${WW}`;
-               return mW.b.value(iW)
+                 if (null === lC) return console.error("Invalid gameServerUrl for Discord client:", CC), oC.d.error("Badly formatted IP. Please report this error on Discord.");
+                 DC = `wss://${KC.c.discordDomain}/${lC}`
+               } else DC = `${rC.wsUrlPrefix}${CC}`;
+               return oC.d.value(DC)
```

#### 1549. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25152` → after: `L26338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L26338) · [Before (L25152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L25152)

```diff
-         }, , , , (WW, iW, OW) => {
+         }, , (CC, DC, lC) => {
```

#### 1550. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25154` → after: `L26340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L26340) · [Before (L25154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L25154)

```diff
-             d: () => wW
+             c: () => vC
```

#### 1551. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25156-L25159` → after: `L26342-L26345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26342-L26345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L26342-L26345) · [Before (L25156-L25159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L25156-L25159)

```diff
-           var mW = OW(327),
-             EW = OW(182),
-             NW = OW(190),
-             PW = OW(195);
+           var oC = lC(368),
+             aC = lC(226),
+             PC = lC(231),
+             AC = lC(242);
```

#### 1552. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25161` → after: `L26347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L26347) · [Before (L25161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L25161)

```diff
-           var cW = OW(136);
+           var LC = lC(157);
```

#### 1553. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25164` → after: `L26350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L26350) · [Before (L25164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L25164)

```diff
-               this.MZ = WW, this.clientEnvironment = void 0, this.discordClientID = void 0, this.discordEmojiId = void 0, this.discordDomain = void 0, this.urls = void 0, this.discordRoutePrefix = ".proxy", this.clientEnvironment = this.getClientEnvironment(), this.discordClientI … [truncated]
+               this.Xc = CC, this.clientEnvironment = void 0, this.discordClientID = void 0, this.discordEmojiId = void 0, this.discordDomain = void 0, this.urls = void 0, this.discordRoutePrefix = ".proxy", this.clientEnvironment = this.getClientEnvironment(), this.discordClientI … [truncated]
```

#### 1554. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25173` → after: `L26359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L26359) · [Before (L25173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L25173)

```diff
-               return LW ? mW.c.LOCAL : this.MZ.isPreprod ? mW.c.PREPROD : mW.c.PRODUCTION
+               return KC ? oC.b.LOCAL : this.Xc.isPreprod ? oC.b.PREPROD : oC.b.PRODUCTION
```

#### 1555. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25177` → after: `L26363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L26363) · [Before (L25177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L25177)

```diff
-               return null !== (WW = this.MZ.client) && void 0 !== WW && WW.isDiscord ? `https://${this.discordDomain}/index` : PW.b ? "https://bloxd.io" : (0, PW.h)() ? `http://${NW.b.localDomain}:${PW.g.indexServerPort}` : this.MZ.urls.productionIndexUrl()
+               return null !== (CC = this.Xc.client) && void 0 !== CC && CC.isDiscord ? `https://${this.discordDomain}/index` : AC.e ? "https://bloxd.io" : (0, AC.n)() ? `http://${PC.d.localDomain}:${AC.k.indexServerPort}` : this.Xc.urls.productionIndexUrl()
```

#### 1556. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25181` → after: `L26367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L26367) · [Before (L25181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L25181)

```diff
-               return null !== (iW = this.MZ.client) && void 0 !== iW && iW.isDiscord ? `https://${this.discordDomain}/s3` : LW && NW.b.useLocalDatabase ? `${WW}/local-s3/bloxdhop` : "https://cdn.bloxd.io"
+               return null !== (DC = this.Xc.client) && void 0 !== DC && DC.isDiscord ? `https://${this.discordDomain}/s3` : KC && PC.d.useLocalDatabase ? `${CC}/local-s3/bloxdhop` : "https://cdn.bloxd.io"
```

#### 1557. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25197-L25198` → after: `L26383-L26384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26383-L26384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L26383-L26384) · [Before (L25197-L25198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L25197-L25198)

```diff
-                   console.warn(`The ${WW} environment variable is improperly formatted in production mode. Any Discord integrations will break as a consequence.`)
-                 } else console.warn(`The ${WW} environment variable is missing in production mode. Any Discord integrations will break as a consequence.`);
+                   console.warn(`The ${CC} environment variable is improperly formatted in production mode. Any Discord integrations will break as a consequence.`)
+                 } else console.warn(`The ${CC} environment variable is missing in production mode. Any Discord integrations will break as a consequence.`);
```

#### 1558. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25201` → after: `L26387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L26387) · [Before (L25201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L25201)

```diff
-               return this.MZ.isPreprod ? EW.f.discordPreprodId : EW.f.discordProductionId
+               return this.Xc.isPreprod ? aC.c.discordPreprodId : aC.c.discordProductionId
```

#### 1559. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25207` → after: `L26393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L26393) · [Before (L25207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L25207)

```diff
-             isPreprod: (0, PW.e)(),
+             isPreprod: (0, AC.h)(),
```

#### 1560. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25215` → after: `L26401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L26401) · [Before (L25215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L25215)

```diff
-         }, , , , , (WW, iW, OW) => {
+         }, , , , , , , , (CC, DC, lC) => {
```

#### 1561. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25217-L25218` → after: `L26403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L26403) · [Before (L25217-L25218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L25217-L25218)

```diff
-             c: () => wW,
-             f: () => NW,
+             e: () => vC,
```

#### 1562. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25221` → after: `L26407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L26407) · [Before (L25221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L25221)

```diff
-             q: () => tW,
+             o: () => bC,
```

#### 1563. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25223` → after: `L26409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L26409) · [Before (L25223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L25223)

```diff
-             t: () => LW
+             u: () => KC
```

#### 1564. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25233` → after: `L26419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L26419) · [Before (L25233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L25233)

```diff
-             const OW = null !== (iW = null === WW || void 0 === WW ? void 0 : WW.reason) && void 0 !== iW ? iW : WW && mW.get(WW);
+             const lC = null !== (DC = null === CC || void 0 === CC ? void 0 : CC.reason) && void 0 !== DC ? DC : CC && oC.get(CC);
```

#### 1565. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25295` → after: `L26481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L26481) · [Before (L25295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L25295)

```diff
-         }, , , , , , , (WW, iW, OW) => {
+         }, , , , , , , , , (CC, DC, lC) => {
```

#### 1566. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25297-L25302` → after: `L26483-L26487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26483-L26487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L26483-L26487) · [Before (L25297-L25302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L25297-L25302)

```diff
-             e: () => MW,
-             h: () => yW,
-             i: () => DW,
-             j: () => AW,
-             l: () => bW,
-             p: () => UW,
+             d: () => EC,
+             f: () => uC,
+             g: () => qC,
+             k: () => QC,
+             o: () => rC,
```

#### 1567. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25304-L25306` → after: `L26489-L26491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26489-L26491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L26489-L26491) · [Before (L25304-L25306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L25304-L25306)

```diff
-             u: () => KW,
-             x: () => vW,
-             z: () => nW,
+             v: () => MC,
+             w: () => xC,
+             A: () => IC,
```

#### 1568. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25308-L25309` → after: `L26493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L26493) · [Before (L25308-L25309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L25308-L25309)

```diff
-             F: () => HW,
-             H: () => YW,
+             G: () => SC,
```

#### 1569. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25314` → after: `L26498-L26500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26498-L26500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L26498-L26500) · [Before (L25314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L25314)

```diff
-             S: () => gW
+             R: () => BC,
+             T: () => TC,
+             V: () => eC
```

#### 1570. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25316-L25319` → after: `L26502-L26505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26502-L26505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L26502-L26505) · [Before (L25316-L25319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L25316-L25319)

```diff
-           var mW = OW(1208),
-             EW = OW(195),
-             NW = OW(643),
-             PW = OW(190);
+           var oC = lC(1347),
+             aC = lC(242),
+             PC = lC(702),
+             AC = lC(231);
```

#### 1571. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25337` → after: `L26523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L26523) · [Before (L25337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L25337)

```diff
-               return void 0 === iW ? WW : `[${WW}${iW}]`
+               return void 0 === DC ? CC : `[${CC}${DC}]`
```

#### 1572. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25341` → after: `L26527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L26527) · [Before (L25341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L25341)

```diff
-             ZW = new RegExp(`^[0-9A-Z]?(?:${wW(["anal","ass","bum","butt","cok","coon","cox","crap","cum","fak","hoar","hore","jap","kum","lust","mong","muff","nob","poon","scat","sob","spac","spic","tit"])})$`);
+             cC = new RegExp(`^[0-9A-Z]?(?:${vC(["anal","ass","bum","butt","cok","coon","cox","crap","cum","fak","hoar","hore","jap","kum","lust","mong","muff","nob","poon","scat","sob","spac","spic","tit"])})$`);
```

#### 1573. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25346` → after: `L26532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L26532) · [Before (L25346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L25346)

```diff
-           var lW = OW(614);
+           var kC = lC(673);
```

#### 1574. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25350` → after: `L26536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L26536) · [Before (L25350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L25350)

```diff
-             return !(0, NW.K)(WW) && Date.now() - WW < AW
+             return !(0, PC.O)(CC) && Date.now() - CC < QC
```

#### 1575. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25352` → after: `L26538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L26538) · [Before (L25352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L25352)

```diff
-           const jW = Object.values(EW.g.socialServerPorts);
+           const yC = Object.values(aC.k.socialServerPorts);
```

#### 1576. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25359` → after: `L26545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L26545) · [Before (L25359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L25359)

```diff
-             return (0, lW.e)(WW) ? sW : kW
+             return (0, kC.c)(CC) ? RC : XC
```

#### 1577. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25367-L25368` → after: `L26553-L26554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26553-L26554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L26553-L26554) · [Before (L25367-L25368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L25367-L25368)

```diff
-             const iW = Object.keys(EW.g.socialServerPorts).map((WW => Number(WW)));
-             return iW[(0, mW.d)(WW, 0, iW.length)]
+             const DC = Object.keys(aC.k.socialServerPorts).map((CC => Number(CC)));
+             return DC[(0, oC.c)(CC, 0, DC.length)]
```

#### 1578. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25372` → after: `L26558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L26558) · [Before (L25372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L25372)

```diff
-             return (0, EW.h)() ? `http://${PW.b.localDomain}:${EW.g.socialServerPorts[WW]}` : (0, EW.e)() ? `https://social${WW}.preprod.bloxd.io` : `https://social${WW}.bloxd.io`
+             return (0, aC.n)() ? `http://${AC.d.localDomain}:${aC.k.socialServerPorts[CC]}` : (0, aC.h)() ? `https://social${CC}.preprod.bloxd.io` : `https://social${CC}.bloxd.io`
```

#### 1579. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25376` → after: `L26562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L26562) · [Before (L25376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L25376)

```diff
-             return `social_updates_${WW}`
+             return `social_updates_${CC}`
```

#### 1580. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25394` → after: `L26580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L26580) · [Before (L25394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L25394)

```diff
-             if ((0, NW.K)(WW)) return iW.push("Party Code is empty"), iW;
+             if ((0, PC.O)(CC)) return DC.push("Party Code is empty"), DC;
```

#### 1581. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25397` → after: `L26583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L26583) · [Before (L25397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L25397)

```diff
-             return Object.keys(EW.g.socialServerPorts).includes(String(OW)) || iW.push("First digit of Party Code must be valid Social Server index"), 0 === iW.length && xW(WW) && iW.push(vW), iW
+             return Object.keys(aC.k.socialServerPorts).includes(String(lC)) || DC.push("First digit of Party Code must be valid Social Server index"), 0 === DC.length && hC(CC) && DC.push(IC), DC
```

#### 1582. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25402-L25403` → after: `L26588-L26589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26588-L26589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L26588-L26589) · [Before (L25402-L25403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L25402-L25403)

```diff
-             const OW = Object.keys(EW.g.socialServerPorts),
-               NW = (0, mW.d)(WW, 0, Object.keys(EW.g.socialServerPorts).length),
+             const lC = Object.keys(aC.k.socialServerPorts),
+               PC = (0, oC.c)(CC, 0, Object.keys(aC.k.socialServerPorts).length),
```

#### 1583. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25406` → after: `L26592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L26592) · [Before (L25406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L25406)

```diff
-               cW = (0, mW.d)(WW, 0, LW);
+               LC = (0, oC.c)(CC, 0, KC);
```

#### 1584. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25408` → after: `L26594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L26594) · [Before (L25408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L25408)

```diff
-               const WW = `${PW}${((cW+mW)%LW).toString(36).toUpperCase()}`;
+               const CC = `${AC}${((LC+oC)%KC).toString(36).toUpperCase()}`;
```

#### 1585. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25411` → after: `L26597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L26597) · [Before (L25411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L25411)

```diff
-             throw new Error(`Every Party Code with prefix ${PW} is profane`)
+             throw new Error(`Every Party Code with prefix ${AC} is profane`)
```

#### 1586. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25423` → after: `L26609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L26609) · [Before (L25423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L25423)

```diff
-             d: () => mW
+             c: () => oC
```

#### 1587. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25425` → after: `L26611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L26611) · [Before (L25425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L25425)

```diff
-         }, , , , , , , , , (WW, iW, OW) => {
+         }, , , , , , , , (CC, DC, lC) => {
```

#### 1588. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25427-L25428` → after: `L26613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L26613) · [Before (L25427-L25428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L25427-L25428)

```diff
-             A: () => MW,
-             Cb: () => KW,
+             B: () => wC,
```

#### 1589. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25430-L25432` → after: `L26615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L26615) · [Before (L25430-L25432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L25430-L25432)

```diff
-             Eb: () => VW,
-             Fb: () => SW,
-             Hb: () => HW,
+             F: () => rC,
```

#### 1590. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25435-L25437` → after: `L26618-L26619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26618-L26619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L26618-L26619) · [Before (L25435-L25437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L25435-L25437)

```diff
-             M: () => kW,
-             N: () => YW,
-             R: () => UW,
+             O: () => bD,
+             Q: () => eC,
```

#### 1591. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25439-L25441` → after: `L26621-L26624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26621-L26624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L26621-L26624) · [Before (L25439-L25441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L25439-L25441)

```diff
-             V: () => mi,
-             Z: () => dW,
-             bb: () => ti,
+             X: () => yC,
+             _: () => IC,
+             ab: () => KD,
+             b: () => JC,
```

#### 1592. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25446-L25447` → after: `L26629-L26631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26629-L26631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L26629-L26631) · [Before (L25446-L25447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L25446-L25447)

```diff
-             ib: () => jW,
-             l: () => sW,
+             jb: () => BC,
+             k: () => vD,
+             kb: () => SC,
```

#### 1593. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25449` → after: `L26633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L26633) · [Before (L25449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L25449)

```diff
-             n: () => wi,
+             mb: () => tC,
```

#### 1594. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25451-L25452` → after: `L26635-L26637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26635-L26637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L26635-L26637) · [Before (L25451-L25452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L25451-L25452)

```diff
-             ob: () => Li,
-             pb: () => DW,
+             p: () => UC,
+             q: () => AD,
+             qb: () => nC,
```

#### 1595. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25454-L25457` → after: `L26639-L26643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26639-L26643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L26639-L26643) · [Before (L25454-L25457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L25454-L25457)

```diff
-             tb: () => oW,
-             w: () => Pi,
-             xb: () => hW,
-             zb: () => JW
+             u: () => lD,
+             ub: () => sC,
+             x: () => OC,
+             y: () => MC,
+             z: () => XC
```

#### 1596. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25459-L25470` → after: `L26645-L26656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26645-L26656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L26645-L26656) · [Before (L25459-L25470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L25459-L25470)

```diff
-           var mW = OW(1061),
-             EW = OW(1220),
-             NW = OW(805),
-             PW = OW(344),
-             LW = OW(1052),
-             cW = OW(1223),
-             wW = OW(643),
-             tW = OW(1230),
-             ZW = OW(625),
-             xW = OW(327),
-             lW = OW(649),
-             AW = OW(192);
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

#### 1597. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25475` → after: `L26661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L26661) · [Before (L25475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L25475)

```diff
-             return !(0, wW.K)((0, PW.le)(WW))
+             return !(0, vC.O)((0, AC.re)(CC))
```

#### 1598. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25484` → after: `L26670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L26670) · [Before (L25484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L25484)

```diff
-             return !UW(iW) || null === (OW = null === (mW = (0, NW.o)(WW)) || void 0 === mW ? void 0 : mW.canJoinPublicRequestedLobbyName) || void 0 === OW || OW
+             return !iC(DC) || null === (lC = null === (oC = (0, PC.h)(CC)) || void 0 === oC ? void 0 : oC.canJoinPublicRequestedLobbyName) || void 0 === lC || lC
```

#### 1599. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25488` → after: `L26674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L26674) · [Before (L25488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L25488)

```diff
-             return EW.k.lobbyNameIsGuild(WW) ? mW.b.DISCORD_GUILD : EW.j.lobbyNameIsDm(WW) ? mW.b.DISCORD_DM : mW.b.STANDARD
+             return aC.o.lobbyNameIsGuild(CC) ? oC.c.DISCORD_GUILD : aC.l.lobbyNameIsDm(CC) ? oC.c.DISCORD_DM : oC.c.STANDARD
```

#### 1600. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25494` → after: `L26680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L26680) · [Before (L25494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L25494)

```diff
-               const EW = (0, PW.le)(WW);
+               const aC = (0, AC.re)(CC);
```

#### 1601. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25498-L25499` → after: `L26684-L26685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26684-L26685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L26684-L26685) · [Before (L25498-L25499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L25498-L25499)

```diff
-                 const NW = (null !== (iW = null === (OW = WW.match(/^0+\d/)) || void 0 === OW || null === (mW = OW[0]) || void 0 === mW ? void 0 : mW.length) && void 0 !== iW ? iW : 1) - 1;
-                 WW = `${"0".repeat(NW)}${EW}`
+                 const PC = (null !== (DC = null === (lC = CC.match(/^0+\d/)) || void 0 === lC || null === (oC = lC[0]) || void 0 === oC ? void 0 : oC.length) && void 0 !== DC ? DC : 1) - 1;
+                 CC = `${"0".repeat(PC)}${aC}`
```

#### 1602. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25511` → after: `L26697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L26697) · [Before (L25511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L25511)

```diff
-             "string" === typeof EW && (kW(EW) && "" !== EW.trim() && KW(EW) === EW && (PW = EW, !(0, AW.e)(PW)) || mW.push("Lobby name is not valid"));
+             "string" === typeof aC && (XC(aC) && "" !== aC.trim() && xC(aC) === aC && (AC = aC, !(0, QC.h)(AC)) || oC.push("Lobby name is not valid"));
```

#### 1603. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25515` → after: `L26701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L26701) · [Before (L25515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L25515)

```diff
-             if (null === (iW = null === (OW = (0, NW.o)(LW)) || void 0 === OW ? void 0 : OW.canCreateCustomLobbies) || void 0 === iW || iW || mW.push("This game does not support creating custom lobbies"), WW.listedOptions.emojis && (cW = WW.listedOptions.emojis, /^[\p{Emoji}]{1,3 … [truncated]
+             if (null === (DC = null === (lC = (0, PC.h)(KC)) || void 0 === lC ? void 0 : lC.canCreateCustomLobbies) || void 0 === DC || DC || oC.push("This game does not support creating custom lobbies"), CC.listedOptions.emojis && (LC = CC.listedOptions.emojis, /^[\p{Emoji}]{1,3 … [truncated]
```

#### 1604. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25518` → after: `L26704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L26704) · [Before (L25518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L25518)

```diff
-               WW.worldOptions.voidDeathHeight && (iW < tW.B || iW > tW.v) && mW.push(`Void Death Height must be between ${tW.B} and ${tW.v}`), WW.worldOptions.worldBorder && (OW < tW.D || OW > tW.z) && mW.push(`World Border must be between ${tW.D} and ${tW.z}`), WW.worldOptions.w … [truncated]
+               CC.worldOptions.voidDeathHeight && (DC < bC.L || DC > bC.H) && oC.push(`Void Death Height must be between ${bC.L} and ${bC.H}`), CC.worldOptions.worldBorder && (lC < bC.O || lC > bC.I) && oC.push(`World Border must be between ${bC.O} and ${bC.I}`), CC.worldOptions.w … [truncated]
```

#### 1605. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25524` → after: `L26710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L26710) · [Before (L25524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L25524)

```diff
-             return WW !== mW.i && (void 0 !== (0, AW.c)(NW.d, WW) || (0, LW.i)(WW))
+             return CC !== oC.i && (void 0 !== (0, QC.d)(PC.d, CC) || (0, KC.l)(CC))
```

#### 1606. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25530` → after: `L26716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L26716) · [Before (L25530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L25530)

```diff
-               const OW = /^[a-z]+:\/\//i.test(WW) ? WW : `https://${WW}`;
+               const lC = /^[a-z]+:\/\//i.test(CC) ? CC : `https://${CC}`;
```

#### 1607. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25539` → after: `L26725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L26725) · [Before (L25539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L25539)

```diff
-             const PW = Object.values(xW.d).find((WW => WW === `${EW}.${NW}`));
+             const AC = Object.values(hC.f).find((CC => CC === `${aC}.${PC}`));
```

#### 1608. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25562` → after: `L26748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L26748) · [Before (L25562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L25562)

```diff
-             } : iW && (0, cW.d)(WW).length < cW.t ? {
+             } : DC && (0, LC.c)(CC).length < LC.s ? {
```

#### 1609. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25565` → after: `L26751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L26751) · [Before (L25565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L25565)

```diff
-                 min: String(cW.t)
+                 min: String(LC.s)
```

#### 1610. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25579` → after: `L26765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L26765) · [Before (L25579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L25579)

```diff
-                     if ("string" !== typeof iW.type) throw new Error(`Unknown schema type. typeof schema.type: ${typeof iW.type}. schema.type: ${iW.type}`);
+                     if ("string" !== typeof DC.type) throw new Error(`Unknown schema type. typeof schema.type: ${typeof DC.type}. schema.type: ${DC.type}`);
```

#### 1611. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25632` → after: `L26818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L26818) · [Before (L25632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L25632)

```diff
-           const FW = ["b", 0, 1, "h", "c", "a", "i", "g", "e", 6, "d", 8, 255, "length", 3, 51, "undefined", void 0, 2, 4, 63, "fromCodePoint", 7, 12, "push", 53, null, 74, 91, 190, 8191, 88, 13, 14, 187, 24];
+           const NC = [0, 1, 8, 255, "length", "undefined", void 0, "d", 112, 187, 239, 63, 6, "fromCodePoint", 7, 12, "push", "c"];
```

#### 1612. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25635-L25638` → after: `L26821-L26826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26821-L26826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L26821-L26826) · [Before (L25635-L25638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L25635-L25638)

```diff
-             return WW[FW[13]] = FW[2], typeof XW[WW[FW[1]]] === FW[16] ? XW[WW[FW[1]]] = function(...WW) {
-               for (ii(WW[FW[13]] = FW[2], WW[FW[5]] = 'iN>~mlt#EU0AK*r@67]yhj=kP}esGTf9Wgo4,VFaHx$/2IcZzQp{5uSM_D(8JB:vn;&L+b.)<q3OR"CdY|[`^!1%?Xw', WW[FW[0]] = "" + (WW[FW[1]] || ""), WW[FW[4]] = WW[FW[0]].length, WW[FW[10]] = [], WW[FW[8]] = FW[1], WW[FW[9]] = FW[1], WW[FW[7]]  … [truncated]
-                 if (WW[FW[6]] = WW[FW[5]].indexOf(WW[FW[0]][WW[FW[3]]]), WW[FW[6]] !== -FW[2])
-                   if (WW[FW[7]] < FW[1]) WW[FW[7]] = WW[FW[6]];
+             return CC[NC[4]] = NC[1], typeof VC[CC[NC[0]]] === NC[5] ? VC[CC[NC[0]]] = function(CC) {
+               var DC, lC, oC, aC, PC, AC, KC;
+               for (DD(DC = "" + (CC || ""), lC = DC.length, oC = [], aC = NC[0], PC = NC[0], AC = -NC[1]), KC = NC[0]; KC < lC; KC++) {
+                 var LC = '~DgpFs6@BCyI^:n}JG$jzl"VO)=45(ZER1<`8v2!|3?H7dTMXwi{#Y.hA>LWeq[m]bSN*/c+&;or9u%UPKa_fQ,kxt0'.indexOf(DC[KC]);
+                 if (LC !== -NC[1])
+                   if (AC < NC[0]) AC = LC;
```

#### 1613. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25640` → after: `L26828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L26828) · [Before (L25640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L25640)

```diff
-                     ii(WW[FW[7]] += WW[FW[6]] * FW[28], WW[FW[8]] |= WW[FW[7]] << WW[FW[9]], WW[FW[9]] += (WW[FW[7]] & FW[30]) > FW[31] ? FW[32] : FW[33]);
+                     DD(AC += 91 * LC, aC |= AC << PC, PC += (8191 & AC) > 88 ? 13 : 14);
```

#### 1614. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25642-L25646` → after: `L26830-L26836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26830-L26836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L26830-L26836) · [Before (L25642-L25646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L25642-L25646)

```diff
-                       ii(WW[FW[10]].push(WW[FW[8]] & FW[12]), WW[FW[8]] >>= FW[11], WW[FW[9]] -= FW[11])
-                     } while (WW[FW[9]] > FW[22]);
-                     WW[FW[7]] = -FW[2]
-                   } return WW[FW[7]] > -FW[2] && WW[FW[10]].push((WW[FW[8]] | WW[FW[7]] << WW[FW[9]]) & FW[12]), Wi(WW[FW[10]])
-             }(BW[WW[FW[1]]]) : XW[WW[FW[1]]]
+                       DD(oC.push(aC & NC[3]), aC >>= NC[2], PC -= NC[2])
+                     } while (PC > NC[14]);
+                     AC = -NC[1]
+                   }
+               }
+               return AC > -NC[1] && oC.push((aC | AC << PC) & NC[3]), CD(oC)
+             }(HC[CC[NC[0]]]) : VC[CC[NC[0]]]
```

#### 1615. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25650` → after: `L26840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L26840) · [Before (L25650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L25650)

```diff
-             return WW[FW[13]] = FW[2], typeof RW !== FW[16] && RW ? (new RW).decode(new GW(WW[FW[1]])) : typeof IW !== FW[16] && IW ? IW.from(WW[FW[1]]).toString("utf-8") : zW(WW[FW[1]])
+             return CC[NC[4]] = NC[1], typeof mC !== NC[5] && mC ? (new mC).decode(new fC(CC[NC[0]])) : typeof GC !== NC[5] && GC ? GC.from(CC[NC[0]]).toString("utf-8") : YC(CC[NC[0]])
```

#### 1616. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25662` → after: `L26852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L26852) · [Before (L25662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L25662)

```diff
-                 colour: OW ? ZW.C[OW] : void 0
+                 colour: lC ? cC.l[lC] : void 0
```

#### 1617. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25669` → after: `L26859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L26859) · [Before (L25669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L25669)

```diff
-             return WW > 999999 ? `${(WW/1e6).toFixed(iW)}m` : WW > 999 ? `${(WW/1e3).toFixed(iW)}k` : WW.toString()
+             return CC > 999999 ? `${(CC/1e6).toFixed(DC)}m` : CC > 999 ? `${(CC/1e3).toFixed(DC)}k` : CC.toString()
```

#### 1618. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25671-L25672` → after: `L26861-L26862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26861-L26862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L26861-L26862) · [Before (L25671-L25672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L25671-L25672)

```diff
-           ii(XW = {}, BW = ["O9ztT87u7J#k1bay0+OE]RG,D;$", "E]Re!Ih,ZuLjcQ/yz{~l,C%!X;xj4.9k>UF#NdoPw7iOAa*", 'eS/WIB{*QUIR9r!G.t{"b3<5Fny{76okrWB9hFg48_!vH~', "4JJ0`b1P~n)WS*EyPUrMS_/OCE", 'ivm08"%!iKC];mqa8SkU', "]J5MY3*N", '/oGT;,"T7K|Q;z#];tEUS_}TZjd.},U', "Vt!#Japc[UzR?,o7v~ … [truncated]
-             ii(WW[FW[13]] = FW[1], WW[FW[5]] = [function() {
+           DD(VC = {}, HC = ["1*_Y8.bD8:mcM_]ZGe&w9h]T7Irw}=(`@`A6", "NE}CcoR$:l!@N2+)nCLR`.D`w^$&`4G46+,9yK$OJ$TnS)s$~wD", "&Wfs?P+D", "rz6#@om{Cnna*W<8", '4vR.2ap:[$f}bX#4z=*=oej@xG%u(X"3yT~1Hrx[y[5b:8A`6RG62A~', ',!eyeu"o;G', "@RH(%oDKb}0c]W:z@H<4{T|T>z3Xi:j3*;4Ra_dmPe<XIg", "^ … [truncated]
+             var CC, DC, lC, oC = [function() {
```

#### 1619. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25680` → after: `L26870-L26871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26870-L26871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L26870-L26871) · [Before (L25680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L25680)

```diff
-             }], WW[FW[2]] = FW[17], WW[FW[4]] = []);
+             }];
+             DD(CC = void 0, DC = []);
```

#### 1620. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25682` → after: `L26873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L26873) · [Before (L25682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L25682)

```diff
-               ii(WW[FW[2]] = Object, WW[FW[4]][FW[24]]("".__proto__.constructor.name))
+               DD(CC = Object, DC[NC[16]]("".__proto__.constructor.name))
```

#### 1621. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25684-L25687` → after: `L26875-L26879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26875-L26879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L26875-L26879) · [Before (L25684-L25687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L25684-L25687)

```diff
-             WW: for (WW[FW[14]] = FW[1]; WW[FW[14]] < WW[FW[5]][FW[13]]; WW[FW[14]]++) try {
-               for (WW[FW[2]] = WW[FW[5]][WW[FW[14]]](), WW[-FW[15]] = FW[1]; WW[-FW[15]] < WW[FW[4]][FW[13]]; WW[-FW[15]]++)
-                 if (typeof WW[FW[2]][WW[FW[4]][WW[-FW[15]]]] === FW[16]) continue WW;
-               return WW[FW[2]]
+             CC: for (lC = NC[0]; lC < oC[NC[4]]; lC++) try {
+               var aC;
+               for (CC = oC[lC](), aC = NC[0]; aC < DC[NC[4]]; aC++)
+                 if (typeof CC[DC[aC]] === NC[5]) continue CC;
+               return CC
```

#### 1622. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25689-L25691` → after: `L26881-L26884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26881-L26884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L26881-L26884) · [Before (L25689-L25691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L25689-L25691)

```diff
-             return WW[FW[2]] || this
-           }() || {}, RW = qW.TextDecoder, GW = qW.Uint8Array, IW = qW.OZ, aW = qW.String || String, rW = qW.Array || Array, zW = function(...WW) {
-             return ii(WW[FW[13]] = FW[1], WW[-FW[25]] = new rW(128), WW[FW[2]] = aW[FW[21]] || aW.fromCharCode, WW[FW[18]] = []),
+             return CC || this
+           }() || {}, mC = WC.TextDecoder, fC = WC.Uint8Array, GC = WC.Yb, gC = WC.String || String, zC = WC.Array || Array, YC = function() {
+             var CC, DC, lC = new zC(128);
+             return DD(CC = gC[NC[13]] || gC.fromCharCode, DC = []),
```

#### 1623. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25693-L25694` → after: `L26886-L26887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26886-L26887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L26886-L26887) · [Before (L25693-L25694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L25693-L25694)

```diff
-                 for (ii(iW[FW[13]] = FW[2], iW[FW[2]] = FW[17], iW[FW[0]] = FW[17], iW[FW[14]] = iW[FW[1]][FW[13]], WW[FW[18]][FW[13]] = FW[1]), iW[FW[19]] = FW[1]; iW[FW[19]] < iW[FW[14]];) ii(iW[FW[0]] = iW[FW[1]][iW[FW[19]]++], iW[FW[0]] <= 127 ? iW[FW[2]] = iW[FW[0]] : iW[FW[ … [truncated]
-                 return WW[FW[18]].join("")
+                 for (DD(oC[NC[4]] = NC[1], oC[-NC[10]] = NC[6], oC[NC[9]] = NC[6], oC[NC[8]] = oC[NC[0]][NC[4]], DC[NC[4]] = NC[0]), oC[NC[7]] = NC[0]; oC[NC[7]] < oC[NC[8]];) DD(oC[NC[9]] = oC[NC[0]][oC[NC[7]]++], oC[NC[9]] <= 127 ? oC[-NC[10]] = oC[NC[9]] : oC[NC[9]] <= 223 ? o … [truncated]
+                 return DC.join("")
```

#### 1624. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25696` → after: `L26889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L26889) · [Before (L25696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L25696)

```diff
-           }()), QW(95), CW = Math[QW(97)](111 * Math[QW(98)](lW[FW[10]] * (lW[FW[10]] - FW[2]))) + 165;
+           }()), OC = Math[pC(94)](111 * Math[pC(95)](kC[NC[17]] * (kC[NC[17]] - NC[1]))) + 165;
```

#### 1625. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25711-L25733` → after: `L26904-L26926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26904-L26926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L26904-L26926) · [Before (L25711-L25733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L25711-L25733)

```diff
-             OW: "texture",
-             mW: "minLifeTime",
-             EW: "maxLifeTime",
-             NW: "minEmitPower",
-             PW: "maxEmitPower",
-             LW: "minSize",
-             cW: "maxSize",
-             wW: "gravity",
-             tW: "velocityGradients",
-             ZW: "timeFraction",
-             xW: "factor",
-             lW: "factor2",
-             AW: "colorGradients",
-             bW: "minColor",
-             jW: "maxColor",
-             UW: "color",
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

#### 1626. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25737` → after: `L26930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L26930) · [Before (L25737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L25737)

```diff
-             return Ei(WW, (WW => Ni[WW] ? Ni[WW] : (console.error(`Unknown particle system option key: ${WW}.`), WW)))
+             return aD(CC, (CC => PD[CC] ? PD[CC] : (console.error(`Unknown particle system option key: ${CC}.`), CC)))
```

#### 1627. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25748` → after: `L26941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L26941) · [Before (L25748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L25748)

```diff
-         }, , , (WW, iW, OW) => {
+         }, , , , , , (CC, DC, lC) => {
```

#### 1628. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25750-L25754` → after: `L26943-L26947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26943-L26947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L26943-L26947) · [Before (L25750-L25754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L25750-L25754)

```diff
-             d: () => EW,
-             g: () => NW,
-             j: () => PW,
-             k: () => LW,
-             m: () => cW
+             e: () => aC,
+             i: () => PC,
+             l: () => AC,
+             o: () => KC,
+             r: () => LC
```

#### 1629. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25756` → after: `L26949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L26949) · [Before (L25756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L25756)

```diff
-           var mW = OW(327);
+           var oC = lC(368);
```

#### 1630. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25774` → after: `L26967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L26967) · [Before (L25774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L25774)

```diff
-               return `${WW}-${iW=iW.padStart(this.MIN_SNOWFLAKE_LENGTH,"0")}`
+               return `${CC}-${DC=DC.padStart(this.MIN_SNOWFLAKE_LENGTH,"0")}`
```

#### 1631. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25783` → after: `L26976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L26976) · [Before (L25783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L25783)

```diff
-                   throw new Error(`Failed to parse Discord-context parameters: ${JSON.stringify(WW)}`)
+                   throw new Error(`Failed to parse Discord-context parameters: ${JSON.stringify(CC)}`)
```

#### 1632. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25833-L25835` → after: `L27026-L27028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27026-L27028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L27026-L27028) · [Before (L25833-L25835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L25833-L25835)

```diff
-             [mW.c.LOCAL]: "http://localhost:3000/auth-callback/discord",
-             [mW.c.PREPROD]: "https://preprod.bloxd.io/auth-callback/discord",
-             [mW.c.PRODUCTION]: "https://bloxd.io/auth-callback/discord"
+             [oC.b.LOCAL]: "http://localhost:3000/auth-callback/discord",
+             [oC.b.PREPROD]: "https://preprod.bloxd.io/auth-callback/discord",
+             [oC.b.PRODUCTION]: "https://bloxd.io/auth-callback/discord"
```

#### 1633. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25837` → after: `L27030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L27030) · [Before (L25837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L25837)

```diff
-         }, , , (WW, iW, OW) => {
+         }, , (CC, DC, lC) => {
```

#### 1634. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25839-L25841` → after: `L27032-L27033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27032-L27033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L27032-L27033) · [Before (L25839-L25841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L25839-L25841)

```diff
-             d: () => PW,
-             h: () => lW,
-             i: () => tW,
+             c: () => AC,
+             g: () => kC,
```

#### 1635. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25844` → after: `L27036-L27037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27036-L27037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L27036-L27037) · [Before (L25844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L25844)

```diff
-             n: () => wW,
+             p: () => LC,
+             q: () => vC,
```

#### 1636. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25846` → after: `L27039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L27039) · [Before (L25846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L25846)

```diff
-             t: () => NW
+             s: () => PC
```

#### 1637. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25861` → after: `L27054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L27054) · [Before (L25861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L25861)

```diff
-             return iW.length >= NW ? iW : null
+             return DC.length >= PC ? DC : null
```

#### 1638. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25865` → after: `L27058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L27058) · [Before (L25865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L25865)

```diff
-             return OW ? `/${WW}/${iW}/${encodeURIComponent(OW)}` : `/${WW}/${iW}`
+             return lC ? `/${CC}/${DC}/${encodeURIComponent(lC)}` : `/${CC}/${DC}`
```

#### 1639. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25874` → after: `L27067`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L27067) · [Before (L25874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L25874)

```diff
-             return WW.urlId ? cW("player", WW.urlId, null !== (iW = LW(WW.name)) && void 0 !== iW ? iW : WW.name) : `/player/${encodeURIComponent(WW.name)}`
+             return CC.urlId ? LC("player", CC.urlId, null !== (DC = KC(CC.name)) && void 0 !== DC ? DC : CC.name) : `/player/${encodeURIComponent(CC.name)}`
```

#### 1640. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25902-L25904` → after: `L27095-L27101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27095-L27101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L27095-L27101) · [Before (L25902-L25904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L25902-L25904)

```diff
-             D: () => bW,
-             E: () => wW,
-             G: () => PW,
+             F: () => aC,
+             H: () => XC,
+             I: () => yC,
+             L: () => iC,
+             O: () => rC,
+             R: () => vC,
+             T: () => AC,
```

#### 1641. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25930` → after: `L27123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L27123) · [Before (L25930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L25930)

```diff
-               return null !== (mW = null === WW || void 0 === WW ? void 0 : WW[OW]) && void 0 !== mW ? mW : ""
+               return null !== (oC = null === CC || void 0 === CC ? void 0 : CC[lC]) && void 0 !== oC ? oC : ""
```

#### 1642. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25939` → after: `L27132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L27132) · [Before (L25939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L25939)

```diff
-             ZW = ["development", "npc", "default", "superRank", "y2k", "spring", "astro", "highSociety", "bee", "medieval", "halloween2026", "y2kAlice", "y2kRoy", "y2kEla", "y2kTilly", "springHarry", "springGnome", "springPoppy", "springDaisy", "astroZara", "astroNova", "astroRex … [truncated]
+             cC = ["development", "npc", "default", "superRank", "y2k", "spring", "astro", "highSociety", "bee", "medieval", "halloween2026", "y2kAlice", "y2kRoy", "y2kEla", "y2kTilly", "springHarry", "springGnome", "springPoppy", "springDaisy", "astroZara", "astroNova", "astroRex … [truncated]
```

#### 1643. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25950` → after: `L27143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L27143) · [Before (L25950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L25950)

```diff
-         }, , , , , , , , , (WW, iW, OW) => {
+         }, , , , , , , , (CC, DC, lC) => {
```

#### 1644. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25952` → after: `L27145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L27145) · [Before (L25952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L25952)

```diff
-             b: () => EW
+             d: () => aC
```

#### 1645. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26025` → after: `L27218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L27218) · [Before (L26025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L26025)

```diff
-         }, , , , , (WW, iW, OW) => {
+         }, , , , , , , , (CC, DC, lC) => {
```

#### 1646. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26027` → after: `L27220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L27220) · [Before (L26027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L26027)

```diff
-             b: () => cW,
+             d: () => LC,
```

#### 1647. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26029` → after: `L27222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L27222) · [Before (L26029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L26029)

```diff
-             g: () => lW
+             i: () => kC
```

#### 1648. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26031` → after: `L27224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L27224) · [Before (L26031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L26031)

```diff
-           var mW = OW(35),
+           var oC = lC(37),
```

#### 1649. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26033-L26035` → after: `L27226-L27228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27226-L27228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L27226-L27228) · [Before (L26033-L26035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L26033-L26035)

```diff
-             NW = OW(39),
-             PW = OW(643),
-             LW = OW(1250);
+             PC = lC(46),
+             AC = lC(702),
+             KC = lC(1393);
```

#### 1650. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26048` → after: `L27241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L27241) · [Before (L26048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L26048)

```diff
-               if ((0, PW.K)(OW) || iW.push(OW), "undefined" !== typeof navigator) {
+               if ((0, AC.O)(lC) || DC.push(lC), "undefined" !== typeof navigator) {
```

#### 1651. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26054` → after: `L27247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L27247) · [Before (L26054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L26054)

```diff
-               const mW = null !== (WW = this.getBestLanguageCodeFromCandidates(iW)) && void 0 !== WW ? WW : cW.ENGLISH;
+               const oC = null !== (CC = this.getBestLanguageCodeFromCandidates(DC)) && void 0 !== CC ? CC : LC.ENGLISH;
```

#### 1652. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26062` → after: `L27255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L27255) · [Before (L26062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L26062)

```diff
-               null !== iW ? this.setCurrentLanguageCode(iW) : console.error(`Failed set language: could not infer language from "${WW}"`)
+               null !== DC ? this.setCurrentLanguageCode(DC) : console.error(`Failed set language: could not infer language from "${CC}"`)
```

#### 1653. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26092-L26108` → after: `L27285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L27285) · [Before (L26092-L26108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L26092-L26108)

```diff
-           const YW = [87, 0, 1, 189, 3, "a", "i", 7, "e", "f", 4, 8, 255, "length", "c", 223, 228, "undefined", void 0, 220, 25, 56, 63, 6, "fromCodePoint", 12, "push", 77, "d", 39, 72];
- 
-           function yW(...WW) {
-             for (hW(WW[YW[13]] = YW[2], WW[YW[5]] = 'H?{.WI=x|kwaJ`o5lv!*(#QU)<0iuy1^z]Kg$+c3N[96@/YO>;&V24~,j}_TSEAf%7X8:Z"BbCDnetMFRGqpdLhsrmP', WW[YW[0]] = "" + (WW[YW[1]] || ""), WW[YW[4]] = WW[YW[0]].length, WW[YW[10]] = [], WW[YW[8]] = YW[1], WW[YW[9]] = YW[1], WW[YW[7]] =  … [truncated]
-               if (WW[YW[6]] = WW[YW[5]].indexOf(WW[YW[0]][WW[YW[3]]]), WW[YW[6]] !== -YW[2])
-                 if (WW[YW[7]] < YW[1]) WW[YW[7]] = WW[YW[6]];
-                 else {
-                   hW(WW[YW[7]] += 91 * WW[YW[6]], WW[YW[8]] |= WW[YW[7]] << WW[YW[9]], WW[YW[9]] += (8191 & WW[YW[7]]) > 88 ? 13 : 14);
-                   do {
-                     hW(WW[YW[10]].push(WW[YW[8]] & YW[12]), WW[YW[8]] >>= YW[11], WW[YW[9]] -= YW[11])
-                   } while (WW[YW[9]] > YW[7]);
-                   WW[YW[7]] = -YW[2]
-                 } return WW[YW[7]] > -YW[2] && WW[YW[10]].push((WW[YW[8]] | WW[YW[7]] << WW[YW[9]]) & YW[12]),
-               function(...WW) {
-                 return WW[YW[13]] = YW[2], typeof UW !== YW[17] && UW ? (new UW).decode(new kW(WW[YW[1]])) : typeof sW !== YW[17] && sW ? sW.from(WW[YW[1]]).toString("utf-8") : SW(WW[YW[1]])
-               }(WW[YW[10]])
- ... (1 more removed lines; see GitHub link above)
+           const wC = [2, 0, 1, 8, 169, 143, 237, 7, "f", 6, "e", 255, "length", "undefined", void 0, "d", 198, 111, 201, 63, "fromCodePoint", 12, "push", "b", 248, 32, 92, 9, 39, 91, 5, 8191, 88, 13, 14, 4, 112];
```

#### 1654. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26111` → after: `L27288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L27288) · [Before (L26111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L26111)

```diff
-             return WW[YW[13]] = YW[2], typeof AW[WW[YW[1]]] === YW[17] ? AW[WW[YW[1]]] = yW(bW[WW[YW[1]]]) : AW[WW[YW[1]]]
+             return CC[wC[12]] = wC[2], typeof iC !== wC[13] && iC ? (new iC).decode(new XC(CC[wC[1]])) : typeof RC !== wC[13] && RC ? RC.from(CC[wC[1]]).toString("utf-8") : nC(CC[wC[1]])
```

#### 1655. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26113-L26116` → after: `L27290-L27291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27290-L27291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L27290-L27291) · [Before (L26113-L26116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L26113-L26116)

```diff
- 
-           function JW() {}
-           hW(AW = {}, bW = ['"Vc,>nF``!DD9cw<MKYu9:dD8kaKmSI*TU7VOf{h>SoqTq:!l0R;_dH', "ON^2leVxK}3TESTvBU1^nZhKg}Oe;+VKpV+udcu%55x=z.", "2/o2At6}h*q5*cli", "6VtDzBK$tAuxnc^1,:=xY;12N`)_Y+,Kp9T4CF8V`T$2(5r[UBC=", "5J|MS3SY1fH~|B19|:?VgOsF0AeRnB4[Q?", "o=s;XGA1)vn4c`SgmKyxuMU*Ea)` … [truncated]
-             hW(WW[YW[13]] = YW[1], WW[YW[16]] = [function() {
+           jC(QC = {}, rC = ['k#0s"F1*(jUTsx/kpR', "u9Uxg[:Ov", "g{L$i_/,|}r8?d!XMR", "y6$n3ClGQqCtmz", 'piP,QMl/?=}aeC/ODiI,BLg=2Y4U1f<t,B"+i}||O29>*xJX8}Ts6', "iAh0fIVO=1R2bfL/j*PX4041AB}T,3QHJCiv(L.S>qA$:gTkw#rDsay9$", ')p5ZZQnve5UOeh`tEBaZo.R"mjo"+z"=72&v[a3b1p!QR', "R_}IKnl/N … [truncated]
+             var CC, DC, lC, oC = [function() {
```

#### 1656. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26124` → after: `L27299-L27300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27299-L27300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L27299-L27300) · [Before (L26124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L26124)

```diff
-             }], WW[YW[2]] = YW[18], WW[YW[14]] = []);
+             }];
+             jC(CC = void 0, DC = []);
```

#### 1657. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26126` → after: `L27302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L27302) · [Before (L26126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L26126)

```diff
-               hW(WW[YW[2]] = Object, WW[YW[14]][YW[26]]("".__proto__.constructor.name))
+               jC(CC = Object, DC[wC[22]]("".__proto__.constructor.name))
```

#### 1658. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26128-L26131` → after: `L27304-L27308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27304-L27308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L27304-L27308) · [Before (L26128-L26131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L26128-L26131)

```diff
-             WW: for (WW[YW[15]] = YW[1]; WW[YW[15]] < WW[YW[16]][YW[13]]; WW[YW[15]]++) try {
-               for (WW[YW[2]] = WW[YW[16]][WW[YW[15]]](), WW[YW[8]] = YW[1]; WW[YW[8]] < WW[YW[14]][YW[13]]; WW[YW[8]]++)
-                 if (typeof WW[YW[2]][WW[YW[14]][WW[YW[8]]]] === YW[17]) continue WW;
-               return WW[YW[2]]
+             CC: for (lC = wC[1]; lC < oC[wC[12]]; lC++) try {
+               var aC;
+               for (CC = oC[lC](), aC = wC[1]; aC < DC[wC[12]]; aC++)
+                 if (typeof CC[DC[aC]] === wC[13]) continue CC;
+               return CC
```

#### 1659. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26133-L26136` → after: `L27310-L27312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27310-L27312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L27310-L27312) · [Before (L26133-L26136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L26133-L26136)

```diff
-             return WW[YW[2]] || this
-           }() || {}, UW = jW.TextDecoder, kW = jW.Uint8Array, sW = jW.OZ, MW = jW.String || String, KW = jW.Array || Array, SW = function() {
-             var WW, iW, OW = new KW(128);
-             return hW(WW = MW[YW[24]] || MW.fromCharCode, iW = []),
+             return CC || this
+           }() || {}, iC = yC.TextDecoder, XC = yC.Uint8Array, RC = yC.Yb, EC = yC.String || String, xC = yC.Array || Array, nC = function(...CC) {
+             return jC(CC[wC[12]] = wC[1], CC[wC[23]] = new xC(128), CC[wC[24]] = EC[wC[20]] || EC.fromCharCode, CC[wC[15]] = []),
```

#### 1660. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26138-L26139` → after: `L27314-L27315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27314-L27315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L27314-L27315) · [Before (L26138-L26139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L26138-L26139)

```diff
-                 for (hW(mW[YW[13]] = YW[2], mW[YW[7]] = YW[18], mW[YW[21]] = YW[18], mW[-YW[20]] = mW[YW[1]][YW[13]], iW[YW[13]] = YW[1]), mW[YW[19]] = YW[1]; mW[YW[19]] < mW[-YW[20]];) hW(mW[YW[21]] = mW[YW[1]][mW[YW[19]]++], mW[YW[21]] <= 127 ? mW[YW[7]] = mW[YW[21]] : mW[YW[21 … [truncated]
-                 return iW.join("")
+                 for (jC(DC[wC[12]] = wC[2], DC[-wC[18]] = wC[14], DC[-wC[17]] = wC[14], DC[-wC[16]] = DC[wC[1]][wC[12]], CC[wC[15]][wC[12]] = wC[1]), DC[wC[15]] = wC[1]; DC[wC[15]] < DC[-wC[16]];) jC(DC[-wC[17]] = DC[wC[1]][DC[wC[15]]++], DC[-wC[17]] <= 127 ? DC[-wC[18]] = DC[-wC … [truncated]
+                 return CC[wC[15]].join("")
```

#### 1661. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26143-L26151` → after: `L27319-L27322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27319-L27322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L27319-L27322) · [Before (L26143-L26151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L26143-L26151)

```diff
-             const WW = window[TW(YW[27])];
-             window[TW(YW[27])] = function() {
-               return TW(78) in JW && function(...WW) {
-                 hW(WW[YW[13]] = YW[1], WW[YW[30]] = function(...WW) {
-                   for (hW(WW[YW[13]] = YW[2], WW[YW[5]] = WW[YW[1]].length, WW[-YW[29]] = [], WW[YW[4]] = YW[1], WW[YW[28]] = YW[1], WW[YW[1]].sort(((WW, iW) => WW - iW))), WW[YW[8]] = YW[1]; WW[YW[8]] < WW[YW[5]]; WW[YW[8]]++)
-                     if (!(WW[YW[8]] > YW[1] && WW[YW[1]][WW[YW[8]]] === WW[YW[1]][WW[YW[8]] - YW[2]]))
-                       for (hW(WW[YW[4]] = WW[YW[8]] + YW[2], WW[YW[28]] = WW[YW[5]] - YW[2]); WW[YW[4]] < WW[YW[28]];)
-                         if (WW[YW[1]][WW[YW[8]]] + WW[YW[1]][WW[YW[4]]] + WW[YW[1]][WW[YW[28]]] < YW[1]) WW[YW[4]]++;
-                         else if (WW[YW[1]][WW[YW[8]]] + WW[YW[1]][WW[YW[4]]] + WW[YW[1]][WW[YW[28]]] > YW[1]) WW[YW[28]]--;
+             function SC(...CC) {
+               for (jC(CC[wC[12]] = wC[2], CC[-wC[26]] = '09u72<x/[@#)POA,1BvQ|icWr3XpLRC8emDdaho+wj`$T&z%{]G}Zy>:~H6E!k.FV;*4lM"K(_N5Y^gItn?JUbfsS=q', CC[wC[23]] = "" + (CC[wC[1]] || ""), CC[-wC[18]] = CC[wC[23]].length, CC[wC[35]] = [], CC[wC[30]] = wC[1], CC[wC[8]] = wC[1], CC[ … [truncated]
+                 if (CC[wC[27]] = CC[-wC[26]].indexOf(CC[wC[23]][CC[-wC[25]]]), CC[wC[27]] !== -wC[2])
+                   if (CC[-wC[28]] < wC[1]) CC[-wC[28]] = CC[wC[27]];
```
