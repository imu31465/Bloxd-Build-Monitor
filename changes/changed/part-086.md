# Changed — Bundle Modifications Report (Part 086 / 087)

- **Updated at**: `2026-12-04T01:13 JST`
- **Part**: `86 / 87` (**412** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 085](part-085.md) · [Part 087 →](part-087.md)

## `bloxd.io` · `bundles/bloxd.io/main.js` (rnibpp.06cc369f → gn1nl.b9ab5dee · continued)

- **File**: `bundles/bloxd.io/main.js` (1936 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6)

#### 1417. `bundles/bloxd.io/main.js` (Changed code · before: `L24761` → after: `L24951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L24951) · [Before (L24761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L24761)

```diff
-               if (await this.appVersionPolicySettled, !(0, No.q)(this.bridge, UU)) throw new Ho.i("unavailable");
+               if (await this.appVersionPolicySettled, !(0, Mu.s)(this.bridge, UU)) throw new Iu.j("unavailable");
```

#### 1418. `bundles/bloxd.io/main.js` (Changed code · before: `L24763-L24765` → after: `L24953-L24955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24953-L24955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L24953-L24955) · [Before (L24763-L24765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L24763-L24765)

```diff
-                 const RU = await this.bridge.request(`${yU}.signIn`, {});
-                 if ((0, Lo.g)(yU, RU), "reason" in RU) throw new Ho.i(RU.reason);
-                 const DU = (0, zo.d)(this.bridge, RU);
+                 const aU = await this.bridge.request(`${FU}.signIn`, {});
+                 if ((0, Ou.g)(FU, aU), "reason" in aU) throw new Iu.j(aU.reason);
+                 const gU = (0, Xu.g)(this.bridge, aU);
```

#### 1419. `bundles/bloxd.io/main.js` (Changed code · before: `L24769` → after: `L24959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L24959) · [Before (L24769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L24769)

```diff
-                   throw "linkedElsewhere" === (0, xo.r)(kU) && (0, go.m)(DU.accountId, !1), kU
+                   throw "linkedElsewhere" === (0, Bu.v)(nU) && (0, lu.j)(gU.accountId, !1), nU
```

#### 1420. `bundles/bloxd.io/main.js` (Changed code · before: `L24774` → after: `L24964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L24964) · [Before (L24774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L24774)

```diff
-                 return (0, go.m)(DU.accountId, !0), VU
+                 return (0, lu.j)(gU.accountId, !0), pU
```

#### 1421. `bundles/bloxd.io/main.js` (Changed code · before: `L24780` → after: `L24970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L24970) · [Before (L24780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L24780)

```diff
-               (0, No.f)(this.bridge) === UU && ((0, No.o)(), this.bridge.request(`${No.d[UU]}.signOut`, {}).catch((oU => {
+               (0, Mu.g)(this.bridge) === UU && ((0, Mu.r)(), this.bridge.request(`${Mu.d[UU]}.signOut`, {}).catch((uU => {
```

#### 1422. `bundles/bloxd.io/main.js` (Changed code · before: `L24787-L24788` → after: `L24977-L24978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24977-L24978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L24977-L24978) · [Before (L24787-L24788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L24787-L24788)

```diff
-                 if (await this.appVersionPolicySettled, !(0, No.q)(this.bridge, UU)) return console.log(`Not signing in with ${UU}: the app version policy switches ${yU} off`), Bo;
-                 if (null !== Uo.e.get("appUpdateStoreUrl")) return console.log(`Not signing in with ${UU}: the app must update first`), Bo;
+                 if (await this.appVersionPolicySettled, !(0, Mu.s)(this.bridge, UU)) return console.log(`Not signing in with ${UU}: the app version policy switches ${FU} off`), Hu;
+                 if (null !== du.d.get("appUpdateStoreUrl")) return console.log(`Not signing in with ${UU}: the app must update first`), Hu;
```

#### 1423. `bundles/bloxd.io/main.js` (Changed code · before: `L24790-L24791` → after: `L24980-L24981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24980-L24981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L24980-L24981) · [Before (L24790-L24791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L24790-L24791)

```diff
-                 const qU = await this.bridge.request(`${yU}.signInSilently`, {});
-                 return (0, Lo.g)(yU, qU), "reason" in qU ? (console.log(`No silent ${UU} sign-in: ${qU.reason}`), "dismissed" === qU.reason && (0, No.o)(), {
+                 const tU = await this.bridge.request(`${FU}.signInSilently`, {});
+                 return (0, Ou.g)(FU, tU), "reason" in tU ? (console.log(`No silent ${UU} sign-in: ${tU.reason}`), "dismissed" === tU.reason && (0, Mu.r)(), {
```

#### 1424. `bundles/bloxd.io/main.js` (Changed code · before: `L24793` → after: `L24983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L24983) · [Before (L24793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L24793)

```diff
-                   asked: (0, Lo.f)(qU)
+                   asked: (0, Ou.e)(tU)
```

#### 1425. `bundles/bloxd.io/main.js` (Changed code · before: `L24795` → after: `L24985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L24985) · [Before (L24795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L24795)

```diff
-                   credential: (0, zo.d)(this.bridge, qU),
+                   credential: (0, Xu.g)(this.bridge, tU),
```

#### 1426. `bundles/bloxd.io/main.js` (Changed code · before: `L24823` → after: `L25013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L25013) · [Before (L24823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L24823)

```diff
-                 if (void 0 !== RU && MU.whamm !== RU) throw new Ho.b(`The ${MU.type} login now goes to another account`);
+                 if (void 0 !== aU && NU.whamm !== aU) throw new Iu.e(`The ${NU.type} login now goes to another account`);
```

#### 1427. `bundles/bloxd.io/main.js` (Changed code · before: `L24829` → after: `L25019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L25019) · [Before (L24829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L24829)

```diff
-                 return (0, go.f)(UU.accountId) ? {
+                 return (0, lu.e)(UU.accountId) ? {
```

#### 1428. `bundles/bloxd.io/main.js` (Changed code · before: `L24836-L24837` → after: `L25026-L25027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25026-L25027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L25026-L25027) · [Before (L24836-L24837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L24836-L24837)

```diff
-                 const yU = (0, Ho.p)(RU);
-                 return "switchNeedsConfirm" === (null === yU || void 0 === yU ? void 0 : yU.errorCode) ? this.offerSwitch(UU, oU, yU.name) : null !== yU ? console.log(`The index server refused the silent ${UU} login: ${yU.errorCode}`) : console.warn(`Failed to log in with ${UU} a … [truncated]
+                 const FU = (0, Iu.x)(aU);
+                 return "switchNeedsConfirm" === (null === FU || void 0 === FU ? void 0 : FU.errorCode) ? this.offerSwitch(UU, uU, FU.name) : null !== FU ? console.log(`The index server refused the silent ${UU} login: ${FU.errorCode}`) : console.warn(`Failed to log in with ${UU} a … [truncated]
```

#### 1429. `bundles/bloxd.io/main.js` (Changed code · before: `L24844` → after: `L25034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L25034) · [Before (L24844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L24844)

```diff
-                   const yU = !(0, No.l)() && jo(oU);
+                   const FU = !(0, Mu.n)() && mu(uU);
```

#### 1430. `bundles/bloxd.io/main.js` (Changed code · before: `L24850` → after: `L25040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L25040) · [Before (L24850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L24850)

```diff
-               Uo.e.set({
+               du.d.set({
```

#### 1431. `bundles/bloxd.io/main.js` (Changed code · before: `L24855` → after: `L25045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L25045) · [Before (L24855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L24855)

```diff
-                     Uo.e.set({
+                     du.d.set({
```

#### 1432. `bundles/bloxd.io/main.js` (Changed code · before: `L24857` → after: `L25047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L25047) · [Before (L24857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L24857)

```diff
-                     }), (0, go.m)(oU.accountId, !0);
+                     }), (0, lu.j)(uU.accountId, !0);
```

#### 1433. `bundles/bloxd.io/main.js` (Changed code · before: `L24866` → after: `L25056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L25056) · [Before (L24866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L24866)

```diff
-                     Uo.e.set({
+                     du.d.set({
```

#### 1434. `bundles/bloxd.io/main.js` (Changed code · before: `L24868` → after: `L25058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L25058) · [Before (L24868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L24868)

```diff
-                     }), (0, go.m)(oU.accountId, !1)
+                     }), (0, lu.j)(uU.accountId, !1)
```

#### 1435. `bundles/bloxd.io/main.js` (Changed code · before: `L24874-L24875` → after: `L25064-L25065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25064-L25065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L25064-L25065) · [Before (L24874-L24875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L24874-L24875)

```diff
-           var uo = yU(2291),
-             Xo = yU(2244),
+           var Yu = FU(2351),
+             Vu = FU(2295),
```

#### 1436. `bundles/bloxd.io/main.js` (Changed code · before: `L24877` → after: `L25067`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L25067) · [Before (L24877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L24877)

```diff
-           const Wo = `${MU.e.CRAZY_GAMES}:login:cg_page`;
+           const UF = `${NU.d.CRAZY_GAMES}:login:cg_page`;
```

#### 1437. `bundles/bloxd.io/main.js` (Changed code · before: `L24898` → after: `L25088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L25088) · [Before (L24898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L24898)

```diff
-               whenOnHomepage: vo.i,
+               whenOnHomepage: Ru.h,
```

#### 1438. `bundles/bloxd.io/main.js` (Changed code · before: `L24916` → after: `L25106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L25106) · [Before (L24916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L24916)

```diff
-             if ((0, cU.l)("pending"), await fU.appBridge.ready, wy && UU.usesAppCheck() && await (fo ??= new Promise((UU => {
+             if ((0, YU.i)("pending"), await Nu.appBridge.ready, iF && UU.usesAppCheck() && await (tF ??= new Promise((UU => {
```

#### 1439. `bundles/bloxd.io/main.js` (Changed code · before: `L24921` → after: `L25111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L25111) · [Before (L24921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L24921)

```diff
-               })), fo), UU.usesAppCheck()) return (0, cU.l)("appCheck"), To(yU);
+               })), tF), UU.usesAppCheck()) return (0, YU.i)("appCheck"), vu(FU);
```

#### 1440. `bundles/bloxd.io/main.js` (Changed code · before: `L24930` → after: `L25120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L25120) · [Before (L24930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L24930)

```diff
-               RU = (0, AU.m)();
+               aU = (0, JU.j)();
```

#### 1441. `bundles/bloxd.io/main.js` (Changed code · before: `L24932` → after: `L25122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L25122) · [Before (L24932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L24932)

```diff
-               (0, cU.l)("a");
+               (0, YU.i)("a");
```

#### 1442. `bundles/bloxd.io/main.js` (Changed code · before: `L24944` → after: `L25134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L25134) · [Before (L24944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L24944)

```diff
-               qU.x.a = await (null !== yU && void 0 !== yU ? yU : HU.j.whenTurnstileLoaded().then((() => HU.j.getTurnstileToken(UU.whamm, oU)))).catch((UU => (console.error("Failed to get token via method A:", UU), (0, HU.f)(UU) || (0, AU.o)(), null)))
+               tU.x.a = await (null !== FU && void 0 !== FU ? FU : SU.l.whenTurnstileLoaded().then((() => SU.l.getTurnstileToken(UU.whamm, uU)))).catch((UU => (console.error("Failed to get token via method A:", UU), (0, SU.g)(UU) || (0, JU.l)(), null)))
```

#### 1443. `bundles/bloxd.io/main.js` (Changed code · before: `L24947` → after: `L25137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L25137) · [Before (L24947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L24947)

```diff
-             null !== qU.x.a ? qU.x.w = null !== (DU = null === (kU = (0, bU.b)()) || void 0 === kU ? void 0 : kU.id) && void 0 !== DU ? DU : null : ((0, cU.l)(RU ? "a_b" : "b"), qU.x.b = await Uy());
+             null !== tU.x.a ? tU.x.w = null !== (gU = null === (nU = (0, ZU.d)()) || void 0 === nU ? void 0 : nU.id) && void 0 !== gU ? gU : null : ((0, YU.i)(aU ? "a_b" : "b"), tU.x.b = await aF());
```

#### 1444. `bundles/bloxd.io/main.js` (Changed code · before: `L24949-L24950` → after: `L25139-L25140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25139-L25140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L25139-L25140) · [Before (L24949-L24950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L24949-L24950)

```diff
-             for (const VU in qU.x)(0, gU.P)(qU.x[VU]) && delete qU.x[VU];
-             if (0 === Object.keys(qU.x).length) throw new po.e("No anti-bot token, as both methods failed");
+             for (const pU in tU.x)(0, BU.Q)(tU.x[pU]) && delete tU.x[pU];
+             if (0 === Object.keys(tU.x).length) throw new su.b("No anti-bot token, as both methods failed");
```

#### 1445. `bundles/bloxd.io/main.js` (Changed code · before: `L24955-L24956` → after: `L25145-L25146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25145-L25146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L25145-L25146) · [Before (L24955-L24956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L24955-L24956)

```diff
-               if ((0, gU.P)(qU.x.w) || !(nU instanceof VU.b) || 400 !== nU.httpCode) throw nU;
-               console.error("The index refused a code for the page's extra Turnstile widget's token:", nU), (0, cU.l)("a_b");
+               if ((0, BU.Q)(tU.x.w) || !(AU instanceof pU.c) || 400 !== AU.httpCode) throw AU;
+               console.error("The index refused a code for the page's extra Turnstile widget's token:", AU), (0, YU.i)("a_b");
```

#### 1446. `bundles/bloxd.io/main.js` (Changed code · before: `L24958` → after: `L25148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L25148) · [Before (L24958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L24958)

```diff
-               if (null === UU) throw new po.e("No anti-bot token, as the index refused the Turnstile widget and method B failed");
+               if (null === UU) throw new su.b("No anti-bot token, as the index refused the Turnstile widget and method B failed");
```

#### 1447. `bundles/bloxd.io/main.js` (Changed code · before: `L24989` → after: `L25179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L25179) · [Before (L24989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L24989)

```diff
-               return !!(0, AU.k)(oU, Date.now()) && (UU(), this.hasDoneOneTimeCleanup = !0, !0)
+               return !!(0, JU.g)(uU, Date.now()) && (UU(), this.hasDoneOneTimeCleanup = !0, !0)
```

#### 1448. `bundles/bloxd.io/main.js` (Changed code · before: `L24998` → after: `L25188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L25188) · [Before (L24998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L24998)

```diff
-                 const yU = JSON.parse(null !== (oU = YU.k.getItem(this.storageKey)) && void 0 !== oU ? oU : "{}");
+                 const FU = JSON.parse(null !== (uU = cU.g.getItem(this.storageKey)) && void 0 !== uU ? uU : "{}");
```

#### 1449. `bundles/bloxd.io/main.js` (Changed code · before: `L25009` → after: `L25199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L25199) · [Before (L25009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L25009)

```diff
-               this.hadFreshCodeAtBoot = !(0, AU.h)(UU, Date.now()), this.hadAccountCodeAtBoot = (0, AU.e)(UU), oo.e || (0, AU.m)() && this.hadFreshCodeAtBoot || QU.d.preload()
+               this.hadFreshCodeAtBoot = !(0, JU.e)(UU, Date.now()), this.hadAccountCodeAtBoot = (0, JU.d)(UU), Au.e || (0, JU.j)() && this.hadFreshCodeAtBoot || zU.d.preload()
```

#### 1450. `bundles/bloxd.io/main.js` (Changed code · before: `L25014` → after: `L25204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L25204) · [Before (L25014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L25014)

```diff
-               let RU = null !== (yU = this.cache[qU]) && void 0 !== yU ? yU : null;
+               let aU = null !== (FU = this.cache[tU]) && void 0 !== FU ? FU : null;
```

#### 1451. `bundles/bloxd.io/main.js` (Changed code · before: `L25028` → after: `L25218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L25218) · [Before (L25028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L25028)

```diff
-               return null === UU.whamm ? null : (0, AU.r)(UU.whamm, UU.type)
+               return null === UU.whamm ? null : (0, JU.p)(UU.whamm, UU.type)
```

#### 1452. `bundles/bloxd.io/main.js` (Changed code · before: `L25033` → after: `L25223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L25223) · [Before (L25033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L25033)

```diff
-               YU.k.setItem(this.storageKey, JSON.stringify(UU))
+               cU.g.setItem(this.storageKey, JSON.stringify(UU))
```

#### 1453. `bundles/bloxd.io/main.js` (Changed code · before: `L25038` → after: `L25228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L25228) · [Before (L25038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L25038)

```diff
-               null !== (null !== (oU = this.cache[yU]) && void 0 !== oU ? oU : null) && (delete this.cache[yU], await this.onCacheUpdated())
+               null !== (null !== (uU = this.cache[FU]) && void 0 !== uU ? uU : null) && (delete this.cache[FU], await this.onCacheUpdated())
```

#### 1454. `bundles/bloxd.io/main.js` (Changed code · before: `L25045` → after: `L25235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L25235) · [Before (L25045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L25045)

```diff
-             const oU = YU.k.getItem("pendingRecentlyPlayedJoin");
+             const uU = cU.g.getItem("pendingRecentlyPlayedJoin");
```

#### 1455. `bundles/bloxd.io/main.js` (Changed code · before: `L25048-L25049` → after: `L25238-L25239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25238-L25239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L25238-L25239) · [Before (L25048-L25049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L25048-L25049)

```diff
-               qU = [oU[0], oU[1], oU[2], UU ? yU : null, yU];
-             YU.k.setItem("pendingRecentlyPlayedJoin", qU)
+               tU = [uU[0], uU[1], uU[2], UU ? FU : null, FU];
+             cU.g.setItem("pendingRecentlyPlayedJoin", tU)
```

#### 1456. `bundles/bloxd.io/main.js` (Changed code · before: `L25053` → after: `L25243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L25243) · [Before (L25053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L25053)

```diff
-           }), 6e4), KU.m.subscribe("leaveGame", (() => {
+           }), 6e4), qU.h.subscribe("leaveGame", (() => {
```

#### 1457. `bundles/bloxd.io/main.js` (Changed code · before: `L25062` → after: `L25252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L25252) · [Before (L25062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L25062)

```diff
-                 }, this._newPlayerDeal = FU, this._gifting = lU, this.whamm = null !== kU && void 0 !== kU ? kU : function(UU) {
+                 }, this._newPlayerDeal = CU, this._gifting = iU, this.whamm = null !== nU && void 0 !== nU ? nU : function(UU) {
```

#### 1458. `bundles/bloxd.io/main.js` (Changed code · before: `L25064` → after: `L25254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L25254) · [Before (L25064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L25064)

```diff
-                   return UU["3PSIDMC"] ? null === (oU = (0, qU.d)(UU["3PSIDMC"])) || void 0 === oU ? void 0 : oU.x : null
+                   return UU["3PSIDMC"] ? null === (uU = (0, tU.b)(UU["3PSIDMC"])) || void 0 === uU ? void 0 : uU.x : null
```

#### 1459. `bundles/bloxd.io/main.js` (Changed code · before: `L25094` → after: `L25284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L25284) · [Before (L25094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L25094)

```diff
-               this.recentlyPlayedGames = UU, YU.k.setItem("recentlyPlayedGames", UU), this.publishUpdateIfCurrent()
+               this.recentlyPlayedGames = UU, cU.g.setItem("recentlyPlayedGames", UU), this.publishUpdateIfCurrent()
```

#### 1460. `bundles/bloxd.io/main.js` (Changed code · before: `L25097` → after: `L25287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L25287) · [Before (L25097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L25097)

```diff
-               Ry = [this.playerName, UU, oU, null, Date.now()], YU.k.setItem("pendingRecentlyPlayedJoin", Ry), this.setRecentlyPlayedGames(wU(this.recentlyPlayedGames, UU, oU))
+               NF = [this.playerName, UU, uU, null, Date.now()], cU.g.setItem("pendingRecentlyPlayedJoin", NF), this.setRecentlyPlayedGames(bU(this.recentlyPlayedGames, UU, uU))
```

#### 1461. `bundles/bloxd.io/main.js` (Changed code · before: `L25100` → after: `L25290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L25290) · [Before (L25100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L25100)

```diff
-               const UU = YU.k.getItem("pendingRecentlyPlayedJoin");
+               const UU = cU.g.getItem("pendingRecentlyPlayedJoin");
```

#### 1462. `bundles/bloxd.io/main.js` (Changed code · before: `L25103` → after: `L25293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L25293) · [Before (L25103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L25103)

```diff
-               Date.now() - (null !== qU && void 0 !== qU ? qU : RU) >= 3e5 || DU()(VU, this.recentlyPlayedGames) ? YU.k.removeItem("pendingRecentlyPlayedJoin") : this.recentlyPlayedGames = VU
+               Date.now() - (null !== tU && void 0 !== tU ? tU : aU) >= 3e5 || gU()(pU, this.recentlyPlayedGames) ? cU.g.removeItem("pendingRecentlyPlayedJoin") : this.recentlyPlayedGames = pU
```

#### 1463. `bundles/bloxd.io/main.js` (Changed code · before: `L25107` → after: `L25297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L25297) · [Before (L25107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L25107)

```diff
-                 UU === this && KU.m.MT("userContextUpdated", UU)
+                 UU === this && qU.h.ao("userContextUpdated", UU)
```

#### 1464. `bundles/bloxd.io/main.js` (Changed code · before: `L25140` → after: `L25330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L25330) · [Before (L25140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L25140)

```diff
-               return this.availableUserContextTypes.some((oU => oU !== MU.e.ANONYMOUS && oU !== UU))
+               return this.availableUserContextTypes.some((uU => uU !== NU.d.ANONYMOUS && uU !== UU))
```

#### 1465. `bundles/bloxd.io/main.js` (Changed code · before: `L25143` → after: `L25333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L25333) · [Before (L25143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L25143)

```diff
-               return null === this.type || this.type === MU.e.ANONYMOUS ? null : this.whamm
+               return null === this.type || this.type === NU.d.ANONYMOUS ? null : this.whamm
```

#### 1466. `bundles/bloxd.io/main.js` (Changed code · before: `L25192` → after: `L25382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L25382) · [Before (L25192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L25192)

```diff
-               return (0, CU.u)(this.ranks, this.getPlayerName(), nU.b)
+               return (0, eU.s)(this.ranks, this.getPlayerName(), AU.b)
```

#### 1467. `bundles/bloxd.io/main.js` (Changed code · before: `L25200` → after: `L25390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L25390) · [Before (L25200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L25200)

```diff
-               return HU.j.showWidgetPopupWhile(UU), (0, Do.l)(UU),
+               return SU.l.showWidgetPopupWhile(UU), (0, xu.m)(UU),
```

#### 1468. `bundles/bloxd.io/main.js` (Changed code · before: `L25206` → after: `L25396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L25396) · [Before (L25206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L25206)

```diff
-                     Qo(`${so.ob}:${(0,cU.G)()}`, performance.now() - oU)
+                     Qu(`${yu.xb}:${(0,YU.I)()}`, performance.now() - uU)
```

#### 1469. `bundles/bloxd.io/main.js` (Changed code · before: `L25213` → after: `L25403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L25403) · [Before (L25213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L25213)

```diff
-                 (0, Po.g)(UU) && qy.getTrafficCode(this, "refetch").catch((() => {}))
+                 (0, Uu.f)(UU) && nF.getTrafficCode(this, "refetch").catch((() => {}))
```

#### 1470. `bundles/bloxd.io/main.js` (Changed code · before: `L25234` → after: `L25424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L25424) · [Before (L25234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L25234)

```diff
-           }, null, [], !1, null, [], null, null, [], 0, TU.e, !1, !1, null, !1);
+           }, null, [], !1, null, [], null, null, [], 0, oU.d, !1, !1, null, !1);
```

#### 1471. `bundles/bloxd.io/main.js` (Changed code · before: `L25246-L25247` → after: `L25436-L25437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25436-L25437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L25436-L25437) · [Before (L25246-L25247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L25246-L25247)

```diff
-             xU.l.firebase().then((oU => null === oU || void 0 === oU ? void 0 : oU.signOut(UU))).catch((UU => {
-               console.error("Failed to sign out of Firebase:", UU), (0, eo.jm)(new Error("Failed to sign out of Firebase"), {
+             jU.i.firebase().then((uU => null === uU || void 0 === uU ? void 0 : uU.signOut(UU))).catch((UU => {
+               console.error("Failed to sign out of Firebase:", UU), (0, Eu.OL)(new Error("Failed to sign out of Firebase"), {
```

#### 1472. `bundles/bloxd.io/main.js` (Changed code · before: `L25253-L25254` → after: `L25443-L25444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25443-L25444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L25443-L25444) · [Before (L25253-L25254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L25253-L25254)

```diff
-               [MU.e.GOOGLE]: () => {
-                 Ty(MU.e.GOOGLE)
+               [NU.d.GOOGLE]: () => {
+                 LF(NU.d.GOOGLE)
```

#### 1473. `bundles/bloxd.io/main.js` (Changed code · before: `L25256` → after: `L25446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L25446) · [Before (L25256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L25256)

```diff
-               [MU.e.DISCORD]: () => {
+               [NU.d.DISCORD]: () => {
```

#### 1474. `bundles/bloxd.io/main.js` (Changed code · before: `L25258` → after: `L25448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L25448) · [Before (L25258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L25258)

```diff
-                 xU.l.discord().then((UU => {
+                 jU.i.discord().then((UU => {
```

#### 1475. `bundles/bloxd.io/main.js` (Changed code · before: `L25262-L25264` → after: `L25452-L25454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25452-L25454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L25452-L25454) · [Before (L25262-L25264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L25262-L25264)

```diff
-               [MU.e.CRAZY_GAMES]: () => {},
-               [MU.e.APPLE]: () => {
-                 Ty(MU.e.APPLE)
+               [NU.d.CRAZY_GAMES]: () => {},
+               [NU.d.APPLE]: () => {
+                 LF(NU.d.APPLE)
```

#### 1476. `bundles/bloxd.io/main.js` (Changed code · before: `L25266-L25267` → after: `L25456-L25457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25456-L25457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L25456-L25457) · [Before (L25266-L25267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L25266-L25267)

```diff
-               [MU.e.MICROSOFT]: () => {
-                 Ty(MU.e.MICROSOFT)
+               [NU.d.MICROSOFT]: () => {
+                 LF(NU.d.MICROSOFT)
```

#### 1477. `bundles/bloxd.io/main.js` (Changed code · before: `L25269-L25271` → after: `L25459-L25461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25459-L25461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L25459-L25461) · [Before (L25269-L25271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L25269-L25271)

```diff
-               [MU.e.MSN]: () => {},
-               [MU.e.PLAY_GAMES]: () => {
-                 Cy().signOut(MU.e.PLAY_GAMES)
+               [NU.d.MSN]: () => {},
+               [NU.d.PLAY_GAMES]: () => {
+                 vF().signOut(NU.d.PLAY_GAMES)
```

#### 1478. `bundles/bloxd.io/main.js` (Changed code · before: `L25273-L25274` → after: `L25463-L25464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25463-L25464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L25463-L25464) · [Before (L25273-L25274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L25273-L25274)

```diff
-               [MU.e.GAME_CENTER]: () => {
-                 Cy().signOut(MU.e.GAME_CENTER)
+               [NU.d.GAME_CENTER]: () => {
+                 vF().signOut(NU.d.GAME_CENTER)
```

#### 1479. `bundles/bloxd.io/main.js` (Changed code · before: `L25278-L25282` → after: `L25468-L25472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25468-L25472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L25468-L25472) · [Before (L25278-L25282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L25278-L25282)

```diff
-               [MU.e.GOOGLE]: "/index/google/login",
-               [MU.e.APPLE]: "/index/apple/login",
-               [MU.e.MICROSOFT]: "/index/microsoft/login",
-               [MU.e.GAME_CENTER]: "/index/game-center/login",
-               [MU.e.PLAY_GAMES]: "/index/play-games/login"
+               [NU.d.GOOGLE]: "/index/google/login",
+               [NU.d.APPLE]: "/index/apple/login",
+               [NU.d.MICROSOFT]: "/index/microsoft/login",
+               [NU.d.GAME_CENTER]: "/index/game-center/login",
+               [NU.d.PLAY_GAMES]: "/index/play-games/login"
```

#### 1480. `bundles/bloxd.io/main.js` (Changed code · before: `L25298` → after: `L25488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L25488) · [Before (L25298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L25298)

```diff
-                   yU.prefetchDeferredTrafficCode(), (0, ao.setClientAnalyticsUserContext)(null !== (oU = this.userContexts.get(this.currentUserContextType)) && void 0 !== oU ? oU : null), KU.m.MT("userContextUpdated", yU), this.isCurrentUserContextUpdating = !1, this.shouldPublis … [truncated]
+                   FU.prefetchDeferredTrafficCode(), (0, zu.setClientAnalyticsUserContext)(null !== (uU = this.userContexts.get(this.currentUserContextType)) && void 0 !== uU ? uU : null), qU.h.ao("userContextUpdated", FU), this.isCurrentUserContextUpdating = !1, this.shouldPublis … [truncated]
```

#### 1481. `bundles/bloxd.io/main.js` (Changed code · before: `L25310` → after: `L25500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L25500) · [Before (L25310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L25310)

```diff
-                 loadGuest: () => this.getOrCreateUserContext(MU.e.ANONYMOUS, io.LOGIN),
+                 loadGuest: () => this.getOrCreateUserContext(NU.d.ANONYMOUS, FF.LOGIN),
```

#### 1482. `bundles/bloxd.io/main.js` (Changed code · before: `L25315` → after: `L25505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L25505) · [Before (L25315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L25315)

```diff
-                   const qU = await this.getOrCreateUserContext(MU.e.ANONYMOUS, io.LOGIN);
+                   const tU = await this.getOrCreateUserContext(NU.d.ANONYMOUS, FF.LOGIN);
```

#### 1483. `bundles/bloxd.io/main.js` (Changed code · before: `L25329` → after: `L25519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L25519) · [Before (L25329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L25329)

```diff
-                   this.userContexts.set(UU.type, UU), this.onFirstUserContext(UU), YU.k.setItem("recentlyPlayedGames", UU.getRecentlyPlayedGames()), this.updateCurrentUserContext(UU.type)
+                   this.userContexts.set(UU.type, UU), this.onFirstUserContext(UU), cU.g.setItem("recentlyPlayedGames", UU.getRecentlyPlayedGames()), this.updateCurrentUserContext(UU.type)
```

#### 1484. `bundles/bloxd.io/main.js` (Changed code · before: `L25343` → after: `L25533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L25533) · [Before (L25343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L25343)

```diff
-               this.isCurrentUserContextUpdating || (this.isCurrentUserContextUpdating = !0, KU.m.MT("userContextIsUpdating"))
+               this.isCurrentUserContextUpdating || (this.isCurrentUserContextUpdating = !0, qU.h.ao("userContextIsUpdating"))
```

#### 1485. `bundles/bloxd.io/main.js` (Changed code · before: `L25362` → after: `L25552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L25552) · [Before (L25362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L25362)

```diff
-               return await this.synchronize((async () => this.currentUserContextType !== MU.e.ANONYMOUS ? (console.log("CrazyGames login on CrazyGames ignored: the player is", this.currentUserContextType), "ignored") : this.hadCrazyGamesUser ? (console.log("CrazyGames login on Cr … [truncated]
+               return await this.synchronize((async () => this.currentUserContextType !== NU.d.ANONYMOUS ? (console.log("CrazyGames login on CrazyGames ignored: the player is", this.currentUserContextType), "ignored") : this.hadCrazyGamesUser ? (console.log("CrazyGames login on Cr … [truncated]
```

#### 1486. `bundles/bloxd.io/main.js` (Changed code · before: `L25368` → after: `L25558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L25558) · [Before (L25368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L25368)

```diff
-                 throw console.error(`Failed to set current user context to ${UU}:`, oU.message), yU !== io.LINK && IU.f.reloadIfScheduled(), this.currentUserContextType === UU ? this.updateCurrentUserContext(null) : this.updateCurrentUserContext(this.currentUserContextType), oU
+                 throw console.error(`Failed to set current user context to ${UU}:`, uU.message), FU !== FF.LINK && XU.h.reloadIfScheduled(), this.currentUserContextType === UU ? this.updateCurrentUserContext(null) : this.updateCurrentUserContext(this.currentUserContextType), uU
```

#### 1487. `bundles/bloxd.io/main.js` (Changed code · before: `L25378` → after: `L25568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L25568) · [Before (L25378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L25378)

```diff
-                 null === this.tryGetUserContext(MU.e.ANONYMOUS) && await this.createUserContext(MU.e.ANONYMOUS, io.LOGIN, !1, !1, !0)
+                 null === this.tryGetUserContext(NU.d.ANONYMOUS) && await this.createUserContext(NU.d.ANONYMOUS, FF.LOGIN, !1, !1, !0)
```

#### 1488. `bundles/bloxd.io/main.js` (Changed code · before: `L25386-L25387` → after: `L25577-L25578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25577-L25578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L25577-L25578) · [Before (L25386-L25387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L25386-L25387)

```diff
-                 if (yU && this.onCurrentUserContextIsUpdating(), (0, SU.c)() === UU && await (0, uU.t)(), !yU) return console.log("Sign Out pressed on an account the page has since left: keeping the page where it is"), void((null === (qU = this.userContexts.get(MU.e.ANONYMOUS)) | … [truncated]
-                 await this.setCurrentUserContextNow(MU.e.ANONYMOUS, !0, io.LOGIN, !1), this.userContexts.get(MU.e.ANONYMOUS).hasLogin() && (await (0, uU.t)(), await this.setCurrentUserContextNow(MU.e.ANONYMOUS, !0, io.LOGIN, !1))
+                 if (tU && this.onCurrentUserContextIsUpdating(), uU || (0, lU.d)() !== UU || await (0, TU.t)(), !tU) return console.log("Sign Out pressed on an account the page has since left: keeping the page where it is"), void((null === (aU = this.userContexts.get(NU.d.ANONYMO … [truncated]
+                 await this.setCurrentUserContextNow(NU.d.ANONYMOUS, !0, FF.LOGIN, !1), this.userContexts.get(NU.d.ANONYMOUS).hasLogin() && (await (0, TU.t)(), await this.setCurrentUserContextNow(NU.d.ANONYMOUS, !0, FF.LOGIN, !1))
```

#### 1489. `bundles/bloxd.io/main.js` (Changed code · before: `L25391-L25392` → after: `L25582-L25583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25582-L25583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L25582-L25583) · [Before (L25391-L25392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L25391-L25392)

```diff
-               const UU = this.userContexts.get(MU.e.ANONYMOUS);
-               return (null === UU || void 0 === UU ? void 0 : UU.whamm) === (0, SU.c)() && UU.whamm !== this.currentAccountId() && !UU.hasLogin()
+               const UU = this.userContexts.get(NU.d.ANONYMOUS);
+               return (null === UU || void 0 === UU ? void 0 : UU.whamm) === (0, lU.d)() && UU.whamm !== this.currentAccountId() && !UU.hasLogin()
```

#### 1490. `bundles/bloxd.io/main.js` (Changed code · before: `L25402` → after: `L25593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L25593) · [Before (L25402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L25402)

```diff
-               null !== oU && (0, ZU.b)(oU) && await Cy().refresh.refreshIfDue(oU, this.userContexts.get(oU));
+               null !== uU && (0, dU.e)(uU) && await vF().refresh.refreshIfDue(uU, this.userContexts.get(uU));
```

#### 1491. `bundles/bloxd.io/main.js` (Changed code · before: `L25405` → after: `L25596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L25596) · [Before (L25405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L25405)

```diff
-                 if ((0, ZU.b)(this.currentUserContextType)) return this.userContexts.get(this.currentUserContextType);
+                 if ((0, dU.e)(this.currentUserContextType)) return this.userContexts.get(this.currentUserContextType);
```

#### 1492. `bundles/bloxd.io/main.js` (Changed code · before: `L25411` → after: `L25602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L25602) · [Before (L25411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L25411)

```diff
-                   throw console.error("Failed to get current user context:", UU.message), IU.f.reloadIfScheduled(), this.updateCurrentUserContext(null), UU
+                   throw console.error("Failed to get current user context:", UU.message), XU.h.reloadIfScheduled(), this.updateCurrentUserContext(null), UU
```

#### 1493. `bundles/bloxd.io/main.js` (Changed code · before: `L25444` → after: `L25635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L25635) · [Before (L25444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L25444)

```diff
-               return null !== (yU = this.tryGetUserContext(UU)) && void 0 !== yU ? yU : await this.createUserContext(UU, oU, qU)
+               return null !== (FU = this.tryGetUserContext(UU)) && void 0 !== FU ? FU : await this.createUserContext(UU, uU, tU)
```

#### 1494. `bundles/bloxd.io/main.js` (Changed code · before: `L25448` → after: `L25639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L25639) · [Before (L25448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L25448)

```diff
-               return oU && !((0, ZU.b)(UU) ? oU.isPastHardExpiry() : oU.hasExpired()) ? oU : null
+               return uU && !((0, dU.e)(UU) ? uU.isPastHardExpiry() : uU.hasExpired()) ? uU : null
```

#### 1495. `bundles/bloxd.io/main.js` (Changed code · before: `L25455` → after: `L25646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L25646) · [Before (L25455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L25455)

```diff
-               if ((0, ZU.b)(UU)) throw new Error(`${UU} logs in only through GameAccountLogin`);
+               if ((0, dU.e)(UU)) throw new Error(`${UU} logs in only through GameAccountLogin`);
```

#### 1496. `bundles/bloxd.io/main.js` (Changed code · before: `L25459` → after: `L25650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L25650) · [Before (L25459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L25459)

```diff
-                       return this.getOrCreateUserContext(MU.e.ANONYMOUS, oU);
+                       return this.getOrCreateUserContext(NU.d.ANONYMOUS, uU);
```

#### 1497. `bundles/bloxd.io/main.js` (Changed code · before: `L25464` → after: `L25655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L25655) · [Before (L25464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L25464)

```diff
-                 kU = UU === MU.e.CRAZY_GAMES;
+                 nU = UU === NU.d.CRAZY_GAMES;
```

#### 1498. `bundles/bloxd.io/main.js` (Changed code · before: `L25467-L25471` → after: `L25658-L25665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25658-L25665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L25658-L25665) · [Before (L25467-L25471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L25467-L25471)

```diff
-                   case MU.e.ANONYMOUS:
-                     return await ry(!(0, jU.isDiscordClient)(), RU, oo.e && qy.hadAccountCodeAtBoot);
-                   case MU.e.GOOGLE:
-                   case MU.e.APPLE:
-                   case MU.e.MICROSOFT: {
+                   case NU.d.ANONYMOUS:
+                     return await yF(!(0, fU.isDiscordClient)(), {
+                       atBootStart: aU,
+                       trafficCodeWaitsForLogin: Au.e && nF.hadAccountCodeAtBoot
+                     });
+                   case NU.d.GOOGLE:
+                   case NU.d.APPLE:
+                   case NU.d.MICROSOFT: {
```

#### 1499. `bundles/bloxd.io/main.js` (Changed code · before: `L25474` → after: `L25668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L25668) · [Before (L25474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L25474)

```diff
-                         const yU = await xU.l.firebase();
+                         const FU = await jU.i.firebase();
```

#### 1500. `bundles/bloxd.io/main.js` (Changed code · before: `L25492` → after: `L25686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L25686) · [Before (L25492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L25492)

```diff
-                           return qU ? "auth/popup-closed-by-user" === yU.code || "auth/cancelled-popup-request" === yU.code ? (VU = !1, RU = yU.code, kU = "sign_in_closed") : (RU = (0, wo.A)(yU.code.replace("auth/", "").replaceAll("-", " ")), "auth/popup-blocked" === yU.code ? kU … [truncated]
+                           return tU ? "auth/popup-closed-by-user" === FU.code || "auth/cancelled-popup-request" === FU.code ? (pU = !1, aU = FU.code, nU = "sign_in_closed") : (aU = (0, Gu.x)(FU.code.replace("auth/", "").replaceAll("-", " ")), "auth/popup-blocked" === FU.code ? nU … [truncated]
```

#### 1501. `bundles/bloxd.io/main.js` (Changed code · before: `L25507` → after: `L25701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L25701) · [Before (L25507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L25507)

```diff
-                     return await Hy(UU, new Xo.b(kU), VU, oU)
+                     return await rF(UU, new Vu.c(nU), pU, uU)
```

#### 1502. `bundles/bloxd.io/main.js` (Changed code · before: `L25509` → after: `L25703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L25703) · [Before (L25509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L25509)

```diff
-                   case MU.e.DISCORD: {
+                   case NU.d.DISCORD: {
```

#### 1503. `bundles/bloxd.io/main.js` (Changed code · before: `L25515` → after: `L25709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L25709) · [Before (L25515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L25515)

```diff
-                         const oU = await xU.l.discordActivity();
+                         const uU = await jU.i.discordActivity();
```

#### 1504. `bundles/bloxd.io/main.js` (Changed code · before: `L25532` → after: `L25726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L25726) · [Before (L25532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L25532)

```diff
-                           return await jy(`${vU.clientSideServerUrls.indexUrl}/index/discord/log-event`, {
+                           return await HF(`${IU.clientSideServerUrls.indexUrl}/index/discord/log-event`, {
```

#### 1505. `bundles/bloxd.io/main.js` (Changed code · before: `L25534` → after: `L25728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L25728) · [Before (L25534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L25534)

```diff
-                             bloxdClientEnvironment: Ko.b.clientEnvironment,
+                             bloxdClientEnvironment: Pu.c.clientEnvironment,
```

#### 1506. `bundles/bloxd.io/main.js` (Changed code · before: `L25538` → after: `L25732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L25732) · [Before (L25538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L25538)

```diff
-                           }, qU.getMetricsCookies()).catch(bo.l)
+                           }, tU.getMetricsCookies()).catch(ku.j)
```

#### 1507. `bundles/bloxd.io/main.js` (Changed code · before: `L25560` → after: `L25754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L25754) · [Before (L25560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L25560)

```diff
-                         const oU = await xU.l.discord(),
+                         const uU = await jU.i.discord(),
```

#### 1508. `bundles/bloxd.io/main.js` (Changed code · before: `L25563` → after: `L25757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L25757) · [Before (L25563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L25563)

```diff
-                             if ((0, bo.h)(UU)) throw new Gy(MU.e.DISCORD, bo.e, {
+                             if ((0, ku.f)(UU)) throw new SF(NU.d.DISCORD, ku.d, {
```

#### 1509. `bundles/bloxd.io/main.js` (Changed code · before: `L25580-L25581` → after: `L25774-L25775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25774-L25775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L25774-L25775) · [Before (L25580-L25581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L25580-L25581)

```diff
-                             oU = (0, bo.h)(VU);
-                           throw new Gy(MU.e.DISCORD, oU ? bo.e : null !== (DU = null === VU || void 0 === VU ? void 0 : VU.error) && void 0 !== DU ? DU : null === VU || void 0 === VU ? void 0 : VU.message, {
+                             uU = (0, ku.f)(pU);
+                           throw new SF(NU.d.DISCORD, uU ? ku.d : null !== (gU = null === pU || void 0 === pU ? void 0 : pU.error) && void 0 !== gU ? gU : null === pU || void 0 === pU ? void 0 : pU.message, {
```

#### 1510. `bundles/bloxd.io/main.js` (Changed code · before: `L25596` → after: `L25790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L25790) · [Before (L25596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L25596)

```diff
-                       if (!UU) throw new Gy(MU.e.DISCORD, "No Discord token");
+                       if (!UU) throw new SF(NU.d.DISCORD, "No Discord token");
```

#### 1511. `bundles/bloxd.io/main.js` (Changed code · before: `L25599` → after: `L25793-L25794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25793-L25794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L25793-L25794) · [Before (L25599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L25599)

```diff
-                         DU = (await xU.l.discordActivity()).getInstanceId()
+                         const UU = await jU.i.discordActivity();
+                         gU = UU.getInstanceId()
```

#### 1512. `bundles/bloxd.io/main.js` (Changed code · before: `L25625` → after: `L25820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L25820) · [Before (L25625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L25625)

```diff
-                       } = await jy(`${vU.clientSideServerUrls.indexUrl}/index/discord/login`, {
+                       } = await au((() => HF(`${IU.clientSideServerUrls.indexUrl}/index/discord/login`, {
```

#### 1513. `bundles/bloxd.io/main.js` (Changed code · before: `L25632-L25634` → after: `L25827-L25829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25827-L25829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L25827-L25829) · [Before (L25632-L25634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L25632-L25634)

```diff
-                         onFailedAttempt: bo.m
-                       }, kU, sy()).catch((UU => (Yy(MU.e.DISCORD, UU, oU, qU), console.error("Bad response from the server when trying to login with Discord:", UU), ZU = UU instanceof VU.b && 401 === UU.httpCode, {
-                         error: (0, bo.h)(UU) ? bo.e : (0, Ho.o)(UU, "An error occurred when logging in with Discord! Please report on discord what steps you took to get this error message.")
+                         onFailedAttempt: ku.k
+                       }, nU, EF()))).catch((UU => (ZF(NU.d.DISCORD, UU, uU, tU), console.error("Bad response from the server when trying to login with Discord:", UU), dU = UU instanceof pU.c && 401 === UU.httpCode, {
+                         error: (0, ku.f)(UU) ? ku.d : (0, Iu.u)(UU, "An error occurred when logging in with Discord! Please report on discord what steps you took to get this error message.")
```

#### 1514. `bundles/bloxd.io/main.js` (Changed code · before: `L25636` → after: `L25831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L25831) · [Before (L25636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L25636)

```diff
-                       if (FU) throw new Gy(MU.e.DISCORD, FU, {
+                       if (CU) throw new SF(NU.d.DISCORD, CU, {
```

#### 1515. `bundles/bloxd.io/main.js` (Changed code · before: `L25642` → after: `L25837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L25837) · [Before (L25642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L25642)

```diff
-                         const oU = await xU.l.discordActivity();
+                         const uU = await jU.i.discordActivity();
```

#### 1516. `bundles/bloxd.io/main.js` (Changed code · before: `L25645-L25646` → after: `L25840-L25841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25840-L25841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L25840-L25841) · [Before (L25645-L25646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L25645-L25646)

```diff
-                         if (yU instanceof Error) throw new Gy(MU.e.DISCORD, `Discord authentication failed: ${yU.message}`);
-                         if (!1 === yU) throw new Gy(MU.e.DISCORD, "Discord authentication failed for some unknown reason");
+                         if (FU instanceof Error) throw new SF(NU.d.DISCORD, `Discord authentication failed: ${FU.message}`);
+                         if (!1 === FU) throw new SF(NU.d.DISCORD, "Discord authentication failed for some unknown reason");
```

#### 1517. `bundles/bloxd.io/main.js` (Changed code · before: `L25648` → after: `L25843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L25843) · [Before (L25648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L25648)

```diff
-                         null !== qU && LU.e.get().setCurrentLanguage(qU)
+                         null !== tU && MU.h.get().setCurrentLanguage(tU)
```

#### 1518. `bundles/bloxd.io/main.js` (Changed code · before: `L25650-L25652` → after: `L25845-L25847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25845-L25847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L25845-L25847) · [Before (L25650-L25652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L25650-L25652)

```diff
-                       console.log("Successfully logged in with Discord!"), (0, jU.isDiscordClient)() && Uo.e.holdWebGpuForAccountLoss(AU);
-                       return kU["3PSIDMCPP"] = wU, (0, uo.d)(KU, !0 === OU), new Vy(MU.e.DISCORD, {
-                         authProvider: MU.g.DISCORD,
+                       console.log("Successfully logged in with Discord!"), (0, fU.isDiscordClient)() && du.d.holdWebGpuForAccountLoss(JU);
+                       return nU["3PSIDMCPP"] = bU, (0, Yu.c)(qU, !0 === hU), new AF(NU.d.DISCORD, {
+                         authProvider: NU.e.DISCORD,
```

#### 1519. `bundles/bloxd.io/main.js` (Changed code · before: `L25654` → after: `L25849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L25849) · [Before (L25654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L25654)

```diff
-                       }, hU, PU, pU, kU, KU, mU, !(0, jU.isDiscordClient)(), eU, null !== sU && void 0 !== sU ? sU : [], null !== rU && void 0 !== rU ? rU : null, null !== GU && void 0 !== GU ? GU : null, null !== YU && void 0 !== YU ? YU : [], null !== QU && void 0 !== QU ? QU : … [truncated]
+                       }, WU, KU, xU, nU, qU, LU, !(0, fU.isDiscordClient)(), vU, null !== sU && void 0 !== sU ? sU : [], null !== GU && void 0 !== GU ? GU : null, null !== yU && void 0 !== yU ? yU : null, null !== cU && void 0 !== cU ? cU : [], null !== zU && void 0 !== zU ? zU : … [truncated]
```

#### 1520. `bundles/bloxd.io/main.js` (Changed code · before: `L25657-L25659` → after: `L25852-L25856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25852-L25856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L25852-L25856) · [Before (L25657-L25659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L25657-L25659)

```diff
-                   case MU.e.CRAZY_GAMES: {
-                     const UU = await xU.l.crazyGames();
-                     if (null === UU) throw (0, xo.i)();
+                   case NU.d.CRAZY_GAMES: {
+                     const UU = jU.i.isCrazyGamesReady(),
+                       FU = await jU.i.crazyGames();
+                     var nU;
+                     if (null === FU) throw (0, Bu.l)(null !== (nU = jU.i.crazyGamesUnavailableReason()) && void 0 !== nU ? nU : "unknown", !UU);
```

#### 1521. `bundles/bloxd.io/main.js` (Changed code · before: `L25663-L25664` → after: `L25860-L25861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25860-L25861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L25860-L25861) · [Before (L25663-L25664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L25663-L25664)

```diff
-                       if (!UU) throw new Gy(MU.e.CRAZY_GAMES, "No CrazyGames token");
-                       return await Ny(MU.e.CRAZY_GAMES, "/index/crazy-games/context", {
+                       if (!UU) throw new SF(NU.d.CRAZY_GAMES, "No CrazyGames token");
+                       return await BF(NU.d.CRAZY_GAMES, "/index/crazy-games/context", {
```

#### 1522. `bundles/bloxd.io/main.js` (Changed code · before: `L25667` → after: `L25864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L25864) · [Before (L25667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L25667)

```diff
-                     }(yU, RU), kU = VU.includes(MU.e.ANONYMOUS), ZU = RU.availableUserContextTypes.includes(MU.e.CRAZY_GAMES), nU = qU ? null === (0, uU.h)() : await uU.n;
+                     }(aU, pU), AU = dU.includes(NU.d.ANONYMOUS), oU = pU.availableUserContextTypes.includes(NU.d.CRAZY_GAMES), WU = tU ? null === (0, TU.f)() : await TU.k;
```

#### 1523. `bundles/bloxd.io/main.js` (Changed code · before: `L25669` → after: `L25866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L25866) · [Before (L25669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L25669)

```diff
-                     if (nU ? (console.log("CrazyGames user type: first time"), TU = !0) : kU || ZU ? (console.log("CrazyGames user type: automatic tie required"), TU = !0) : (console.log("CrazyGames user type: account not yet tied and requires prompt"), TU = await UU.doesUserWant … [truncated]
+                     if (WU ? (console.log("CrazyGames user type: first time"), KU = !0) : AU || oU ? (console.log("CrazyGames user type: automatic tie required"), KU = !0) : (console.log("CrazyGames user type: account not yet tied and requires prompt"), KU = await FU.doesUserWant … [truncated]
```

#### 1524. `bundles/bloxd.io/main.js` (Changed code · before: `L25674-L25675` → after: `L25871-L25872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25871-L25872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L25871-L25872) · [Before (L25674-L25675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L25674-L25675)

```diff
-                       if (!UU) throw new Gy(MU.e.CRAZY_GAMES, "No CrazyGames token");
-                       return await zy(MU.e.CRAZY_GAMES, "/index/crazy-games/login", {
+                       if (!UU) throw new SF(NU.d.CRAZY_GAMES, "No CrazyGames token");
+                       return await MF(NU.d.CRAZY_GAMES, "/index/crazy-games/login", {
```

#### 1525. `bundles/bloxd.io/main.js` (Changed code · before: `L25682` → after: `L25879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L25879) · [Before (L25682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L25682)

```diff
-                   case MU.e.MSN: {
+                   case NU.d.MSN: {
```

#### 1526. `bundles/bloxd.io/main.js` (Changed code · before: `L25686-L25687` → after: `L25883-L25884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25883-L25884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L25883-L25884) · [Before (L25686-L25687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L25686-L25687)

```diff
-                     }, VU = (await Ny(MU.e.MSN, "/index/msn/context", RU, qU)).includes(MU.e.ANONYMOUS);
-                     return await zy(MU.e.MSN, "/index/msn/login", {
+                     }, pU = (await BF(NU.d.MSN, "/index/msn/context", aU, tU)).includes(NU.d.ANONYMOUS);
+                     return await MF(NU.d.MSN, "/index/msn/login", {
```

#### 1527. `bundles/bloxd.io/main.js` (Changed code · before: `L25689` → after: `L25886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L25886) · [Before (L25689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L25689)

```diff
-                       preferMsnName: await uU.n && !VU,
+                       preferMsnName: await TU.k && !pU,
```

#### 1528. `bundles/bloxd.io/main.js` (Changed code · before: `L25698-L25699` → after: `L25895-L25896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25895-L25896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L25895-L25896) · [Before (L25698-L25699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L25698-L25699)

```diff
-               })).then((oU => (this.userContexts.set(UU, oU), YU.k.setItem("recentlyPlayedGames", oU.getRecentlyPlayedGames()), this.onFirstUserContext(oU), oU))).catch((oU => {
-                 throw this.userContexts.delete(UU), new Error(`Failed to create ${UU} user context: ${oU.message}`, {
+               })).then((uU => (this.userContexts.set(UU, uU), cU.g.setItem("recentlyPlayedGames", uU.getRecentlyPlayedGames()), this.onFirstUserContext(uU), uU))).catch((uU => {
+                 throw this.userContexts.delete(UU), new Error(`Failed to create ${UU} user context: ${uU.message}`, {
```

#### 1529. `bundles/bloxd.io/main.js` (Changed code · before: `L25712-L25713` → after: `L25909-L25910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25909-L25910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L25909-L25910) · [Before (L25712-L25713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L25712-L25713)

```diff
-             const UU = KU.m.subscribe("userContextUpdated", (oU => {
-               null !== oU.type && (KU.m.unsubscribe(UU), console.log(`Boot login: ${oU.type}, set ${Math.round(performance.now())} ms after page start`))
+             const UU = qU.h.subscribe("userContextUpdated", (uU => {
+               null !== uU.type && (qU.h.unsubscribe(UU), console.log(`Boot login: ${uU.type}, set ${Math.round(performance.now())} ms after page start`))
```

#### 1530. `bundles/bloxd.io/main.js` (Changed code · before: `L25718-L25719` → after: `L25915-L25916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25915-L25916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L25915-L25916) · [Before (L25718-L25719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L25718-L25719)

```diff
-               if (null !== iU || UU || (0, dU.isMobileApp)() || (0, jU.isDiscordClient)() || !(0, AU.m)()) return;
-               const oU = (0, uU.l)((0, uU.o)());
+               if (null !== VU || UU || (0, OU.isMobileApp)() || (0, fU.isDiscordClient)() || !(0, JU.j)()) return;
+               const uU = (0, TU.g)((0, TU.o)());
```

#### 1531. `bundles/bloxd.io/main.js` (Changed code · before: `L25725` → after: `L25922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L25922) · [Before (L25725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L25725)

```diff
-                   token: HU.j.whenTurnstileLoaded().then((() => HU.j.getTurnstileToken(oU, "boot", yU.signal))).then((UU => (qU.issuedAt = Date.now(), UU))),
+                   token: SU.l.whenTurnstileLoaded().then((() => SU.l.getTurnstileToken(uU, "boot", FU.signal))).then((UU => (tU.issuedAt = Date.now(), UU))),
```

#### 1532. `bundles/bloxd.io/main.js` (Changed code · before: `L25730-L25731` → after: `L25927-L25928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25927-L25928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L25927-L25928) · [Before (L25730-L25731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L25730-L25731)

```diff
-                 qU.timedOut = (0, HU.f)(UU)
-               })), (0, cU.l)("a"), iU = qU
+                 tU.timedOut = (0, SU.g)(UU)
+               })), (0, YU.i)("a"), VU = tU
```

#### 1533. `bundles/bloxd.io/main.js` (Changed code · before: `L25738-L25742` → after: `L25935-L25939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25935-L25939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L25935-L25939) · [Before (L25738-L25742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L25738-L25742)

```diff
-               VU = await xU.l.firebase();
-             null !== (null !== (UU = await (null === VU || void 0 === VU ? void 0 : VU.getCurrentUser(MU.e.GOOGLE))) && void 0 !== UU ? UU : null) && DU.push(MU.e.GOOGLE);
-             null !== (null !== (oU = await (null === VU || void 0 === VU ? void 0 : VU.getCurrentUser(MU.e.APPLE))) && void 0 !== oU ? oU : null) && DU.push(MU.e.APPLE);
-             null !== (null !== (yU = await (null === VU || void 0 === VU ? void 0 : VU.getCurrentUser(MU.e.MICROSOFT))) && void 0 !== yU ? yU : null) && DU.push(MU.e.MICROSOFT);
-             const kU = await xU.l.crazyGames();
+               pU = await jU.i.firebase();
+             null !== (null !== (UU = await (null === pU || void 0 === pU ? void 0 : pU.getCurrentUser(NU.d.GOOGLE))) && void 0 !== UU ? UU : null) && gU.push(NU.d.GOOGLE);
+             null !== (null !== (uU = await (null === pU || void 0 === pU ? void 0 : pU.getCurrentUser(NU.d.APPLE))) && void 0 !== uU ? uU : null) && gU.push(NU.d.APPLE);
+             null !== (null !== (FU = await (null === pU || void 0 === pU ? void 0 : pU.getCurrentUser(NU.d.MICROSOFT))) && void 0 !== FU ? FU : null) && gU.push(NU.d.MICROSOFT);
+             const nU = await jU.i.crazyGames();
```

#### 1534. `bundles/bloxd.io/main.js` (Changed code · before: `L25744-L25747` → after: `L25941-L25944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25941-L25944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L25941-L25944) · [Before (L25744-L25747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L25744-L25747)

```diff
-             null !== (null !== (qU = await (null === kU || void 0 === kU ? void 0 : kU.getCurrentUser().catch((UU => (console.error("Failed to get the current CrazyGames user:", UU), null))))) && void 0 !== qU ? qU : null) && DU.push(MU.e.CRAZY_GAMES);
-             const ZU = await xU.l.discordActivity();
-             if (null !== ZU) DU.push(MU.e.DISCORD), my.getCurrentUserContext().then((UU => {
-               if (UU.type !== MU.e.DISCORD) throw new Error(`Current user context is ${UU.type} not ${MU.e.DISCORD} in the Discord client`)
+             null !== (null !== (tU = await (null === nU || void 0 === nU ? void 0 : nU.getCurrentUser().catch((UU => (console.error("Failed to get the current CrazyGames user:", UU), null))))) && void 0 !== tU ? tU : null) && gU.push(NU.d.CRAZY_GAMES);
+             const dU = await jU.i.discordActivity();
+             if (null !== dU) gU.push(NU.d.DISCORD), CF.getCurrentUserContext().then((UU => {
+               if (UU.type !== NU.d.DISCORD) throw new Error(`Current user context is ${UU.type} not ${NU.d.DISCORD} in the Discord client`)
```

#### 1535. `bundles/bloxd.io/main.js` (Changed code · before: `L25749` → after: `L25946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L25946) · [Before (L25749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L25749)

```diff
-               UU && KU.m.MT("discordContextUpdated", UU)
+               UU && qU.h.ao("discordContextUpdated", UU)
```

#### 1536. `bundles/bloxd.io/main.js` (Changed code · before: `L25754` → after: `L25951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L25951) · [Before (L25754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L25754)

```diff
-               (await xU.l.discord()).hasCurrentUser() && DU.push(MU.e.DISCORD)
+               (await jU.i.discord()).hasCurrentUser() && gU.push(NU.d.DISCORD)
```

#### 1537. `bundles/bloxd.io/main.js` (Changed code · before: `L25756-L25758` → after: `L25953-L25955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25953-L25955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L25953-L25955) · [Before (L25756-L25758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L25756-L25758)

```diff
-             const nU = await xU.l.msn();
-             null !== (null !== (RU = await (null === nU || void 0 === nU ? void 0 : nU.getSignedInUser())) && void 0 !== RU ? RU : null) && DU.push(MU.e.MSN);
-             wy && (0 === DU.length && await fU.appBridge.ready, Fo.c.markHomepageLoadEnd());
+             const AU = await jU.i.msn();
+             null !== (null !== (aU = await (null === AU || void 0 === AU ? void 0 : AU.getSignedInUser())) && void 0 !== aU ? aU : null) && gU.push(NU.d.MSN);
+             iF && (0 === gU.length && await Nu.appBridge.ready, hu.b.markHomepageLoadEnd());
```

#### 1538. `bundles/bloxd.io/main.js` (Changed code · before: `L25764` → after: `L25961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L25961) · [Before (L25764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L25764)

```diff
-               console.error(`Failed to set initial user context to ${MU}:`, TU)
+               console.error(`Failed to set initial user context to ${NU}:`, oU)
```

#### 1539. `bundles/bloxd.io/main.js` (Changed code · before: `L25770` → after: `L25967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L25967) · [Before (L25770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L25770)

```diff
-           const Fy = KU.m.hK("bloxdRequiresUpdate", (() => {
+           const GF = qU.h.Mq("bloxdRequiresUpdate", (() => {
```

#### 1540. `bundles/bloxd.io/main.js` (Changed code · before: `L25778` → after: `L25975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L25975) · [Before (L25778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L25778)

```diff
-             KU.m.hK("updateBloxd", (() => {
+             qU.h.Mq("updateBloxd", (() => {
```

#### 1541. `bundles/bloxd.io/main.js` (Changed code · before: `L25785` → after: `L25982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L25982) · [Before (L25785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L25785)

```diff
-               [VU.P]: jU.subsiteUsed
+               [pU.N]: fU.subsiteUsed
```

#### 1542. `bundles/bloxd.io/main.js` (Changed code · before: `L25789-L25791` → after: `L25986-L25991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25986-L25991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L25986-L25991) · [Before (L25789-L25791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L25789-L25791)

```diff
-             let oU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
-               yU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-             const RU = await (0, uU.v)(),
+             let {
+               atBootStart: uU = !1,
+               trafficCodeWaitsForLogin: FU = !1,
+               canPrompt: aU = !0
+             } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+             const gU = await (0, TU.x)(),
```

#### 1543. `bundles/bloxd.io/main.js` (Changed code · before: `L25794-L25795` → after: `L25994-L25995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25994-L25995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L25994-L25995) · [Before (L25794-L25795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L25794-L25795)

```diff
-                 const oU = YU.d.getItem(UU);
-                 return (0, YU.w)(oU) ? oU : DU[UU.replaceAll("_", "").replace("Secure-", "")]
+                 const uU = cU.c.getItem(UU);
+                 return (0, cU.r)(uU) ? uU : pU[UU.replaceAll("_", "").replace("Secure-", "")]
```

#### 1544. `bundles/bloxd.io/main.js` (Changed code · before: `L25806` → after: `L26006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L26006) · [Before (L25806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L25806)

```diff
-             ZU["3PSIDMCSP"] === DU["3PSIDMCSP"] && (ZU["3PSIDMCSP"] = (0, qU.h)((0, NU.i)(kU.d))), (0, uU.A)(ZU["3PSIDMC"], {
+             AU["3PSIDMCSP"] === pU["3PSIDMCSP"] && (AU["3PSIDMCSP"] = (0, tU.c)((0, QU.l)(nU.c))), (0, TU.C)(AU["3PSIDMC"], {
```

#### 1545. `bundles/bloxd.io/main.js` (Changed code · before: `L25808-L25809` → after: `L26008-L26009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26008-L26009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L26008-L26009) · [Before (L25808-L25809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L25808-L25809)

```diff
-             }), oU || Fo.c.markHomepageLoadEnd(), Ky && (await ly, Ky = !1), KU.m.unsubscribe(Fy);
-             const nU = await EU.post(ZU["3PSIDMC"], ((UU, yU) => (ZU["3PSIDMC"] = UU, jy(`${vU.clientSideServerUrls.indexUrl}/index/metrics/cookies`, {}, {
+             }), uU || hu.b.markHomepageLoadEnd(), sF && (await hF, sF = !1), qU.h.unsubscribe(GF);
+             const WU = await au((() => mU.post(AU["3PSIDMC"], ((UU, FU) => (AU["3PSIDMC"] = UU, HF(`${IU.clientSideServerUrls.indexUrl}/index/metrics/cookies`, {}, {
```

#### 1546. `bundles/bloxd.io/main.js` (Changed code · before: `L25812` → after: `L26012-L26014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26012-L26014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L26012-L26014) · [Before (L25812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L25812)

```diff
-               }, ZU, sy())))).catch((UU => {
+               }, AU, EF()))))), (() => {
+                 AU["3PSIDMC"] = (0, TU.E)()
+               }), aU).catch((UU => {
```

#### 1547. `bundles/bloxd.io/main.js` (Changed code · before: `L25835` → after: `L26037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L26037) · [Before (L25835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L25835)

```diff
-             return ZU["3PSIDMCPP"] = CU, (0, WU.f)(!0 === AU), new Vy(MU.e.ANONYMOUS, null, hU, PU, pU, ZU, null, mU, UU, wU, null !== eU && void 0 !== eU ? eU : [], null !== lU && void 0 !== lU ? lU : null, null !== aU && void 0 !== aU ? aU : null, null !== OU && void 0 !== OU ? … [truncated]
+             return AU["3PSIDMCPP"] = bU, (0, wU.i)(!0 === SU), new AF(NU.d.ANONYMOUS, null, KU, xU, LU, AU, null, eU, UU, CU, null !== iU && void 0 !== iU ? iU : [], null !== sU && void 0 !== sU ? sU : null, null !== hU && void 0 !== hU ? hU : null, null !== EU && void 0 !== EU ? … [truncated]
```

#### 1548. `bundles/bloxd.io/main.js` (Changed code · before: `L25846` → after: `L26048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L26048) · [Before (L25846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L25846)

```diff
-           class Gy extends xo.c {
+           class SF extends Bu.d {
```

#### 1549. `bundles/bloxd.io/main.js` (Changed code · before: `L25850` → after: `L26052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L26052) · [Before (L25850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L25850)

```diff
-               qU.forceSignOut && hy[UU](), qU.showPopup && 0 === Oy && Qy(UU, oU), super(`Failed to log in with ${UU}: ${oU}`, null !== (yU = qU.failure) && void 0 !== yU ? yU : "failed", oU, qU.providerCode)
+               tU.forceSignOut && eF[UU](), tU.showPopup && 0 === zF && jF(UU, uU), super(`Failed to log in with ${UU}: ${uU}`, null !== (FU = tU.failure) && void 0 !== FU ? FU : "failed", uU, tU.providerCode)
```

#### 1550. `bundles/bloxd.io/main.js` (Changed code · before: `L25856-L25857` → after: `L26058-L26059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26058-L26059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L26058-L26059) · [Before (L25856-L25857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L25856-L25857)

```diff
-             if (qU === io.LINK && yU.type === MU.e.ANONYMOUS && "linkedElsewhere" === (null === (RU = (0, Ho.p)(oU)) || void 0 === RU ? void 0 : RU.errorCode)) throw new Gy(UU, "its login is on another account", {
-               forceSignOut: !(0, ZU.b)(UU),
+             if (tU === FF.LINK && FU.type === NU.d.ANONYMOUS && "linkedElsewhere" === (null === (aU = (0, Iu.x)(uU)) || void 0 === aU ? void 0 : aU.errorCode)) throw new SF(UU, "its login is on another account", {
+               forceSignOut: !(0, dU.e)(UU),
```

#### 1551. `bundles/bloxd.io/main.js` (Changed code · before: `L25863` → after: `L26065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L26065) · [Before (L25863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L25863)

```diff
-             const yU = MU.g[UU];
+             const FU = NU.e[UU];
```

#### 1552. `bundles/bloxd.io/main.js` (Changed code · before: `L25880` → after: `L26082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L26082) · [Before (L25880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L25880)

```diff
-             const DU = (0, ZU.b)(UU);
+             const gU = (0, dU.e)(UU);
```

#### 1553. `bundles/bloxd.io/main.js` (Changed code · before: `L25882` → after: `L26084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L26084) · [Before (L25882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L25882)

```diff
-             const kU = await jy(`${vU.clientSideServerUrls.indexUrl}${Py[UU]}`, (async () => ({
+             const nU = await au((() => HF(`${IU.clientSideServerUrls.indexUrl}${bF[UU]}`, (async () => ({
```

#### 1554. `bundles/bloxd.io/main.js` (Changed code · before: `L25891` → after: `L26093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L26093) · [Before (L25891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L25891)

```diff
-                 if (UU === MU.e.GAME_CENTER && (0, Ho.l)(oU)) throw oU
+                 if (UU === NU.d.GAME_CENTER && (0, Iu.q)(uU)) throw uU
```

#### 1555. `bundles/bloxd.io/main.js` (Changed code · before: `L25893` → after: `L26095-L26097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26095-L26097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L26095-L26097) · [Before (L25893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L25893)

```diff
-             }, yU.getMetricsCookies(), sy()).catch((oU => {
+             }, FU.getMetricsCookies(), EF())), (() => {
+               if (UU !== NU.d.GAME_CENTER) throw eF[UU](), new Bu.c(UU)
+             })).catch((uU => {
```

#### 1556. `bundles/bloxd.io/main.js` (Changed code · before: `L25895` → after: `L26099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L26099) · [Before (L25895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L25895)

```diff
-               if (Yy(UU, oU, yU, qU), DU || oU === (null === (RU = VU) || void 0 === RU ? void 0 : RU.originalError)) throw oU;
+               if (ZF(UU, uU, FU, tU), gU || uU === (null === (aU = pU) || void 0 === aU ? void 0 : aU.originalError) || uU instanceof Bu.d) throw uU;
```

#### 1557. `bundles/bloxd.io/main.js` (Changed code · before: `L25897` → after: `L26101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L26101) · [Before (L25897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L25897)

```diff
-                 error: (0, Ho.o)(oU, `An error occurred on ${UU} login! Please report on discord what steps you took to get this error message.`)
+                 error: (0, Iu.u)(uU, `An error occurred on ${UU} login! Please report on discord what steps you took to get this error message.`)
```

#### 1558. `bundles/bloxd.io/main.js` (Changed code · before: `L25900` → after: `L26104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L26104) · [Before (L25900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L25900)

```diff
-             if (kU.error && DU) throw new Ho.e(`The index server refused the ${UU} credential: ${kU.error}`);
+             if (nU.error && gU) throw new Iu.g(`The index server refused the ${UU} credential: ${nU.error}`);
```

#### 1559. `bundles/bloxd.io/main.js` (Changed code · before: `L25933-L25934` → after: `L26137-L26138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26137-L26138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L26137-L26138) · [Before (L25933-L25934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L25933-L25934)

```diff
-             return JU["3PSIDMCPP"] = nU, (0, uo.d)(hU, !0 === FU), new Vy(UU, {
-               authProvider: MU.g[UU],
+             return EU["3PSIDMCPP"] = AU, (0, Yu.c)(WU, !0 === CU), new AF(UU, {
+               authProvider: NU.e[UU],
```

#### 1560. `bundles/bloxd.io/main.js` (Changed code · before: `L25936` → after: `L26140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L26140) · [Before (L25936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L25936)

```diff
-             }, VU, kU, PU, JU, hU, ZU, !0, pU, null !== CU && void 0 !== CU ? CU : [], null !== wU && void 0 !== wU ? wU : null, null !== lU && void 0 !== lU ? lU : null, null !== sU && void 0 !== sU ? sU : [], null !== rU && void 0 !== rU ? rU : 0, null !== aU && void 0 !== aU ? … [truncated]
+             }, pU, nU, KU, EU, WU, dU, !0, xU, null !== eU && void 0 !== eU ? eU : [], null !== bU && void 0 !== bU ? bU : null, null !== iU && void 0 !== iU ? iU : null, null !== sU && void 0 !== sU ? sU : [], null !== GU && void 0 !== GU ? GU : 0, null !== PU && void 0 !== PU ? … [truncated]
```

#### 1561. `bundles/bloxd.io/main.js` (Changed code · before: `L25941` → after: `L26145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L26145) · [Before (L25941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L25941)

```diff
-                 return new xo.c(String(null !== (yU = null === oU || void 0 === oU ? void 0 : oU.message) && void 0 !== yU ? yU : oU), "failed", void 0, (0, xo.h)(UU, oU), {
+                 return new Bu.d(String(null !== (FU = null === uU || void 0 === uU ? void 0 : uU.message) && void 0 !== FU ? FU : uU), "failed", void 0, (0, Bu.h)(UU, uU), {
```

#### 1562. `bundles/bloxd.io/main.js` (Changed code · before: `L25951-L25953` → after: `L26155-L26157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26155-L26157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L26155-L26157) · [Before (L25951-L25953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L25951-L25953)

```diff
-                   if ((0, xo.k)(oU)) return console.log("CrazyGames says the player is logged in already: asking for their token"), "already";
-                   const UU = (0, xo.x)(oU);
-                   throw new Gy(MU.e.CRAZY_GAMES, null !== UU ? oU.message : "Unknown error. Please report on Discord what steps you took to get this error message.", {
+                   if ((0, Bu.o)(uU)) return console.log("CrazyGames says the player is logged in already: asking for their token"), "already";
+                   const UU = (0, Bu.A)(uU);
+                   throw new SF(NU.d.CRAZY_GAMES, null !== UU ? uU.message : "Unknown error. Please report on Discord what steps you took to get this error message.", {
```

#### 1563. `bundles/bloxd.io/main.js` (Changed code · before: `L25965` → after: `L26169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L26169) · [Before (L25965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L25965)

```diff
-             if (!RU) throw new Gy(MU.e.CRAZY_GAMES, "No CrazyGames token", {
+             if (!aU) throw new SF(NU.d.CRAZY_GAMES, "No CrazyGames token", {
```

#### 1564. `bundles/bloxd.io/main.js` (Changed code · before: `L25973` → after: `L26177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L26177) · [Before (L25973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L25973)

```diff
-             const oU = await xU.l.msn();
+             const uU = await jU.i.msn();
```

#### 1565. `bundles/bloxd.io/main.js` (Changed code · before: `L25977` → after: `L26181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L26181) · [Before (L25977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L25977)

```diff
-             if (!UU) throw new Gy(MU.e.MSN, "Not signed in to MSN Play");
+             if (!UU) throw new SF(NU.d.MSN, "Not signed in to MSN Play");
```

#### 1566. `bundles/bloxd.io/main.js` (Changed code · before: `L25983` → after: `L26187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L26187) · [Before (L25983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L25983)

```diff
-               throw new Gy(MU.e.MSN, UU ? "MSN Play couldn't sign you in. Please try again later." : String(null !== (qU = null === RU || void 0 === RU ? void 0 : RU.message) && void 0 !== qU ? qU : RU), {
+               throw new SF(NU.d.MSN, UU ? "MSN Play couldn't sign you in. Please try again later." : String(null !== (tU = null === aU || void 0 === aU ? void 0 : aU.message) && void 0 !== tU ? tU : aU), {
```

#### 1567. `bundles/bloxd.io/main.js` (Changed code · before: `L25990` → after: `L26194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L26194) · [Before (L25990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L25990)

```diff
-             const RU = MU.g[UU],
+             const aU = NU.e[UU],
```

#### 1568. `bundles/bloxd.io/main.js` (Changed code · before: `L25995` → after: `L26199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L26199) · [Before (L25995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L25995)

```diff
-               } = await jy(`${vU.clientSideServerUrls.indexUrl}${oU}`, yU, {
+               } = await HF(`${IU.clientSideServerUrls.indexUrl}${uU}`, FU, {
```

#### 1569. `bundles/bloxd.io/main.js` (Changed code · before: `L25997-L25998` → after: `L26201-L26202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26201-L26202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L26201-L26202) · [Before (L25997-L25998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L25997-L25998)

```diff
-               }, DU).catch((UU => (console.error(`Bad response from the server when trying to get ${RU} context:`, UU), {
-                 error: `An error occurred when logging in with ${RU}! Please report on discord what steps you took to get this error message.`
+               }, gU).catch((UU => (console.error(`Bad response from the server when trying to get ${aU} context:`, UU), {
+                 error: `An error occurred when logging in with ${aU}! Please report on discord what steps you took to get this error message.`
```

#### 1570. `bundles/bloxd.io/main.js` (Changed code · before: `L26007` → after: `L26211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L26211) · [Before (L26007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L26007)

```diff
-             const DU = MU.g[UU],
+             const gU = NU.e[UU],
```

#### 1571. `bundles/bloxd.io/main.js` (Changed code · before: `L26030` → after: `L26234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L26234) · [Before (L26030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L26030)

```diff
-               } = await jy(`${vU.clientSideServerUrls.indexUrl}${oU}`, yU, {
+               } = await au((() => HF(`${IU.clientSideServerUrls.indexUrl}${uU}`, FU, {
```

#### 1572. `bundles/bloxd.io/main.js` (Changed code · before: `L26032-L26033` → after: `L26236-L26237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26236-L26237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L26236-L26237) · [Before (L26032-L26033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L26032-L26033)

```diff
-               }, VU, sy()).catch((oU => (Yy(UU, oU, qU, RU), console.error(`Bad response from the server when trying to login with ${DU}:`, oU), {
-                 error: (0, Ho.o)(oU, `An error occurred when logging in with ${DU}! Please report on discord what steps you took to get this error message.`)
+               }, pU, EF()))).catch((uU => (ZF(UU, uU, tU, aU), console.error(`Bad response from the server when trying to login with ${gU}:`, uU), {
+                 error: (0, Iu.u)(uU, `An error occurred when logging in with ${gU}! Please report on discord what steps you took to get this error message.`)
```

#### 1573. `bundles/bloxd.io/main.js` (Changed code · before: `L26040` → after: `L26244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L26244) · [Before (L26040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L26040)

```diff
-             return console.log(`Successfully logged in with ${DU}!`), void 0 !== GU && Uo.e.holdWebGpuForAccountLoss(GU), VU["3PSIDMCPP"] = pU, (0, uo.d)(mU, !0 === sU), new Vy(UU, {
+             return console.log(`Successfully logged in with ${gU}!`), void 0 !== yU && du.d.holdWebGpuForAccountLoss(yU), pU["3PSIDMCPP"] = xU, (0, Yu.c)(LU, !0 === sU), new AF(UU, {
```

#### 1574. `bundles/bloxd.io/main.js` (Changed code · before: `L26043` → after: `L26247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L26247) · [Before (L26043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L26043)

```diff
-             }, ZU, nU, hU, VU, mU, PU, !0, wU, null !== FU && void 0 !== FU ? FU : [], null !== eU && void 0 !== eU ? eU : null, null !== aU && void 0 !== aU ? aU : null, null !== OU && void 0 !== OU ? OU : [], null !== JU && void 0 !== JU ? JU : 0, null !== YU && void 0 !== YU ? … [truncated]
+             }, dU, AU, WU, pU, LU, KU, !0, bU, null !== CU && void 0 !== CU ? CU : [], null !== vU && void 0 !== vU ? vU : null, null !== PU && void 0 !== PU ? PU : null, null !== hU && void 0 !== hU ? hU : [], null !== EU && void 0 !== EU ? EU : 0, null !== cU && void 0 !== cU ? … [truncated]
```

#### 1575. `bundles/bloxd.io/main.js` (Changed code · before: `L26051` → after: `L26255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L26255) · [Before (L26051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L26051)

```diff
-             return vy(), my.setCurrentUserContext(MU.e.ANONYMOUS, UU, io.LOGIN).catch(Ly)
+             return XF(), CF.setCurrentUserContext(NU.d.ANONYMOUS, UU, FF.LOGIN).catch(lF)
```

#### 1576. `bundles/bloxd.io/main.js` (Changed code · before: `L26059` → after: `L26263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L26263) · [Before (L26059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L26059)

```diff
-               if (!oU || !(0, ZU.b)(qU)) try {
+               if (!uU || !(0, dU.e)(tU)) try {
```

#### 1577. `bundles/bloxd.io/main.js` (Changed code · before: `L26067` → after: `L26271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L26271) · [Before (L26067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L26067)

```diff
-             console.error("Failed to set current user context to anonymous:", UU.message), IU.f.isReloading || KU.m.MT("unrecoverableError", "Can't connect to Bloxd!\n\nThis might be the server restarting.\n\nIf this happens repeatedly, please report on Discord what steps you too … [truncated]
+             console.error("Failed to set current user context to anonymous:", UU.message), XU.h.isReloading || qU.h.ao("unrecoverableError", "Can't connect to Bloxd!\n\nThis might be the server restarting.\n\nIf this happens repeatedly, please report on Discord what steps you too … [truncated]
```

#### 1578. `bundles/bloxd.io/main.js` (Changed code · before: `L26082` → after: `L26286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L26286) · [Before (L26082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L26082)

```diff
-               hU = new Co.d,
+               WU = new uu.e,
```

#### 1579. `bundles/bloxd.io/main.js` (Changed code · before: `L26099-L26100` → after: `L26303-L26304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26303-L26304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L26303-L26304) · [Before (L26099-L26100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L26099-L26100)

```diff
-                   } = await yU.e(163).then((() => yU(8164))), qU = oU(await ZU()).toString("base64");
-                   PU = () => (0, mo.c)(UU, qU, MU)
+                   } = await FU.e(163).then((() => FU(8337))), tU = uU(await dU()).toString("base64");
+                   KU = () => (0, DU.b)(UU, tU, NU)
```

#### 1580. `bundles/bloxd.io/main.js` (Changed code · before: `L26110-L26112` → after: `L26314-L26316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26314-L26316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L26314-L26316) · [Before (L26110-L26112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L26110-L26112)

```diff
-                     IU.f.schedule();
-                     const UU = (0, BU.B)(LU.e.get().getCurrentLanguageCode(), "general:updatedReloading");
-                     return new VU.b(pU.status, UU, UU, null)
+                     XU.h.schedule();
+                     const UU = (0, RU.x)(MU.h.get().getCurrentLanguageCode(), "general:updatedReloading");
+                     return new pU.c(xU.status, UU, UU, null)
```

#### 1581. `bundles/bloxd.io/main.js` (Changed code · before: `L26117` → after: `L26321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L26321) · [Before (L26117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L26117)

```diff
-                     return new VU.b(pU.status, pU.status.toString(), null !== (mU = UU.errorMessageForUser) && void 0 !== mU ? mU : null, null !== (CU = UU.errorMessageTranslationParams) && void 0 !== CU ? CU : null, UU)
+                     return new pU.c(xU.status, xU.status.toString(), null !== (LU = UU.errorMessageForUser) && void 0 !== LU ? LU : null, null !== (eU = UU.errorMessageTranslationParams) && void 0 !== eU ? eU : null, UU)
```

#### 1582. `bundles/bloxd.io/main.js` (Changed code · before: `L26120` → after: `L26324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L26324) · [Before (L26120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L26120)

```diff
-                 throw new VU.b(pU.status, `${pU.status} ${new URL(UU,location.href).pathname}`, null, null, null, (0, Co.g)(pU))
+                 throw new pU.c(xU.status, `${xU.status} ${new URL(UU,location.href).pathname}`, null, null, null, (0, uu.f)(xU))
```

#### 1583. `bundles/bloxd.io/main.js` (Changed code · before: `L26122` → after: `L26326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L26326) · [Before (L26122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L26122)

```diff
-             if (PU instanceof VU.b) throw PU;
+             if (KU instanceof pU.c) throw KU;
```

#### 1584. `bundles/bloxd.io/main.js` (Changed code · before: `L26140` → after: `L26344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L26344) · [Before (L26140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L26140)

```diff
-         }, , UU => {
+         }, , , , , , UU => {
```

#### 1585. `bundles/bloxd.io/main.js` (Changed code · before: `L26173` → after: `L26377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L26377) · [Before (L26173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L26173)

```diff
-             this.mT = UU, this.context = oU, this.once = yU || !1
+             this.eo = UU, this.context = uU, this.once = FU || !1
```

#### 1586. `bundles/bloxd.io/main.js` (Changed code · before: `L26179-L26180` → after: `L26383-L26384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26383-L26384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L26383-L26384) · [Before (L26179-L26180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L26179-L26180)

```diff
-               MU = yU ? yU + oU : oU;
-             return UU._events[MU] ? UU._events[MU].mT ? UU._events[MU] = [UU._events[MU], kU] : UU._events[MU].push(kU) : (UU._events[MU] = kU, UU._eventsCount++), UU
+               NU = FU ? FU + uU : uU;
+             return UU._events[NU] ? UU._events[NU].eo ? UU._events[NU] = [UU._events[NU], nU] : UU._events[NU].push(nU) : (UU._events[NU] = nU, UU._eventsCount++), UU
```

#### 1587. `bundles/bloxd.io/main.js` (Changed code · before: `L26184` → after: `L26388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L26388) · [Before (L26184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L26184)

```diff
-             0 === --UU._eventsCount ? UU._events = new qU : delete UU._events[oU]
+             0 === --UU._eventsCount ? UU._events = new tU : delete UU._events[uU]
```

#### 1588. `bundles/bloxd.io/main.js` (Changed code · before: `L26199-L26200` → after: `L26403-L26404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26403-L26404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L26403-L26404) · [Before (L26199-L26200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L26199-L26200)

```diff
-             if (qU.mT) return [qU.mT];
-             for (var RU = 0, DU = qU.length, VU = new Array(DU); RU < DU; RU++) VU[RU] = qU[RU].mT;
+             if (tU.eo) return [tU.eo];
+             for (var aU = 0, gU = tU.length, pU = new Array(gU); aU < gU; aU++) pU[aU] = tU[aU].eo;
```

#### 1589. `bundles/bloxd.io/main.js` (Changed code · before: `L26205` → after: `L26409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L26409) · [Before (L26205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L26205)

```diff
-             return qU ? qU.mT ? 1 : qU.length : 0
+             return tU ? tU.eo ? 1 : tU.length : 0
```

#### 1590. `bundles/bloxd.io/main.js` (Changed code · before: `L26211-L26212` → after: `L26415-L26416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26415-L26416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L26415-L26416) · [Before (L26211-L26212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L26211-L26212)

```diff
-             if (nU.mT) {
-               switch (nU.once && this.removeListener(UU, nU.mT, void 0, !0), TU) {
+             if (AU.eo) {
+               switch (AU.once && this.removeListener(UU, AU.eo, void 0, !0), oU) {
```

#### 1591. `bundles/bloxd.io/main.js` (Changed code · before: `L26214` → after: `L26418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L26418) · [Before (L26214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L26214)

```diff
-                   return nU.mT.call(nU.context), !0;
+                   return AU.eo.call(AU.context), !0;
```

#### 1592. `bundles/bloxd.io/main.js` (Changed code · before: `L26216` → after: `L26420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L26420) · [Before (L26216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L26216)

```diff
-                   return nU.mT.call(nU.context, oU), !0;
+                   return AU.eo.call(AU.context, uU), !0;
```

#### 1593. `bundles/bloxd.io/main.js` (Changed code · before: `L26218` → after: `L26422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L26422) · [Before (L26218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L26218)

```diff
-                   return nU.mT.call(nU.context, oU, qU), !0;
+                   return AU.eo.call(AU.context, uU, tU), !0;
```

#### 1594. `bundles/bloxd.io/main.js` (Changed code · before: `L26220` → after: `L26424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L26424) · [Before (L26220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L26220)

```diff
-                   return nU.mT.call(nU.context, oU, qU, RU), !0;
+                   return AU.eo.call(AU.context, uU, tU, aU), !0;
```

#### 1595. `bundles/bloxd.io/main.js` (Changed code · before: `L26222` → after: `L26426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L26426) · [Before (L26222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L26222)

```diff
-                   return nU.mT.call(nU.context, oU, qU, RU, DU), !0;
+                   return AU.eo.call(AU.context, uU, tU, aU, gU), !0;
```

#### 1596. `bundles/bloxd.io/main.js` (Changed code · before: `L26224` → after: `L26428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L26428) · [Before (L26224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L26224)

```diff
-                   return nU.mT.call(nU.context, oU, qU, RU, DU, VU), !0
+                   return AU.eo.call(AU.context, uU, tU, aU, gU, pU), !0
```

#### 1597. `bundles/bloxd.io/main.js` (Changed code · before: `L26227` → after: `L26431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L26431) · [Before (L26227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L26227)

```diff
-               nU.mT.apply(nU.context, MU)
+               AU.eo.apply(AU.context, NU)
```

#### 1598. `bundles/bloxd.io/main.js` (Changed code · before: `L26230` → after: `L26434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L26434) · [Before (L26230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L26230)

```diff
-               for (ZU = 0; ZU < PU; ZU++) switch (nU[ZU].once && this.removeListener(UU, nU[ZU].mT, void 0, !0), TU) {
+               for (dU = 0; dU < KU; dU++) switch (AU[dU].once && this.removeListener(UU, AU[dU].eo, void 0, !0), oU) {
```

#### 1599. `bundles/bloxd.io/main.js` (Changed code · before: `L26232` → after: `L26436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L26436) · [Before (L26232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L26232)

```diff
-                   nU[ZU].mT.call(nU[ZU].context);
+                   AU[dU].eo.call(AU[dU].context);
```

#### 1600. `bundles/bloxd.io/main.js` (Changed code · before: `L26235` → after: `L26439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L26439) · [Before (L26235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L26235)

```diff
-                   nU[ZU].mT.call(nU[ZU].context, oU);
+                   AU[dU].eo.call(AU[dU].context, uU);
```

#### 1601. `bundles/bloxd.io/main.js` (Changed code · before: `L26238` → after: `L26442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L26442) · [Before (L26238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L26238)

```diff
-                   nU[ZU].mT.call(nU[ZU].context, oU, qU);
+                   AU[dU].eo.call(AU[dU].context, uU, tU);
```

#### 1602. `bundles/bloxd.io/main.js` (Changed code · before: `L26241` → after: `L26445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L26445) · [Before (L26241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L26241)

```diff
-                   nU[ZU].mT.call(nU[ZU].context, oU, qU, RU);
+                   AU[dU].eo.call(AU[dU].context, uU, tU, aU);
```

#### 1603. `bundles/bloxd.io/main.js` (Changed code · before: `L26246` → after: `L26450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L26450) · [Before (L26246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L26246)

```diff
-                   nU[ZU].mT.apply(nU[ZU].context, MU)
+                   AU[dU].eo.apply(AU[dU].context, NU)
```

#### 1604. `bundles/bloxd.io/main.js` (Changed code · before: `L26259` → after: `L26463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L26463) · [Before (L26259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L26259)

```diff
-             if (kU.mT) kU.mT !== oU || RU && !kU.once || qU && kU.context !== qU || VU(this, DU);
+             if (nU.eo) nU.eo !== uU || aU && !nU.once || tU && nU.context !== tU || pU(this, gU);
```

#### 1605. `bundles/bloxd.io/main.js` (Changed code · before: `L26261-L26262` → after: `L26465-L26466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26465-L26466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L26465-L26466) · [Before (L26261-L26262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L26261-L26262)

```diff
-               for (var MU = 0, ZU = [], nU = kU.length; MU < nU; MU++)(kU[MU].mT !== oU || RU && !kU[MU].once || qU && kU[MU].context !== qU) && ZU.push(kU[MU]);
-               ZU.length ? this._events[DU] = 1 === ZU.length ? ZU[0] : ZU : VU(this, DU)
+               for (var NU = 0, dU = [], AU = nU.length; NU < AU; NU++)(nU[NU].eo !== uU || aU && !nU[NU].once || tU && nU[NU].context !== tU) && dU.push(nU[NU]);
+               dU.length ? this._events[gU] = 1 === dU.length ? dU[0] : dU : pU(this, gU)
```

#### 1606. `bundles/bloxd.io/main.js` (Changed code · before: `L26265` → after: `L26469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L26469) · [Before (L26265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L26265)

```diff
-           }, kU.prototype.fC = function(UU) {
+           }, nU.prototype.Fb = function(UU) {
```

#### 1607. `bundles/bloxd.io/main.js` (Changed code · before: `L26269-L26270` → after: `L26473-L26474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26473-L26474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L26473-L26474) · [Before (L26269-L26270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L26269-L26270)

```diff
-         }, , , , (UU, oU, yU) => {
-           const qU = yU(1397),
+         }, , , , , , (UU, uU, FU) => {
+           const tU = FU(1369),
```

#### 1608. `bundles/bloxd.io/main.js` (Changed code · before: `L26290` → after: `L26494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L26494) · [Before (L26290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L26290)

```diff
-                 if (!(ZU instanceof Error)) return void VU(new TypeError(`Non-error was thrown: "${ZU}". You should only throw errors.`));
+                 if (!(dU instanceof Error)) return void pU(new TypeError(`Non-error was thrown: "${dU}". You should only throw errors.`));
```

#### 1609. `bundles/bloxd.io/main.js` (Changed code · before: `L26310-L26313` → after: `L26514-L26517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26514-L26517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L26514-L26517) · [Before (L26310-L26313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L26310-L26313)

```diff
-         }, , , , , , , , (UU, oU, yU) => {
-           UU.exports = yU(1404)
-         }, , , , , , , (UU, oU, yU) => {
-           var qU = yU(1408);
+         }, , , , , , (UU, uU, FU) => {
+           UU.exports = FU(1378)
+         }, , , , , , , , , (UU, uU, FU) => {
+           var tU = FU(1381);
```

#### 1610. `bundles/bloxd.io/main.js` (Changed code · before: `L26358` → after: `L26562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L26562) · [Before (L26358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L26358)

```diff
-         }, , , , UU => {
+         }, , , UU => {
```

#### 1611. `bundles/bloxd.io/main.js` (Changed code · before: `L26408` → after: `L26612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L26612) · [Before (L26408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L26408)

```diff
-         }, , , , , , , (UU, oU, yU) => {
+         }, , , (UU, uU, FU) => {
```

#### 1612. `bundles/bloxd.io/main.js` (Changed code · before: `L26412` → after: `L26616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L26616) · [Before (L26412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L26412)

```diff
-           var qU = yU(38);
+           var tU = FU(34);
```

#### 1613. `bundles/bloxd.io/main.js` (Changed code · before: `L26425` → after: `L26629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L26629) · [Before (L26425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L26425)

```diff
-                 VU - kU >= 1e3 && (kU = VU, MU = 0), (MU < 2 || 32 * (DU === yU.length && (oU(yU), DU = 0), yU[DU++] / 2 ** 32) * (MU / 2) ** 2 < 1) && ((0, qU.u)() && (RU = "2 "), MU += UU() - VU)
+                 pU - nU >= 1e3 && (nU = pU, NU = 0), (NU < 2 || 32 * (gU === FU.length && (uU(FU), gU = 0), FU[gU++] / 2 ** 32) * (NU / 2) ** 2 < 1) && ((0, tU.n)() && (aU = "2 "), NU += UU() - pU)
```

#### 1614. `bundles/bloxd.io/main.js` (Changed code · before: `L26430` → after: `L26634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L26634) · [Before (L26430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L26430)

```diff
-         }, , , (UU, oU, yU) => {
+         }, , , , , , , , , (UU, uU, FU) => {
```

#### 1615. `bundles/bloxd.io/main.js` (Changed code · before: `L26434-L26435` → after: `L26638-L26639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26638-L26639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L26638-L26639) · [Before (L26434-L26435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L26434-L26435)

```diff
-           var qU = yU(99),
-             RU = yU(1421);
+           var tU = FU(101),
+             aU = FU(1398);
```

#### 1616. `bundles/bloxd.io/main.js` (Changed code · before: `L26457` → after: `L26661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L26661) · [Before (L26457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L26457)

```diff
-                   of UU.reverse()) yU.insertBefore(oU, null !== qU && qU.parentNode === yU ? qU : null);
+                   of UU.reverse()) FU.insertBefore(uU, null !== tU && tU.parentNode === FU ? tU : null);
```

#### 1617. `bundles/bloxd.io/main.js` (Changed code · before: `L26544` → after: `L26748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L26748) · [Before (L26544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L26544)

```diff
-                   }), 0)))), CU.call(this, UU, null !== (RU = DU) && void 0 !== RU ? RU : oU, yU)
+                   }), 0)))), eU.call(this, UU, null !== (aU = gU) && void 0 !== aU ? aU : uU, FU)
```

#### 1618. `bundles/bloxd.io/main.js` (Changed code · before: `L26549` → after: `L26753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L26753) · [Before (L26549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L26549)

```diff
-                   }(UU, oU)) && void 0 !== qU ? qU : oU, yU)
+                   }(UU, uU)) && void 0 !== tU ? tU : uU, FU)
```

#### 1619. `bundles/bloxd.io/main.js` (Changed code · before: `L26620` → after: `L26824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L26824) · [Before (L26620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L26620)

```diff
-                 window.onRecaptchaLoaded = UU, (0, RU.c)(`https://www.recaptcha.net/recaptcha/api.js?onload=onRecaptchaLoaded&render=${nU}`, {}, !1).catch((UU => {
+                 window.onRecaptchaLoaded = UU, (0, aU.c)(`https://www.recaptcha.net/recaptcha/api.js?onload=onRecaptchaLoaded&render=${AU}`, {}, !1).catch((UU => {
```

#### 1620. `bundles/bloxd.io/main.js` (Changed code · before: `L26633` → after: `L26837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L26837) · [Before (L26633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L26633)

```diff
-                 RU(new Error(`Recaptcha didn't ${yU} within ${oU} ms`))
+                 aU(new Error(`Recaptcha didn't ${FU} within ${uU} ms`))
```

#### 1621. `bundles/bloxd.io/main.js` (Changed code · before: `L26658` → after: `L26862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L26862) · [Before (L26658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L26658)

```diff
-             CU = qU.featureFlags.useRecaptcha ? mU : {
+             eU = tU.featureFlags.useRecaptcha ? LU : {
```

#### 1622. `bundles/bloxd.io/main.js` (Changed code · before: `L26663` → after: `L26867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L26867) · [Before (L26663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L26663)

```diff
-         }, , , (UU, oU, yU) => {
+         }, , , , , (UU, uU, FU) => {
```

#### 1623. `bundles/bloxd.io/main.js` (Changed code · before: `L26667-L26668` → after: `L26871-L26872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26871-L26872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L26871-L26872) · [Before (L26667-L26668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L26667-L26668)

```diff
-           var qU = yU(28),
-             RU = yU(21);
+           var tU = FU(25),
+             aU = FU(22);
```

#### 1624. `bundles/bloxd.io/main.js` (Changed code · before: `L26684` → after: `L26888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L26888) · [Before (L26684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L26684)

```diff
-               !yU || RU.e.get("requiredLibrariesLoaded") ? kU() : qU.m.subscribe("requiredLibrariesLoaded", (() => {
+               !FU || aU.d.get("requiredLibrariesLoaded") ? nU() : tU.h.subscribe("requiredLibrariesLoaded", (() => {
```

#### 1625. `bundles/bloxd.io/main.js` (Changed code · before: `L26689` → after: `L26893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L26893) · [Before (L26689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L26689)

```diff
-         }, , , , , (UU, oU, yU) => {
+         }, , , , , , , , (UU, uU, FU) => {
```

#### 1626. `bundles/bloxd.io/main.js` (Changed code · before: `L26692-L26696` → after: `L26897-L26900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26897-L26900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L26897-L26900) · [Before (L26692-L26696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L26692-L26696)

```diff
-             h: () => MU,
-             k: () => kU,
-             m: () => mU,
-             o: () => pU,
-             r: () => TU
+             g: () => nU,
+             j: () => LU,
+             l: () => xU,
+             p: () => oU
```

#### 1627. `bundles/bloxd.io/main.js` (Changed code · before: `L26698-L26700` → after: `L26902-L26904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26902-L26904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L26902-L26904) · [Before (L26698-L26700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L26698-L26700)

```diff
-           var qU = yU(1429),
-             RU = yU(38),
-             DU = yU(99);
+           var tU = FU(1409),
+             aU = FU(34),
+             gU = FU(101);
```

#### 1628. `bundles/bloxd.io/main.js` (Changed code · before: `L26717` → after: `L26921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L26921) · [Before (L26717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L26717)

```diff
-             return `${ZU}${btoa(UU)}${nU(oU)}`
+             return `${dU}${btoa(UU)}${AU(uU)}`
```

#### 1629. `bundles/bloxd.io/main.js` (Changed code · before: `L26722` → after: `L26926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L26926) · [Before (L26722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L26722)

```diff
-             const oU = nU(qU.e.ANONYMOUS);
+             const uU = AU(tU.d.ANONYMOUS);
```

#### 1630. `bundles/bloxd.io/main.js` (Changed code · before: `L26728` → after: `L26932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L26932) · [Before (L26728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L26728)

```diff
-             RU.k.setItem(PU, (Date.now() + 6048e5).toString())
+             aU.g.setItem(KU, (Date.now() + 6048e5).toString())
```

#### 1631. `bundles/bloxd.io/main.js` (Changed code · before: `L26733` → after: `L26937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L26937) · [Before (L26733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L26733)

```diff
-             const UU = RU.k.getItem(PU);
+             const UU = aU.g.getItem(KU);
```

#### 1632. `bundles/bloxd.io/main.js` (Changed code · before: `L26743-L26745` → after: `L26948-L26949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26948-L26949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L26948-L26949) · [Before (L26743-L26745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L26743-L26745)

```diff
-             g: () => VU,
-             k: () => DU,
-             n: () => RU
+             i: () => gU,
+             j: () => aU
```

#### 1633. `bundles/bloxd.io/main.js` (Changed code · before: `L26767` → after: `L26971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L26971) · [Before (L26767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L26767)

```diff
-         }, , , (UU, oU, yU) => {
+         }, , , , , , (UU, uU, FU) => {
```

#### 1634. `bundles/bloxd.io/main.js` (Changed code · before: `L26769-L26772` → after: `L26973-L26976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26973-L26976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L26973-L26976) · [Before (L26769-L26772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L26769-L26772)

```diff
-             e: () => Uo,
-             f: () => NU,
-             j: () => SU,
-             g: () => JU
+             c: () => Uu,
+             g: () => QU,
+             l: () => lU,
+             i: () => EU
```

#### 1635. `bundles/bloxd.io/main.js` (Changed code · before: `L26774-L26784` → after: `L26978-L26989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26978-L26989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L26978-L26989) · [Before (L26774-L26784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L26774-L26784)

```diff
-           var qU = yU(68),
-             RU = yU(99),
-             DU = yU(1440),
-             VU = yU(1644),
-             kU = yU(358),
-             MU = yU(1630),
-             ZU = yU(1529),
-             nU = yU(1560),
-             TU = yU(1421),
-             hU = yU(1573),
-             PU = yU(1599),
+           var tU = FU(55),
+             aU = FU(101),
+             gU = FU(1424),
+             pU = FU(1636),
+             nU = FU(341),
+             NU = FU(1626),
+             dU = FU(1526),
+             AU = FU(1565),
+             oU = FU(1398),
+             WU = FU(1583),
+             KU = FU(1600),
+             xU = FU(1603),
```

#### 1636. `bundles/bloxd.io/main.js` (Changed code · before: `L26786-L26788` → after: `L26991-L26992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26991-L26992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L26991-L26992) · [Before (L26786-L26788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L26786-L26788)

```diff
-             mU = yU(1611),
-             CU = yU(1426),
-             wU = yU(1615),
+             eU = FU(1406),
+             bU = FU(1614),
```

#### 1637. `bundles/bloxd.io/main.js` (Changed code · before: `L26790-L26791` → after: `L26994-L26995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26994-L26995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L26994-L26995) · [Before (L26790-L26791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L26790-L26791)

```diff
-             FU = yU(1635),
-             eU = yU(1637);
+             CU = FU(1629),
+             vU = FU(1632);
```

#### 1638. `bundles/bloxd.io/main.js` (Changed code · before: `L26808` → after: `L27012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L27012) · [Before (L26808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L26808)

```diff
-                 const RU = null !== (oU = null === (yU = UU.attribution) || void 0 === yU || null === (qU = yU[0]) || void 0 === qU ? void 0 : qU.containerSrc) && void 0 !== oU ? oU : "";
+                 const aU = null !== (uU = null === (FU = UU.attribution) || void 0 === FU || null === (tU = FU[0]) || void 0 === tU ? void 0 : tU.containerSrc) && void 0 !== uU ? uU : "";
```

#### 1639. `bundles/bloxd.io/main.js` (Changed code · before: `L26826` → after: `L27030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L27030) · [Before (L26826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L26826)

```diff
-               return (0, FU.b)(UU, oU)
+               return (0, CU.d)(UU, uU)
```

#### 1640. `bundles/bloxd.io/main.js` (Changed code · before: `L26895` → after: `L27099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L27099) · [Before (L26895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L26895)

```diff
-             return (0, wU.k)(kU.t).then((qU => {
+             return (0, bU.g)(nU.t).then((tU => {
```

#### 1641. `bundles/bloxd.io/main.js` (Changed code · before: `L26904` → after: `L27108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L27108) · [Before (L26904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L26904)

```diff
-             }), hU.jm), () => {
+             }), WU.OL), () => {
```

#### 1642. `bundles/bloxd.io/main.js` (Changed code · before: `L26936` → after: `L27140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L27140) · [Before (L26936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L26936)

```diff
-                     console.error(UU), (0, hU.jm)(UU), yU && qU && (0, CU.o)(), RU(UU)
+                     console.error(UU), (0, WU.OL)(UU), FU && tU && (0, eU.l)(), aU(UU)
```

#### 1643. `bundles/bloxd.io/main.js` (Changed code · before: `L26943` → after: `L27147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L27147) · [Before (L26943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L26943)

```diff
-                     console.error(oU), (0, hU.jm)(oU), (0, PU.m)(UU), DU(oU)
+                     console.error(uU), (0, WU.OL)(uU), (0, KU.k)(UU), gU(uU)
```

#### 1644. `bundles/bloxd.io/main.js` (Changed code · before: `L26953` → after: `L27157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L27157) · [Before (L26953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L26953)

```diff
-                 whenTurnstileLoaded: () => oU ? RU : (qU = !0, DU),
+                 whenTurnstileLoaded: () => uU ? aU : (tU = !0, gU),
```

#### 1645. `bundles/bloxd.io/main.js` (Changed code · before: `L26976` → after: `L27180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L27180) · [Before (L26976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L26976)

```diff
-             QU ? arguments.length > 0 && void 0 !== arguments[0] && arguments[0] && "shown" === XU ? oU = "silent" : "shown" !== XU ? UU ? oU = bU ? "shown" : "silent" : "hidden" === XU && (0, mU.d)() && (oU = "silent") : !UU && tU && (oU = "silent") : oU = "hidden", oU !== XU && … [truncated]
+             zU ? arguments.length > 0 && void 0 !== arguments[0] && arguments[0] && "shown" === HU ? uU = "silent" : "shown" !== HU ? UU ? uU = ZU ? "shown" : "silent" : "hidden" === HU && (0, LU.f)() && (uU = "silent") : !UU && kU && (uU = "silent") : uU = "hidden", uU !== HU && … [truncated]
```

#### 1646. `bundles/bloxd.io/main.js` (Changed code · before: `L26988` → after: `L27192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L27192) · [Before (L26988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L26988)

```diff
-                   }(UU, (0, mU.d)());
+                   }(UU, (0, LU.f)());
```

#### 1647. `bundles/bloxd.io/main.js` (Changed code · before: `L26990` → after: `L27194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L27194) · [Before (L26990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L26990)

```diff
-                   "silent" === UU ? oU.setAttribute("inert", "") : oU.removeAttribute("inert"), "shown" === UU && (0, PU.i)()
+                   "silent" === UU ? uU.setAttribute("inert", "") : uU.removeAttribute("inert"), "shown" === UU && (0, KU.g)()
```

#### 1648. `bundles/bloxd.io/main.js` (Changed code · before: `L26992` → after: `L27196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L27196) · [Before (L26992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L26992)

```diff
-                 "shown" === UU ? (0, nU.r)(JU) : (0, nU.o)(JU)
+                 "shown" === UU ? (0, AU.y)(EU) : (0, AU.w)(EU)
```

#### 1649. `bundles/bloxd.io/main.js` (Changed code · before: `L26996` → after: `L27200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L27200) · [Before (L26996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L26996)

```diff
-                 UU && (UU.style.visibility = "silent" === XU && (0, mU.d)() && !bU ? "visible" : "")
+                 UU && (UU.style.visibility = "silent" === HU && (0, LU.f)() && !ZU ? "visible" : "")
```

#### 1650. `bundles/bloxd.io/main.js` (Changed code · before: `L27015` → after: `L27219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L27219) · [Before (L27015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L27015)

```diff
-               } = (0, DU.J)(), oU = async () => {
+               } = (0, gU.C)(), uU = async () => {
```

#### 1651. `bundles/bloxd.io/main.js` (Changed code · before: `L27022` → after: `L27226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L27226) · [Before (L27022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L27022)

```diff
-                     sitekey: null !== (UU = null === (oU = (0, KU.b)()) || void 0 === oU ? void 0 : oU.siteKey) && void 0 !== UU ? UU : MU.h,
+                     sitekey: null !== (UU = null === (uU = (0, qU.d)()) || void 0 === uU ? void 0 : uU.siteKey) && void 0 !== UU ? UU : NU.i,
```

#### 1652. `bundles/bloxd.io/main.js` (Changed code · before: `L27028` → after: `L27232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L27232) · [Before (L27028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L27028)

```diff
-                     ...(0, mU.d)() ? {
+                     ...(0, LU.f)() ? {
```

#### 1653. `bundles/bloxd.io/main.js` (Changed code · before: `L27035` → after: `L27239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L27239) · [Before (L27035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L27035)

```diff
-                       (0, PU.e)(), qU === cU && (bU = !0, EU())
+                       (0, KU.d)(), tU === YU && (ZU = !0, mU())
```

#### 1654. `bundles/bloxd.io/main.js` (Changed code · before: `L27038` → after: `L27242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L27242) · [Before (L27038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L27038)

```diff
-                       (0, PU.o)(UU), yU.reject(new Error(`Turnstile Error: ${UU}`))
+                       (0, KU.l)(UU), FU.reject(new Error(`Turnstile Error: ${UU}`))
```

#### 1655. `bundles/bloxd.io/main.js` (Changed code · before: `L27041` → after: `L27245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L27245) · [Before (L27041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L27041)

```diff
-                 (0, mU.b)();
+                 (0, LU.e)();
```

#### 1656. `bundles/bloxd.io/main.js` (Changed code · before: `L27054` → after: `L27258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L27258) · [Before (L27054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L27054)

```diff
-                     RU = eU.b ? aU("long-animation-frame", yU) : null,
+                     aU = vU.e ? PU("long-animation-frame", FU) : null,
```

#### 1657. `bundles/bloxd.io/main.js` (Changed code · before: `L27062` → after: `L27266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L27266) · [Before (L27062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L27062)

```diff
-                       null === RU || void 0 === RU || RU.takeRecords().forEach(yU), null === RU || void 0 === RU || RU.disconnect(), null === DU || void 0 === DU || DU.takeRecords().forEach(qU), null === DU || void 0 === DU || DU.disconnect(), (0, PU.p)({
+                       null === aU || void 0 === aU || aU.takeRecords().forEach(FU), null === aU || void 0 === aU || aU.disconnect(), null === gU || void 0 === gU || gU.takeRecords().forEach(tU), null === gU || void 0 === gU || gU.disconnect(), (0, KU.o)({
```

#### 1658. `bundles/bloxd.io/main.js` (Changed code · before: `L27067` → after: `L27271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L27271) · [Before (L27067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L27067)

```diff
-                         frames: null !== (MU = null === (TU = oU) || void 0 === TU ? void 0 : TU.read()) && void 0 !== MU ? MU : null
+                         frames: null !== (NU = null === (oU = uU) || void 0 === oU ? void 0 : oU.read()) && void 0 !== NU ? NU : null
```

#### 1659. `bundles/bloxd.io/main.js` (Changed code · before: `L27073` → after: `L27277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L27277) · [Before (L27073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L27073)

```diff
-                   WU = window.turnstile.render(`#${uU}`, RU), (0, PU.r)(yU.trigger)
+                   wU = window.turnstile.render(`#${TU}`, aU), (0, KU.s)(FU.trigger)
```

#### 1660. `bundles/bloxd.io/main.js` (Changed code · before: `L27075` → after: `L27279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L27279) · [Before (L27075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L27075)

```diff
-                   (0, hU.jm)(VU), yU.reject(VU instanceof Error ? VU : new Error(String(VU)))
+                   (0, WU.OL)(pU), FU.reject(pU instanceof Error ? pU : new Error(String(pU)))
```

#### 1661. `bundles/bloxd.io/main.js` (Changed code · before: `L27086` → after: `L27290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L27290) · [Before (L27086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L27086)

```diff
-                   for (;;) await oU(), YU.JT() && (QU = !1, EU())
+                   for (;;) await uU(), cU.zo() && (zU = !1, mU())
```

#### 1662. `bundles/bloxd.io/main.js` (Changed code · before: `L27094` → after: `L27298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L27298) · [Before (L27094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L27094)

```diff
-                 children: (0, OU.jsxs)(ZU.e, {
+                 children: (0, hU.jsxs)(dU.b, {
```

#### 1663. `bundles/bloxd.io/main.js` (Changed code · before: `L27111` → after: `L27315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L27315) · [Before (L27111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L27111)

```diff
-         }, , , , , , , , (UU, oU, yU) => {
+         }, , , , , , , , , (UU, uU, FU) => {
```

#### 1664. `bundles/bloxd.io/main.js` (Changed code · before: `L27115-L27116` → after: `L27318-L27320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27318-L27320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L27318-L27320) · [Before (L27115-L27116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L27115-L27116)

```diff
-             h: () => FU,
-             l: () => mU,
+             e: () => iU,
+             i: () => CU,
+             j: () => LU,
```

#### 1665. `bundles/bloxd.io/main.js` (Changed code · before: `L27118-L27121` → after: `L27322-L27323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27322-L27323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L27322-L27323) · [Before (L27118-L27121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L27118-L27121)

```diff
-             p: () => eU,
-             q: () => pU.i,
-             F: () => CU,
-             u: () => aU,
+             o: () => vU,
+             r: () => xU.j,
```

#### 1666. `bundles/bloxd.io/main.js` (Changed code · before: `L27123-L27124` → after: `L27325-L27328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27325-L27328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L27325-L27328) · [Before (L27123-L27124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L27123-L27124)

```diff
-             B: () => KU,
-             J: () => vU
+             t: () => PU,
+             u: () => GU,
+             x: () => qU,
+             C: () => IU
```

#### 1667. `bundles/bloxd.io/main.js` (Changed code · before: `L27126` → after: `L27330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L27330) · [Before (L27126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L27126)

```diff
-           var qU = yU(68),
+           var tU = FU(55),
```

#### 1668. `bundles/bloxd.io/main.js` (Changed code · before: `L27128-L27129` → after: `L27332-L27333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27332-L27333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L27332-L27333) · [Before (L27128-L27129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L27128-L27129)

```diff
-           const DU = JSON.parse('{"general":{"autoPickupInventoryFull":"Inventory full!","submit":"Submit","chooseFolder":"Choose Folder","chooseZip":"Choose .zip","resume":"Resume","create":"Create","play":"Play","copy":"Copy","copied":"Copied","playerJoined":"{{name}} joined"," … [truncated]
-           var VU = yU(1445);
+           const gU = JSON.parse('{"general":{"autoPickupInventoryFull":"Inventory full!","submit":"Submit","chooseFolder":"Choose Folder","chooseZip":"Choose .zip","resume":"Resume","create":"Create","play":"Play","copy":"Copy","copied":"Copied","playerJoined":"{{name}} joined"," … [truncated]
+           var pU = FU(1429);
```

#### 1669. `bundles/bloxd.io/main.js` (Changed code · before: `L27132-L27137` → after: `L27336-L27341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27336-L27341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L27336-L27341) · [Before (L27132-L27137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L27132-L27137)

```diff
-           var ZU = yU(1449),
-             nU = yU(1510),
-             TU = yU(734),
-             hU = yU(390),
-             PU = yU(411),
-             pU = yU(1517);
+           var dU = FU(1437),
+             AU = FU(1498),
+             oU = FU(721),
+             WU = FU(371),
+             KU = FU(384),
+             xU = FU(1512);
```

#### 1670. `bundles/bloxd.io/main.js` (Changed code · before: `L27141` → after: `L27345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L27345) · [Before (L27141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L27141)

```diff
-               translationsUrl: `${ZU.clientSideServerUrls.staticUrl}/translations/ar.json`
+               translationsUrl: `${dU.clientSideServerUrls.staticUrl}/translations/ar.json`
```

#### 1671. `bundles/bloxd.io/main.js` (Changed code · before: `L27145` → after: `L27349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L27349) · [Before (L27145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L27145)

```diff
-               translationsUrl: `${ZU.clientSideServerUrls.staticUrl}/translations/de.json`
+               translationsUrl: `${dU.clientSideServerUrls.staticUrl}/translations/de.json`
```

#### 1672. `bundles/bloxd.io/main.js` (Changed code · before: `L27156` → after: `L27360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L27360) · [Before (L27156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L27156)

```diff
-               translationsUrl: `${ZU.clientSideServerUrls.staticUrl}/translations/es.json`
+               translationsUrl: `${dU.clientSideServerUrls.staticUrl}/translations/es.json`
```

#### 1673. `bundles/bloxd.io/main.js` (Changed code · before: `L27160` → after: `L27364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L27364) · [Before (L27160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L27160)

```diff
-               translationsUrl: `${ZU.clientSideServerUrls.staticUrl}/translations/fr.json`
+               translationsUrl: `${dU.clientSideServerUrls.staticUrl}/translations/fr.json`
```

#### 1674. `bundles/bloxd.io/main.js` (Changed code · before: `L27164` → after: `L27368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L27368) · [Before (L27164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L27164)

```diff
-               translationsUrl: `${ZU.clientSideServerUrls.staticUrl}/translations/hi.json`
+               translationsUrl: `${dU.clientSideServerUrls.staticUrl}/translations/hi.json`
```

#### 1675. `bundles/bloxd.io/main.js` (Changed code · before: `L27168` → after: `L27372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L27372) · [Before (L27168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L27168)

```diff
-               translationsUrl: `${ZU.clientSideServerUrls.staticUrl}/translations/id.json`
+               translationsUrl: `${dU.clientSideServerUrls.staticUrl}/translations/id.json`
```

#### 1676. `bundles/bloxd.io/main.js` (Changed code · before: `L27172` → after: `L27376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L27376) · [Before (L27172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L27172)

```diff
-               translationsUrl: `${ZU.clientSideServerUrls.staticUrl}/translations/it.json`
+               translationsUrl: `${dU.clientSideServerUrls.staticUrl}/translations/it.json`
```

#### 1677. `bundles/bloxd.io/main.js` (Changed code · before: `L27176` → after: `L27380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L27380) · [Before (L27176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L27176)

```diff
-               translationsUrl: `${ZU.clientSideServerUrls.staticUrl}/translations/ja.json`
+               translationsUrl: `${dU.clientSideServerUrls.staticUrl}/translations/ja.json`
```

#### 1678. `bundles/bloxd.io/main.js` (Changed code · before: `L27180` → after: `L27384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L27384) · [Before (L27180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L27180)

```diff
-               translationsUrl: `${ZU.clientSideServerUrls.staticUrl}/translations/nl.json`
+               translationsUrl: `${dU.clientSideServerUrls.staticUrl}/translations/nl.json`
```

#### 1679. `bundles/bloxd.io/main.js` (Changed code · before: `L27184` → after: `L27388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L27388) · [Before (L27184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L27184)

```diff
-               translationsUrl: `${ZU.clientSideServerUrls.staticUrl}/translations/pt.json`
+               translationsUrl: `${dU.clientSideServerUrls.staticUrl}/translations/pt.json`
```

#### 1680. `bundles/bloxd.io/main.js` (Changed code · before: `L27188` → after: `L27392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L27392) · [Before (L27188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L27188)

```diff
-               translationsUrl: `${ZU.clientSideServerUrls.staticUrl}/translations/pt-br.json`
+               translationsUrl: `${dU.clientSideServerUrls.staticUrl}/translations/pt-br.json`
```

#### 1681. `bundles/bloxd.io/main.js` (Changed code · before: `L27192` → after: `L27396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L27396) · [Before (L27192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L27192)

```diff
-               translationsUrl: `${ZU.clientSideServerUrls.staticUrl}/translations/ru.json`
+               translationsUrl: `${dU.clientSideServerUrls.staticUrl}/translations/ru.json`
```

#### 1682. `bundles/bloxd.io/main.js` (Changed code · before: `L27196` → after: `L27400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L27400) · [Before (L27196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L27196)

```diff
-               translationsUrl: `${ZU.clientSideServerUrls.staticUrl}/translations/ta.json`
+               translationsUrl: `${dU.clientSideServerUrls.staticUrl}/translations/ta.json`
```

#### 1683. `bundles/bloxd.io/main.js` (Changed code · before: `L27200` → after: `L27404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L27404) · [Before (L27200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L27200)

```diff
-               translationsUrl: `${ZU.clientSideServerUrls.staticUrl}/translations/tr.json`
+               translationsUrl: `${dU.clientSideServerUrls.staticUrl}/translations/tr.json`
```

#### 1684. `bundles/bloxd.io/main.js` (Changed code · before: `L27204` → after: `L27408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L27408) · [Before (L27204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L27204)

```diff
-               translationsUrl: `${ZU.clientSideServerUrls.staticUrl}/translations/vi.json`
+               translationsUrl: `${dU.clientSideServerUrls.staticUrl}/translations/vi.json`
```

#### 1685. `bundles/bloxd.io/main.js` (Changed code · before: `L27208` → after: `L27412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L27412) · [Before (L27208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L27208)

```diff
-               translationsUrl: `${ZU.clientSideServerUrls.staticUrl}/translations/zh-Hans.json`
+               translationsUrl: `${dU.clientSideServerUrls.staticUrl}/translations/zh-Hans.json`
```

#### 1686. `bundles/bloxd.io/main.js` (Changed code · before: `L27212` → after: `L27416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L27416) · [Before (L27212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L27212)

```diff
-               translationsUrl: `${ZU.clientSideServerUrls.staticUrl}/translations/zh-Hant.json`
+               translationsUrl: `${dU.clientSideServerUrls.staticUrl}/translations/zh-Hant.json`
```

#### 1687. `bundles/bloxd.io/main.js` (Changed code · before: `L27216` → after: `L27420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L27420) · [Before (L27216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L27216)

```diff
-               translationsUrl: `${ZU.clientSideServerUrls.staticUrl}/translations/pl.json`
+               translationsUrl: `${dU.clientSideServerUrls.staticUrl}/translations/pl.json`
```

#### 1688. `bundles/bloxd.io/main.js` (Changed code · before: `L27220` → after: `L27424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L27424) · [Before (L27220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L27220)

```diff
-               translationsUrl: `${ZU.clientSideServerUrls.staticUrl}/translations/uk.json`
+               translationsUrl: `${dU.clientSideServerUrls.staticUrl}/translations/uk.json`
```

#### 1689. `bundles/bloxd.io/main.js` (Changed code · before: `L27268` → after: `L27472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L27472) · [Before (L27268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L27268)

```diff
-             return oU ? yU : (0, hU.zb)(yU)
+             return uU ? FU : (0, WU.Eb)(FU)
```

#### 1690. `bundles/bloxd.io/main.js` (Changed code · before: `L27303` → after: `L27507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L27507) · [Before (L27303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L27303)

```diff
-             if (!VU) return console.error(`Missing translation key: ${oU}`), [oU];
+             if (!pU) return console.error(`Missing translation key: ${uU}`), [uU];
```

#### 1691. `bundles/bloxd.io/main.js` (Changed code · before: `L27307-L27308` → after: `L27511-L27512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27511-L27512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L27511-L27512) · [Before (L27307-L27308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L27307-L27308)

```diff
-               TU = yU => (0, PU.Ab)(eU(UU, oU), Number(yU));
-             return (0, hU.hc)(DU).map((UU => "string" === typeof UU ? (UU => {
+               oU = FU => (0, KU.fb)(vU(UU, uU), Number(FU));
+             return (0, WU.qc)(gU).map((UU => "string" === typeof UU ? (UU => {
```

#### 1692. `bundles/bloxd.io/main.js` (Changed code · before: `L27313` → after: `L27517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L27517) · [Before (L27313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L27313)

```diff
-                   VU = String(null !== (DU = null === yU || void 0 === yU ? void 0 : yU[UU]) && void 0 !== DU ? DU : ""),
+                   pU = String(null !== (gU = null === FU || void 0 === FU ? void 0 : FU[UU]) && void 0 !== gU ? gU : ""),
```

#### 1693. `bundles/bloxd.io/main.js` (Changed code · before: `L27315` → after: `L27519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L27519) · [Before (L27315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L27315)

```diff
-                 let nU, hU = null === kU ? VU : TU(kU[1]);
+                 let AU, WU = null === nU ? pU : oU(nU[1]);
```

#### 1694. `bundles/bloxd.io/main.js` (Changed code · before: `L27331` → after: `L27535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L27535) · [Before (L27331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L27331)

```diff
-             return (0, TU.P)(UU.translations) && (0, TU.P)(UU.translationFetchInFlightPromise) ? (UU.translationFetchInFlightPromise = fetch(UU.translationsUrl).then((async oU => oU.ok ? oU.json() : (console.error(`Error fetching translations from ${UU.translationsUrl}`), {}))).c … [truncated]
+             return (0, oU.Q)(UU.translations) && (0, oU.Q)(UU.translationFetchInFlightPromise) ? (UU.translationFetchInFlightPromise = fetch(UU.translationsUrl).then((async uU => uU.ok ? uU.json() : (console.error(`Error fetching translations from ${UU.translationsUrl}`), {}))).c … [truncated]
```

#### 1695. `bundles/bloxd.io/main.js` (Changed code · before: `L27333` → after: `L27537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L27537) · [Before (L27333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L27333)

```diff
-             })), UU.translationFetchInFlightPromise) : null !== (oU = UU.translationFetchInFlightPromise) && void 0 !== oU ? oU : Promise.resolve()
+             })), UU.translationFetchInFlightPromise) : null !== (uU = UU.translationFetchInFlightPromise) && void 0 !== uU ? uU : Promise.resolve()
```

#### 1696. `bundles/bloxd.io/main.js` (Changed code · before: `L27348` → after: `L27552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L27552) · [Before (L27348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L27348)

```diff
-             const UU = nU.e.get().getCurrentLanguageCode();
+             const UU = AU.h.get().getCurrentLanguageCode();
```

#### 1697. `bundles/bloxd.io/main.js` (Changed code · before: `L27363` → after: `L27567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L27567) · [Before (L27363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L27363)

```diff
-               nU.e.get().getCurrentLanguageCode() === UU && NU(UU)
+               AU.h.get().getCurrentLanguageCode() === UU && QU(UU)
```

#### 1698. `bundles/bloxd.io/main.js` (Changed code · before: `L27369` → after: `L27573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L27573) · [Before (L27369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L27369)

```diff
-             (0, qU.useEffect)((() => (null === HU && (HU = xU().code, (0, nU.g)(zU), zU(nU.e.get().getCurrentLanguageCode())), bU.add(oU), oU(xU()), () => {
+             (0, tU.useEffect)((() => (null === SU && (SU = jU().code, (0, AU.i)(rU), rU(AU.h.get().getCurrentLanguageCode())), ZU.add(uU), uU(jU()), () => {
```

#### 1699. `bundles/bloxd.io/main.js` (Changed code · before: `L27379-L27380` → after: `L27583-L27584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27583-L27584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L27583-L27584) · [Before (L27379-L27380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L27379-L27380)

```diff
-           UU.exports = JSON.parse('{"savePrompt":{"toastTitle":"Save your progress","toastAction":"Save","popupTitle":"Save your progress","popupBody":"You\'ve played {{minutes}} min. Guest progress is kept only in this browser.","popupBodyNoMinutes":"Guest progress is kept only  … [truncated]
-         }, , , , (UU, oU, yU) => {
+           UU.exports = JSON.parse('{"savePrompt":{"toastTitle":"Save your progress","toastAction":"Save","popupTitle":"Save your progress","popupBody":"You\'ve played {{minutes}} min. Guest progress is kept only in this browser.","popupBodyNoMinutes":"Guest progress is kept only  … [truncated]
+         }, , , , , , , , (UU, uU, FU) => {
```

#### 1700. `bundles/bloxd.io/main.js` (Changed code · before: `L27384-L27391` → after: `L27588-L27595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27588-L27595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L27588-L27595) · [Before (L27384-L27391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L27384-L27391)

```diff
-           var qU = yU(1502),
-             RU = yU(241),
-             DU = yU(1467),
-             VU = yU(142),
-             kU = yU(1456),
-             MU = yU(1477),
-             ZU = yU(38),
-             nU = yU(1460);
+           var tU = FU(1492),
+             aU = FU(234),
+             gU = FU(1457),
+             pU = FU(147),
+             nU = FU(1444),
+             NU = FU(1471),
+             dU = FU(34),
+             AU = FU(1448);
```

#### 1701. `bundles/bloxd.io/main.js` (Changed code · before: `L27398` → after: `L27602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L27602) · [Before (L27398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L27398)

```diff
-               "number" === typeof qU && Number.isInteger(qU) && qU >= 1 && qU <= UU ? this.index = qU : (null !== qU && console.warn(`Stored static server ${String(qU)} is not one of 1-${UU}; picking again`), this.index = 1 + Math.floor(yU() * UU), oU.setItem(TU, this.index))
+               "number" === typeof tU && Number.isInteger(tU) && tU >= 1 && tU <= UU ? this.index = tU : (null !== tU && console.warn(`Stored static server ${String(tU)} is not one of 1-${UU}; picking again`), this.index = 1 + Math.floor(FU() * UU), uU.setItem(oU, this.index))
```

#### 1702. `bundles/bloxd.io/main.js` (Changed code · before: `L27409` → after: `L27613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L27613) · [Before (L27409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L27409)

```diff
-               null !== qU ? console.warn(`Static server ${this.index} failed its check twice (${qU}); static server ${yU} from the next page load`) : this.storage.setItem(TU, this.index)
+               null !== tU ? console.warn(`Static server ${this.index} failed its check twice (${tU}); static server ${FU} from the next page load`) : this.storage.setItem(oU, this.index)
```

#### 1703. `bundles/bloxd.io/main.js` (Changed code · before: `L27413` → after: `L27617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L27617) · [Before (L27413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L27413)

```diff
-             const oU = await (0, nU.s)(`${UU}/version`, {
+             const uU = await (0, AU.o)(`${UU}/version`, {
```

#### 1704. `bundles/bloxd.io/main.js` (Changed code · before: `L27416` → after: `L27620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L27620) · [Before (L27416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L27416)

```diff
-             return null === oU ? "no answer" : oU >= 200 && oU < 300 ? null : `HTTP ${oU}`
+             return null === uU ? "no answer" : uU >= 200 && uU < 300 ? null : `HTTP ${uU}`
```

#### 1705. `bundles/bloxd.io/main.js` (Changed code · before: `L27418` → after: `L27622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L27622) · [Before (L27418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L27418)

```diff
-           var pU = yU(276);
+           var xU = FU(281);
```

#### 1706. `bundles/bloxd.io/main.js` (Changed code · before: `L27421` → after: `L27625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L27625) · [Before (L27421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L27421)

```diff
-               this.indexUrl = kU.b.urls.index, this.staticUrl = (() => {
+               this.indexUrl = nU.c.urls.index, this.staticUrl = (() => {
```

#### 1707. `bundles/bloxd.io/main.js` (Changed code · before: `L27423` → after: `L27627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L27627) · [Before (L27423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L27423)

```diff
-                 const UU = new hU((0, RU.f)() ? 1 : 8, ZU.k);
+                 const UU = new WU((0, aU.e)() ? 1 : 8, dU.g);
```

#### 1708. `bundles/bloxd.io/main.js` (Changed code · before: `L27426` → after: `L27630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L27630) · [Before (L27426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L27426)

```diff
-                 return (0, VU.isDiscordClient)() ? oU = `https://${kU.b.discordDomain}/bloxd-static/${UU.index}` : (0, RU.f)() && (oU = `https://static${UU.index}.preprod.bloxd.io`), (0, pU.b)((() => {
+                 return (0, pU.isDiscordClient)() ? uU = `https://${nU.c.discordDomain}/bloxd-static/${UU.index}` : (0, aU.e)() && (uU = `https://static${UU.index}.preprod.bloxd.io`), (0, xU.e)((() => {
```

#### 1709. `bundles/bloxd.io/main.js` (Changed code · before: `L27429` → after: `L27633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L27633) · [Before (L27429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L27429)

```diff
-               })(), this.s3Url = kU.b.urls.s3, this.texturePackUrl = (0, VU.isDiscordClient)() ? `https://${kU.b.discordDomain}/texture-pack` : "https://raw.githubusercontent.com/Bloxdy/texturePacks/main/_json", this.wsUrlPrefix = (0, RU.j)() ? "ws://" : "wss://"
+               })(), this.s3Url = nU.c.urls.s3, this.texturePackUrl = (0, pU.isDiscordClient)() ? `https://${nU.c.discordDomain}/texture-pack` : "https://raw.githubusercontent.com/Bloxdy/texturePacks/main/_json", this.wsUrlPrefix = (0, aU.j)() ? "ws://" : "wss://"
```

#### 1710. `bundles/bloxd.io/main.js` (Changed code · before: `L27432` → after: `L27636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L27636) · [Before (L27432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L27432)

```diff
-               return (0, VU.isDiscordClient)() ? `https://${kU.b.discordDomain}/social/${UU}` : (0, DU.I)(UU)
+               return (0, pU.isDiscordClient)() ? `https://${nU.c.discordDomain}/social/${UU}` : (0, gU.G)(UU)
```

#### 1711. `bundles/bloxd.io/main.js` (Changed code · before: `L27439` → after: `L27643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L27643) · [Before (L27439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L27439)

```diff
-                   const oU = (0, MU.T)(UU);
+                   const uU = (0, NU.bb)(UU);
```

#### 1712. `bundles/bloxd.io/main.js` (Changed code · before: `L27445` → after: `L27649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L27649) · [Before (L27445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L27445)

```diff
-                   return `game/${qU}/${yU}`
+                   return `game/${tU}/${FU}`
```

#### 1713. `bundles/bloxd.io/main.js` (Changed code · before: `L27447-L27450` → after: `L27651-L27654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27651-L27654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L27651-L27654) · [Before (L27447-L27450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L27447-L27450)

```diff
-                 if (null === yU) return console.error("Invalid gameServerUrl for Discord client:", UU), qU.d.error("Badly formatted IP. Please report this error on Discord.");
-                 oU = `wss://${kU.b.discordDomain}/${yU}`
-               } else oU = `${mU.wsUrlPrefix}${UU}`;
-               return qU.d.value(oU)
+                 if (null === FU) return console.error("Invalid gameServerUrl for Discord client:", UU), tU.e.error("Badly formatted IP. Please report this error on Discord.");
+                 uU = `wss://${nU.c.discordDomain}/${FU}`
+               } else uU = `${LU.wsUrlPrefix}${UU}`;
+               return tU.e.value(uU)
```

#### 1714. `bundles/bloxd.io/main.js` (Changed code · before: `L27458` → after: `L27662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L27662) · [Before (L27458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L27458)

```diff
-             b: () => ZU
+             c: () => dU
```

#### 1715. `bundles/bloxd.io/main.js` (Changed code · before: `L27460-L27463` → after: `L27664-L27667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27664-L27667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L27664-L27667) · [Before (L27460-L27463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L27460-L27463)

```diff
-           var qU = yU(390),
-             RU = yU(224),
-             DU = yU(230),
-             VU = yU(241);
+           var tU = FU(371),
+             aU = FU(221),
+             gU = FU(225),
+             pU = FU(234);
```

#### 1716. `bundles/bloxd.io/main.js` (Changed code · before: `L27465` → after: `L27669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L27669) · [Before (L27465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L27465)

```diff
-           var MU = yU(142);
+           var NU = FU(147);
```

#### 1717. `bundles/bloxd.io/main.js` (Changed code · before: `L27468` → after: `L27672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L27672) · [Before (L27468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L27468)

```diff
-               this.GT = UU, this.clientEnvironment = void 0, this.discordClientID = void 0, this.discordEmojiId = void 0, this.discordDomain = void 0, this.urls = void 0, this.discordRoutePrefix = ".proxy", this.clientEnvironment = this.getClientEnvironment(), this.discordClientI … [truncated]
+               this.Jo = UU, this.clientEnvironment = void 0, this.discordClientID = void 0, this.discordEmojiId = void 0, this.discordDomain = void 0, this.urls = void 0, this.discordRoutePrefix = ".proxy", this.clientEnvironment = this.getClientEnvironment(), this.discordClientI … [truncated]
```

#### 1718. `bundles/bloxd.io/main.js` (Changed code · before: `L27477` → after: `L27681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L27681) · [Before (L27477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L27477)

```diff
-               return kU ? qU.e.LOCAL : this.GT.isPreprod ? qU.e.PREPROD : qU.e.PRODUCTION
+               return nU ? tU.e.LOCAL : this.Jo.isPreprod ? tU.e.PREPROD : tU.e.PRODUCTION
```

#### 1719. `bundles/bloxd.io/main.js` (Changed code · before: `L27481` → after: `L27685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L27685) · [Before (L27481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L27481)

```diff
-               return null !== (UU = this.GT.client) && void 0 !== UU && UU.isDiscord ? `https://${this.discordDomain}/index` : VU.b ? "https://bloxd.io" : (0, VU.j)() ? `http://${DU.e.localDomain}:${VU.g.indexServerPort}` : this.GT.urls.productionIndexUrl()
+               return null !== (UU = this.Jo.client) && void 0 !== UU && UU.isDiscord ? `https://${this.discordDomain}/index` : pU.b ? "https://bloxd.io" : (0, pU.j)() ? `http://${gU.b.localDomain}:${pU.f.indexServerPort}` : this.Jo.urls.productionIndexUrl()
```

#### 1720. `bundles/bloxd.io/main.js` (Changed code · before: `L27485` → after: `L27689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L27689) · [Before (L27485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L27485)

```diff
-               return null !== (oU = this.GT.client) && void 0 !== oU && oU.isDiscord ? `https://${this.discordDomain}/s3` : kU && DU.e.useLocalDatabase ? `${UU}/local-s3/bloxdhop` : "https://cdn.bloxd.io"
+               return null !== (uU = this.Jo.client) && void 0 !== uU && uU.isDiscord ? `https://${this.discordDomain}/s3` : nU && gU.b.useLocalDatabase ? `${UU}/local-s3/bloxdhop` : "https://cdn.bloxd.io"
```

#### 1721. `bundles/bloxd.io/main.js` (Changed code · before: `L27505` → after: `L27709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L27709) · [Before (L27505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L27505)

```diff
-               return this.GT.isPreprod ? RU.f.discordPreprodId : RU.f.discordProductionId
+               return this.Jo.isPreprod ? aU.e.discordPreprodId : aU.e.discordProductionId
```

#### 1722. `bundles/bloxd.io/main.js` (Changed code · before: `L27511` → after: `L27715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L27715) · [Before (L27511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L27511)

```diff
-             isPreprod: (0, VU.f)(),
+             isPreprod: (0, pU.e)(),
```

#### 1723. `bundles/bloxd.io/main.js` (Changed code · before: `L27521-L27523` → after: `L27725-L27728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27725-L27728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L27725-L27728) · [Before (L27521-L27523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L27521-L27523)

```diff
-             e: () => nU,
-             h: () => DU,
-             l: () => ZU,
+             d: () => AU,
+             g: () => gU,
+             j: () => dU,
+             l: () => aU,
```

#### 1724. `bundles/bloxd.io/main.js` (Changed code · before: `L27526-L27529` → after: `L27732-L27733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27732-L27733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L27732-L27733) · [Before (L27526-L27529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L27526-L27529)

```diff
-             s: () => TU,
-             u: () => hU,
-             x: () => VU,
-             y: () => kU
+             r: () => pU,
+             t: () => nU
```

#### 1725. `bundles/bloxd.io/main.js` (Changed code · before: `L27539` → after: `L27743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L27743) · [Before (L27539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L27539)

```diff
-             const yU = null !== (oU = null === UU || void 0 === UU ? void 0 : UU.reason) && void 0 !== oU ? oU : UU && qU.get(UU);
+             const FU = null !== (uU = null === UU || void 0 === UU ? void 0 : UU.reason) && void 0 !== uU ? uU : UU && tU.get(UU);
```

#### 1726. `bundles/bloxd.io/main.js` (Changed code · before: `L27630` → after: `L27834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L27834) · [Before (L27630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L27630)

```diff
-         }, , , , , , , (UU, oU, yU) => {
+         }, , , , , , , , , (UU, uU, FU) => {
```

#### 1727. `bundles/bloxd.io/main.js` (Changed code · before: `L27632-L27633` → after: `L27836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L27836) · [Before (L27632-L27633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L27632-L27633)

```diff
-             d: () => eU,
-             f: () => aU,
+             e: () => vU,
```

#### 1728. `bundles/bloxd.io/main.js` (Changed code · before: `L27635-L27639` → after: `L27838-L27843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27838-L27843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L27838-L27843) · [Before (L27635-L27639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L27635-L27639)

```diff
-             l: () => pU,
-             o: () => mU,
-             r: () => wU,
-             u: () => xU,
-             v: () => lU,
+             j: () => IU,
+             n: () => xU,
+             q: () => LU,
+             t: () => bU,
+             x: () => jU,
+             y: () => iU,
```

#### 1729. `bundles/bloxd.io/main.js` (Changed code · before: `L27642-L27645` → after: `L27847-L27849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27847-L27849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L27847-L27849) · [Before (L27642-L27645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L27642-L27645)

```diff
-             C: () => JU,
-             E: () => YU,
-             I: () => rU,
-             J: () => OU,
+             D: () => cU,
+             G: () => GU,
+             H: () => hU,
```

#### 1730. `bundles/bloxd.io/main.js` (Changed code · before: `L27647` → after: `L27851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L27851) · [Before (L27647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L27647)

```diff
-             M: () => GU,
+             P: () => yU,
```

#### 1731. `bundles/bloxd.io/main.js` (Changed code · before: `L27649` → after: `L27853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L27853) · [Before (L27649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L27649)

```diff
-             S: () => zU
+             T: () => rU
```

#### 1732. `bundles/bloxd.io/main.js` (Changed code · before: `L27651-L27654` → after: `L27855-L27858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27855-L27858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L27855-L27858) · [Before (L27651-L27654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L27651-L27654)

```diff
-           var qU = yU(1474),
-             RU = yU(241),
-             DU = yU(734),
-             VU = yU(230);
+           var tU = FU(1462),
+             aU = FU(234),
+             gU = FU(721),
+             pU = FU(225);
```

#### 1733. `bundles/bloxd.io/main.js` (Changed code · before: `L27672` → after: `L27876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L27876) · [Before (L27672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L27672)

```diff
-               return void 0 === oU ? UU : `[${UU}${oU}]`
+               return void 0 === uU ? UU : `[${UU}${uU}]`
```

#### 1734. `bundles/bloxd.io/main.js` (Changed code · before: `L27676` → after: `L27880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L27880) · [Before (L27676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L27676)

```diff
-             TU = new RegExp(`^[0-9A-Z]?(?:${ZU(["anal","ass","bum","butt","cok","coon","cox","crap","cum","fak","hoar","hore","jap","kum","lust","mong","muff","nob","poon","scat","sob","spac","spic","tit"])})$`);
+             oU = new RegExp(`^[0-9A-Z]?(?:${dU(["anal","ass","bum","butt","cok","coon","cox","crap","cum","fak","hoar","hore","jap","kum","lust","mong","muff","nob","poon","scat","sob","spac","spic","tit"])})$`);
```

#### 1735. `bundles/bloxd.io/main.js` (Changed code · before: `L27681` → after: `L27885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L27885) · [Before (L27681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L27681)

```diff
-           var PU = yU(703);
+           var KU = FU(692);
```

#### 1736. `bundles/bloxd.io/main.js` (Changed code · before: `L27685` → after: `L27889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L27889) · [Before (L27685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L27685)

```diff
-             return !(0, DU.P)(UU) && Date.now() - UU < pU
+             return !(0, gU.Q)(UU) && Date.now() - UU < xU
```

#### 1737. `bundles/bloxd.io/main.js` (Changed code · before: `L27687` → after: `L27891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L27891) · [Before (L27687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L27687)

```diff
-           const CU = Object.values(RU.g.socialServerPorts);
+           const eU = Object.values(aU.f.socialServerPorts);
```

#### 1738. `bundles/bloxd.io/main.js` (Changed code · before: `L27694` → after: `L27898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L27898) · [Before (L27694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L27694)

```diff
-             return (0, PU.d)(UU) ? FU : KU
+             return (0, KU.b)(UU) ? CU : qU
```

#### 1739. `bundles/bloxd.io/main.js` (Changed code · before: `L27702-L27703` → after: `L27906-L27907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27906-L27907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L27906-L27907) · [Before (L27702-L27703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L27702-L27703)

```diff
-             const oU = Object.keys(RU.g.socialServerPorts).map((UU => Number(UU)));
-             return oU[(0, qU.d)(UU, 0, oU.length)]
+             const uU = Object.keys(aU.f.socialServerPorts).map((UU => Number(UU)));
+             return uU[(0, tU.b)(UU, 0, uU.length)]
```

#### 1740. `bundles/bloxd.io/main.js` (Changed code · before: `L27707` → after: `L27911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L27911) · [Before (L27707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L27707)

```diff
-             return (0, RU.j)() ? `http://${VU.e.localDomain}:${RU.g.socialServerPorts[UU]}` : (0, RU.f)() ? `https://social${UU}.preprod.bloxd.io` : `https://social${UU}.bloxd.io`
+             return (0, aU.j)() ? `http://${pU.b.localDomain}:${aU.f.socialServerPorts[UU]}` : (0, aU.e)() ? `https://social${UU}.preprod.bloxd.io` : `https://social${UU}.bloxd.io`
```

#### 1741. `bundles/bloxd.io/main.js` (Changed code · before: `L27729` → after: `L27933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L27933) · [Before (L27729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L27729)

```diff
-             if ((0, DU.P)(UU)) return oU.push("Party Code is empty"), oU;
+             if ((0, gU.Q)(UU)) return uU.push("Party Code is empty"), uU;
```

#### 1742. `bundles/bloxd.io/main.js` (Changed code · before: `L27732` → after: `L27936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L27936) · [Before (L27732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L27732)

```diff
-             return Object.keys(RU.g.socialServerPorts).includes(String(yU)) || oU.push("First digit of Party Code must be valid Social Server index"), 0 === oU.length && hU(UU) && oU.push(NU), oU
+             return Object.keys(aU.f.socialServerPorts).includes(String(FU)) || uU.push("First digit of Party Code must be valid Social Server index"), 0 === uU.length && WU(UU) && uU.push(QU), uU
```

#### 1743. `bundles/bloxd.io/main.js` (Changed code · before: `L27737-L27738` → after: `L27941-L27942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27941-L27942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L27941-L27942) · [Before (L27737-L27738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L27737-L27738)

```diff
-             const yU = Object.keys(RU.g.socialServerPorts),
-               DU = (0, qU.d)(UU, 0, Object.keys(RU.g.socialServerPorts).length),
+             const FU = Object.keys(aU.f.socialServerPorts),
+               gU = (0, tU.b)(UU, 0, Object.keys(aU.f.socialServerPorts).length),
```

#### 1744. `bundles/bloxd.io/main.js` (Changed code · before: `L27741` → after: `L27945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L27945) · [Before (L27741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L27741)

```diff
-               MU = (0, qU.d)(UU, 0, kU);
+               NU = (0, tU.b)(UU, 0, nU);
```

#### 1745. `bundles/bloxd.io/main.js` (Changed code · before: `L27743` → after: `L27947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L27947) · [Before (L27743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L27743)

```diff
-               const UU = `${VU}${((MU+qU)%kU).toString(36).toUpperCase()}`;
+               const UU = `${pU}${((NU+tU)%nU).toString(36).toUpperCase()}`;
```

#### 1746. `bundles/bloxd.io/main.js` (Changed code · before: `L27746` → after: `L27950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L27950) · [Before (L27746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L27746)

```diff
-             throw new Error(`Every Party Code with prefix ${VU} is profane`)
+             throw new Error(`Every Party Code with prefix ${pU} is profane`)
```

#### 1747. `bundles/bloxd.io/main.js` (Changed code · before: `L27748` → after: `L27952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L27952) · [Before (L27748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L27748)

```diff
-         }, , , , , , , (UU, oU, yU) => {
+         }, , , , , (UU, uU, FU) => {
```

#### 1748. `bundles/bloxd.io/main.js` (Changed code · before: `L27758` → after: `L27962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L27962) · [Before (L27758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L27758)

```diff
-             d: () => qU
+             b: () => tU
```

#### 1749. `bundles/bloxd.io/main.js` (Changed code · before: `L27760` → after: `L27964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L27964) · [Before (L27760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L27760)

```diff
-         }, , , (UU, oU, yU) => {
+         }, , , , , , , , , (UU, uU, FU) => {
```

#### 1750. `bundles/bloxd.io/main.js` (Changed code · before: `L27764-L27768` → after: `L27967-L27970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27967-L27970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L27967-L27970) · [Before (L27764-L27768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L27764-L27768)

```diff
-             D: () => wU,
-             G: () => mU,
-             J: () => qo,
-             K: () => bU,
-             O: () => no,
+             Bb: () => cU,
+             E: () => GU,
+             I: () => bU,
+             M: () => LU,
```

#### 1751. `bundles/bloxd.io/main.js` (Changed code · before: `L27770-L27772` → after: `L27972-L27973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27972-L27973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L27972-L27973) · [Before (L27770-L27772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L27770-L27772)

```diff
-             T: () => aU,
-             U: () => CU,
-             X: () => NU,
+             R: () => ZU,
+             V: () => Au,
```

#### 1752. `bundles/bloxd.io/main.js` (Changed code · before: `L27774-L27776` → after: `L27975-L27976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27975-L27976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L27975-L27976) · [Before (L27774-L27776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L27774-L27776)

```diff
-             _: () => vU,
-             ab: () => GU,
-             d: () => LU,
+             bb: () => PU,
+             c: () => MU,
```

#### 1753. `bundles/bloxd.io/main.js` (Changed code · before: `L27784` → after: `L27984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L27984) · [Before (L27784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L27784)

```diff
-             n: () => Mo,
+             l: () => JU,
```

#### 1754. `bundles/bloxd.io/main.js` (Changed code · before: `L27786` → after: `L27986-L27987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27986-L27987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L27986-L27987) · [Before (L27786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L27786)

```diff
-             q: () => AU,
+             p: () => pu,
+             pb: () => SU,
```

#### 1755. `bundles/bloxd.io/main.js` (Changed code · before: `L27790-L27792` → after: `L27992-L27996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27992-L27996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L27992-L27996) · [Before (L27790-L27792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L27790-L27792)

```diff
-             v: () => IU,
-             w: () => xU,
-             z: () => KU
+             wb: () => EU,
+             x: () => jU,
+             xb: () => iU,
+             yb: () => kU,
+             zb: () => sU
```

#### 1756. `bundles/bloxd.io/main.js` (Changed code · before: `L27794-L27805` → after: `L27998-L28009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27998-L28009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L27998-L28009) · [Before (L27794-L27805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L27794-L27805)

```diff
-           var qU = yU(1327),
-             RU = yU(1479),
-             DU = yU(996),
-             VU = yU(411),
-             kU = yU(1320),
-             MU = yU(1486),
-             ZU = yU(734),
-             nU = yU(1493),
-             TU = yU(718),
-             hU = yU(390),
-             PU = yU(741),
-             pU = yU(236);
+           var tU = FU(1307),
+             aU = FU(1474),
+             gU = FU(990),
+             pU = FU(384),
+             nU = FU(1299),
+             NU = FU(1482),
+             dU = FU(721),
+             AU = FU(1487),
+             oU = FU(703),
+             WU = FU(371),
+             KU = FU(726),
+             xU = FU(229);
```

#### 1757. `bundles/bloxd.io/main.js` (Changed code · before: `L27810` → after: `L28014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L28014) · [Before (L27810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L27810)

```diff
-             return !(0, ZU.P)((0, VU.Le)(UU))
+             return !(0, dU.Q)((0, pU.Ce)(UU))
```

#### 1758. `bundles/bloxd.io/main.js` (Changed code · before: `L27819` → after: `L28023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L28023) · [Before (L27819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L27819)

```diff
-             return !wU(oU) || null === (yU = null === (qU = (0, DU.j)(UU)) || void 0 === qU ? void 0 : qU.canJoinPublicRequestedLobbyName) || void 0 === yU || yU
+             return !bU(uU) || null === (FU = null === (tU = (0, gU.k)(UU)) || void 0 === tU ? void 0 : tU.canJoinPublicRequestedLobbyName) || void 0 === FU || FU
```

#### 1759. `bundles/bloxd.io/main.js` (Changed code · before: `L27823` → after: `L28027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L28027) · [Before (L27823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L27823)

```diff
-             return RU.j.lobbyNameIsGuild(UU) ? qU.b.DISCORD_GUILD : RU.g.lobbyNameIsDm(UU) ? qU.b.DISCORD_DM : qU.b.STANDARD
+             return aU.m.lobbyNameIsGuild(UU) ? tU.b.DISCORD_GUILD : aU.j.lobbyNameIsDm(UU) ? tU.b.DISCORD_DM : tU.b.STANDARD
```

#### 1760. `bundles/bloxd.io/main.js` (Changed code · before: `L27829` → after: `L28033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L28033) · [Before (L27829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L27829)

```diff
-               const RU = (0, VU.Le)(UU);
+               const aU = (0, pU.Ce)(UU);
```

#### 1761. `bundles/bloxd.io/main.js` (Changed code · before: `L27833-L27834` → after: `L28037-L28038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28037-L28038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L28037-L28038) · [Before (L27833-L27834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L27833-L27834)

```diff
-                 const DU = (null !== (oU = null === (yU = UU.match(/^0+\d/)) || void 0 === yU || null === (qU = yU[0]) || void 0 === qU ? void 0 : qU.length) && void 0 !== oU ? oU : 1) - 1;
-                 UU = `${"0".repeat(DU)}${RU}`
+                 const gU = (null !== (uU = null === (FU = UU.match(/^0+\d/)) || void 0 === FU || null === (tU = FU[0]) || void 0 === tU ? void 0 : tU.length) && void 0 !== uU ? uU : 1) - 1;
+                 UU = `${"0".repeat(gU)}${aU}`
```

#### 1762. `bundles/bloxd.io/main.js` (Changed code · before: `L27846` → after: `L28050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L28050) · [Before (L27846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L27846)

```diff
-             "string" === typeof RU && (KU(RU) && "" !== RU.trim() && lU(RU) === RU && (VU = RU, !(0, pU.h)(VU)) || qU.push("Lobby name is not valid"));
+             "string" === typeof aU && (qU(aU) && "" !== aU.trim() && iU(aU) === aU && (pU = aU, !(0, xU.e)(pU)) || tU.push("Lobby name is not valid"));
```

#### 1763. `bundles/bloxd.io/main.js` (Changed code · before: `L27850` → after: `L28054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L28054) · [Before (L27850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L27850)

```diff
-             if (null === (oU = null === (yU = (0, DU.j)(kU)) || void 0 === yU ? void 0 : yU.canCreateCustomLobbies) || void 0 === oU || oU || qU.push("This game does not support creating custom lobbies"), UU.listedOptions.emojis && (MU = UU.listedOptions.emojis, /^[\p{Emoji}]{1,3 … [truncated]
+             if (null === (uU = null === (FU = (0, gU.k)(nU)) || void 0 === FU ? void 0 : FU.canCreateCustomLobbies) || void 0 === uU || uU || tU.push("This game does not support creating custom lobbies"), UU.listedOptions.emojis && (NU = UU.listedOptions.emojis, /^[\p{Emoji}]{1,3 … [truncated]
```

#### 1764. `bundles/bloxd.io/main.js` (Changed code · before: `L27853` → after: `L28057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L28057) · [Before (L27853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L27853)

```diff
-               UU.worldOptions.voidDeathHeight && (oU < nU.J || oU > nU.G) && qU.push(`Void Death Height must be between ${nU.J} and ${nU.G}`), UU.worldOptions.worldBorder && (yU < nU.K || yU > nU.H) && qU.push(`World Border must be between ${nU.K} and ${nU.H}`), UU.worldOptions.w … [truncated]
+               UU.worldOptions.voidDeathHeight && (uU < AU.G || uU > AU.B) && tU.push(`Void Death Height must be between ${AU.G} and ${AU.B}`), UU.worldOptions.worldBorder && (FU < AU.I || FU > AU.F) && tU.push(`World Border must be between ${AU.I} and ${AU.F}`), UU.worldOptions.w … [truncated]
```

#### 1765. `bundles/bloxd.io/main.js` (Changed code · before: `L27859` → after: `L28063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L28063) · [Before (L27859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L27859)

```diff
-             return UU !== qU.k && (void 0 !== (0, pU.e)(DU.c, UU) || (0, kU.m)(UU))
+             return UU !== tU.l && (void 0 !== (0, xU.b)(gU.c, UU) || (0, nU.g)(UU))
```

#### 1766. `bundles/bloxd.io/main.js` (Changed code · before: `L27874` → after: `L28078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L28078) · [Before (L27874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L27874)

```diff
-             const VU = Object.values(hU.f).find((UU => UU === `${RU}.${DU}`));
+             const pU = Object.values(WU.i).find((UU => UU === `${aU}.${gU}`));
```

#### 1767. `bundles/bloxd.io/main.js` (Changed code · before: `L27897` → after: `L28101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L28101) · [Before (L27897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L27897)

```diff
-             } : oU && (0, MU.b)(UU).length < MU.t ? {
+             } : uU && (0, NU.e)(UU).length < NU.v ? {
```

#### 1768. `bundles/bloxd.io/main.js` (Changed code · before: `L27900` → after: `L28104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L28104) · [Before (L27900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L27900)

```diff
-                 min: String(MU.t)
+                 min: String(NU.v)
```

#### 1769. `bundles/bloxd.io/main.js` (Changed code · before: `L27914` → after: `L28118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L28118) · [Before (L27914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L27914)

```diff
-                     if ("string" !== typeof oU.type) throw new Error(`Unknown schema type. typeof schema.type: ${typeof oU.type}. schema.type: ${oU.type}`);
+                     if ("string" !== typeof uU.type) throw new Error(`Unknown schema type. typeof schema.type: ${typeof uU.type}. schema.type: ${uU.type}`);
```

#### 1770. `bundles/bloxd.io/main.js` (Changed code · before: `L27967` → after: `L28171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L28171) · [Before (L27967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L27967)

```diff
-           const iU = [115, 0, 1, "h", 3, "a", "i", "g", "e", "f", 4, 8, 255, "length", "c", 154, "undefined", void 0, "d", 2, 122, 63, 6, "fromCodePoint", 7, 12, "push", 99, "b"];
+           const VU = [2, 0, 1, "h", "c", 200, "i", 7, 17, 6, 4, 8, 255, "length", "d", "a", "undefined", void 0, 108, 5, 63, "fromCodePoint", 12, "push", 70, 3, 218, 231];
```

#### 1771. `bundles/bloxd.io/main.js` (Changed code · before: `L27970-L27971` → after: `L28174-L28175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28174-L28175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L28174-L28175) · [Before (L27970-L27971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L27970-L27971)

```diff
-             for (oo(UU[iU[13]] = iU[2], UU[iU[5]] = 'vEAcbnUXKjulxL=tkdC341^]mPNJ{#V%s9qTQ0r}gW6*7>|2(8+MG_/$i?)!IByD:wf~;YZ&,hFHo`5aR"zSOe@<p.[', UU[-iU[0]] = "" + (UU[iU[1]] || ""), UU[iU[4]] = UU[-iU[0]].length, UU[iU[10]] = [], UU[iU[8]] = iU[1], UU[iU[9]] = iU[1], UU[iU[7]]  … [truncated]
-               if (UU[iU[6]] = UU[iU[5]].indexOf(UU[-iU[0]][UU[iU[3]]]), UU[iU[6]] !== -iU[2])
+             for (uu(UU[VU[13]] = VU[2], UU[VU[5]] = 'dAZHmXgWlB80_]rCIY{tTu,<wDQz(pLn"@aF#3cOSMK$2P|:;&*o7Uk/!EGR9qbf[sxj4yVNeJi5?+~%.}v=>6`)1h^', UU[VU[0]] = "" + (UU[VU[1]] || ""), UU[VU[4]] = UU[VU[0]].length, UU[VU[10]] = [], UU[-VU[8]] = VU[1], UU[VU[9]] = VU[1], UU[VU[7]] = … [truncated]
+               if (UU[VU[6]] = UU[VU[5]].indexOf(UU[VU[0]][UU[VU[3]]]), UU[VU[6]] !== -VU[2])
```

#### 1772. `bundles/bloxd.io/main.js` (Changed code · before: `L27974` → after: `L28178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L28178) · [Before (L27974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L27974)

```diff
-                   oo(UU[iU[7]] += 91 * UU[iU[6]], UU[iU[8]] |= UU[iU[7]] << UU[iU[9]], UU[iU[9]] += (8191 & UU[iU[7]]) > 88 ? 13 : 14);
+                   uu(UU[VU[7]] += 91 * UU[VU[6]], UU[-VU[8]] |= UU[VU[7]] << UU[VU[9]], UU[VU[9]] += (8191 & UU[VU[7]]) > 88 ? 13 : 14);
```

#### 1773. `bundles/bloxd.io/main.js` (Changed code · before: `L27976-L27977` → after: `L28180-L28181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28180-L28181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L28180-L28181) · [Before (L27976-L27977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L27976-L27977)

```diff
-                     oo(UU[iU[10]].push(UU[iU[8]] & iU[12]), UU[iU[8]] >>= iU[11], UU[iU[9]] -= iU[11])
-                   } while (UU[iU[9]] > iU[24]);
+                     uu(UU[VU[10]].push(UU[-VU[8]] & VU[12]), UU[-VU[8]] >>= VU[11], UU[VU[9]] -= VU[11])
+                   } while (UU[VU[9]] > VU[7]);
```

#### 1774. `bundles/bloxd.io/main.js` (Changed code · before: `L27979` → after: `L28183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L28183) · [Before (L27979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L27979)

```diff
-                 } return UU[iU[7]] > -iU[2] && UU[iU[10]].push((UU[iU[8]] | UU[iU[7]] << UU[iU[9]]) & iU[12]),
+                 } return UU[VU[7]] > -VU[2] && UU[VU[10]].push((UU[-VU[8]] | UU[VU[7]] << UU[VU[9]]) & VU[12]),
```

#### 1775. `bundles/bloxd.io/main.js` (Changed code · before: `L27998` → after: `L28202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L28202) · [Before (L27998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L27998)

```diff
-                 colour: yU ? TU.n[yU] : void 0
+                 colour: FU ? oU.A[FU] : void 0
```

#### 1776. `bundles/bloxd.io/main.js` (Changed code · before: `L28005` → after: `L28209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L28209) · [Before (L28005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L28005)

```diff
-             return UU > 999999 ? `${(UU/1e6).toFixed(oU)}m` : UU > 999 ? `${(UU/1e3).toFixed(oU)}k` : UU.toString()
+             return UU > 999999 ? `${(UU/1e6).toFixed(uU)}m` : UU > 999 ? `${(UU/1e3).toFixed(uU)}k` : UU.toString()
```

#### 1777. `bundles/bloxd.io/main.js` (Changed code · before: `L28007-L28008` → after: `L28211-L28212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28211-L28212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L28211-L28212) · [Before (L28007-L28008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L28007-L28008)

```diff
-           oo(BU = {}, jU = ["&/<G:|]XFl", "#&0b?OLWn3G", "/U]bO50DPwGGTzw0:cgVPhPWIiS+gc>}7N/{riXLX:/hHrKNZ>AsII+GEt4YE", ")&&olSy|c", ":;D{=yuVCxxa+)yV", "b&;+BM.XDx8", '/?,jD|>E4j"nOtBVL?Lo3+Ump)0oItsdJE', 'Q0ao),_L5KXAt+)6o%]9J/[xu=/hf"dJ|wW,lyxA', "Z/4%KoeE", "+jZGtrjLCxws{23 … [truncated]
-             oo(UU[iU[13]] = iU[1], UU[-iU[15]] = [function() {
+           uu(RU = {}, fU = ["w9egty_lCx@%BeoapB~(HeQlUk&y>#jDd9(p|f&A", "Ss:&9Oew_unzIzHn2Qf7qeu:Qrh|%V]", "k;c/$.{l8sXkHQ#n>PA", 'fBy/Y=9GGr9mx&3D7sv"|!/:}{WI1RgDxgH', "W4f7Ue>wKT,s>:}S7Q<?3J`7iR~,Q&`INkq7(~772RZeU;^K?d", "1K+W5}d", '/a9p*V7|x_M/mC=MPo$p"4t]ABJ,YI"{@C!B', "skx+~ … [truncated]
+             uu(UU[VU[13]] = VU[1], UU[VU[15]] = [function() {
```

#### 1778. `bundles/bloxd.io/main.js` (Changed code · before: `L28016` → after: `L28220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L28220) · [Before (L28016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L28016)

```diff
-             }], UU[iU[2]] = iU[17], UU[iU[14]] = []);
+             }], UU[VU[2]] = VU[17], UU[VU[4]] = []);
```

#### 1779. `bundles/bloxd.io/main.js` (Changed code · before: `L28018` → after: `L28222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L28222) · [Before (L28018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L28018)

```diff
-               oo(UU[iU[2]] = Object, UU[iU[14]][iU[26]]("".__proto__.constructor.name))
+               uu(UU[VU[2]] = Object, UU[VU[4]][VU[23]]("".__proto__.constructor.name))
```

#### 1780. `bundles/bloxd.io/main.js` (Changed code · before: `L28020-L28022` → after: `L28224-L28226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28224-L28226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L28224-L28226) · [Before (L28020-L28022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L28020-L28022)

```diff
-             UU: for (UU[iU[4]] = iU[1]; UU[iU[4]] < UU[-iU[15]][iU[13]]; UU[iU[4]]++) try {
-               for (UU[iU[2]] = UU[-iU[15]][UU[iU[4]]](), UU[iU[10]] = iU[1]; UU[iU[10]] < UU[iU[14]][iU[13]]; UU[iU[10]]++)
-                 if (typeof UU[iU[2]][UU[iU[14]][UU[iU[10]]]] === iU[16]) continue UU;
+             UU: for (UU[VU[14]] = VU[1]; UU[VU[14]] < UU[VU[15]][VU[13]]; UU[VU[14]]++) try {
+               for (UU[VU[2]] = UU[VU[15]][UU[VU[14]]](), UU[VU[10]] = VU[1]; UU[VU[10]] < UU[VU[4]][VU[13]]; UU[VU[10]]++)
+                 if (typeof UU[VU[2]][UU[VU[4]][UU[VU[10]]]] === VU[16]) continue UU;
```

#### 1781. `bundles/bloxd.io/main.js` (Changed code · before: `L28026-L28027` → after: `L28230-L28231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28230-L28231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L28230-L28231) · [Before (L28026-L28027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L28026-L28027)

```diff
-           }() || {}, dU = SU.TextDecoder, uU = SU.Uint8Array, XU = SU.ZT, EU = SU.String || String, WU = SU.Array || Array, cU = function(...UU) {
-             return oo(UU[iU[13]] = iU[1], UU[iU[27]] = new WU(128), UU[iU[28]] = EU[iU[23]] || EU.fromCharCode, UU[iU[14]] = []),
+           }() || {}, OU = lU.TextDecoder, TU = lU.Uint8Array, HU = lU.po, mU = lU.String || String, wU = lU.Array || Array, YU = function(...UU) {
+             return uu(UU[VU[13]] = VU[1], UU[-VU[24]] = new wU(128), UU[VU[2]] = mU[VU[21]] || mU.fromCharCode, UU[VU[14]] = []),
```

#### 1782. `bundles/bloxd.io/main.js` (Changed code · before: `L28029` → after: `L28233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L28233) · [Before (L28029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L28029)

```diff
-                 for (oo(oU[iU[13]] = iU[2], oU[iU[20]] = iU[17], oU[iU[19]] = iU[17], oU[iU[4]] = oU[iU[1]][iU[13]], UU[iU[14]][iU[13]] = iU[1]), oU[iU[18]] = iU[1]; oU[iU[18]] < oU[iU[4]];) oo(oU[iU[19]] = oU[iU[1]][oU[iU[18]]++], oU[iU[19]] <= 127 ? oU[iU[20]] = oU[iU[19]] : oU … [truncated]
+                 for (uu(uU[VU[13]] = VU[2], uU[VU[15]] = VU[17], uU[-VU[19]] = VU[17], uU[-VU[18]] = uU[VU[1]][VU[13]], UU[VU[14]][VU[13]] = VU[1]), uU[VU[10]] = VU[1]; uU[VU[10]] < uU[-VU[18]];) uu(uU[-VU[19]] = uU[VU[1]][uU[VU[10]]++], uU[-VU[19]] <= 127 ? uU[VU[15]] = uU[-VU[1 … [truncated]
```

#### 1783. `bundles/bloxd.io/main.js` (Changed code · before: `L28032` → after: `L28236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L28236) · [Before (L28032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L28032)

```diff
-           }()), IU = Math[Uo(117)](111 * Math[Uo(118)](PU[iU[18]] * (PU[iU[18]] - iU[2]))) + 165;
+           }()), XU = Math[Uu(93)](111 * Math[Uu(94)](KU[VU[4]] * (KU[VU[4]] - VU[2]))) + 165;
```

#### 1784. `bundles/bloxd.io/main.js` (Changed code · before: `L28047-L28069` → after: `L28251-L28273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28251-L28273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L28251-L28273) · [Before (L28047-L28069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L28047-L28069)

```diff
-             ty: "texture",
-             gy: "minLifeTime",
-             Ly: "maxLifeTime",
-             Iy: "minEmitPower",
-             By: "maxEmitPower",
-             jy: "minSize",
-             Sy: "maxSize",
-             uy: "gravity",
-             Xy: "velocityGradients",
-             Ey: "timeFraction",
-             Wy: "factor",
-             iy: "factor2",
-             Uq: "colorGradients",
-             oq: "minColor",
-             yq: "maxColor",
-             qq: "color",
- ... (7 more removed lines; see GitHub link above)
+             Ba: "texture",
+             Ma: "minLifeTime",
+             Xa: "maxLifeTime",
+             Ra: "minEmitPower",
+             fa: "maxEmitPower",
+             la: "minSize",
+             Oa: "maxSize",
+             Ta: "gravity",
+             Ha: "velocityGradients",
+             ma: "timeFraction",
+             wa: "factor",
+             Ya: "factor2",
+             Va: "colorGradients",
+             Da: "minColor",
+             Ug: "maxColor",
+             ug: "color",
+ ... (7 more added lines; see GitHub link above)
```

#### 1785. `bundles/bloxd.io/main.js` (Changed code · before: `L28084` → after: `L28288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L28288) · [Before (L28084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L28084)

```diff
-         }, , (UU, oU, yU) => {
+         }, , , (UU, uU, FU) => {
```

#### 1786. `bundles/bloxd.io/main.js` (Changed code · before: `L28086` → after: `L28290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L28290) · [Before (L28086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L28086)

```diff
-             e: () => RU,
+             b: () => aU,
```

#### 1787. `bundles/bloxd.io/main.js` (Changed code · before: `L28090` → after: `L28293-L28294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28293-L28294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L28293-L28294) · [Before (L28090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L28090)

```diff
-             k: () => MU
+             m: () => nU,
+             p: () => NU
```

#### 1788. `bundles/bloxd.io/main.js` (Changed code · before: `L28092` → after: `L28296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L28296) · [Before (L28092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L28092)

```diff
-           var qU = yU(390);
+           var tU = FU(371);
```

#### 1789. `bundles/bloxd.io/main.js` (Changed code · before: `L28110` → after: `L28314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L28314) · [Before (L28110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L28110)

```diff
-               return `${UU}-${oU=oU.padStart(this.MIN_SNOWFLAKE_LENGTH,"0")}`
+               return `${UU}-${uU=uU.padStart(this.MIN_SNOWFLAKE_LENGTH,"0")}`
```

#### 1790. `bundles/bloxd.io/main.js` (Changed code · before: `L28173` → after: `L28377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L28377) · [Before (L28173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L28173)

```diff
-         }, , , , , , , (UU, oU, yU) => {
+         }, , , , , , , , (UU, uU, FU) => {
```

#### 1791. `bundles/bloxd.io/main.js` (Changed code · before: `L28177-L28182` → after: `L28380-L28386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28380-L28386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L28380-L28386) · [Before (L28177-L28182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L28177-L28182)

```diff
-             i: () => nU,
-             k: () => kU,
-             m: () => MU,
-             n: () => ZU,
-             r: () => RU,
-             t: () => DU
+             h: () => KU,
+             l: () => AU,
+             p: () => nU,
+             q: () => NU,
+             s: () => dU,
+             t: () => aU,
+             v: () => gU
```

#### 1792. `bundles/bloxd.io/main.js` (Changed code · before: `L28197` → after: `L28401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L28401) · [Before (L28197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L28197)

```diff
-             return oU.length >= DU ? oU : null
+             return uU.length >= gU ? uU : null
```

#### 1793. `bundles/bloxd.io/main.js` (Changed code · before: `L28201` → after: `L28405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L28405) · [Before (L28201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L28201)

```diff
-             return yU ? `/${UU}/${oU}/${encodeURIComponent(yU)}` : `/${UU}/${oU}`
+             return FU ? `/${UU}/${uU}/${encodeURIComponent(FU)}` : `/${UU}/${uU}`
```

#### 1794. `bundles/bloxd.io/main.js` (Changed code · before: `L28210` → after: `L28414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L28414) · [Before (L28210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L28210)

```diff
-             return UU.urlId ? MU("player", UU.urlId, null !== (oU = kU(UU.name)) && void 0 !== oU ? oU : UU.name) : `/player/${encodeURIComponent(UU.name)}`
+             return UU.urlId ? NU("player", UU.urlId, null !== (uU = nU(UU.name)) && void 0 !== uU ? uU : UU.name) : `/player/${encodeURIComponent(UU.name)}`
```

#### 1795. `bundles/bloxd.io/main.js` (Changed code · before: `L28235` → after: `L28439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L28439) · [Before (L28235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L28235)

```diff
-         }, , , , , , , (UU, oU, yU) => {
+         }, , , , , (UU, uU, FU) => {
```

#### 1796. `bundles/bloxd.io/main.js` (Changed code · before: `L28237` → after: `L28441-L28442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28441-L28442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L28441-L28442) · [Before (L28237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L28237)

```diff
-             D: () => RU,
+             B: () => qU,
+             F: () => eU,
```

#### 1797. `bundles/bloxd.io/main.js` (Changed code · before: `L28239` → after: `L28444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L28444) · [Before (L28239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L28239)

```diff
-             H: () => CU,
+             I: () => LU,
```

#### 1798. `bundles/bloxd.io/main.js` (Changed code · before: `L28242-L28244` → after: `L28447-L28448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28447-L28448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L28447-L28448) · [Before (L28242-L28244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L28242-L28244)

```diff
-             O: () => ZU,
-             P: () => VU,
-             c: () => kU,
+             d: () => nU,
+             e: () => WU,
```

#### 1799. `bundles/bloxd.io/main.js` (Changed code · before: `L28248-L28249` → after: `L28453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L28453) · [Before (L28248-L28249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L28248-L28249)

```diff
-             n: () => nU,
-             p: () => DU,
+             o: () => oU,
```

#### 1800. `bundles/bloxd.io/main.js` (Changed code · before: `L28251-L28252` → after: `L28455-L28456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28455-L28456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L28455-L28456) · [Before (L28251-L28252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L28251-L28252)

```diff
-             u: () => MU,
-             y: () => FU,
+             t: () => CU,
+             v: () => tU,
```

#### 1801. `bundles/bloxd.io/main.js` (Changed code · before: `L28266` → after: `L28470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L28470) · [Before (L28266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L28266)

```diff
-               return null !== (qU = null === UU || void 0 === UU ? void 0 : UU[yU]) && void 0 !== qU ? qU : ""
+               return null !== (tU = null === UU || void 0 === UU ? void 0 : UU[FU]) && void 0 !== tU ? tU : ""
```

#### 1802. `bundles/bloxd.io/main.js` (Changed code · before: `L28286` → after: `L28490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L28490) · [Before (L28286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L28286)

```diff
-         }, , , , , , , , , (UU, oU, yU) => {
+         }, , , , , (UU, uU, FU) => {
```

#### 1803. `bundles/bloxd.io/main.js` (Changed code · before: `L28288` → after: `L28492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L28492) · [Before (L28288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L28288)

```diff
-             d: () => RU
+             e: () => aU
```

#### 1804. `bundles/bloxd.io/main.js` (Changed code · before: `L28361` → after: `L28565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L28565) · [Before (L28361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L28361)

```diff
-         }, , , , , , , , (UU, oU, yU) => {
+         }, , , , , , (UU, uU, FU) => {
```

#### 1805. `bundles/bloxd.io/main.js` (Changed code · before: `L28364-L28365` → after: `L28568-L28569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28568-L28569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L28568-L28569) · [Before (L28364-L28365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L28364-L28365)

```diff
-             e: () => hU,
-             g: () => PU
+             h: () => WU,
+             i: () => KU
```

#### 1806. `bundles/bloxd.io/main.js` (Changed code · before: `L28367` → after: `L28571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L28571) · [Before (L28367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L28367)

```diff
-           var qU = yU(32),
+           var tU = FU(30),
```

#### 1807. `bundles/bloxd.io/main.js` (Changed code · before: `L28369-L28371` → after: `L28573-L28575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28573-L28575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L28573-L28575) · [Before (L28369-L28371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L28369-L28371)

```diff
-             DU = yU(38),
-             VU = yU(734),
-             kU = yU(1514);
+             gU = FU(34),
+             pU = FU(721),
+             nU = FU(1506);
```

#### 1808. `bundles/bloxd.io/main.js` (Changed code · before: `L28383-L28384` → after: `L28587-L28588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28587-L28588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L28587-L28588) · [Before (L28383-L28384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L28383-L28384)

```diff
-                 yU = DU.k.getItem(nU);
-               if ((0, VU.P)(yU) || oU.push(yU), "undefined" !== typeof navigator) {
+                 FU = gU.g.getItem(AU);
+               if ((0, pU.Q)(FU) || uU.push(FU), "undefined" !== typeof navigator) {
```

#### 1809. `bundles/bloxd.io/main.js` (Changed code · before: `L28401` → after: `L28605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L28605) · [Before (L28401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L28401)

```diff
-               UU !== this.currentLanguageCode && (this.currentLanguageCode = UU, DU.k.setItem(nU, UU), "undefined" !== typeof document && (document.documentElement.lang = UU), ZU.emit("languageCodeUpdated", UU))
+               UU !== this.currentLanguageCode && (this.currentLanguageCode = UU, gU.g.setItem(AU, UU), "undefined" !== typeof document && (document.documentElement.lang = UU), dU.emit("languageCodeUpdated", UU))
```

#### 1810. `bundles/bloxd.io/main.js` (Changed code · before: `L28428` → after: `L28632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L28632) · [Before (L28428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L28428)

```diff
-           const rU = [1, 235, 0, 153, 3, 90, 75, 5, 6, "d", 8, 255, "length", 198, "c", "a", "e", "undefined", void 0, 41, 4, 89, 63, "fromCodePoint", 7, 12, "push", 128, 240, 24, 91, 8191, 88, 13, 14, 2, "b", !1, !0, 140];
+           const GU = [2, 0, 1, "h", 214, 52, "i", 191, 137, 6, 25, 8, 255, "length", "undefined", 7, void 0, "d", "c", 155, 63, "fromCodePoint", 12, "push", 103, 250, "a", 3, 209, "g", "e", 11, 9, 23, 176, 150, 91, 29, 8191, 88, 13, 14, 231, 117, 33554432, 67108864, 66, 40];
```

#### 1811. `bundles/bloxd.io/main.js` (Changed code · before: `L28431` → after: `L28635-L28650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28635-L28650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L28635-L28650) · [Before (L28431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L28431)

```diff
-             return UU[rU[12]] = rU[0], typeof wU !== rU[17] && wU ? (new wU).decode(new KU(UU[rU[2]])) : typeof FU !== rU[17] && FU ? FU.from(UU[rU[2]]).toString("utf-8") : sU(UU[rU[2]])
+             return UU[GU[13]] = GU[2], typeof xU[UU[GU[1]]] === GU[14] ? xU[UU[GU[1]]] = function(...UU) {
+               for (yU(UU[GU[13]] = GU[2], UU[-GU[5]] = 'H^UeWGFcfpRhTOnlKAtBiq/I~C{`,#dMkb:+gDJ.<PE4_;*$=S0Q82ZNYvsr%1owL>?[mVXa9jx]y7(!@3)&65u|z}"', UU[GU[0]] = "" + (UU[GU[1]] || ""), UU[-GU[4]] = UU[GU[0]].length, UU[GU[10]] = [], UU[GU[8]] = GU[1], UU[GU[9]] = GU[1], UU[-GU[7 … [truncated]
+                 if (UU[GU[6]] = UU[-GU[5]].indexOf(UU[GU[0]][UU[GU[3]]]), UU[GU[6]] !== -GU[2])
+                   if (UU[-GU[7]] < GU[1]) UU[-GU[7]] = UU[GU[6]];
+                   else {
+                     yU(UU[-GU[7]] += UU[GU[6]] * GU[36], UU[GU[8]] |= UU[-GU[7]] << UU[GU[9]], UU[GU[9]] += (UU[-GU[7]] & GU[38]) > GU[39] ? GU[40] : GU[41]);
+                     do {
+                       yU(UU[GU[10]].push(UU[GU[8]] & GU[12]), UU[GU[8]] >>= GU[11], UU[GU[9]] -= GU[11])
+                     } while (UU[GU[9]] > GU[15]);
+                     UU[-GU[7]] = -GU[2]
+                   } return UU[-GU[7]] > -GU[2] && UU[GU[10]].push((UU[GU[8]] | UU[-GU[7]] << UU[GU[9]]) & GU[12]), hU(UU[GU[10]])
+             }(LU[UU[GU[1]]]) : xU[UU[GU[1]]]
+           }
+ 
+           function hU(...UU) {
+             return UU[GU[13]] = GU[2], typeof bU !== GU[14] && bU ? (new bU).decode(new qU(UU[GU[1]])) : typeof CU !== GU[14] && CU ? CU.from(UU[GU[1]]).toString("utf-8") : sU(UU[GU[1]])
```

#### 1812. `bundles/bloxd.io/main.js` (Changed code · before: `L28435-L28464` → after: `L28654-L28696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28654-L28696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L28654-L28696) · [Before (L28435-L28464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L28435-L28464)

```diff
-           if (JU(pU = {}, mU = ["lPcQHM._x[Mlu", "qf{x}zNNN~(iF1Grj?i9dkHZa~h#Q:xca=uULYXu<[vkJ0j_Sa;q8", 'U<eEV;U=#a:Tne"Nnn3h[WRK*b8]r.ySW{SvaC{.F_kEu', "0LNLp0aD,h", "n<F2O.d", "k~?z2;Y8Cp`pnO2", "stbl/ix8>L_|pORru1MC*;.NDFpE!:1fTf*KE;${~W$As*)RPeoC<", 'QLF!{mP8uW:/~0ufYsp+/Y" … [truncated]
-               JU(UU[rU[12]] = rU[2], UU[rU[15]] = [function() {
-                 return globalThis
-               }, function() {
-                 return global
-               }, function() {
-                 return window
-               }, function() {
-                 return new Function("return this")()
-               }], UU[-rU[13]] = rU[18], UU[rU[14]] = []);
-               try {
-                 JU(UU[-rU[13]] = Object, UU[rU[14]][rU[26]]("".__proto__.constructor.name))
-               } catch (mU) {}
-               UU: for (UU[rU[9]] = rU[2]; UU[rU[9]] < UU[rU[15]][rU[12]]; UU[rU[9]]++) try {
-                 for (UU[-rU[13]] = UU[rU[15]][UU[rU[9]]](), UU[rU[16]] = rU[2]; UU[rU[16]] < UU[rU[14]][rU[12]]; UU[rU[16]]++)
-                   if (typeof UU[-rU[13]][UU[rU[14]][UU[rU[16]]]] === rU[17]) continue UU;
- ... (14 more removed lines; see GitHub link above)
+           yU(xU = {}, LU = ["+%wSr9;vllHmxCPMp*(Sp!;$rAI:^", '"YaF_+n*>wPjbGti<{NyQ*Js&%#o!UwEKww,J<0d;?a[V~G4~l9p', "A{FNb(~@EibV]`.MSaLF4DLFLv4A29MD1A>Zp%6:z>i!vSkEhvU", "0:_7.)ff@2{R<$WdsIdWDrC3yY:nO6kEwonb%7C+ow:`>~A<`%J,nvzTPn", "(rGMXNiU:vJjC=={0H", "YnIb>6~uof&XZnwA5;#yW=+ … [truncated]
+             var UU, uU, FU, tU = [function() {
+               return globalThis
+             }, function() {
+               return global
+             }, function() {
+               return window
+             }, function() {
+               return new Function("return this")()
+             }];
+             yU(UU = void 0, uU = []);
+             try {
+               yU(UU = Object, uU[GU[23]]("".__proto__.constructor.name))
+             } catch (qU) {}
+             UU: for (FU = GU[1]; FU < tU[GU[13]]; FU++) try {
+               var aU;
+ ... (27 more added lines; see GitHub link above)
```

#### 1813. `bundles/bloxd.io/main.js` (Changed code · before: `L28466` → after: `L28698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L28698) · [Before (L28466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L28466)

```diff
-                     JU(UU[rU[24]] += UU[rU[29]] * rU[30], UU[rU[7]] |= UU[rU[24]] << UU[rU[8]], UU[rU[8]] += (UU[rU[24]] & rU[31]) > rU[32] ? rU[33] : rU[34]);
+                     yU(pU += NU * GU[36], aU |= pU << gU, gU += (pU & GU[38]) > GU[39] ? GU[40] : GU[41]);
```

#### 1814. `bundles/bloxd.io/main.js` (Changed code · before: `L28468-L28471` → after: `L28700-L28705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28700-L28705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L28700-L28705) · [Before (L28468-L28471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L28468-L28471)

```diff
-                       JU(UU[rU[9]].push(UU[rU[7]] & rU[11]), UU[rU[7]] >>= rU[10], UU[rU[8]] -= rU[10])
-                     } while (UU[rU[8]] > rU[24]);
-                     UU[rU[24]] = -rU[0]
-                   } return UU[rU[24]] > -rU[0] && UU[rU[9]].push((UU[rU[7]] | UU[rU[24]] << UU[rU[8]]) & rU[11]), aU(UU[rU[9]])
+                       yU(tU.push(aU & GU[12]), aU >>= GU[11], gU -= GU[11])
+                     } while (gU > GU[15]);
+                     pU = -GU[2]
+                   }
+               }
+               return pU > -GU[2] && tU.push((aU | pU << gU) & GU[12]), hU(tU)
```

#### 1815. `bundles/bloxd.io/main.js` (Changed code · before: `L28475` → after: `L28709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L28709) · [Before (L28475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L28475)

```diff
-               return UU[rU[12]] = rU[0], typeof pU[UU[rU[2]]] === rU[17] ? pU[UU[rU[2]]] = GU(mU[UU[rU[2]]]) : pU[UU[rU[2]]]
+               return UU[GU[13]] = GU[2], typeof xU[UU[GU[1]]] === GU[14] ? xU[UU[GU[1]]] = cU(LU[UU[GU[1]]]) : xU[UU[GU[1]]]
```

#### 1816. `bundles/bloxd.io/main.js` (Changed code · before: `L28477-L28492` → after: `L28711-L28713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28711-L28713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L28711-L28713) · [Before (L28477-L28492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L28477-L28492)

```diff
-             const QU = window[function(...UU) {
-               return UU[rU[12]] = rU[0], typeof pU[UU[rU[2]]] === rU[17] ? pU[UU[rU[2]]] = function(...UU) {
-                 for (JU(UU[rU[12]] = rU[0], UU[rU[0]] = 'duZ%5x2lDhETa8p*#F_[<bSfHcnqRAQt3+,r0eMYN&`P6?kos:;9KmLzGW.71O/=B~I@{XjV|viUCJ!]}")4y>w^$(g', UU[rU[1]] = "" + (UU[rU[2]] || ""), UU[rU[4]] = UU[rU[1]].length, UU[rU[9]] = [], UU[rU[7]] = rU[2], UU[rU[8]] = rU[2], UU[rU[6]] … [truncated]
-                   if (UU[-rU[5]] = UU[rU[0]].indexOf(UU[rU[1]][UU[-rU[3]]]), UU[-rU[5]] !== -rU[0])
-                     if (UU[rU[6]] < rU[2]) UU[rU[6]] = UU[-rU[5]];
-                     else {
-                       JU(UU[rU[6]] += UU[-rU[5]] * rU[30], UU[rU[7]] |= UU[rU[6]] << UU[rU[8]], UU[rU[8]] += (UU[rU[6]] & rU[31]) > rU[32] ? rU[33] : rU[34]);
-                       do {
-                         JU(UU[rU[9]].push(UU[rU[7]] & rU[11]), UU[rU[7]] >>= rU[10], UU[rU[8]] -= rU[10])
-                       } while (UU[rU[8]] > rU[24]);
-                       UU[rU[6]] = -rU[0]
-                     } return UU[rU[6]] > -rU[0] && UU[rU[9]].push((UU[rU[7]] | UU[rU[6]] << UU[rU[8]]) & rU[11]), aU(UU[rU[9]])
-               }(mU[UU[rU[2]]]) : pU[UU[rU[2]]]
-             }(101)];
-             window[YU(102)] = function() {
-               if ((0, DU.u)()) {
+             const JU = window[zU(GU[43])];
+             window[zU(GU[43])] = function() {
+               return zU(118) in EU && function(...UU) {
```

#### 1817. `bundles/bloxd.io/main.js` (Changed code · before: `L28494-L28498` → after: `L28715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L28715) · [Before (L28494-L28498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L28494-L28498)

```diff
-                   JU(UU[rU[12]] = rU[2], UU[rU[39]] = function(...oU) {
-                     return JU(oU[rU[12]] = rU[4], oU[rU[15]] = {}), oU[rU[35]].length !== oU[rU[2]].length + oU[rU[0]].length ? rU[37] : UU[rU[36]](oU[rU[2]], oU[rU[0]], oU[rU[35]], rU[2], rU[2], rU[2], oU[rU[15]])
-                   }, UU[rU[36]] = function(...oU) {
-                     return JU(oU[rU[12]] = rU[24], oU[rU[15]] = rU[37]), oU[rU[7]] >= oU[rU[35]].length ? rU[38] : oU[rU[8]]["" + oU[rU[4]] + oU[rU[20]] + oU[rU[7]]] !== rU[18] ? oU[rU[8]]["" + oU[rU[4]] + oU[rU[20]] + oU[rU[7]]] : (oU[rU[35]][oU[rU[7]]] === oU[rU[2]][oU[rU[4]]]  … [truncated]
-                   }, console.log(UU[rU[39]]))
+                   return UU[GU[13]] = GU[2], UU[GU[1]][GU[2]] * GU[45] + (UU[GU[1]][GU[1]] < GU[1] ? GU[44] | UU[GU[1]][GU[1]] : UU[GU[1]][GU[1]])
```

#### 1818. `bundles/bloxd.io/main.js` (Changed code · before: `L28500-L28502` → after: `L28717-L28731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28717-L28731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L28717-L28731) · [Before (L28500-L28502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L28500-L28502)

```diff
-                 YU(103) in OU && UU(), (0, kU.f)()
-               }
-               return QU(...arguments)
+ 
+                 function FU(...UU) {
+                   switch (UU[GU[13]] = GU[2], ((UU[GU[1]] & GU[44]) !== GU[1]) * GU[2] + (UU[GU[1]] < GU[1]) * GU[0]) {
+                     case GU[1]:
+                       return [UU[GU[1]] % GU[44], Math.trunc(UU[GU[1]] / GU[45])];
+                     case GU[2]:
+                       return [UU[GU[1]] % GU[44] - GU[44], Math.trunc(UU[GU[1]] / GU[45]) + GU[2]];
+                     case GU[0]:
+                       return [((UU[GU[1]] + GU[44]) % GU[44] + GU[44]) % GU[44], Math.round(UU[GU[1]] / GU[45])];
+                     case GU[27]:
+                       return [UU[GU[1]] % GU[44], Math.trunc(UU[GU[1]] / GU[45])]
+                   }
+                 }
+                 UU[GU[13]] = GU[1], yU(UU[GU[26]] = uU([GU[0], 4]), UU[GU[2]] = uU([GU[2], GU[0]]), UU[GU[46]] = UU[GU[26]] + UU[GU[2]], UU[GU[17]] = UU[GU[46]] - UU[GU[2]], UU[GU[30]] = UU[GU[17]] * GU[0], UU[GU[47]] = UU[GU[30]] / GU[0], console.log(FU(UU[GU[46]])), console.log … [truncated]
+               }(), (0, gU.n)() && (0, nU[GU[3]])(), JU(...arguments)
```

#### 1819. `bundles/bloxd.io/main.js` (Changed code · before: `L28509` → after: `L28738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L28738) · [Before (L28509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L28509)

```diff
-         }, , , , (UU, oU, yU) => {
+         }, , , , , , , , (UU, uU, FU) => {
```

#### 1820. `bundles/bloxd.io/main.js` (Changed code · before: `L28512-L28514` → after: `L28741-L28743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28741-L28743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L28741-L28743) · [Before (L28512-L28514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L28512-L28514)

```diff
-             b: () => DU,
-             c: () => qU,
-             f: () => RU
+             e: () => gU,
+             f: () => tU,
+             h: () => aU
```

#### 1821. `bundles/bloxd.io/main.js` (Changed code · before: `L28517` → after: `L28746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L28746) · [Before (L28517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L28517)

```diff
-             const hU = ["b", 0, 1, 8, 3, 231, 9, "g", 128, "f", "d", 255, "length", 138, 202, 147, 4, "undefined", void 0, 2, 207, 63, 6, "fromCodePoint", 7, 12, "push", 30, 236, 91, 122, "a", "i", 5, 8191, 88, 13, 14, 52, 184, 27, 84, 235, "e", 62, 197, 140, 137, "c", 142, !1, " … [truncated]
+             const WU = [0, 1, 8, 255, "length", "b", 163, 179, "a", "e", "undefined", void 0, 181, "d", 3, 2, 63, 6, "fromCodePoint", 7, 12, "push", "h", "c", 102, 9, 91, "f", 8191, 88, 13, 14, 26, 184, "i", 5, 78, 204, 1023, 65536, 10, 55296, 56320, 185, "g", 211, 137, 128, 235, … [truncated]
```

#### 1822. `bundles/bloxd.io/main.js` (Changed code · before: `L28520-L28523` → after: `L28749-L28754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28749-L28754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L28749-L28754) · [Before (L28520-L28523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L28520-L28523)

```diff
-               return yU[hU[12]] = hU[2], typeof UU[yU[hU[1]]] === hU[17] ? UU[yU[hU[1]]] = function(...UU) {
-                 for (KU(UU[hU[12]] = hU[2], UU[hU[5]] = '}HqYSTiQrshfd/ABOtj?pC%WaD]F8l5xwzGyJ2;|Z=+)m*<k,~e&"94^.1IR(V>[PKnc#Evb:_@N7!M`Lu3$0{goX6U', UU[hU[0]] = "" + (UU[hU[1]] || ""), UU[hU[4]] = UU[hU[0]].length, UU[hU[10]] = [], UU[hU[8]] = hU[1], UU[hU[9]] = hU[1], UU[hU[7] … [truncated]
-                   if (UU[hU[6]] = UU[hU[5]].indexOf(UU[hU[0]][UU[hU[3]]]), UU[hU[6]] !== -hU[2])
-                     if (UU[hU[7]] < hU[1]) UU[hU[7]] = UU[hU[6]];
+               return FU[WU[4]] = WU[1], typeof UU[FU[WU[0]]] === WU[10] ? UU[FU[WU[0]]] = function(UU) {
+                 var uU, FU, tU, aU, gU, pU, nU;
+                 for (qU(uU = "" + (UU || ""), FU = uU.length, tU = [], aU = WU[0], gU = WU[0], pU = -WU[1]), nU = WU[0]; nU < FU; nU++) {
+                   var NU = 'qwx9/#}{v.@|>K$zj"XBTCsE156hQu8+rk2DZe=Pm&!(^`pnSU3<%?bRN_);FW,Jlg:cdHiyfY4~aGo]*[AILO0MtV7'.indexOf(uU[nU]);
+                   if (NU !== -WU[1])
+                     if (pU < WU[0]) pU = NU;
```

#### 1823. `bundles/bloxd.io/main.js` (Changed code · before: `L28525` → after: `L28756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L28756) · [Before (L28525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L28525)

```diff
-                       KU(UU[hU[7]] += UU[hU[6]] * hU[29], UU[hU[8]] |= UU[hU[7]] << UU[hU[9]], UU[hU[9]] += (UU[hU[7]] & hU[34]) > hU[35] ? hU[36] : hU[37]);
+                       qU(pU += NU * WU[26], aU |= pU << gU, gU += (pU & WU[28]) > WU[29] ? WU[30] : WU[31]);
```

#### 1824. `bundles/bloxd.io/main.js` (Changed code · before: `L28527-L28531` → after: `L28758-L28764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28758-L28764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L28758-L28764) · [Before (L28527-L28531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L28527-L28531)

```diff
-                         KU(UU[hU[10]].push(UU[hU[8]] & hU[11]), UU[hU[8]] >>= hU[3], UU[hU[9]] -= hU[3])
-                       } while (UU[hU[9]] > hU[24]);
-                       UU[hU[7]] = -hU[2]
-                     } return UU[hU[7]] > -hU[2] && UU[hU[10]].push((UU[hU[8]] | UU[hU[7]] << UU[hU[9]]) & hU[11]), pU(UU[hU[10]])
-               }(oU[yU[hU[1]]]) : UU[yU[hU[1]]]
+                         qU(tU.push(aU & WU[3]), aU >>= WU[2], gU -= WU[2])
+                       } while (gU > WU[19]);
+                       pU = -WU[1]
+                     }
+                 }
+                 return pU > -WU[1] && tU.push((aU | pU << gU) & WU[3]), xU(tU)
+               }(uU[FU[WU[0]]]) : UU[FU[WU[0]]]
```

#### 1825. `bundles/bloxd.io/main.js` (Changed code · before: `L28535` → after: `L28768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L28768) · [Before (L28535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L28535)

```diff
-               return UU[hU[12]] = hU[2], typeof VU !== hU[17] && VU ? (new VU).decode(new kU(UU[hU[1]])) : typeof MU !== hU[17] && MU ? MU.from(UU[hU[1]]).toString("utf-8") : TU(UU[hU[1]])
+               return UU[WU[4]] = WU[1], typeof pU !== WU[10] && pU ? (new pU).decode(new nU(UU[WU[0]])) : typeof NU !== WU[10] && NU ? NU.from(UU[WU[0]]).toString("utf-8") : oU(UU[WU[0]])
```

#### 1826. `bundles/bloxd.io/main.js` (Changed code · before: `L28539-L28540` → after: `L28772-L28773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28772-L28773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L28772-L28773) · [Before (L28539-L28540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L28539-L28540)

```diff
-             KU(UU = {}, oU = ['ap+&|V"Zkrcr}BzJQ1286k5d_>P"H', "AZqw!J@IknZLok/F]#2xwMTEXp,nD:|;>sriU$6=g?", "A~w_>!wa)Kg!7b}WvW9^oEjq", "q)Rlj70aln;7s(~ZFG%SZ[?l34e70Bv2$+<8pEray(B#SFU8*KX&7^}", "fS=&J#1WL9+AqDr", "J,h:0$,ZFA#w;Dx5", "T44S#<Iq4?#j.BD=IYx7<[C=zjY3abi;&2Oi*yaJ~(Ga … [truncated]
-               KU(UU[hU[12]] = hU[1], UU[-hU[15]] = [function() {
+             qU(UU = {}, uU = ["I2z.sO!p2bVlYS`BIYF40_x1blrS`jiBZ6W{", "e6L3>H95AJazQ9/=le$+[=w[nJEa)=e1Ed*.s", "u4&~taD[pvL|a9/=A`;@", 'O9H3W]kDSCl5h$,!idq81y8Z/buKSI_Q=_r}*%UKM)_iNI21C}]%pWC{h"e', "4NiRF<>x", 'Bpzb"=M_&".9O*3m=T<GRi`w', '7?1hmYfXSF92~6MDTu"8:,Z>F$', "2}u@>H[KHBi … [truncated]
+               qU(UU[WU[4]] = WU[0], UU[WU[8]] = [function() {
```

#### 1827. `bundles/bloxd.io/main.js` (Changed code · before: `L28548` → after: `L28781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L28781) · [Before (L28548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L28548)

```diff
-               }], UU[hU[0]] = hU[18], UU[hU[13]] = []);
+               }], UU[WU[5]] = WU[11], UU[-WU[6]] = []);
```

#### 1828. `bundles/bloxd.io/main.js` (Changed code · before: `L28550` → after: `L28783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/main.js#L28783) · [Before (L28550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/main.js#L28550)

```diff
-                 KU(UU[hU[0]] = Object, UU[hU[13]][hU[26]]("".__proto__.constructor.name))
+                 qU(UU[WU[5]] = Object, UU[-WU[6]][WU[21]]("".__proto__.constructor.name))
```
