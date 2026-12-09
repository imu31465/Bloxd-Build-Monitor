# Changed — Bundle Modifications Report (Part 167 / 168)

- **Updated at**: `2026-12-09T10:25 JST`
- **Part**: `167 / 168` (**401** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 166](part-166.md) · [Part 168 →](part-168.md)

## `bloxd.io` · `bundles/bloxd.io/main.js` (i61msn.7a9e44af → pj3onf.6e808522 · continued)

- **File**: `bundles/bloxd.io/main.js` (2154 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6)

#### 1744. `bundles/bloxd.io/main.js` (Changed code · before: `L26849-L26851` → after: `L26849-L26851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26849-L26851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L26849-L26851) · [Before (L26849-L26851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L26849-L26851)

```diff
-             null !== (null !== (PP = await (null === SP || void 0 === SP ? void 0 : SP.getCurrentUser(lP.d.GOOGLE))) && void 0 !== PP ? PP : null) && sP.push(lP.d.GOOGLE);
-             null !== (null !== (JP = await (null === SP || void 0 === SP ? void 0 : SP.getCurrentUser(lP.d.APPLE))) && void 0 !== JP ? JP : null) && sP.push(lP.d.APPLE);
-             null !== (null !== (RP = await (null === SP || void 0 === SP ? void 0 : SP.getCurrentUser(lP.d.MICROSOFT))) && void 0 !== RP ? RP : null) && sP.push(lP.d.MICROSOFT);
+             null !== (null !== (ee = await (null === Re || void 0 === Re ? void 0 : Re.getCurrentUser(Ye.c.GOOGLE))) && void 0 !== ee ? ee : null) && ae.push(Ye.c.GOOGLE);
+             null !== (null !== (Qe = await (null === Re || void 0 === Re ? void 0 : Re.getCurrentUser(Ye.c.APPLE))) && void 0 !== Qe ? Qe : null) && ae.push(Ye.c.APPLE);
+             null !== (null !== (je = await (null === Re || void 0 === Re ? void 0 : Re.getCurrentUser(Ye.c.MICROSOFT))) && void 0 !== je ? je : null) && ae.push(Ye.c.MICROSOFT);
```

#### 1745. `bundles/bloxd.io/main.js` (Changed code · before: `L26854` → after: `L26854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L26854) · [Before (L26854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L26854)

```diff
-             null !== (null !== (AP = await (null === GP || void 0 === GP ? void 0 : GP.getCurrentUser().catch((PP => (console.error("Failed to get the current CrazyGames user:", PP), null))))) && void 0 !== AP ? AP : null) && sP.push(lP.d.CRAZY_GAMES);
+             null !== (null !== (le = await (null === ne || void 0 === ne ? void 0 : ne.getCurrentUser().catch((ee => (console.error("Failed to get the current CrazyGames user:", ee), null))))) && void 0 !== le ? le : null) && ae.push(Ye.c.CRAZY_GAMES);
```

#### 1746. `bundles/bloxd.io/main.js` (Changed code · before: `L26858` → after: `L26858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L26858) · [Before (L26858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L26858)

```diff
-               }(wP), sP.push(lP.d.DISCORD),
+               }(re), ae.push(Ye.c.DISCORD),
```

#### 1747. `bundles/bloxd.io/main.js` (Changed code · before: `L26861` → after: `L26861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L26861) · [Before (L26861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L26861)

```diff
-                 LP.m.subscribe("userContextUpdated", (RP => {
+                 me.i.subscribe("userContextUpdated", (je => {
```

#### 1748. `bundles/bloxd.io/main.js` (Changed code · before: `L26863` → after: `L26863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L26863) · [Before (L26863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L26863)

```diff
-                     null !== PP && LP.m.lg("discordContextUpdated", PP)
+                     null !== ee && me.i.iK("discordContextUpdated", ee)
```

#### 1749. `bundles/bloxd.io/main.js` (Changed code · before: `L26870` → after: `L26870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L26870) · [Before (L26870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L26870)

```diff
-               (await NP.bloxdSdkManager.discord()).hasCurrentUser() && sP.push(lP.d.DISCORD)
+               (await Je.bloxdSdkManager.discord()).hasCurrentUser() && ae.push(Ye.c.DISCORD)
```

#### 1750. `bundles/bloxd.io/main.js` (Changed code · before: `L26873-L26874` → after: `L26873-L26874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26873-L26874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L26873-L26874) · [Before (L26873-L26874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L26873-L26874)

```diff
-             null !== (null !== (fP = await (null === IP || void 0 === IP ? void 0 : IP.getSignedInUser())) && void 0 !== fP ? fP : null) && sP.push(lP.d.MSN);
-             NR && (0 === sP.length && await wJ.appBridge.ready, rJ.c.markHomepageLoadEnd());
+             null !== (null !== (Me = await (null === oe || void 0 === oe ? void 0 : oe.getSignedInUser())) && void 0 !== Me ? Me : null) && ae.push(Ye.c.MSN);
+             Jj && (0 === ae.length && await rQ.appBridge.ready, TQ.e.markHomepageLoadEnd());
```

#### 1751. `bundles/bloxd.io/main.js` (Changed code · before: `L26880` → after: `L26880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L26880) · [Before (L26880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L26880)

```diff
-               console.error(`Failed to set initial user context to ${lP}:`, gP)
+               console.error(`Failed to set initial user context to ${Ye}:`, Ke)
```

#### 1752. `bundles/bloxd.io/main.js` (Changed code · before: `L26886` → after: `L26886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L26886) · [Before (L26886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L26886)

```diff
-           const FR = LP.m.YL("bloxdRequiresUpdate", (() => {
+           const Cj = me.i.qm("bloxdRequiresUpdate", (() => {
```

#### 1753. `bundles/bloxd.io/main.js` (Changed code · before: `L26894` → after: `L26894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L26894) · [Before (L26894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L26894)

```diff
-               LP.m.YL("updateBloxd", (() => {
+               me.i.qm("updateBloxd", (() => {
```

#### 1754. `bundles/bloxd.io/main.js` (Changed code · before: `L26902` → after: `L26902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L26902) · [Before (L26902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L26902)

```diff
-               [SP.O]: BP.subsiteUsed
+               [Re.R]: de.subsiteUsed
```

#### 1755. `bundles/bloxd.io/main.js` (Changed code · before: `L26911` → after: `L26911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L26911) · [Before (L26911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L26911)

```diff
-             const sP = await (0, MP.t)(),
+             const ae = await (0, Xe.r)(),
```

#### 1756. `bundles/bloxd.io/main.js` (Changed code · before: `L26914-L26915` → after: `L26914-L26915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26914-L26915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L26914-L26915) · [Before (L26914-L26915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L26914-L26915)

```diff
-                 const JP = WP.d.getItem(PP);
-                 return (0, WP.r)(JP) ? JP : SP[PP.replaceAll("_", "").replace("Secure-", "")]
+                 const Qe = Be.c.getItem(ee);
+                 return (0, Be.t)(Qe) ? Qe : Re[ee.replaceAll("_", "").replace("Secure-", "")]
```

#### 1757. `bundles/bloxd.io/main.js` (Changed code · before: `L26926` → after: `L26926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L26926) · [Before (L26926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L26926)

```diff
-             IP["3PSIDMCSP"] === SP["3PSIDMCSP"] && (IP["3PSIDMCSP"] = (0, AP.h)((0, cP.h)(GP.c))), (0, MP.y)(IP["3PSIDMC"], {
+             oe["3PSIDMCSP"] === Re["3PSIDMCSP"] && (oe["3PSIDMCSP"] = (0, le.c)((0, We.i)(ne.b))), (0, Xe.w)(oe["3PSIDMC"], {
```

#### 1758. `bundles/bloxd.io/main.js` (Changed code · before: `L26928-L26929` → after: `L26928-L26929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26928-L26929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L26928-L26929) · [Before (L26928-L26929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L26928-L26929)

```diff
-             }), JP || rJ.c.markHomepageLoadEnd(), cR && (await qR, cR = !1), LP.m.unsubscribe(FR);
-             const jP = await sJ((() => tP.post(IP["3PSIDMC"], ((PP, RP) => (IP["3PSIDMC"] = PP, wA(`${kP.clientSideServerUrls.indexUrl}/index/metrics/cookies`, null === eR ? {} : {
+             }), Qe || TQ.e.markHomepageLoadEnd(), Wj && (await Ij, Wj = !1), me.i.unsubscribe(Cj);
+             const ie = await aQ((() => Ee.post(oe["3PSIDMC"], ((ee, je) => (oe["3PSIDMC"] = ee, rl(`${ye.clientSideServerUrls.indexUrl}/index/metrics/cookies`, null === Hj ? {} : {
```

#### 1759. `bundles/bloxd.io/main.js` (Changed code · before: `L26935` → after: `L26935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L26935) · [Before (L26935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L26935)

```diff
-                 IP["3PSIDMC"] = (0, MP.z)()
+                 oe["3PSIDMC"] = (0, Xe.A)()
```

#### 1760. `bundles/bloxd.io/main.js` (Changed code · before: `L26959` → after: `L26959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L26959) · [Before (L26959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L26959)

```diff
-             return IP["3PSIDMCPP"] = xP, (0, bP.i)(!0 === rP), new TR(lP.d.ANONYMOUS, null, vP, yP, zP, IP, null, pP, PP, HP, null !== nP && void 0 !== nP ? nP : [], null !== DP && void 0 !== DP ? DP : null, null !== aP && void 0 !== aP ? aP : null, null !== YP && void 0 !== YP ? … [truncated]
+             return oe["3PSIDMCPP"] = Pe, (0, Ve.d)(!0 === Te), new hj(Ye.c.ANONYMOUS, null, Ae, we, fe, oe, null, Ne, ee, pe, null !== ve && void 0 !== ve ? ve : [], null !== Se && void 0 !== Se ? Se : null, null !== Fe && void 0 !== Fe ? Fe : null, null !== ge && void 0 !== ge ? … [truncated]
```

#### 1761. `bundles/bloxd.io/main.js` (Changed code · before: `L26970` → after: `L26970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L26970) · [Before (L26970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L26970)

```diff
-           class MR extends UJ.f {
+           class Xj extends xQ.e {
```

#### 1762. `bundles/bloxd.io/main.js` (Changed code · before: `L26976` → after: `L26976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L26976) · [Before (L26976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L26976)

```diff
-               super(`Failed to log in with ${PP}: ${JP}`, null !== (RP = AP.failure) && void 0 !== RP ? RP : "failed", JP, AP.providerCode), this.told = fP
+               super(`Failed to log in with ${ee}: ${Qe}`, null !== (je = le.failure) && void 0 !== je ? je : "failed", Qe, le.providerCode), this.told = Me
```

#### 1763. `bundles/bloxd.io/main.js` (Changed code · before: `L26982-L26983` → after: `L26982-L26983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26982-L26983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L26982-L26983) · [Before (L26982-L26983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L26982-L26983)

```diff
-             if (AP === zR.LINK && RP.type === lP.d.ANONYMOUS && "linkedElsewhere" === (null === (fP = (0, BJ.t)(JP)) || void 0 === fP ? void 0 : fP.errorCode)) throw new MR(PP, "its login is on another account", {
-               forceSignOut: !(0, wP.e)(PP),
+             if (le === fj.LINK && je.type === Ye.c.ANONYMOUS && "linkedElsewhere" === (null === (Me = (0, dQ.s)(Qe)) || void 0 === Me ? void 0 : Me.errorCode)) throw new Xj(ee, "its login is on another account", {
+               forceSignOut: !(0, re.c)(ee),
```

#### 1764. `bundles/bloxd.io/main.js` (Changed code · before: `L26993` → after: `L26993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L26993) · [Before (L26993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L26993)

```diff
-             const RP = lP.j[PP];
+             const je = Ye.i[ee];
```

#### 1765. `bundles/bloxd.io/main.js` (Changed code · before: `L27010` → after: `L27010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L27010) · [Before (L27010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L27010)

```diff
-             const sP = (0, wP.e)(PP);
+             const ae = (0, re.c)(ee);
```

#### 1766. `bundles/bloxd.io/main.js` (Changed code · before: `L27012` → after: `L27012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L27012) · [Before (L27012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L27012)

```diff
-             const GP = await sJ((() => wA(`${kP.clientSideServerUrls.indexUrl}${OR[PP]}`, (async () => ({
+             const ne = await aQ((() => rl(`${ye.clientSideServerUrls.indexUrl}${Lj[ee]}`, (async () => ({
```

#### 1767. `bundles/bloxd.io/main.js` (Changed code · before: `L27014` → after: `L27014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L27014) · [Before (L27014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L27014)

```diff
-                 throw SP = new(iP().AbortError)(PP instanceof Error ? PP : String(PP)), SP
+                 throw Re = new(te().AbortError)(ee instanceof Error ? ee : String(ee)), Re
```

#### 1768. `bundles/bloxd.io/main.js` (Changed code · before: `L27021` → after: `L27021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L27021) · [Before (L27021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L27021)

```diff
-                 if (PP === lP.d.GAME_CENTER && (0, BJ.m)(JP)) throw JP
+                 if (ee === Ye.c.GAME_CENTER && (0, dQ.m)(Qe)) throw Qe
```

#### 1769. `bundles/bloxd.io/main.js` (Changed code · before: `L27024` → after: `L27024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L27024) · [Before (L27024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L27024)

```diff
-               if (PP !== lP.d.GAME_CENTER) throw mR[PP](), new UJ.d(PP)
+               if (ee !== Ye.c.GAME_CENTER) throw zj[ee](), new xQ.d(ee)
```

#### 1770. `bundles/bloxd.io/main.js` (Changed code · before: `L27027-L27029` → after: `L27027-L27029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27027-L27029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L27027-L27029) · [Before (L27027-L27029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L27027-L27029)

```diff
-               if (UR(PP, JP, RP, AP), sP || JP === (null === (fP = SP) || void 0 === fP ? void 0 : fP.originalError) || JP instanceof UJ.f) throw JP;
-               return console.error(`Bad response from the server when trying to login with ${PP} Firebase:`, JP), {
-                 error: (0, BJ.p)(JP, `An error occurred on ${PP} login! Please report on discord what steps you took to get this error message.`)
+               if (xj(ee, Qe, je, le), ae || Qe === (null === (Me = Re) || void 0 === Me ? void 0 : Me.originalError) || Qe instanceof xQ.e) throw Qe;
+               return console.error(`Bad response from the server when trying to login with ${ee} Firebase:`, Qe), {
+                 error: (0, dQ.p)(Qe, `An error occurred on ${ee} login! Please report on discord what steps you took to get this error message.`)
```

#### 1771. `bundles/bloxd.io/main.js` (Changed code · before: `L27032` → after: `L27032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L27032) · [Before (L27032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L27032)

```diff
-             if (GP.error && sP) throw new BJ.f(`The index server refused the ${PP} credential: ${GP.error}`);
+             if (ne.error && ae) throw new dQ.g(`The index server refused the ${ee} credential: ${ne.error}`);
```

#### 1772. `bundles/bloxd.io/main.js` (Changed code · before: `L27062` → after: `L27062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L27062) · [Before (L27062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L27062)

```diff
-             console.log(`Successfully logged in with ${PP}:`, JP.accountId);
+             console.log(`Successfully logged in with ${ee}:`, Qe.accountId);
```

#### 1773. `bundles/bloxd.io/main.js` (Changed code · before: `L27064-L27066` → after: `L27064-L27066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27064-L27066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L27064-L27066) · [Before (L27064-L27066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L27064-L27066)

```diff
-             return aP["3PSIDMCPP"] = wP, (0, IR.c)(IP, !0 === LP), new TR(PP, {
-               authProvider: lP.j[PP]
-             }, sP, SP, jP, aP, IP, GP, !0, vP, null !== zP && void 0 !== zP ? zP : [], null !== pP && void 0 !== pP ? pP : null, null !== ZP && void 0 !== ZP ? ZP : null, null !== nP && void 0 !== nP ? nP : [], null !== DP && void 0 !== DP ? DP : 0, null !== TP && void 0 !== TP ? … [truncated]
+             return Fe["3PSIDMCPP"] = re, (0, oj.d)(oe, !0 === me), new hj(ee, {
+               authProvider: Ye.i[ee]
+             }, ae, Re, ie, Fe, oe, ne, !0, Ae, null !== fe && void 0 !== fe ? fe : [], null !== Ne && void 0 !== Ne ? Ne : null, null !== ce && void 0 !== ce ? ce : null, null !== ve && void 0 !== ve ? ve : [], null !== Se && void 0 !== Se ? Se : 0, null !== he && void 0 !== he ? … [truncated]
```

#### 1774. `bundles/bloxd.io/main.js` (Changed code · before: `L27069` → after: `L27069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L27069) · [Before (L27069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L27069)

```diff
-             if (!PP) throw new MR(lP.d.DISCORD, "No Discord token");
+             if (!ee) throw new Xj(Ye.c.DISCORD, "No Discord token");
```

#### 1775. `bundles/bloxd.io/main.js` (Changed code · before: `L27093` → after: `L27093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L27093) · [Before (L27093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L27093)

```diff
-             } = await sJ((() => wA(`${kP.clientSideServerUrls.indexUrl}/index/discord/login`, {
+             } = await aQ((() => rl(`${ye.clientSideServerUrls.indexUrl}/index/discord/login`, {
```

#### 1776. `bundles/bloxd.io/main.js` (Changed code · before: `L27100` → after: `L27100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L27100) · [Before (L27100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L27100)

```diff
-             }, sP, dR()))).catch((PP => (UR(lP.d.DISCORD, PP, JP, AP), console.error("Bad response from the server when trying to login with Discord:", PP), GP = PP instanceof SP.d && 401 === PP.httpCode, {
+             }, ae, sj()))).catch((ee => (xj(Ye.c.DISCORD, ee, Qe, le), console.error("Bad response from the server when trying to login with Discord:", ee), ne = ee instanceof Re.c && 401 === ee.httpCode, {
```

#### 1777. `bundles/bloxd.io/main.js` (Changed code · before: `L27103` → after: `L27103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L27103) · [Before (L27103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L27103)

```diff
-             if (xP) throw new MR(lP.d.DISCORD, xP, {
+             if (Pe) throw new Xj(Ye.c.DISCORD, Pe, {
```

#### 1778. `bundles/bloxd.io/main.js` (Changed code · before: `L27108-L27110` → after: `L27108-L27110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27108-L27110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L27108-L27110) · [Before (L27108-L27110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L27108-L27110)

```diff
-             return (0, BP.isDiscordClient)() && (await uJ(PP, yP), IJ.e.holdWebGpuForAccountLoss(WP)), console.log("Successfully logged in with Discord!"), sP["3PSIDMCPP"] = zP, (0, IR.c)(pP, !0 === TP), new TR(lP.d.DISCORD, {
-               authProvider: lP.j.DISCORD
-             }, wP, IP, jP, sP, pP, vP, !(0, BP.isDiscordClient)(), LP, null !== ZP && void 0 !== ZP ? ZP : [], null !== nP && void 0 !== nP ? nP : null, null !== aP && void 0 !== aP ? aP : null, null !== YP && void 0 !== YP ? YP : [], null !== iP && void 0 !== iP ? iP : 0, null ! … [truncated]
+             return (0, de.isDiscordClient)() && (await DQ(ee, we), oQ.d.holdWebGpuForAccountLoss(Be)), console.log("Successfully logged in with Discord!"), ae["3PSIDMCPP"] = fe, (0, oj.d)(Ne, !0 === he), new hj(Ye.c.DISCORD, {
+               authProvider: Ye.i.DISCORD
+             }, re, oe, ie, ae, Ne, Ae, !(0, de.isDiscordClient)(), me, null !== ce && void 0 !== ce ? ce : [], null !== ve && void 0 !== ve ? ve : null, null !== Fe && void 0 !== Fe ? Fe : null, null !== ge && void 0 !== ge ? ge : [], null !== te && void 0 !== te ? te : 0, null ! … [truncated]
```

#### 1779. `bundles/bloxd.io/main.js` (Changed code · before: `L27115` → after: `L27115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L27115) · [Before (L27115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L27115)

```diff
-                 return new UJ.f(String(null !== (RP = null === JP || void 0 === JP ? void 0 : JP.message) && void 0 !== RP ? RP : JP), "failed", void 0, (0, UJ.j)(PP, JP), {
+                 return new xQ.e(String(null !== (je = null === Qe || void 0 === Qe ? void 0 : Qe.message) && void 0 !== je ? je : Qe), "failed", void 0, (0, xQ.j)(ee, Qe), {
```

#### 1780. `bundles/bloxd.io/main.js` (Changed code · before: `L27125-L27127` → after: `L27125-L27127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27125-L27127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L27125-L27127) · [Before (L27125-L27127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L27125-L27127)

```diff
-                   if ((0, UJ.r)(JP)) return console.log("CrazyGames says the player is logged in already: asking for their token"), "already";
-                   const PP = (0, UJ.B)(JP);
-                   throw new MR(lP.d.CRAZY_GAMES, null !== PP ? JP.message : "Unknown error. Please report on Discord what steps you took to get this error message.", {
+                   if ((0, xQ.q)(Qe)) return console.log("CrazyGames says the player is logged in already: asking for their token"), "already";
+                   const ee = (0, xQ.C)(Qe);
+                   throw new Xj(Ye.c.CRAZY_GAMES, null !== ee ? Qe.message : "Unknown error. Please report on Discord what steps you took to get this error message.", {
```

#### 1781. `bundles/bloxd.io/main.js` (Changed code · before: `L27130` → after: `L27130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L27130) · [Before (L27130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L27130)

```diff
-                     failure: null !== PP && void 0 !== PP ? PP : "failed",
+                     failure: null !== ee && void 0 !== ee ? ee : "failed",
```

#### 1782. `bundles/bloxd.io/main.js` (Changed code · before: `L27139` → after: `L27139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L27139) · [Before (L27139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L27139)

```diff
-             if (!fP) throw new MR(lP.d.CRAZY_GAMES, "No CrazyGames token", {
+             if (!Me) throw new Xj(Ye.c.CRAZY_GAMES, "No CrazyGames token", {
```

#### 1783. `bundles/bloxd.io/main.js` (Changed code · before: `L27141` → after: `L27141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L27141) · [Before (L27141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L27141)

```diff
-                 code: UJ.h
+                 code: xQ.i
```

#### 1784. `bundles/bloxd.io/main.js` (Changed code · before: `L27151` → after: `L27151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L27151) · [Before (L27151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L27151)

```diff
-             if (!PP) throw new MR(lP.d.MSN, "Not signed in to MSN Play");
+             if (!ee) throw new Xj(Ye.c.MSN, "Not signed in to MSN Play");
```

#### 1785. `bundles/bloxd.io/main.js` (Changed code · before: `L27157` → after: `L27157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L27157) · [Before (L27157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L27157)

```diff
-               throw new MR(lP.d.MSN, PP ? "MSN Play couldn't sign you in. Please try again later." : String(null !== (AP = null === fP || void 0 === fP ? void 0 : fP.message) && void 0 !== AP ? AP : fP), {
+               throw new Xj(Ye.c.MSN, ee ? "MSN Play couldn't sign you in. Please try again later." : String(null !== (le = null === Me || void 0 === Me ? void 0 : Me.message) && void 0 !== le ? le : Me), {
```

#### 1786. `bundles/bloxd.io/main.js` (Changed code · before: `L27164` → after: `L27164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L27164) · [Before (L27164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L27164)

```diff
-             const fP = lP.j[PP],
+             const Me = Ye.i[ee],
```

#### 1787. `bundles/bloxd.io/main.js` (Changed code · before: `L27169` → after: `L27169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L27169) · [Before (L27169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L27169)

```diff
-               } = await wA(`${kP.clientSideServerUrls.indexUrl}${JP}`, RP, {
+               } = await rl(`${ye.clientSideServerUrls.indexUrl}${Qe}`, je, {
```

#### 1788. `bundles/bloxd.io/main.js` (Changed code · before: `L27171-L27172` → after: `L27171-L27172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27171-L27172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L27171-L27172) · [Before (L27171-L27172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L27171-L27172)

```diff
-               }, sP).catch((PP => (console.error(`Bad response from the server when trying to get ${fP} context:`, PP), {
-                 error: `An error occurred when logging in with ${fP}! Please report on discord what steps you took to get this error message.`
+               }, ae).catch((ee => (console.error(`Bad response from the server when trying to get ${Me} context:`, ee), {
+                 error: `An error occurred when logging in with ${Me}! Please report on discord what steps you took to get this error message.`
```

#### 1789. `bundles/bloxd.io/main.js` (Changed code · before: `L27181` → after: `L27181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L27181) · [Before (L27181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L27181)

```diff
-             const sP = lP.j[PP],
+             const ae = Ye.i[ee],
```

#### 1790. `bundles/bloxd.io/main.js` (Changed code · before: `L27203` → after: `L27203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L27203) · [Before (L27203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L27203)

```diff
-               } = await sJ((() => wA(`${kP.clientSideServerUrls.indexUrl}${JP}`, RP, {
+               } = await aQ((() => rl(`${ye.clientSideServerUrls.indexUrl}${Qe}`, je, {
```

#### 1791. `bundles/bloxd.io/main.js` (Changed code · before: `L27205-L27206` → after: `L27205-L27206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27205-L27206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L27205-L27206) · [Before (L27205-L27206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L27205-L27206)

```diff
-               }, SP, dR()))).catch((JP => (UR(PP, JP, AP, fP), console.error(`Bad response from the server when trying to login with ${sP}:`, JP), {
-                 error: (0, BJ.p)(JP, `An error occurred when logging in with ${sP}! Please report on discord what steps you took to get this error message.`)
+               }, Re, sj()))).catch((Qe => (xj(ee, Qe, le, Me), console.error(`Bad response from the server when trying to login with ${ae}:`, Qe), {
+                 error: (0, dQ.p)(Qe, `An error occurred when logging in with ${ae}! Please report on discord what steps you took to get this error message.`)
```

#### 1792. `bundles/bloxd.io/main.js` (Changed code · before: `L27213` → after: `L27213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L27213) · [Before (L27213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L27213)

```diff
-             return console.log(`Successfully logged in with ${sP}!`), void 0 !== YP && IJ.e.holdWebGpuForAccountLoss(YP), SP["3PSIDMCPP"] = vP, (0, IR.c)(yP, !0 === nP), new TR(PP, {
+             return console.log(`Successfully logged in with ${ae}!`), void 0 !== ge && oQ.d.holdWebGpuForAccountLoss(ge), Re["3PSIDMCPP"] = Ae, (0, oj.d)(we, !0 === ve), new hj(ee, {
```

#### 1793. `bundles/bloxd.io/main.js` (Changed code · before: `L27215` → after: `L27215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L27215) · [Before (L27215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L27215)

```diff
-             }, GP, wP, IP, SP, yP, jP, !0, pP, null !== LP && void 0 !== LP ? LP : [], null !== HP && void 0 !== HP ? HP : null, null !== TP && void 0 !== TP ? TP : null, null !== hP && void 0 !== hP ? hP : [], null !== aP && void 0 !== aP ? aP : 0, null !== iP && void 0 !== iP ? … [truncated]
+             }, ne, re, oe, Re, we, ie, !0, Ne, null !== me && void 0 !== me ? me : [], null !== pe && void 0 !== pe ? pe : null, null !== he && void 0 !== he ? he : null, null !== Ge && void 0 !== Ge ? Ge : [], null !== Fe && void 0 !== Fe ? Fe : 0, null !== te && void 0 !== te ? … [truncated]
```

#### 1794. `bundles/bloxd.io/main.js` (Changed code · before: `L27219` → after: `L27219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L27219) · [Before (L27219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L27219)

```diff
-             return XR.setCurrentUserContext(lP.d.ANONYMOUS, PP, zR.LOGIN).catch(SA)
+             return Uj.setCurrentUserContext(Ye.c.ANONYMOUS, ee, fj.LOGIN).catch(Rl)
```

#### 1795. `bundles/bloxd.io/main.js` (Changed code · before: `L27227` → after: `L27227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L27227) · [Before (L27227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L27227)

```diff
-               if (!JP || !(0, wP.e)(AP)) try {
+               if (!Qe || !(0, re.c)(le)) try {
```

#### 1796. `bundles/bloxd.io/main.js` (Changed code · before: `L27235` → after: `L27235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L27235) · [Before (L27235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L27235)

```diff
-             console.error("Failed to set current user context to anonymous:", PP.message), dP.h.isReloading || LP.m.lg("unrecoverableError", "Can't connect to Bloxd!\n\nThis might be the server restarting.\n\nIf this happens repeatedly, please report on Discord what steps you too … [truncated]
+             console.error("Failed to set current user context to anonymous:", ee.message), se.g.isReloading || me.i.iK("unrecoverableError", "Can't connect to Bloxd!\n\nThis might be the server restarting.\n\nIf this happens repeatedly, please report on Discord what steps you too … [truncated]
```

#### 1797. `bundles/bloxd.io/main.js` (Changed code · before: `L27250` → after: `L27250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L27250) · [Before (L27250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L27250)

```diff
-               jP = new RJ.e,
+               ie = new jQ.b,
```

#### 1798. `bundles/bloxd.io/main.js` (Changed code · before: `L27263` → after: `L27263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L27263) · [Before (L27263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L27263)

```diff
-                 if (fP === GA.json) vP = async () => (0, PJ.f)(PP, await wP(), lP, AP);
+                 if (Me === nl.json) Ae = async () => (0, eQ.c)(ee, await re(), Ye, le);
```

#### 1799. `bundles/bloxd.io/main.js` (Changed code · before: `L27267-L27268` → after: `L27267-L27268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27267-L27268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L27267-L27268) · [Before (L27267-L27268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L27267-L27268)

```diff
-                   } = await RP.e(169).then((() => RP(8772))), AP = JP(await wP()).toString("base64");
-                   vP = () => (0, PJ.e)(PP, AP, lP)
+                   } = await je.e(169).then((() => je(8717))), le = Qe(await re()).toString("base64");
+                   Ae = () => (0, eQ.b)(ee, le, Ye)
```

#### 1800. `bundles/bloxd.io/main.js` (Changed code · before: `L27278-L27280` → after: `L27278-L27280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27278-L27280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L27278-L27280) · [Before (L27278-L27280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L27278-L27280)

```diff
-                     dP.h.schedule();
-                     const PP = (0, KP.x)(eP.g.get().getCurrentLanguageCode(), "general:updatedReloading");
-                     return new SP.d(yP.status, PP, PP, null)
+                     se.g.schedule();
+                     const ee = (0, be.z)(He.h.get().getCurrentLanguageCode(), "general:updatedReloading");
+                     return new Re.c(we.status, ee, ee, null)
```

#### 1801. `bundles/bloxd.io/main.js` (Changed code · before: `L27285` → after: `L27285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L27285) · [Before (L27285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L27285)

```diff
-                     return new SP.d(yP.status, yP.status.toString(), null !== (zP = PP.errorMessageForUser) && void 0 !== zP ? zP : null, null !== (pP = PP.errorMessageTranslationParams) && void 0 !== pP ? pP : null, PP)
+                     return new Re.c(we.status, we.status.toString(), null !== (fe = ee.errorMessageForUser) && void 0 !== fe ? fe : null, null !== (Ne = ee.errorMessageTranslationParams) && void 0 !== Ne ? Ne : null, ee)
```

#### 1802. `bundles/bloxd.io/main.js` (Changed code · before: `L27288` → after: `L27288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L27288) · [Before (L27288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L27288)

```diff
-                 throw new SP.d(yP.status, `${yP.status} ${new URL(PP,location.href).pathname}`, null, null, null, (0, RJ.h)(yP))
+                 throw new Re.c(we.status, `${we.status} ${new URL(ee,location.href).pathname}`, null, null, null, (0, jQ.e)(we))
```

#### 1803. `bundles/bloxd.io/main.js` (Changed code · before: `L27290` → after: `L27290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L27290) · [Before (L27290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L27290)

```diff
-             if (vP instanceof SP.d) throw vP;
+             if (Ae instanceof Re.c) throw Ae;
```

#### 1804. `bundles/bloxd.io/main.js` (Changed code · before: `L27308` → after: `L27308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L27308) · [Before (L27308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L27308)

```diff
-         }, , , , , , PP => {
+         }, , , , ee => {
```

#### 1805. `bundles/bloxd.io/main.js` (Changed code · before: `L27334` → after: `L27334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L27334) · [Before (L27334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L27334)

```diff
-         }, , , , , PP => {
+         }, , , , , , , , , ee => {
```

#### 1806. `bundles/bloxd.io/main.js` (Changed code · before: `L27341` → after: `L27341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L27341) · [Before (L27341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L27341)

```diff
-             this.pg = PP, this.context = JP, this.once = RP || !1
+             this.pK = ee, this.context = Qe, this.once = je || !1
```

#### 1807. `bundles/bloxd.io/main.js` (Changed code · before: `L27347-L27348` → after: `L27347-L27348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27347-L27348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L27347-L27348) · [Before (L27347-L27348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L27347-L27348)

```diff
-               lP = RP ? RP + JP : JP;
-             return PP._events[lP] ? PP._events[lP].pg ? PP._events[lP] = [PP._events[lP], GP] : PP._events[lP].push(GP) : (PP._events[lP] = GP, PP._eventsCount++), PP
+               Ye = je ? je + Qe : Qe;
+             return ee._events[Ye] ? ee._events[Ye].pK ? ee._events[Ye] = [ee._events[Ye], ne] : ee._events[Ye].push(ne) : (ee._events[Ye] = ne, ee._eventsCount++), ee
```

#### 1808. `bundles/bloxd.io/main.js` (Changed code · before: `L27352` → after: `L27352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L27352) · [Before (L27352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L27352)

```diff
-             0 === --PP._eventsCount ? PP._events = new AP : delete PP._events[JP]
+             0 === --ee._eventsCount ? ee._events = new le : delete ee._events[Qe]
```

#### 1809. `bundles/bloxd.io/main.js` (Changed code · before: `L27364` → after: `L27364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L27364) · [Before (L27364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L27364)

```diff
-             var JP = RP ? RP + PP : PP,
+             var Qe = je ? je + ee : ee,
```

#### 1810. `bundles/bloxd.io/main.js` (Changed code · before: `L27367-L27368` → after: `L27367-L27368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27367-L27368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L27367-L27368) · [Before (L27367-L27368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L27367-L27368)

```diff
-             if (AP.pg) return [AP.pg];
-             for (var fP = 0, sP = AP.length, SP = new Array(sP); fP < sP; fP++) SP[fP] = AP[fP].pg;
+             if (le.pK) return [le.pK];
+             for (var Me = 0, ae = le.length, Re = new Array(ae); Me < ae; Me++) Re[Me] = le[Me].pK;
```

#### 1811. `bundles/bloxd.io/main.js` (Changed code · before: `L27371` → after: `L27371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L27371) · [Before (L27371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L27371)

```diff
-             var JP = RP ? RP + PP : PP,
+             var Qe = je ? je + ee : ee,
```

#### 1812. `bundles/bloxd.io/main.js` (Changed code · before: `L27373` → after: `L27373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L27373) · [Before (L27373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L27373)

```diff
-             return AP ? AP.pg ? 1 : AP.length : 0
+             return le ? le.pK ? 1 : le.length : 0
```

#### 1813. `bundles/bloxd.io/main.js` (Changed code · before: `L27375` → after: `L27375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L27375) · [Before (L27375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L27375)

```diff
-             var GP = RP ? RP + PP : PP;
+             var ne = je ? je + ee : ee;
```

#### 1814. `bundles/bloxd.io/main.js` (Changed code · before: `L27379-L27380` → after: `L27379-L27380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27379-L27380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L27379-L27380) · [Before (L27379-L27380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L27379-L27380)

```diff
-             if (IP.pg) {
-               switch (IP.once && this.removeListener(PP, IP.pg, void 0, !0), gP) {
+             if (oe.pK) {
+               switch (oe.once && this.removeListener(ee, oe.pK, void 0, !0), Ke) {
```

#### 1815. `bundles/bloxd.io/main.js` (Changed code · before: `L27382` → after: `L27382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L27382) · [Before (L27382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L27382)

```diff
-                   return IP.pg.call(IP.context), !0;
+                   return oe.pK.call(oe.context), !0;
```

#### 1816. `bundles/bloxd.io/main.js` (Changed code · before: `L27384` → after: `L27384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L27384) · [Before (L27384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L27384)

```diff
-                   return IP.pg.call(IP.context, JP), !0;
+                   return oe.pK.call(oe.context, Qe), !0;
```

#### 1817. `bundles/bloxd.io/main.js` (Changed code · before: `L27386` → after: `L27386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L27386) · [Before (L27386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L27386)

```diff
-                   return IP.pg.call(IP.context, JP, AP), !0;
+                   return oe.pK.call(oe.context, Qe, le), !0;
```

#### 1818. `bundles/bloxd.io/main.js` (Changed code · before: `L27388` → after: `L27388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L27388) · [Before (L27388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L27388)

```diff
-                   return IP.pg.call(IP.context, JP, AP, fP), !0;
+                   return oe.pK.call(oe.context, Qe, le, Me), !0;
```

#### 1819. `bundles/bloxd.io/main.js` (Changed code · before: `L27390` → after: `L27390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L27390) · [Before (L27390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L27390)

```diff
-                   return IP.pg.call(IP.context, JP, AP, fP, sP), !0;
+                   return oe.pK.call(oe.context, Qe, le, Me, ae), !0;
```

#### 1820. `bundles/bloxd.io/main.js` (Changed code · before: `L27392` → after: `L27392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L27392) · [Before (L27392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L27392)

```diff
-                   return IP.pg.call(IP.context, JP, AP, fP, sP, SP), !0
+                   return oe.pK.call(oe.context, Qe, le, Me, ae, Re), !0
```

#### 1821. `bundles/bloxd.io/main.js` (Changed code · before: `L27395` → after: `L27395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L27395) · [Before (L27395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L27395)

```diff
-               IP.pg.apply(IP.context, lP)
+               oe.pK.apply(oe.context, Ye)
```

#### 1822. `bundles/bloxd.io/main.js` (Changed code · before: `L27398` → after: `L27398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L27398) · [Before (L27398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L27398)

```diff
-               for (wP = 0; wP < vP; wP++) switch (IP[wP].once && this.removeListener(PP, IP[wP].pg, void 0, !0), gP) {
+               for (re = 0; re < Ae; re++) switch (oe[re].once && this.removeListener(ee, oe[re].pK, void 0, !0), Ke) {
```

#### 1823. `bundles/bloxd.io/main.js` (Changed code · before: `L27400` → after: `L27400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L27400) · [Before (L27400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L27400)

```diff
-                   IP[wP].pg.call(IP[wP].context);
+                   oe[re].pK.call(oe[re].context);
```

#### 1824. `bundles/bloxd.io/main.js` (Changed code · before: `L27403` → after: `L27403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L27403) · [Before (L27403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L27403)

```diff
-                   IP[wP].pg.call(IP[wP].context, JP);
+                   oe[re].pK.call(oe[re].context, Qe);
```

#### 1825. `bundles/bloxd.io/main.js` (Changed code · before: `L27406` → after: `L27406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L27406) · [Before (L27406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L27406)

```diff
-                   IP[wP].pg.call(IP[wP].context, JP, AP);
+                   oe[re].pK.call(oe[re].context, Qe, le);
```

#### 1826. `bundles/bloxd.io/main.js` (Changed code · before: `L27409` → after: `L27409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L27409) · [Before (L27409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L27409)

```diff
-                   IP[wP].pg.call(IP[wP].context, JP, AP, fP);
+                   oe[re].pK.call(oe[re].context, Qe, le, Me);
```

#### 1827. `bundles/bloxd.io/main.js` (Changed code · before: `L27414` → after: `L27414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L27414) · [Before (L27414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L27414)

```diff
-                   IP[wP].pg.apply(IP[wP].context, lP)
+                   oe[re].pK.apply(oe[re].context, Ye)
```

#### 1828. `bundles/bloxd.io/main.js` (Changed code · before: `L27423` → after: `L27423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L27423) · [Before (L27423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L27423)

```diff
-             var sP = RP ? RP + PP : PP;
+             var ae = je ? je + ee : ee;
```

#### 1829. `bundles/bloxd.io/main.js` (Changed code · before: `L27427` → after: `L27427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L27427) · [Before (L27427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L27427)

```diff
-             if (GP.pg) GP.pg !== JP || fP && !GP.once || AP && GP.context !== AP || SP(this, sP);
+             if (ne.pK) ne.pK !== Qe || Me && !ne.once || le && ne.context !== le || Re(this, ae);
```

#### 1830. `bundles/bloxd.io/main.js` (Changed code · before: `L27429-L27430` → after: `L27429-L27430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27429-L27430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L27429-L27430) · [Before (L27429-L27430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L27429-L27430)

```diff
-               for (var lP = 0, wP = [], IP = GP.length; lP < IP; lP++)(GP[lP].pg !== JP || fP && !GP[lP].once || AP && GP[lP].context !== AP) && wP.push(GP[lP]);
-               wP.length ? this._events[sP] = 1 === wP.length ? wP[0] : wP : SP(this, sP)
+               for (var Ye = 0, re = [], oe = ne.length; Ye < oe; Ye++)(ne[Ye].pK !== Qe || Me && !ne[Ye].once || le && ne[Ye].context !== le) && re.push(ne[Ye]);
+               re.length ? this._events[ae] = 1 === re.length ? re[0] : re : Re(this, ae)
```

#### 1831. `bundles/bloxd.io/main.js` (Changed code · before: `L27433` → after: `L27433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L27433) · [Before (L27433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L27433)

```diff
-           }, GP.prototype.tp = function(PP) {
+           }, ne.prototype.ZN = function(ee) {
```

#### 1832. `bundles/bloxd.io/main.js` (Changed code · before: `L27435` → after: `L27435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L27435) · [Before (L27435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L27435)

```diff
-             return PP ? (JP = RP ? RP + PP : PP, this._events[JP] && SP(this, JP)) : (this._events = new AP, this._eventsCount = 0), this
+             return ee ? (Qe = je ? je + ee : ee, this._events[Qe] && Re(this, Qe)) : (this._events = new le, this._eventsCount = 0), this
```

#### 1833. `bundles/bloxd.io/main.js` (Changed code · before: `L27438` → after: `L27438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L27438) · [Before (L27438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L27438)

```diff
-           const AP = RP(1382),
+           const le = je(1357),
```

#### 1834. `bundles/bloxd.io/main.js` (Changed code · before: `L27458` → after: `L27458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L27458) · [Before (L27458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L27458)

```diff
-                 if (!(wP instanceof Error)) return void SP(new TypeError(`Non-error was thrown: "${wP}". You should only throw errors.`));
+                 if (!(re instanceof Error)) return void Re(new TypeError(`Non-error was thrown: "${re}". You should only throw errors.`));
```

#### 1835. `bundles/bloxd.io/main.js` (Changed code · before: `L27479-L27481` → after: `L27481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L27481) · [Before (L27479-L27481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L27479-L27481)

```diff
-           PP.exports = RP(1386)
-         }, , , , (PP, JP, RP) => {
-           var AP = RP(1391);
+           var le = je(1370);
```

#### 1836. `bundles/bloxd.io/main.js` (Changed code · before: `L27526` → after: `L27526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L27526) · [Before (L27526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L27526)

```diff
-         }, , , , , PP => {
+         }, , , , , , , , ee => {
```

#### 1837. `bundles/bloxd.io/main.js` (Changed code · before: `L27576` → after: `L27576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L27576) · [Before (L27576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L27576)

```diff
-         }, , , , , , , , , (PP, JP, RP) => {
+         }, , , , (ee, Qe, je) => {
```

#### 1838. `bundles/bloxd.io/main.js` (Changed code · before: `L27580` → after: `L27580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L27580) · [Before (L27580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L27580)

```diff
-           var AP = RP(36);
+           var le = je(42);
```

#### 1839. `bundles/bloxd.io/main.js` (Changed code · before: `L27598` → after: `L27598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L27598) · [Before (L27598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L27598)

```diff
-         }, , , , , , , (PP, JP, RP) => {
+         }, , (ee, Qe, je) => {
```

#### 1840. `bundles/bloxd.io/main.js` (Changed code · before: `L27602-L27603` → after: `L27602-L27603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27602-L27603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L27602-L27603) · [Before (L27602-L27603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L27602-L27603)

```diff
-           var AP = RP(115),
-             fP = RP(1409);
+           var le = je(117),
+             Me = je(1384);
```

#### 1841. `bundles/bloxd.io/main.js` (Changed code · before: `L27625` → after: `L27625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L27625) · [Before (L27625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L27625)

```diff
-                   of PP.reverse()) RP.insertBefore(JP, null !== AP && AP.parentNode === RP ? AP : null);
+                   of ee.reverse()) je.insertBefore(Qe, null !== le && le.parentNode === je ? le : null);
```

#### 1842. `bundles/bloxd.io/main.js` (Changed code · before: `L27636` → after: `L27636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L27636) · [Before (L27636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L27636)

```diff
-             const RP = null !== (PP = (new Error).stack) && void 0 !== PP ? PP : "";
+             const je = null !== (ee = (new Error).stack) && void 0 !== ee ? ee : "";
```

#### 1843. `bundles/bloxd.io/main.js` (Changed code · before: `L27712` → after: `L27712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L27712) · [Before (L27712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L27712)

```diff
-                   }), 0)))), pP.call(this, PP, null !== (fP = sP) && void 0 !== fP ? fP : JP, RP)
+                   }), 0)))), Ne.call(this, ee, null !== (Me = ae) && void 0 !== Me ? Me : Qe, je)
```

#### 1844. `bundles/bloxd.io/main.js` (Changed code · before: `L27717` → after: `L27717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L27717) · [Before (L27717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L27717)

```diff
-                   }(PP, JP)) && void 0 !== AP ? AP : JP, RP)
+                   }(ee, Qe)) && void 0 !== le ? le : Qe, je)
```

#### 1845. `bundles/bloxd.io/main.js` (Changed code · before: `L27788` → after: `L27788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L27788) · [Before (L27788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L27788)

```diff
-                 window.onRecaptchaLoaded = PP, (0, fP.b)(`https://www.recaptcha.net/recaptcha/api.js?onload=onRecaptchaLoaded&render=${IP}`, {}, !1).catch((PP => {
+                 window.onRecaptchaLoaded = ee, (0, Me.e)(`https://www.recaptcha.net/recaptcha/api.js?onload=onRecaptchaLoaded&render=${oe}`, {}, !1).catch((ee => {
```

#### 1846. `bundles/bloxd.io/main.js` (Changed code · before: `L27801` → after: `L27801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L27801) · [Before (L27801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L27801)

```diff
-                 fP(new Error(`Recaptcha didn't ${RP} within ${JP} ms`))
+                 Me(new Error(`Recaptcha didn't ${je} within ${Qe} ms`))
```

#### 1847. `bundles/bloxd.io/main.js` (Changed code · before: `L27826` → after: `L27826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L27826) · [Before (L27826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L27826)

```diff
-             pP = AP.featureFlags.useRecaptcha ? zP : {
+             Ne = le.featureFlags.useRecaptcha ? fe : {
```

#### 1848. `bundles/bloxd.io/main.js` (Changed code · before: `L27831` → after: `L27831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L27831) · [Before (L27831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L27831)

```diff
-         }, , (PP, JP, RP) => {
+         }, , , , , , , , (ee, Qe, je) => {
```

#### 1849. `bundles/bloxd.io/main.js` (Changed code · before: `L27833` → after: `L27833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L27833) · [Before (L27833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L27833)

```diff
-             b: () => sP
+             e: () => ae
```

#### 1850. `bundles/bloxd.io/main.js` (Changed code · before: `L27835-L27836` → after: `L27835-L27836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27835-L27836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L27835-L27836) · [Before (L27835-L27836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L27835-L27836)

```diff
-           var AP = RP(23),
-             fP = RP(16);
+           var le = je(28),
+             Me = je(20);
```

#### 1851. `bundles/bloxd.io/main.js` (Changed code · before: `L27845` → after: `L27845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L27845) · [Before (L27845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L27845)

```diff
-                   SP(new Error(`Failed to load script ${PP}`, {
+                   Re(new Error(`Failed to load script ${ee}`, {
```

#### 1852. `bundles/bloxd.io/main.js` (Changed code · before: `L27852` → after: `L27852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L27852) · [Before (L27852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L27852)

```diff
-               !RP || fP.e.get("requiredLibrariesLoaded") ? GP() : AP.m.subscribe("requiredLibrariesLoaded", (() => {
+               !je || Me.d.get("requiredLibrariesLoaded") ? ne() : le.i.subscribe("requiredLibrariesLoaded", (() => {
```

#### 1853. `bundles/bloxd.io/main.js` (Changed code · before: `L27857` → after: `L27857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L27857) · [Before (L27857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L27857)

```diff
-         }, , , , , , , , , (PP, JP, RP) => {
+         }, , (ee, Qe, je) => {
```

#### 1854. `bundles/bloxd.io/main.js` (Changed code · before: `L27859-L27861` → after: `L27859-L27861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27859-L27861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L27859-L27861) · [Before (L27859-L27861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L27859-L27861)

```diff
-             d: () => jP,
-             f: () => lP,
-             i: () => GP,
+             e: () => ie,
+             g: () => Ye,
+             h: () => ne,
```

#### 1855. `bundles/bloxd.io/main.js` (Changed code · before: `L27868-L27870` → after: `L27868-L27870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27868-L27870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L27868-L27870) · [Before (L27868-L27870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L27868-L27870)

```diff
-           var AP = RP(1426),
-             fP = RP(36),
-             sP = RP(115);
+           var le = je(1395),
+             Me = je(42),
+             ae = je(117);
```

#### 1856. `bundles/bloxd.io/main.js` (Changed code · before: `L27883` → after: `L27883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L27883) · [Before (L27883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L27883)

```diff
-             return `_${btoa(PP)}`
+             return `_${btoa(ee)}`
```

#### 1857. `bundles/bloxd.io/main.js` (Changed code · before: `L27887` → after: `L27887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L27887) · [Before (L27887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L27887)

```diff
-             return `${wP}${btoa(PP)}${IP(JP)}`
+             return `${re}${btoa(ee)}${oe(Qe)}`
```

#### 1858. `bundles/bloxd.io/main.js` (Changed code · before: `L27892` → after: `L27892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L27892) · [Before (L27892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L27892)

```diff
-             const JP = IP(AP.d.ANONYMOUS);
+             const Qe = oe(le.c.ANONYMOUS);
```

#### 1859. `bundles/bloxd.io/main.js` (Changed code · before: `L27899` → after: `L27899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L27899) · [Before (L27899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L27899)

```diff
-             fP.h.setItem(vP, (Date.now() + yP).toString())
+             Me.i.setItem(Ae, (Date.now() + we).toString())
```

#### 1860. `bundles/bloxd.io/main.js` (Changed code · before: `L27905` → after: `L27905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L27905) · [Before (L27905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L27905)

```diff
-               JP = Number(fP.h.getItem(pP));
+               Qe = Number(Me.i.getItem(Ne));
```

#### 1861. `bundles/bloxd.io/main.js` (Changed code · before: `L27910` → after: `L27910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L27910) · [Before (L27910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L27910)

```diff
-             fP.h.setItem(pP, Date.now().toString())
+             Me.i.setItem(Ne, Date.now().toString())
```

#### 1862. `bundles/bloxd.io/main.js` (Changed code · before: `L27915` → after: `L27915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L27915) · [Before (L27915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L27915)

```diff
-             const PP = fP.h.getItem(vP);
+             const ee = Me.i.getItem(Ae);
```

#### 1863. `bundles/bloxd.io/main.js` (Changed code · before: `L27922` → after: `L27922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L27922) · [Before (L27922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L27922)

```diff
-         }, , , , , , , , (PP, JP, RP) => {
+         }, , , , , , , , , (ee, Qe, je) => {
```

#### 1864. `bundles/bloxd.io/main.js` (Changed code · before: `L27924` → after: `L27924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L27924) · [Before (L27924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L27924)

```diff
-             d: () => AP,
+             c: () => le,
```

#### 1865. `bundles/bloxd.io/main.js` (Changed code · before: `L27926` → after: `L27926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L27926) · [Before (L27926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L27926)

```diff
-             j: () => SP,
+             i: () => Re,
```

#### 1866. `bundles/bloxd.io/main.js` (Changed code · before: `L27928` → after: `L27928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L27928) · [Before (L27928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L27928)

```diff
-             m: () => fP
+             n: () => Me
```

#### 1867. `bundles/bloxd.io/main.js` (Changed code · before: `L27954` → after: `L27954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L27954) · [Before (L27954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L27954)

```diff
-             f: () => cP,
+             g: () => We,
```

#### 1868. `bundles/bloxd.io/main.js` (Changed code · before: `L27956` → after: `L27956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L27956) · [Before (L27956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L27956)

```diff
-             j: () => iP
+             i: () => te
```

#### 1869. `bundles/bloxd.io/main.js` (Changed code · before: `L27958-L27968` → after: `L27958-L27973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27958-L27973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L27958-L27973) · [Before (L27958-L27968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L27958-L27968)

```diff
-           var AP = RP(71),
-             fP = RP(115),
-             sP = RP(1442),
-             SP = RP(1627),
-             GP = RP(997),
-             lP = RP(1613),
-             wP = RP(1513),
-             IP = RP(1548),
-             gP = RP(1409),
-             jP = RP(1556),
-             vP = RP(1578),
+           var le = je(69),
+             Me = je(117),
+             ae = je(1412),
+             Re = je(1611),
+             ne = je(957),
+             Ye = je(1592),
+             re = je(1496),
+             oe = je(1521),
+             Ke = je(1384),
+             ie = je(1539),
+             Ae = je(1563),
+             we = je(1567),
+             fe = je(1573),
+             Ne = je(1386),
+             Pe = je(1575),
+             me = je(1583),
```

#### 1870. `bundles/bloxd.io/main.js` (Changed code · before: `L27970-L27976` → after: `L27975-L27976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27975-L27976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L27975-L27976) · [Before (L27970-L27976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L27970-L27976)

```diff
-             zP = RP(1588),
-             pP = RP(1418),
-             xP = RP(1597),
-             LP = RP(1600),
-             HP = RP(1604),
-             ZP = RP(1615),
-             nP = RP(1620);
+             ce = je(1601),
+             ve = je(1606);
```

#### 1871. `bundles/bloxd.io/main.js` (Changed code · before: `L27993` → after: `L27993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L27993) · [Before (L27993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L27993)

```diff
-                 const fP = null !== (JP = null === (RP = PP.attribution) || void 0 === RP || null === (AP = RP[0]) || void 0 === AP ? void 0 : AP.containerSrc) && void 0 !== JP ? JP : "";
+                 const Me = null !== (Qe = null === (je = ee.attribution) || void 0 === je || null === (le = je[0]) || void 0 === le ? void 0 : le.containerSrc) && void 0 !== Qe ? Qe : "";
```

#### 1872. `bundles/bloxd.io/main.js` (Changed code · before: `L28011` → after: `L28011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L28011) · [Before (L28011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L28011)

```diff
-               return (0, ZP.b)(PP, JP)
+               return (0, ce.e)(ee, Qe)
```

#### 1873. `bundles/bloxd.io/main.js` (Changed code · before: `L28016` → after: `L28016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L28016) · [Before (L28016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L28016)

```diff
-           var YP = RP(1536);
+           var ge = je(1515);
```

#### 1874. `bundles/bloxd.io/main.js` (Changed code · before: `L28033` → after: `L28033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L28033) · [Before (L28033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L28033)

```diff
-           const mP = new SP.c;
+           const ze = new Re.b;
```

#### 1875. `bundles/bloxd.io/main.js` (Changed code · before: `L28081` → after: `L28081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L28081) · [Before (L28081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L28081)

```diff
-             return (0, LP.m)(GP.N).then((AP => {
+             return (0, me.n)(ne.N).then((le => {
```

#### 1876. `bundles/bloxd.io/main.js` (Changed code · before: `L28090` → after: `L28090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L28090) · [Before (L28090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L28090)

```diff
-             }), jP.kz), () => {
+             }), ie.Ef), () => {
```

#### 1877. `bundles/bloxd.io/main.js` (Changed code · before: `L28112` → after: `L28112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L28112) · [Before (L28112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L28112)

```diff
-                       return await (0, gP.b)("https://challenges.cloudflare.com/turnstile/v0/api.js?onload=onTurnstileLoaded", {}, !1), void PP()
+                       return await (0, Ke.e)("https://challenges.cloudflare.com/turnstile/v0/api.js?onload=onTurnstileLoaded", {}, !1), void ee()
```

#### 1878. `bundles/bloxd.io/main.js` (Changed code · before: `L28122` → after: `L28122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L28122) · [Before (L28122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L28122)

```diff
-                     console.error(PP), (0, jP.kz)(PP), RP && AP && (0, pP.o)(), fP(PP)
+                     console.error(ee), (0, ie.Ef)(ee), je && le && (0, Ne.s)(), Me(ee)
```

#### 1879. `bundles/bloxd.io/main.js` (Changed code · before: `L28129` → after: `L28129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L28129) · [Before (L28129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L28129)

```diff
-                     console.error(JP), (0, jP.kz)(JP), (0, vP.i)(PP), sP(JP)
+                     console.error(Qe), (0, ie.Ef)(Qe), (0, Ae.l)(ee), ae(Qe)
```

#### 1880. `bundles/bloxd.io/main.js` (Changed code · before: `L28139` → after: `L28139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L28139) · [Before (L28139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L28139)

```diff
-                 whenTurnstileLoaded: () => JP ? fP : (AP = !0, sP),
+                 whenTurnstileLoaded: () => Qe ? Me : (le = !0, ae),
```

#### 1881. `bundles/bloxd.io/main.js` (Changed code · before: `L28142` → after: `L28142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L28142) · [Before (L28142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L28142)

```diff
-                   const SP = new WP(fP, sP, PP, JP, null !== AP && void 0 !== AP ? AP : null);
+                   const Re = new Be(Me, ae, ee, Qe, null !== le && void 0 !== le ? le : null);
```

#### 1882. `bundles/bloxd.io/main.js` (Changed code · before: `L28162` → after: `L28162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L28162) · [Before (L28162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L28162)

```diff
-             OP ? arguments.length > 0 && void 0 !== arguments[0] && arguments[0] && "shown" === tP ? JP = "silent" : "shown" !== tP ? PP ? JP = oP ? "shown" : "silent" : "hidden" === tP && (0, zP.i)() && (JP = "silent") : !PP && qP && (JP = "silent") : JP = "hidden", JP !== tP && … [truncated]
+             Le ? arguments.length > 0 && void 0 !== arguments[0] && arguments[0] && "shown" === Ee ? Qe = "silent" : "shown" !== Ee ? ee ? Qe = qe ? "shown" : "silent" : "hidden" === Ee && (0, fe.h)() && (Qe = "silent") : !ee && Ie && (Qe = "silent") : Qe = "hidden", Qe !== Ee && … [truncated]
```

#### 1883. `bundles/bloxd.io/main.js` (Changed code · before: `L28174` → after: `L28174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L28174) · [Before (L28174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L28174)

```diff
-                   }(PP, (0, zP.i)());
+                   }(ee, (0, fe.h)());
```

#### 1884. `bundles/bloxd.io/main.js` (Changed code · before: `L28176` → after: `L28176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L28176) · [Before (L28176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L28176)

```diff
-                   "silent" === PP ? JP.setAttribute("inert", "") : JP.removeAttribute("inert"), "shown" === PP && (0, vP.d)()
+                   "silent" === ee ? Qe.setAttribute("inert", "") : Qe.removeAttribute("inert"), "shown" === ee && (0, Ae.h)()
```

#### 1885. `bundles/bloxd.io/main.js` (Changed code · before: `L28178` → after: `L28178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L28178) · [Before (L28178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L28178)

```diff
-                 "shown" === PP ? (0, IP.q)(iP) : (0, IP.p)(iP)
+                 "shown" === ee ? (0, oe.p)(te) : (0, oe.n)(te)
```

#### 1886. `bundles/bloxd.io/main.js` (Changed code · before: `L28182` → after: `L28182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L28182) · [Before (L28182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L28182)

```diff
-                 PP && (PP.style.visibility = "silent" === tP && (0, zP.i)() && !oP ? "visible" : "")
+                 ee && (ee.style.visibility = "silent" === Ee && (0, fe.h)() && !qe ? "visible" : "")
```

#### 1887. `bundles/bloxd.io/main.js` (Changed code · before: `L28201` → after: `L28201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L28201) · [Before (L28201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L28201)

```diff
-               } = (0, sP.A)(), JP = async () => {
+               } = (0, ae.F)(), Qe = async () => {
```

#### 1888. `bundles/bloxd.io/main.js` (Changed code · before: `L28209` → after: `L28209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L28209) · [Before (L28209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L28209)

```diff
-                   sitekey: null !== (PP = null === (JP = (0, HP.c)()) || void 0 === JP ? void 0 : JP.siteKey) && void 0 !== PP ? PP : lP.f,
+                   sitekey: null !== (ee = null === (Qe = (0, pe.c)()) || void 0 === Qe ? void 0 : Qe.siteKey) && void 0 !== ee ? ee : Ye.f,
```

#### 1889. `bundles/bloxd.io/main.js` (Changed code · before: `L28215` → after: `L28215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L28215) · [Before (L28215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L28215)

```diff
-                   ...(0, zP.i)() ? {
+                   ...(0, fe.h)() ? {
```

#### 1890. `bundles/bloxd.io/main.js` (Changed code · before: `L28222` → after: `L28222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L28222) · [Before (L28222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L28222)

```diff
-                     (0, vP.c)(), AP === EP && (oP = !0, bP())
+                     (0, Ae.e)(), le === Ze && (qe = !0, Ve())
```

#### 1891. `bundles/bloxd.io/main.js` (Changed code · before: `L28225` → after: `L28225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L28225) · [Before (L28225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L28225)

```diff
-                     (0, vP.m)(PP), RP.reject(new xP.e(String(PP), Math.round(performance.now() - fP)))
+                     (0, Ae.p)(ee), je.reject(new Pe.d(String(ee), Math.round(performance.now() - Me)))
```

#### 1892. `bundles/bloxd.io/main.js` (Changed code · before: `L28228` → after: `L28228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L28228) · [Before (L28228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L28228)

```diff
-                 (0, zP.e)();
+                 (0, fe.d)();
```

#### 1893. `bundles/bloxd.io/main.js` (Changed code · before: `L28241` → after: `L28241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L28241) · [Before (L28241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L28241)

```diff
-                     fP = nP.c ? aP("long-animation-frame", RP) : null,
+                     Me = ve.d ? Fe("long-animation-frame", je) : null,
```

#### 1894. `bundles/bloxd.io/main.js` (Changed code · before: `L28249` → after: `L28249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L28249) · [Before (L28249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L28249)

```diff
-                       null === fP || void 0 === fP || fP.takeRecords().forEach(RP), null === fP || void 0 === fP || fP.disconnect(), null === sP || void 0 === sP || sP.takeRecords().forEach(AP), null === sP || void 0 === sP || sP.disconnect(), (0, vP.p)({
+                       null === Me || void 0 === Me || Me.takeRecords().forEach(je), null === Me || void 0 === Me || Me.disconnect(), null === ae || void 0 === ae || ae.takeRecords().forEach(le), null === ae || void 0 === ae || ae.disconnect(), (0, Ae.s)({
```

#### 1895. `bundles/bloxd.io/main.js` (Changed code · before: `L28254` → after: `L28254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L28254) · [Before (L28254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L28254)

```diff
-                         frames: null !== (lP = null === (gP = JP) || void 0 === gP ? void 0 : gP.read()) && void 0 !== lP ? lP : null
+                         frames: null !== (Ye = null === (Ke = Qe) || void 0 === Ke ? void 0 : Ke.read()) && void 0 !== Ye ? Ye : null
```

#### 1896. `bundles/bloxd.io/main.js` (Changed code · before: `L28261` → after: `L28261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L28261) · [Before (L28261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L28261)

```diff
-                   fP = performance.now(), VP = window.turnstile.render(`#${UP}`, sP), (0, vP.q)(RP.trigger), null !== RP.deadlineMs && (GP = setTimeout((() => {
+                   Me = performance.now(), ue = window.turnstile.render(`#${xe}`, ae), (0, Ae.u)(je.trigger), null !== je.deadlineMs && (ne = setTimeout((() => {
```

#### 1897. `bundles/bloxd.io/main.js` (Changed code · before: `L28265` → after: `L28265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L28265) · [Before (L28265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L28265)

```diff
-                   (0, jP.kz)(wP), RP.reject(wP instanceof Error ? wP : new Error(String(wP)))
+                   (0, ie.Ef)(re), je.reject(re instanceof Error ? re : new Error(String(re)))
```

#### 1898. `bundles/bloxd.io/main.js` (Changed code · before: `L28276` → after: `L28276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L28276) · [Before (L28276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L28276)

```diff
-                   for (;;) await JP(), mP.ig() && (OP = !1, bP())
+                   for (;;) await Qe(), ze.LK() && (Le = !1, Ve())
```

#### 1899. `bundles/bloxd.io/main.js` (Changed code · before: `L28301` → after: `L28301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L28301) · [Before (L28301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L28301)

```diff
-         }, , , , , , , , (PP, JP, RP) => {
+         }, , , , , , , , , (ee, Qe, je) => {
```

#### 1900. `bundles/bloxd.io/main.js` (Changed code · before: `L28303-L28305` → after: `L28303-L28304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28303-L28304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L28303-L28304) · [Before (L28303-L28305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L28303-L28305)

```diff
-             b: () => DP,
-             d: () => nP,
-             f: () => HP,
+             c: () => Se,
+             e: () => ve,
```

#### 1901. `bundles/bloxd.io/main.js` (Changed code · before: `L28308-L28317` → after: `L28307-L28317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28307-L28317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L28307-L28317) · [Before (L28308-L28317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L28308-L28317)

```diff
-             o: () => ZP,
-             q: () => yP.i,
-             y: () => pP,
-             t: () => hP,
-             u: () => TP,
-             x: () => LP,
-             A: () => FP
-           });
-           var AP = RP(71),
-             fP = RP(93);
+             q: () => Pe,
+             r: () => ce,
+             v: () => we.i,
+             D: () => Ne,
+             w: () => Ge,
+             x: () => he,
+             z: () => me,
+             F: () => Ce
+           });
+           var le = je(69),
+             Me = je(89);
```

#### 1902. `bundles/bloxd.io/main.js` (Changed code · before: `L28319` → after: `L28319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L28319) · [Before (L28319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L28319)

```diff
-           var SP = RP(1446);
+           var Re = je(1418);
```

#### 1903. `bundles/bloxd.io/main.js` (Changed code · before: `L28322-L28327` → after: `L28322-L28327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28322-L28327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L28322-L28327) · [Before (L28322-L28327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L28322-L28327)

```diff
-           var wP = RP(1453),
-             IP = RP(1486),
-             gP = RP(766),
-             jP = RP(445),
-             vP = RP(457),
-             yP = RP(1500);
+           var re = je(1426),
+             oe = je(1474),
+             Ke = je(735),
+             ie = je(439),
+             Ae = je(450),
+             we = je(1486);
```

#### 1904. `bundles/bloxd.io/main.js` (Changed code · before: `L28331` → after: `L28331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L28331) · [Before (L28331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L28331)

```diff
-               translationsUrl: `${wP.clientSideServerUrls.staticUrl}/translations/ar.json`
+               translationsUrl: `${re.clientSideServerUrls.staticUrl}/translations/ar.json`
```

#### 1905. `bundles/bloxd.io/main.js` (Changed code · before: `L28335` → after: `L28335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L28335) · [Before (L28335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L28335)

```diff
-               translationsUrl: `${wP.clientSideServerUrls.staticUrl}/translations/de.json`
+               translationsUrl: `${re.clientSideServerUrls.staticUrl}/translations/de.json`
```

#### 1906. `bundles/bloxd.io/main.js` (Changed code · before: `L28346` → after: `L28346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L28346) · [Before (L28346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L28346)

```diff
-               translationsUrl: `${wP.clientSideServerUrls.staticUrl}/translations/es.json`
+               translationsUrl: `${re.clientSideServerUrls.staticUrl}/translations/es.json`
```

#### 1907. `bundles/bloxd.io/main.js` (Changed code · before: `L28350` → after: `L28350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L28350) · [Before (L28350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L28350)

```diff
-               translationsUrl: `${wP.clientSideServerUrls.staticUrl}/translations/fr.json`
+               translationsUrl: `${re.clientSideServerUrls.staticUrl}/translations/fr.json`
```

#### 1908. `bundles/bloxd.io/main.js` (Changed code · before: `L28354` → after: `L28354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L28354) · [Before (L28354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L28354)

```diff
-               translationsUrl: `${wP.clientSideServerUrls.staticUrl}/translations/hi.json`
+               translationsUrl: `${re.clientSideServerUrls.staticUrl}/translations/hi.json`
```

#### 1909. `bundles/bloxd.io/main.js` (Changed code · before: `L28358` → after: `L28358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L28358) · [Before (L28358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L28358)

```diff
-               translationsUrl: `${wP.clientSideServerUrls.staticUrl}/translations/id.json`
+               translationsUrl: `${re.clientSideServerUrls.staticUrl}/translations/id.json`
```

#### 1910. `bundles/bloxd.io/main.js` (Changed code · before: `L28362` → after: `L28362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L28362) · [Before (L28362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L28362)

```diff
-               translationsUrl: `${wP.clientSideServerUrls.staticUrl}/translations/it.json`
+               translationsUrl: `${re.clientSideServerUrls.staticUrl}/translations/it.json`
```

#### 1911. `bundles/bloxd.io/main.js` (Changed code · before: `L28366` → after: `L28366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L28366) · [Before (L28366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L28366)

```diff
-               translationsUrl: `${wP.clientSideServerUrls.staticUrl}/translations/ja.json`
+               translationsUrl: `${re.clientSideServerUrls.staticUrl}/translations/ja.json`
```

#### 1912. `bundles/bloxd.io/main.js` (Changed code · before: `L28370` → after: `L28370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L28370) · [Before (L28370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L28370)

```diff
-               translationsUrl: `${wP.clientSideServerUrls.staticUrl}/translations/nl.json`
+               translationsUrl: `${re.clientSideServerUrls.staticUrl}/translations/nl.json`
```

#### 1913. `bundles/bloxd.io/main.js` (Changed code · before: `L28374` → after: `L28374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L28374) · [Before (L28374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L28374)

```diff
-               translationsUrl: `${wP.clientSideServerUrls.staticUrl}/translations/pt.json`
+               translationsUrl: `${re.clientSideServerUrls.staticUrl}/translations/pt.json`
```

#### 1914. `bundles/bloxd.io/main.js` (Changed code · before: `L28378` → after: `L28378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L28378) · [Before (L28378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L28378)

```diff
-               translationsUrl: `${wP.clientSideServerUrls.staticUrl}/translations/pt-br.json`
+               translationsUrl: `${re.clientSideServerUrls.staticUrl}/translations/pt-br.json`
```

#### 1915. `bundles/bloxd.io/main.js` (Changed code · before: `L28382` → after: `L28382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L28382) · [Before (L28382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L28382)

```diff
-               translationsUrl: `${wP.clientSideServerUrls.staticUrl}/translations/ru.json`
+               translationsUrl: `${re.clientSideServerUrls.staticUrl}/translations/ru.json`
```

#### 1916. `bundles/bloxd.io/main.js` (Changed code · before: `L28386` → after: `L28386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L28386) · [Before (L28386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L28386)

```diff
-               translationsUrl: `${wP.clientSideServerUrls.staticUrl}/translations/ta.json`
+               translationsUrl: `${re.clientSideServerUrls.staticUrl}/translations/ta.json`
```

#### 1917. `bundles/bloxd.io/main.js` (Changed code · before: `L28390` → after: `L28390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L28390) · [Before (L28390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L28390)

```diff
-               translationsUrl: `${wP.clientSideServerUrls.staticUrl}/translations/tr.json`
+               translationsUrl: `${re.clientSideServerUrls.staticUrl}/translations/tr.json`
```

#### 1918. `bundles/bloxd.io/main.js` (Changed code · before: `L28394` → after: `L28394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L28394) · [Before (L28394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L28394)

```diff
-               translationsUrl: `${wP.clientSideServerUrls.staticUrl}/translations/vi.json`
+               translationsUrl: `${re.clientSideServerUrls.staticUrl}/translations/vi.json`
```

#### 1919. `bundles/bloxd.io/main.js` (Changed code · before: `L28398` → after: `L28398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L28398) · [Before (L28398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L28398)

```diff
-               translationsUrl: `${wP.clientSideServerUrls.staticUrl}/translations/zh-Hans.json`
+               translationsUrl: `${re.clientSideServerUrls.staticUrl}/translations/zh-Hans.json`
```

#### 1920. `bundles/bloxd.io/main.js` (Changed code · before: `L28402` → after: `L28402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L28402) · [Before (L28402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L28402)

```diff
-               translationsUrl: `${wP.clientSideServerUrls.staticUrl}/translations/zh-Hant.json`
+               translationsUrl: `${re.clientSideServerUrls.staticUrl}/translations/zh-Hant.json`
```

#### 1921. `bundles/bloxd.io/main.js` (Changed code · before: `L28406` → after: `L28406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L28406) · [Before (L28406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L28406)

```diff
-               translationsUrl: `${wP.clientSideServerUrls.staticUrl}/translations/pl.json`
+               translationsUrl: `${re.clientSideServerUrls.staticUrl}/translations/pl.json`
```

#### 1922. `bundles/bloxd.io/main.js` (Changed code · before: `L28410` → after: `L28410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L28410) · [Before (L28410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L28410)

```diff
-               translationsUrl: `${wP.clientSideServerUrls.staticUrl}/translations/uk.json`
+               translationsUrl: `${re.clientSideServerUrls.staticUrl}/translations/uk.json`
```

#### 1923. `bundles/bloxd.io/main.js` (Changed code · before: `L28433` → after: `L28433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L28433) · [Before (L28433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L28433)

```diff
-             return HP(PP, JP) ? PP : IP.d.ENGLISH
+             return pe(ee, Qe) ? ee : oe.d.ENGLISH
```

#### 1924. `bundles/bloxd.io/main.js` (Changed code · before: `L28457-L28458` → after: `L28457-L28458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28457-L28458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L28457-L28458) · [Before (L28457-L28458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L28457-L28458)

```diff
-             const RP = PP.map((PP => "string" === typeof PP ? PP : `[[${PP.icon}]]`)).join("");
-             return JP ? RP : (0, jP.Fb)(RP)
+             const je = ee.map((ee => "string" === typeof ee ? ee : `[[${ee.icon}]]`)).join("");
+             return Qe ? je : (0, ie.yb)(je)
```

#### 1925. `bundles/bloxd.io/main.js` (Changed code · before: `L28493` → after: `L28493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L28493) · [Before (L28493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L28493)

```diff
-             if (!SP) return console.error(`Missing translation key: ${JP}`), [JP];
+             if (!Re) return console.error(`Missing translation key: ${Qe}`), [Qe];
```

#### 1926. `bundles/bloxd.io/main.js` (Changed code · before: `L28498` → after: `L28498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L28498) · [Before (L28498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L28498)

```diff
-             return (0, jP.nc)(sP).map((PP => "string" === typeof PP ? (PP => {
+             return (0, ie.ec)(ae).map((ee => "string" === typeof ee ? (ee => {
```

#### 1927. `bundles/bloxd.io/main.js` (Changed code · before: `L28503` → after: `L28503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L28503) · [Before (L28503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L28503)

```diff
-                   SP = String(null !== (sP = null === RP || void 0 === RP ? void 0 : RP[PP]) && void 0 !== sP ? sP : ""),
+                   Re = String(null !== (ae = null === je || void 0 === je ? void 0 : je[ee]) && void 0 !== ae ? ae : ""),
```

#### 1928. `bundles/bloxd.io/main.js` (Changed code · before: `L28505` → after: `L28505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L28505) · [Before (L28505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L28505)

```diff
-                 let IP, jP = null === GP ? SP : gP(GP[1]);
+                 let oe, ie = null === ne ? Re : Ke(ne[1]);
```

#### 1929. `bundles/bloxd.io/main.js` (Changed code · before: `L28511` → after: `L28511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L28511) · [Before (L28511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L28511)

```diff
-                   jP = jP.replace(`$t(${PP})`, JP)
+                   ie = ie.replace(`$t(${ee})`, Qe)
```

#### 1930. `bundles/bloxd.io/main.js` (Changed code · before: `L28513` → after: `L28513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L28513) · [Before (L28513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L28513)

```diff
-                 AP = AP.replace(`{{${PP}}}`, jP)
+                 le = le.replace(`{{${ee}}}`, ie)
```

#### 1931. `bundles/bloxd.io/main.js` (Changed code · before: `L28521` → after: `L28521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L28521) · [Before (L28521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L28521)

```diff
-             return (0, gP.J)(PP.translations) && (0, gP.J)(PP.translationFetchInFlightPromise) ? (PP.translationFetchInFlightPromise = fetch(PP.translationsUrl).then((async JP => JP.ok ? JP.json() : (console.error(`Error fetching translations from ${PP.translationsUrl}`), {}))).c … [truncated]
+             return (0, Ke.F)(ee.translations) && (0, Ke.F)(ee.translationFetchInFlightPromise) ? (ee.translationFetchInFlightPromise = fetch(ee.translationsUrl).then((async Qe => Qe.ok ? Qe.json() : (console.error(`Error fetching translations from ${ee.translationsUrl}`), {}))).c … [truncated]
```

#### 1932. `bundles/bloxd.io/main.js` (Changed code · before: `L28523` → after: `L28523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L28523) · [Before (L28523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L28523)

```diff
-             })), PP.translationFetchInFlightPromise) : null !== (JP = PP.translationFetchInFlightPromise) && void 0 !== JP ? JP : Promise.resolve()
+             })), ee.translationFetchInFlightPromise) : null !== (Qe = ee.translationFetchInFlightPromise) && void 0 !== Qe ? Qe : Promise.resolve()
```

#### 1933. `bundles/bloxd.io/main.js` (Changed code · before: `L28538-L28539` → after: `L28538-L28539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28538-L28539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L28538-L28539) · [Before (L28538-L28539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L28538-L28539)

```diff
-             const PP = IP.g.get().getCurrentLanguageCode();
-             return OP(zP[PP].translations ? PP : IP.d.ENGLISH)
+             const ee = oe.h.get().getCurrentLanguageCode();
+             return Le(fe[ee].translations ? ee : oe.d.ENGLISH)
```

#### 1934. `bundles/bloxd.io/main.js` (Changed code · before: `L28553` → after: `L28553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L28553) · [Before (L28553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L28553)

```diff
-               IP.g.get().getCurrentLanguageCode() === PP && NP(PP)
+               oe.h.get().getCurrentLanguageCode() === ee && Je(ee)
```

#### 1935. `bundles/bloxd.io/main.js` (Changed code · before: `L28559` → after: `L28559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L28559) · [Before (L28559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L28559)

```diff
-             (0, AP.useEffect)((() => (null === rP && (rP = oP().code, (0, IP.h)(cP), cP(IP.g.get().getCurrentLanguageCode())), XP.add(JP), JP(oP()), () => {
+             (0, le.useEffect)((() => (null === Te && (Te = qe().code, (0, oe.j)(We), We(oe.h.get().getCurrentLanguageCode())), Ue.add(Qe), Qe(qe()), () => {
```

#### 1936. `bundles/bloxd.io/main.js` (Changed code · before: `L28568` → after: `L28568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L28568) · [Before (L28568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L28568)

```diff
-         }, , , , PP => {
+         }, , , , , , ee => {
```

#### 1937. `bundles/bloxd.io/main.js` (Changed code · before: `L28570` → after: `L28570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L28570) · [Before (L28570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L28570)

```diff
-         }, , , , , , , (PP, JP, RP) => {
+         }, , , , , , , , (ee, Qe, je) => {
```

#### 1938. `bundles/bloxd.io/main.js` (Changed code · before: `L28574-L28577` → after: `L28574-L28575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28574-L28575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L28574-L28575) · [Before (L28574-L28577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L28574-L28577)

```diff
-           var AP = RP(1481),
-             fP = RP(416),
-             sP = RP(864),
-             SP = RP(1477),
+           var le = je(1465),
+             Me = je(409),
```

#### 1939. `bundles/bloxd.io/main.js` (Changed code · before: `L28579-L28582` → after: `L28577-L28582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28577-L28582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L28577-L28582) · [Before (L28579-L28582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L28579-L28582)

```diff
-             lP = RP(1462),
-             wP = RP(433),
-             IP = RP(36),
-             gP = RP(1471);
+             Re = je(1450),
+             ne = je(799),
+             Ye = je(1432),
+             re = je(430),
+             oe = je(42),
+             Ke = je(1441);
```

#### 1940. `bundles/bloxd.io/main.js` (Changed code · before: `L28589` → after: `L28589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L28589) · [Before (L28589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L28589)

```diff
-               "number" === typeof AP && Number.isInteger(AP) && AP >= 1 && AP <= PP ? this.index = AP : (null !== AP && console.warn(`Stored static server ${String(AP)} is not one of 1-${PP}; picking again`), this.index = 1 + Math.floor(RP() * PP), JP.setItem(jP, this.index))
+               "number" === typeof le && Number.isInteger(le) && le >= 1 && le <= ee ? this.index = le : (null !== le && console.warn(`Stored static server ${String(le)} is not one of 1-${ee}; picking again`), this.index = 1 + Math.floor(je() * ee), Qe.setItem(ie, this.index))
```

#### 1941. `bundles/bloxd.io/main.js` (Changed code · before: `L28600` → after: `L28600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L28600) · [Before (L28600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L28600)

```diff
-               null !== AP ? console.warn(`Static server ${this.index} failed its check twice (${AP}); static server ${RP} from the next page load`) : this.storage.setItem(jP, this.index)
+               null !== le ? console.warn(`Static server ${this.index} failed its check twice (${le}); static server ${je} from the next page load`) : this.storage.setItem(ie, this.index)
```

#### 1942. `bundles/bloxd.io/main.js` (Changed code · before: `L28604` → after: `L28604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L28604) · [Before (L28604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L28604)

```diff
-             const JP = await (0, gP.o)(`${PP}/version`, {
+             const Qe = await (0, Ke.r)(`${ee}/version`, {
```

#### 1943. `bundles/bloxd.io/main.js` (Changed code · before: `L28607` → after: `L28607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L28607) · [Before (L28607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L28607)

```diff
-             return null === JP ? "no answer" : JP >= 200 && JP < 300 ? null : `HTTP ${JP}`
+             return null === Qe ? "no answer" : Qe >= 200 && Qe < 300 ? null : `HTTP ${Qe}`
```

#### 1944. `bundles/bloxd.io/main.js` (Changed code · before: `L28609` → after: `L28609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L28609) · [Before (L28609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L28609)

```diff
-           var zP = RP(924);
+           var fe = je(893);
```

#### 1945. `bundles/bloxd.io/main.js` (Changed code · before: `L28612` → after: `L28612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L28612) · [Before (L28612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L28612)

```diff
-               this.indexUrl = lP.d.urls.index, this.staticUrl = (() => {
+               this.indexUrl = Ye.c.urls.index, this.staticUrl = (() => {
```

#### 1946. `bundles/bloxd.io/main.js` (Changed code · before: `L28614` → after: `L28614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L28614) · [Before (L28614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L28614)

```diff
-                 const PP = new vP((0, fP.f)() ? 1 : 8, IP.h);
+                 const ee = new Ae((0, Me.g)() ? 1 : 8, oe.i);
```

#### 1947. `bundles/bloxd.io/main.js` (Changed code · before: `L28616-L28617` → after: `L28616-L28617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28616-L28617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L28616-L28617) · [Before (L28616-L28617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L28616-L28617)

```diff
-                 let JP = `https://static${PP.index}.bloxd.io`;
-                 return (0, GP.isThroughDiscordProxy)() ? JP = `https://${lP.d.discordDomain}/bloxd-static/${PP.index}` : (0, fP.f)() && (JP = `https://static${PP.index}.preprod.bloxd.io`), (0, zP.d)((() => {
+                 let Qe = `https://static${ee.index}.bloxd.io`;
+                 return (0, ne.isThroughDiscordProxy)() ? Qe = `https://${Ye.c.discordDomain}/bloxd-static/${ee.index}` : (0, Me.g)() && (Qe = `https://static${ee.index}.preprod.bloxd.io`), (0, fe.b)((() => {
```

#### 1948. `bundles/bloxd.io/main.js` (Changed code · before: `L28620` → after: `L28620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L28620) · [Before (L28620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L28620)

```diff
-               })(), this.s3Url = lP.d.urls.s3, this.texturePackUrl = (0, GP.isThroughDiscordProxy)() ? `https://${lP.d.discordDomain}/texture-pack` : "https://raw.githubusercontent.com/Bloxdy/texturePacks/main/_json", this.wsUrlPrefix = (0, fP.k)() ? "ws://" : "wss://"
+               })(), this.s3Url = Ye.c.urls.s3, this.texturePackUrl = (0, ne.isThroughDiscordProxy)() ? `https://${Ye.c.discordDomain}/texture-pack` : "https://raw.githubusercontent.com/Bloxdy/texturePacks/main/_json", this.wsUrlPrefix = (0, Me.k)() ? "ws://" : "wss://"
```

#### 1949. `bundles/bloxd.io/main.js` (Changed code · before: `L28623` → after: `L28623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L28623) · [Before (L28623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L28623)

```diff
-               return (0, GP.isThroughDiscordProxy)() ? `https://${lP.d.discordDomain}/social/${PP}` : (0, SP.H)(PP)
+               return (0, ne.isThroughDiscordProxy)() ? `https://${Ye.c.discordDomain}/social/${ee}` : (0, Re.L)(ee)
```

#### 1950. `bundles/bloxd.io/main.js` (Changed code · before: `L28630` → after: `L28630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L28630) · [Before (L28630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L28630)

```diff
-                   const JP = (0, wP.hb)(PP);
+                   const Qe = (0, re.bb)(ee);
```

#### 1951. `bundles/bloxd.io/main.js` (Changed code · before: `L28636` → after: `L28636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L28636) · [Before (L28636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L28636)

```diff
-                   return `game/${AP}/${RP}`
+                   return `game/${le}/${je}`
```

#### 1952. `bundles/bloxd.io/main.js` (Changed code · before: `L28638-L28641` → after: `L28638-L28641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28638-L28641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L28638-L28641) · [Before (L28638-L28641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L28638-L28641)

```diff
-                 if (null === RP) return console.error("Invalid gameServerUrl for Discord client:", PP), AP.e.error("Badly formatted IP. Please report this error on Discord.");
-                 JP = `wss://${lP.d.discordDomain}/${RP}`
-               } else JP = `${pP.wsUrlPrefix}${(0,sP.n)(PP)}`;
-               return AP.e.value(JP)
+                 if (null === je) return console.error("Invalid gameServerUrl for Discord client:", ee), le.c.error("Badly formatted IP. Please report this error on Discord.");
+                 Qe = `wss://${Ye.c.discordDomain}/${je}`
+               } else Qe = `${Ne.wsUrlPrefix}${(0,ae.k)(ee)}`;
+               return le.c.value(Qe)
```

#### 1953. `bundles/bloxd.io/main.js` (Changed code · before: `L28647` → after: `L28647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L28647) · [Before (L28647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L28647)

```diff
-         }, , , , , , , , , (PP, JP, RP) => {
+         }, , , , , , (ee, Qe, je) => {
```

#### 1954. `bundles/bloxd.io/main.js` (Changed code · before: `L28649` → after: `L28649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L28649) · [Before (L28649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L28649)

```diff
-             d: () => IP
+             c: () => oe
```

#### 1955. `bundles/bloxd.io/main.js` (Changed code · before: `L28651-L28655` → after: `L28651-L28655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28651-L28655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L28651-L28655) · [Before (L28651-L28655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L28651-L28655)

```diff
-           var AP = RP(445),
-             fP = RP(898),
-             sP = RP(411),
-             SP = RP(864),
-             GP = RP(416);
+           var le = je(439),
+             Me = je(862),
+             ae = je(402),
+             Re = je(832),
+             ne = je(409);
```

#### 1956. `bundles/bloxd.io/main.js` (Changed code · before: `L28657` → after: `L28657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L28657) · [Before (L28657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L28657)

```diff
-           var wP = RP(832);
+           var re = je(799);
```

#### 1957. `bundles/bloxd.io/main.js` (Changed code · before: `L28660` → after: `L28660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L28660) · [Before (L28660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L28660)

```diff
-               this.Wg = PP, this.clientEnvironment = void 0, this.discordClientID = void 0, this.discordEmojiId = void 0, this.discordDomain = void 0, this.urls = void 0, this.discordRoutePrefix = ".proxy", this.clientEnvironment = this.getClientEnvironment(), this.discordClientI … [truncated]
+               this.TK = ee, this.clientEnvironment = void 0, this.discordClientID = void 0, this.discordEmojiId = void 0, this.discordDomain = void 0, this.urls = void 0, this.discordRoutePrefix = ".proxy", this.clientEnvironment = this.getClientEnvironment(), this.discordClientI … [truncated]
```

#### 1958. `bundles/bloxd.io/main.js` (Changed code · before: `L28669` → after: `L28669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L28669) · [Before (L28669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L28669)

```diff
-               return lP ? AP.c.LOCAL : this.Wg.isPreprod ? AP.c.PREPROD : AP.c.PRODUCTION
+               return Ye ? le.d.LOCAL : this.TK.isPreprod ? le.d.PREPROD : le.d.PRODUCTION
```

#### 1959. `bundles/bloxd.io/main.js` (Changed code · before: `L28673` → after: `L28673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L28673) · [Before (L28673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L28673)

```diff
-               return null !== (PP = this.Wg.client) && void 0 !== PP && PP.throughDiscordProxy ? `https://${this.discordDomain}/index` : GP.d ? "https://bloxd.io" : (0, GP.k)() ? `http://${(0,SP.j)()}:${GP.i.indexServerPort}` : this.Wg.urls.productionIndexUrl()
+               return null !== (ee = this.TK.client) && void 0 !== ee && ee.throughDiscordProxy ? `https://${this.discordDomain}/index` : ne.d ? "https://bloxd.io" : (0, ne.k)() ? `http://${(0,Re.h)()}:${ne.h.indexServerPort}` : this.TK.urls.productionIndexUrl()
```

#### 1960. `bundles/bloxd.io/main.js` (Changed code · before: `L28677` → after: `L28677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L28677) · [Before (L28677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L28677)

```diff
-               return null !== (JP = this.Wg.client) && void 0 !== JP && JP.throughDiscordProxy ? `https://${this.discordDomain}/s3` : lP && sP.b.useLocalDatabase ? `${PP}/local-s3/bloxdhop` : "https://cdn.bloxd.io"
+               return null !== (Qe = this.TK.client) && void 0 !== Qe && Qe.throughDiscordProxy ? `https://${this.discordDomain}/s3` : Ye && ae.d.useLocalDatabase ? `${ee}/local-s3/bloxdhop` : "https://cdn.bloxd.io"
```

#### 1961. `bundles/bloxd.io/main.js` (Changed code · before: `L28693-L28694` → after: `L28693-L28694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28693-L28694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L28693-L28694) · [Before (L28693-L28694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L28693-L28694)

```diff
-                   console.warn(`The ${PP} environment variable is improperly formatted in production mode. Any Discord integrations will break as a consequence.`)
-                 } else console.warn(`The ${PP} environment variable is missing in production mode. Any Discord integrations will break as a consequence.`);
+                   console.warn(`The ${ee} environment variable is improperly formatted in production mode. Any Discord integrations will break as a consequence.`)
+                 } else console.warn(`The ${ee} environment variable is missing in production mode. Any Discord integrations will break as a consequence.`);
```

#### 1962. `bundles/bloxd.io/main.js` (Changed code · before: `L28697` → after: `L28697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L28697) · [Before (L28697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L28697)

```diff
-               return this.Wg.isPreprod ? fP.d.discordPreprodId : fP.d.discordProductionId
+               return this.TK.isPreprod ? Me.h.discordPreprodId : Me.h.discordProductionId
```

#### 1963. `bundles/bloxd.io/main.js` (Changed code · before: `L28703` → after: `L28703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L28703) · [Before (L28703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L28703)

```diff
-             isPreprod: (0, GP.f)(),
+             isPreprod: (0, ne.g)(),
```

#### 1964. `bundles/bloxd.io/main.js` (Changed code · before: `L28714` → after: `L28715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L28715) · [Before (L28714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L28714)

```diff
-             f: () => sP,
+             g: () => ae,
```

#### 1965. `bundles/bloxd.io/main.js` (Changed code · before: `L28717-L28721` → after: `L28718-L28721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28718-L28721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L28718-L28721) · [Before (L28717-L28721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L28717-L28721)

```diff
-             m: () => lP,
-             o: () => gP,
-             q: () => jP,
-             u: () => SP,
-             y: () => GP
+             p: () => Ye,
+             r: () => Ke,
+             v: () => ie,
+             w: () => Re
```

#### 1966. `bundles/bloxd.io/main.js` (Changed code · before: `L28731` → after: `L28731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L28731) · [Before (L28731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L28731)

```diff
-             const RP = null !== (JP = null === PP || void 0 === PP ? void 0 : PP.reason) && void 0 !== JP ? JP : PP && AP.get(PP);
+             const je = null !== (Qe = null === ee || void 0 === ee ? void 0 : ee.reason) && void 0 !== Qe ? Qe : ee && le.get(ee);
```

#### 1967. `bundles/bloxd.io/main.js` (Changed code · before: `L28822` → after: `L28822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L28822) · [Before (L28822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L28822)

```diff
-         }, , , , , , (PP, JP, RP) => {
+         }, , , , , , , , , (ee, Qe, je) => {
```

#### 1968. `bundles/bloxd.io/main.js` (Changed code · before: `L28824` → after: `L28824-L28825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28824-L28825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L28824-L28825) · [Before (L28824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L28824)

```diff
-             e: () => ZP,
+             c: () => ce,
+             d: () => Ge,
```

#### 1969. `bundles/bloxd.io/main.js` (Changed code · before: `L28826-L28831` → after: `L28827-L28830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28827-L28830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L28827-L28830) · [Before (L28826-L28831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L28826-L28831)

```diff
-             g: () => FP,
-             i: () => yP,
-             l: () => zP,
-             m: () => xP,
-             q: () => oP,
-             r: () => nP,
+             j: () => we,
+             n: () => fe,
+             o: () => Pe,
+             s: () => qe,
```

#### 1970. `bundles/bloxd.io/main.js` (Changed code · before: `L28833-L28836` → after: `L28832-L28835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28832-L28835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L28832-L28835) · [Before (L28833-L28836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L28833-L28836)

```diff
-             x: () => mP,
-             B: () => YP,
-             E: () => WP,
-             H: () => TP,
+             z: () => Je,
+             D: () => ze,
+             F: () => ge,
+             I: () => Be,
```

#### 1971. `bundles/bloxd.io/main.js` (Changed code · before: `L28838` → after: `L28837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L28837) · [Before (L28838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L28838)

```diff
-             P: () => OP,
+             N: () => Fe,
```

#### 1972. `bundles/bloxd.io/main.js` (Changed code · before: `L28840-L28841` → after: `L28839-L28841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28839-L28841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L28839-L28841) · [Before (L28840-L28841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L28840-L28841)

```diff
-             T: () => rP,
-             U: () => cP
+             U: () => te,
+             W: () => Te,
+             X: () => We
```

#### 1973. `bundles/bloxd.io/main.js` (Changed code · before: `L28843-L28845` → after: `L28843-L28845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28843-L28845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L28843-L28845) · [Before (L28843-L28845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L28843-L28845)

```diff
-           var AP = RP(1479),
-             fP = RP(416),
-             sP = RP(766);
+           var le = je(1457),
+             Me = je(409),
+             ae = je(735);
```

#### 1974. `bundles/bloxd.io/main.js` (Changed code · before: `L28863` → after: `L28863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L28863) · [Before (L28863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L28863)

```diff
-               return void 0 === JP ? PP : `[${PP}${JP}]`
+               return void 0 === Qe ? ee : `[${ee}${Qe}]`
```

#### 1975. `bundles/bloxd.io/main.js` (Changed code · before: `L28867` → after: `L28867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L28867) · [Before (L28867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L28867)

```diff
-             IP = new RegExp(`^[0-9A-Z]?(?:${lP(["anal","ass","bum","butt","cok","coon","cox","crap","cum","fak","hoar","hore","jap","kum","lust","mong","muff","nob","poon","scat","sob","spac","spic","tit"])})$`);
+             oe = new RegExp(`^[0-9A-Z]?(?:${Ye(["anal","ass","bum","butt","cok","coon","cox","crap","cum","fak","hoar","hore","jap","kum","lust","mong","muff","nob","poon","scat","sob","spac","spic","tit"])})$`);
```

#### 1976. `bundles/bloxd.io/main.js` (Changed code · before: `L28872-L28873` → after: `L28872-L28873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28872-L28873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L28872-L28873) · [Before (L28872-L28873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L28872-L28873)

```diff
-           var jP = RP(864),
-             vP = RP(741);
+           var ie = je(832),
+             Ae = je(693);
```

#### 1977. `bundles/bloxd.io/main.js` (Changed code · before: `L28877` → after: `L28877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L28877) · [Before (L28877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L28877)

```diff
-             return !(0, sP.J)(PP) && Date.now() - PP < yP
+             return !(0, ae.F)(ee) && Date.now() - ee < we
```

#### 1978. `bundles/bloxd.io/main.js` (Changed code · before: `L28879` → after: `L28879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L28879) · [Before (L28879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L28879)

```diff
-           const pP = Object.values(fP.i.socialServerPorts);
+           const Ne = Object.values(Me.h.socialServerPorts);
```

#### 1979. `bundles/bloxd.io/main.js` (Changed code · before: `L28886` → after: `L28886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L28886) · [Before (L28886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L28886)

```diff
-             return (0, vP.b)(PP) ? HP : LP
+             return (0, Ae.c)(ee) ? pe : me
```

#### 1980. `bundles/bloxd.io/main.js` (Changed code · before: `L28894` → after: `L28894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L28894) · [Before (L28894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L28894)

```diff
-             const JP = Object.keys(fP.i.socialServerPorts).map((PP => Number(PP)));
+             const Qe = Object.keys(Me.h.socialServerPorts).map((ee => Number(ee)));
```

#### 1981. `bundles/bloxd.io/main.js` (Changed code · before: `L28899` → after: `L28899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L28899) · [Before (L28899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L28899)

```diff
-             return (0, fP.k)() ? `http://${(0,jP.j)()}:${fP.i.socialServerPorts[PP]}` : (0, fP.f)() ? `https://social${PP}.preprod.bloxd.io` : `https://social${PP}.bloxd.io`
+             return (0, Me.k)() ? `http://${(0,ie.h)()}:${Me.h.socialServerPorts[ee]}` : (0, Me.g)() ? `https://social${ee}.preprod.bloxd.io` : `https://social${ee}.bloxd.io`
```

#### 1982. `bundles/bloxd.io/main.js` (Changed code · before: `L28903` → after: `L28903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L28903) · [Before (L28903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L28903)

```diff
-             return `social_updates_${PP}`
+             return `social_updates_${ee}`
```

#### 1983. `bundles/bloxd.io/main.js` (Changed code · before: `L28921` → after: `L28921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L28921) · [Before (L28921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L28921)

```diff
-             if ((0, sP.J)(PP)) return JP.push("Party Code is empty"), JP;
+             if ((0, ae.F)(ee)) return Qe.push("Party Code is empty"), Qe;
```

#### 1984. `bundles/bloxd.io/main.js` (Changed code · before: `L28924` → after: `L28924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L28924) · [Before (L28924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L28924)

```diff
-             return Object.keys(fP.i.socialServerPorts).includes(String(RP)) || JP.push("First digit of Party Code must be valid Social Server index"), 0 === JP.length && gP(PP) && JP.push(NP), JP
+             return Object.keys(Me.h.socialServerPorts).includes(String(je)) || Qe.push("First digit of Party Code must be valid Social Server index"), 0 === Qe.length && Ke(ee) && Qe.push(Je), Qe
```

#### 1985. `bundles/bloxd.io/main.js` (Changed code · before: `L28929-L28930` → after: `L28929-L28930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28929-L28930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L28929-L28930) · [Before (L28929-L28930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L28929-L28930)

```diff
-             const RP = Object.keys(fP.i.socialServerPorts),
-               sP = (0, AP.b)(PP, 0, Object.keys(fP.i.socialServerPorts).length),
+             const je = Object.keys(Me.h.socialServerPorts),
+               ae = (0, le.b)(ee, 0, Object.keys(Me.h.socialServerPorts).length),
```

#### 1986. `bundles/bloxd.io/main.js` (Changed code · before: `L28935` → after: `L28935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L28935) · [Before (L28935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L28935)

```diff
-               const PP = `${SP}${((lP+AP)%GP).toString(36).toUpperCase()}`;
+               const ee = `${Re}${((Ye+le)%ne).toString(36).toUpperCase()}`;
```

#### 1987. `bundles/bloxd.io/main.js` (Changed code · before: `L28938` → after: `L28938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L28938) · [Before (L28938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L28938)

```diff
-             throw new Error(`Every Party Code with prefix ${SP} is profane`)
+             throw new Error(`Every Party Code with prefix ${Re} is profane`)
```

#### 1988. `bundles/bloxd.io/main.js` (Changed code · before: `L28940` → after: `L28940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L28940) · [Before (L28940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L28940)

```diff
-         }, , (PP, JP, RP) => {
+         }, , , , , , , (ee, Qe, je) => {
```

#### 1989. `bundles/bloxd.io/main.js` (Changed code · before: `L28952` → after: `L28952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L28952) · [Before (L28952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L28952)

```diff
-         }, , (PP, JP, RP) => {
+         }, , , , , , , , (ee, Qe, je) => {
```

#### 1990. `bundles/bloxd.io/main.js` (Changed code · before: `L28954` → after: `L28954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L28954) · [Before (L28954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L28954)

```diff
-             e: () => fP
+             c: () => Me
```

#### 1991. `bundles/bloxd.io/main.js` (Changed code · before: `L29027` → after: `L29027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L29027) · [Before (L29027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L29027)

```diff
-         }, , , , , (PP, JP, RP) => {
+         }, , , , , , , , , (ee, Qe, je) => {
```

#### 1992. `bundles/bloxd.io/main.js` (Changed code · before: `L29030-L29031` → after: `L29030-L29031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29030-L29031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L29030-L29031) · [Before (L29030-L29031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L29030-L29031)

```diff
-             g: () => jP,
-             h: () => vP
+             h: () => ie,
+             j: () => Ae
```

#### 1993. `bundles/bloxd.io/main.js` (Changed code · before: `L29033` → after: `L29033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L29033) · [Before (L29033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L29033)

```diff
-           var AP = RP(32),
+           var le = je(35),
```

#### 1994. `bundles/bloxd.io/main.js` (Changed code · before: `L29035-L29037` → after: `L29035-L29037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29035-L29037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L29035-L29037) · [Before (L29035-L29037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L29035-L29037)

```diff
-             sP = RP(36),
-             SP = RP(766),
-             GP = RP(1494);
+             ae = je(42),
+             Re = je(735),
+             ne = je(1480);
```

#### 1995. `bundles/bloxd.io/main.js` (Changed code · before: `L29049-L29050` → after: `L29049-L29050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29049-L29050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L29049-L29050) · [Before (L29049-L29050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L29049-L29050)

```diff
-                 RP = sP.h.getItem(IP);
-               if ((0, SP.J)(RP) || JP.push(RP), "undefined" !== typeof navigator) {
+                 je = ae.i.getItem(oe);
+               if ((0, Re.F)(je) || Qe.push(je), "undefined" !== typeof navigator) {
```

#### 1996. `bundles/bloxd.io/main.js` (Changed code · before: `L29056` → after: `L29056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L29056) · [Before (L29056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L29056)

```diff
-               const AP = null !== (PP = this.getBestLanguageCodeFromCandidates(JP)) && void 0 !== PP ? PP : lP.ENGLISH;
+               const le = null !== (ee = this.getBestLanguageCodeFromCandidates(Qe)) && void 0 !== ee ? ee : Ye.ENGLISH;
```

#### 1997. `bundles/bloxd.io/main.js` (Changed code · before: `L29064` → after: `L29064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L29064) · [Before (L29064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L29064)

```diff
-               null !== JP ? this.setCurrentLanguageCode(JP) : console.error(`Failed set language: could not infer language from "${PP}"`)
+               null !== Qe ? this.setCurrentLanguageCode(Qe) : console.error(`Failed set language: could not infer language from "${ee}"`)
```

#### 1998. `bundles/bloxd.io/main.js` (Changed code · before: `L29067` → after: `L29067`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L29067) · [Before (L29067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L29067)

```diff
-               PP !== this.currentLanguageCode && (this.currentLanguageCode = PP, sP.h.setItem(IP, PP), "undefined" !== typeof document && (document.documentElement.lang = PP), wP.emit("languageCodeUpdated", PP))
+               ee !== this.currentLanguageCode && (this.currentLanguageCode = ee, ae.i.setItem(oe, ee), "undefined" !== typeof document && (document.documentElement.lang = ee), re.emit("languageCodeUpdated", ee))
```

#### 1999. `bundles/bloxd.io/main.js` (Changed code · before: `L29094` → after: `L29094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L29094) · [Before (L29094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L29094)

```diff
-           const TP = [0, 1, 8, 255, "length", 2, "d", 190, 174, "undefined", void 0, 4, 21, 175, 63, 6, "fromCodePoint", 7, 12, "push", 91, 8191, 88, 13, 14, 146, 206, "j", 52, 99, 249, !1, !0, 39, 116, "a", 120, 187, "f", 243, 3, 5, 98, "b", "i", "g", "e", 33554432, 67108864];
+           const he = [1, 2, 0, "h", "c", "i", "g", 5, 78, 18, 8, 255, "length", 169, 3, 217, "e", "undefined", void 0, "d", "a", 63, 6, "fromCodePoint", 7, 12, "push", 138, 146, 91, 133, 8191, 88, 13, 14, 4, 60, 76, "b", 125, 165, 105, 100, 151, 9, 148, "f", 211, 236, 21, 24, 1e3 … [truncated]
```

#### 2000. `bundles/bloxd.io/main.js` (Changed code · before: `L29097` → after: `L29097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L29097) · [Before (L29097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L29097)

```diff
-             return typeof xP !== TP[9] && xP ? (new xP).decode(new LP(PP)) : typeof HP !== TP[9] && HP ? HP.from(PP).toString("utf-8") : DP(PP)
+             return typeof Pe !== he[17] && Pe ? (new Pe).decode(new me(ee)) : typeof pe !== he[17] && pe ? pe.from(ee).toString("utf-8") : Se(ee)
```

#### 2001. `bundles/bloxd.io/main.js` (Changed code · before: `L29101-L29102` → after: `L29101-L29102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29101-L29102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L29101-L29102) · [Before (L29101-L29102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L29101-L29102)

```diff
-           if (YP(yP = {}, zP = ["jjIrne=7yQ$L0GfxTWz&,iZBa+EB|fHp", "uw32!vT$&oa:5Grz`t8vquw3BRDAZiAjSE5N", '?Qq^(Z{l(!7I%k1p]QV|;i]AWFtf0)R/.gur`:cOqtmfW@`&"QF1h%.YpF3fO', "/(Ya6b$?R?GZ5kpo&Fq", ".GBABSYm+Xrot)3o6yW^:fU", "~+.L~veo,g+.O", "URztS?C3U!Oa%GtMfYuHudZ3U?,I.xRz0Y@A~ZU … [truncated]
-               YP(PP[TP[4]] = TP[0], PP[TP[7]] = [function() {
+           ge(we = {}, fe = ["|eNtogOOfu1k3s<D^X_]GgL#VTZV~KfkrA<?x8X3=#K`QF>/.uga7<#rQ", 'R5dDy=+;SMeV"3DibcF', "a</J[+_MbC_7PR3z", "yGl7GGT?Y[)G?X@lsF~/(c9pjn|e6XYtYrN79^}#W>y~c34Sv7DP(`Z3<o@", 'pT<?P;WOcY}/P:7d=Zki{&{K3Yf7$M_{n5?r[24pwT#Z]"cURZPZ', "7<QJU^%loMcc8M@dkYINW^4HJ>fA … [truncated]
+               ge(ee[he[12]] = he[2], ee[-he[15]] = [function() {
```

#### 2002. `bundles/bloxd.io/main.js` (Changed code · before: `L29110` → after: `L29110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L29110) · [Before (L29110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L29110)

```diff
-               }], PP[TP[1]] = TP[10], PP[TP[5]] = []);
+               }], ee[he[0]] = he[18], ee[-he[13]] = []);
```

#### 2003. `bundles/bloxd.io/main.js` (Changed code · before: `L29112` → after: `L29112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L29112) · [Before (L29112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L29112)

```diff
-                 YP(PP[TP[1]] = Object, PP[TP[5]][TP[19]]("".__proto__.constructor.name))
+                 ge(ee[he[0]] = Object, ee[-he[13]][he[26]]("".__proto__.constructor.name))
```

#### 2004. `bundles/bloxd.io/main.js` (Changed code · before: `L29114-L29117` → after: `L29114-L29117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29114-L29117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L29114-L29117) · [Before (L29114-L29117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L29114-L29117)

```diff
-               PP: for (PP[TP[6]] = TP[0]; PP[TP[6]] < PP[TP[7]][TP[4]]; PP[TP[6]]++) try {
-                 for (PP[TP[1]] = PP[TP[7]][PP[TP[6]]](), PP[-TP[8]] = TP[0]; PP[-TP[8]] < PP[TP[5]][TP[4]]; PP[-TP[8]]++)
-                   if (typeof PP[TP[1]][PP[TP[5]][PP[-TP[8]]]] === TP[9]) continue PP;
-                 return PP[TP[1]]
+               ee: for (ee[he[14]] = he[2]; ee[he[14]] < ee[-he[15]][he[12]]; ee[he[14]]++) try {
+                 for (ee[he[0]] = ee[-he[15]][ee[he[14]]](), ee[he[16]] = he[2]; ee[he[16]] < ee[-he[13]][he[12]]; ee[he[16]]++)
+                   if (typeof ee[he[0]][ee[-he[13]][ee[he[16]]]] === he[17]) continue ee;
+                 return ee[he[0]]
```

#### 2005. `bundles/bloxd.io/main.js` (Changed code · before: `L29119-L29120` → after: `L29119-L29120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29119-L29120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L29119-L29120) · [Before (L29119-L29120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L29119-L29120)

```diff
-               return PP[TP[1]] || this
-             }() || {}, xP = pP.TextDecoder, LP = pP.Uint8Array, HP = pP.Ig, ZP = pP.String || String, nP = pP.Array || Array, DP = function() {
+               return ee[he[0]] || this
+             }() || {}, Pe = Ne.TextDecoder, me = Ne.Uint8Array, pe = Ne.AK, ce = Ne.String || String, ve = Ne.Array || Array, Se = function() {
```

#### 2006. `bundles/bloxd.io/main.js` (Changed code · before: `L29122` → after: `L29122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L29122) · [Before (L29122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L29122)

```diff
-               return YP(PP = ZP[TP[16]] || ZP.fromCharCode, JP = []),
+               return ge(ee = ce[he[23]] || ce.fromCharCode, Qe = []),
```

#### 2007. `bundles/bloxd.io/main.js` (Changed code · before: `L29124` → after: `L29124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L29124) · [Before (L29124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L29124)

```diff
-                   for (YP(AP[TP[4]] = TP[1], AP[TP[1]] = TP[10], AP[TP[13]] = TP[10], AP[-TP[12]] = AP[TP[0]][TP[4]], JP[TP[4]] = TP[0]), AP[TP[11]] = TP[0]; AP[TP[11]] < AP[-TP[12]];) YP(AP[TP[13]] = AP[TP[0]][AP[TP[11]]++], AP[TP[13]] <= 127 ? AP[TP[1]] = AP[TP[13]] : AP[TP[13] … [truncated]
+                   for (ge(le[he[12]] = he[0], le[he[20]] = he[18], le[he[1]] = he[18], le[he[4]] = le[he[2]][he[12]], Qe[he[12]] = he[2]), le[he[19]] = he[2]; le[he[19]] < le[he[4]];) ge(le[he[1]] = le[he[2]][le[he[19]]++], le[he[1]] <= 127 ? le[he[20]] = le[he[1]] : le[he[1]] <= … [truncated]
```

#### 2008. `bundles/bloxd.io/main.js` (Changed code · before: `L29127` → after: `L29127-L29144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29127-L29144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L29127-L29144) · [Before (L29127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L29127)

```diff
-             }()), TP[32]) {
+             }()),
+             function(...ee) {
+               return ee[he[12]] = he[0], typeof we[ee[he[2]]] === he[17] ? we[ee[he[2]]] = function(...ee) {
+                 for (ge(ee[he[12]] = he[0], ee[he[0]] = 'whEFQIZHePWAC6vTVl#UY)~m3k]t/piD7@z8dx^{S(B*L=O$:&NGj?oaqnM>X"5`[u},<;gsRcrf_J1+bK042!y%|9.', ee[he[1]] = "" + (ee[he[2]] || ""), ee[he[4]] = ee[he[1]].length, ee[he[9]] = [], ee[he[7]] = he[2], ee[he[8]] = he[2], ee[he[6]] … [truncated]
+                   if (ee[he[5]] = ee[he[0]].indexOf(ee[he[1]][ee[he[3]]]), ee[he[5]] !== -he[0])
+                     if (ee[he[6]] < he[2]) ee[he[6]] = ee[he[5]];
+                     else {
+                       ge(ee[he[6]] += ee[he[5]] * he[29], ee[he[7]] |= ee[he[6]] << ee[he[8]], ee[he[8]] += (ee[he[6]] & he[31]) > he[32] ? he[33] : he[34]);
+                       do {
+                         ge(ee[he[9]].push(ee[he[7]] & he[11]), ee[he[7]] >>= he[10], ee[he[8]] -= he[10])
+                       } while (ee[he[8]] > he[24]);
+                       ee[he[6]] = -he[0]
+                     } return ee[he[6]] > -he[0] && ee[he[9]].push((ee[he[7]] | ee[he[6]] << ee[he[8]]) & he[11]), Ge(ee[he[9]])
+               }(fe[ee[he[2]]]) : we[ee[he[2]]]
+             }(102) + "S" in Fe && function(...ee) {
+               ee[he[12]] = he[2]
+ ... (2 more added lines; see GitHub link above)
```

#### 2009. `bundles/bloxd.io/main.js` (Changed code · before: `L29129-L29131` → after: `L29146-L29148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29146-L29148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L29146-L29148) · [Before (L29129-L29131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L29129-L29131)

```diff
-               for (YP(PP[TP[4]] = TP[1], PP[TP[35]] = '6~"?cuHDn5fV/{|0IU^d2A#rj!Y1%:@_K.p,MP(NO>x8k97ghJaQ*}+<ELwBiSe=y&bGRmvXF[lW$3T);z]C`4oqsZt', PP[-TP[33]] = "" + (PP[TP[0]] || ""), PP[-TP[34]] = PP[-TP[33]].length, PP[TP[11]] = [], PP[-TP[22]] = TP[0], PP[TP[38]] = TP[0], P … [truncated]
-                 if (PP[TP[36]] = PP[TP[35]].indexOf(PP[-TP[33]][PP[TP[2]]]), PP[TP[36]] !== -TP[1])
-                   if (PP[-TP[37]] < TP[0]) PP[-TP[37]] = PP[TP[36]];
+               for (ge(ee[he[12]] = he[0], ee[-he[39]] = '|1#)%63.][y?58,x(A*7mszHBlF>ZDKpwr:GS4!Pd@Eq<Xh&/fVvk`~g"OcULi_aI2bC9N$JY+=eMnR^{QT;0jtouW}', ee[he[38]] = "" + (ee[he[2]] || ""), ee[he[4]] = ee[he[38]].length, ee[he[35]] = [], ee[he[16]] = he[2], ee[-he[40]] = he[2], ee[ … [truncated]
+                 if (ee[he[5]] = ee[-he[39]].indexOf(ee[he[38]][ee[he[3]]]), ee[he[5]] !== -he[0])
+                   if (ee[he[6]] < he[2]) ee[he[6]] = ee[he[5]];
```

#### 2010. `bundles/bloxd.io/main.js` (Changed code · before: `L29133` → after: `L29150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L29150) · [Before (L29133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L29133)

```diff
-                     YP(PP[-TP[37]] += PP[TP[36]] * TP[20], PP[-TP[22]] |= PP[-TP[37]] << PP[TP[38]], PP[TP[38]] += (PP[-TP[37]] & TP[21]) > TP[22] ? TP[23] : TP[24]);
+                     ge(ee[he[6]] += ee[he[5]] * he[29], ee[he[16]] |= ee[he[6]] << ee[-he[40]], ee[-he[40]] += (ee[he[6]] & he[31]) > he[32] ? he[33] : he[34]);
```

#### 2011. `bundles/bloxd.io/main.js` (Changed code · before: `L29135-L29142` → after: `L29152-L29155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29152-L29155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L29152-L29155) · [Before (L29135-L29142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L29135-L29142)

```diff
-                       YP(PP[TP[11]].push(PP[-TP[22]] & TP[3]), PP[-TP[22]] >>= TP[2], PP[TP[38]] -= TP[2])
-                     } while (PP[TP[38]] > TP[17]);
-                     PP[-TP[37]] = -TP[1]
-                   } return PP[-TP[37]] > -TP[1] && PP[TP[11]].push((PP[-TP[22]] | PP[-TP[37]] << PP[TP[38]]) & TP[3]), hP(PP[TP[11]])
-             }
- 
-             function WP(...PP) {
-               return PP[TP[4]] = TP[1], typeof yP[PP[TP[0]]] === TP[9] ? yP[PP[TP[0]]] = iP(zP[PP[TP[0]]]) : yP[PP[TP[0]]]
+                       ge(ee[he[35]].push(ee[he[16]] & he[11]), ee[he[16]] >>= he[10], ee[-he[40]] -= he[10])
+                     } while (ee[-he[40]] > he[24]);
+                     ee[he[6]] = -he[0]
+                   } return ee[he[6]] > -he[0] && ee[he[35]].push((ee[he[16]] | ee[he[6]] << ee[-he[40]]) & he[11]), Ge(ee[he[35]])
```

#### 2012. `bundles/bloxd.io/main.js` (Changed code · before: `L29146-L29159` → after: `L29159-L29182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29159-L29182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L29159-L29182) · [Before (L29146-L29159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L29146-L29159)

```diff
-               YP(PP[TP[4]] = TP[0], PP[TP[14]] = function(JP, RP, AP) {
-                 return AP.length !== JP.length + RP.length ? TP[31] : PP[TP[39]](JP, RP, AP, TP[0], TP[0], TP[0], {})
-               }, PP[TP[39]] = function(...JP) {
-                 return YP(JP[TP[4]] = TP[17], JP[TP[35]] = TP[31]), JP[TP[41]] >= JP[TP[5]].length ? TP[32] : JP[TP[15]]["" + JP[TP[40]] + JP[TP[11]] + JP[TP[41]]] !== TP[10] ? JP[TP[15]]["" + JP[TP[40]] + JP[TP[11]] + JP[TP[41]]] : (JP[TP[5]][JP[TP[41]]] === JP[TP[0]][JP[TP[40]] … [truncated]
-               }, console.log(PP[TP[14]]))
-             }
-             WP(97) + "v" in aP && mP();
-             const OP = window[WP(TP[42])];
-             window[WP(TP[42])] = function() {
-               return function(...PP) {
-                 return PP[TP[4]] = TP[1], typeof yP[PP[TP[0]]] === TP[9] ? yP[PP[TP[0]]] = function(...PP) {
-                   for (YP(PP[TP[4]] = TP[1], PP[TP[1]] = 'BPI+)sEjJ$*=X^>Yc9za.t?oqguC3`QDyl}V,Sb5:MAh7N;FZ~O#T&6Wp(imR%|dHr<]"f@_vKGexn4U[k!20w81{L/', PP[TP[43]] = "" + (PP[TP[0]] || ""), PP[TP[40]] = PP[TP[43]].length, PP[TP[11]] = [], PP[TP[46]] = TP[0], PP[TP[38]] = TP[0], PP … [truncated]
-                     if (PP[TP[44]] = PP[TP[1]].indexOf(PP[TP[43]][PP[TP[8]]]), PP[TP[44]] !== -TP[1])
-                       if (PP[TP[45]] < TP[0]) PP[TP[45]] = PP[TP[44]];
+               return ee[he[12]] = he[0], typeof we[ee[he[2]]] === he[17] ? we[ee[he[2]]] = te(fe[ee[he[2]]]) : we[ee[he[2]]]
+             }
+             const ze = window[Be(he[41])];
+             window[Be(he[41])] = function() {
+               if (function(...ee) {
+                   return ee[he[12]] = he[0], typeof we[ee[he[2]]] === he[17] ? we[ee[he[2]]] = function(...ee) {
+                     for (ge(ee[he[12]] = he[0], ee[he[0]] = 'Mk:0uxE9nC1;+.]Wt_e@6l$`#)}zAq%4[rZs2X8=GvPip3HFg&?ymc~/TL^IQa!wVDKO>{7|"Y,5(oN*hB<fJbjdSRU', ee[he[38]] = "" + (ee[he[2]] || ""), ee[he[43]] = ee[he[38]].length, ee[he[35]] = [], ee[he[16]] = he[2], ee[he[46]] = he[2], … [truncated]
+                       if (ee[he[44]] = ee[he[0]].indexOf(ee[he[38]][ee[-he[42]]]), ee[he[44]] !== -he[0])
+                         if (ee[-he[45]] < he[2]) ee[-he[45]] = ee[he[44]];
+                         else {
+                           ge(ee[-he[45]] += ee[he[44]] * he[29], ee[he[16]] |= ee[-he[45]] << ee[he[46]], ee[he[46]] += (ee[-he[45]] & he[31]) > he[32] ? he[33] : he[34]);
+                           do {
+                             ge(ee[he[35]].push(ee[he[16]] & he[11]), ee[he[16]] >>= he[10], ee[he[46]] -= he[10])
+                           } while (ee[he[46]] > he[24]);
+                           ee[-he[45]] = -he[0]
+                         } return ee[-he[45]] > -he[0] && ee[he[35]].push((ee[he[16]] | ee[-he[45]] << ee[he[46]]) & he[11]), Ge(ee[he[35]])
+ ... (8 more added lines; see GitHub link above)
```

#### 2013. `bundles/bloxd.io/main.js` (Changed code · before: `L29161` → after: `L29184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L29184) · [Before (L29161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L29161)

```diff
-                         YP(PP[TP[45]] += PP[TP[44]] * TP[20], PP[TP[46]] |= PP[TP[45]] << PP[TP[38]], PP[TP[38]] += (PP[TP[45]] & TP[21]) > TP[22] ? TP[23] : TP[24]);
+                         ge(ee[he[57]] += ee[he[44]] * he[29], ee[he[58]] |= ee[he[57]] << ee[-he[59]], ee[-he[59]] += (ee[he[57]] & he[31]) > he[32] ? he[33] : he[34]);
```

#### 2014. `bundles/bloxd.io/main.js` (Changed code · before: `L29163-L29170` → after: `L29186-L29193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29186-L29193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L29186-L29193) · [Before (L29163-L29170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L29163-L29170)

```diff
-                           YP(PP[TP[11]].push(PP[TP[46]] & TP[3]), PP[TP[46]] >>= TP[2], PP[TP[38]] -= TP[2])
-                         } while (PP[TP[38]] > TP[17]);
-                         PP[TP[45]] = -TP[1]
-                       } return PP[TP[45]] > -TP[1] && PP[TP[11]].push((PP[TP[46]] | PP[TP[45]] << PP[TP[38]]) & TP[3]), hP(PP[TP[11]])
-                 }(zP[PP[TP[0]]]) : yP[PP[TP[0]]]
-               }(TP[29]) in aP && function() {
-                 function PP(...PP) {
-                   return PP[TP[4]] = TP[1], PP[TP[0]][TP[1]] * TP[48] + (PP[TP[0]][TP[0]] < TP[0] ? TP[47] | PP[TP[0]][TP[0]] : PP[TP[0]][TP[0]])
+                           ge(ee[he[35]].push(ee[he[58]] & he[11]), ee[he[58]] >>= he[10], ee[-he[59]] -= he[10])
+                         } while (ee[-he[59]] > he[24]);
+                         ee[he[57]] = -he[0]
+                       } return ee[he[57]] > -he[0] && ee[he[35]].push((ee[he[58]] | ee[he[57]] << ee[-he[59]]) & he[11]), Ge(ee[he[35]])
+                 }
+ 
+                 function Qe(Qe) {
+                   return typeof we[Qe] === he[17] ? we[Qe] = ee(fe[Qe]) : we[Qe]
```

#### 2015. `bundles/bloxd.io/main.js` (Changed code · before: `L29174-L29182` → after: `L29197-L29211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29197-L29211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L29197-L29211) · [Before (L29174-L29182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L29174-L29182)

```diff
-                   switch (PP[TP[4]] = TP[1], ((PP[TP[0]] & TP[47]) !== TP[0]) * TP[1] + (PP[TP[0]] < TP[0]) * TP[5]) {
-                     case TP[0]:
-                       return [PP[TP[0]] % TP[47], Math.trunc(PP[TP[0]] / TP[48])];
-                     case TP[1]:
-                       return [PP[TP[0]] % TP[47] - TP[47], Math.trunc(PP[TP[0]] / TP[48]) + TP[1]];
-                     case TP[5]:
-                       return [((PP[TP[0]] + TP[47]) % TP[47] + TP[47]) % TP[47], Math.round(PP[TP[0]] / TP[48])];
-                     case TP[40]:
-                       return [PP[TP[0]] % TP[47], Math.trunc(PP[TP[0]] / TP[48])]
+                   function Qe(...ee) {
+                     return ee[he[12]] = he[0], ee[he[2]][he[0]] * he[61] + (ee[he[2]][he[2]] < he[2] ? he[60] | ee[he[2]][he[2]] : ee[he[2]][he[2]])
+                   }
+ 
+                   function je(...ee) {
+                     switch (ee[he[12]] = he[0], ((ee[he[2]] & he[60]) !== he[2]) * he[0] + (ee[he[2]] < he[2]) * he[1]) {
+                       case he[2]:
+                         return [ee[he[2]] % he[60], Math.trunc(ee[he[2]] / he[61])];
+                       case he[0]:
+                         return [ee[he[2]] % he[60] - he[60], Math.trunc(ee[he[2]] / he[61]) + he[0]];
+                       case he[1]:
+                         return [((ee[he[2]] + he[60]) % he[60] + he[60]) % he[60], Math.round(ee[he[2]] / he[61])];
+                       case he[14]:
+                         return [ee[he[2]] % he[60], Math.trunc(ee[he[2]] / he[61])]
+                     }
```

#### 2016. `bundles/bloxd.io/main.js` (Changed code · before: `L29185-L29192` → after: `L29215-L29217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29215-L29217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L29215-L29217) · [Before (L29185-L29192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L29185-L29192)

```diff
-                 let RP = PP([TP[5], TP[11]]),
-                   AP = PP([TP[1], TP[5]]),
-                   fP = RP + AP,
-                   sP = fP - AP,
-                   SP = sP * TP[5],
-                   GP = SP / TP[5];
-                 YP(console.log(JP(fP)), console.log(JP(sP)), console.log(JP(SP)), console.log(JP(GP)))
-               }(), (0, sP.p)() && (0, GP.h)(), OP(...arguments)
+                 Qe(109) in Fe && je(), (0, ne.l)()
+               }
+               return ze(...arguments)
```

#### 2017. `bundles/bloxd.io/main.js` (Changed code · before: `L29199` → after: `L29224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L29224) · [Before (L29199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L29199)

```diff
-         }, , , , , , , , (PP, JP, RP) => {
+         }, , , , , , (ee, Qe, je) => {
```

#### 2018. `bundles/bloxd.io/main.js` (Changed code · before: `L29202-L29204` → after: `L29227-L29229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29227-L29229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L29227-L29229) · [Before (L29202-L29204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L29202-L29204)

```diff
-             d: () => sP,
-             f: () => AP,
-             h: () => fP
+             e: () => ae,
+             h: () => le,
+             l: () => Me
```

#### 2019. `bundles/bloxd.io/main.js` (Changed code · before: `L29207` → after: `L29232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L29232) · [Before (L29207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L29207)

```diff
-             const jP = [2, 0, 1, 88, 3, 250, 9, 7, 102, 6, 109, 8, 255, "length", "undefined", void 0, "c", 40, "b", "a", 63, "fromCodePoint", 12, "push", 82, 91, 108, "h", 86, "i", "g", "e", 211, 8191, 13, 14, "d", 68, 101, 4, 27, 11, "j", 10, 32, 5, 92, "v2", 89, 58, 194, 115,  … [truncated]
+             const ie = [2, 0, 1, 8, "c", "a", 113, "g", 78, "f", 56, 255, "length", "b", 3, "e", "undefined", "d", 63, 6, "fromCodePoint", 7, 12, "push", 132, 137, 90, 199, "i", 91, 8191, 88, 13, 14, 4, null, 158, "v2", 231, 9, 42, 5, 155, 84, 23, 146, !1, !0, void 0, 114, 193, 2 … [truncated]
```

#### 2020. `bundles/bloxd.io/main.js` (Changed code · before: `L29209-L29212` → after: `L29234-L29237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29234-L29237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L29234-L29237) · [Before (L29209-L29212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L29209-L29212)

```diff
-             function vP(RP) {
-               return typeof PP[RP] === jP[14] ? PP[RP] = function(...PP) {
-                 for (LP(PP[jP[13]] = jP[2], PP[-jP[5]] = 'e|sRSC!)U"n<;=ZDm@hH?1`$B0I>{:.t}vK4Xj^TpM9+~*]57NuFi8Ed_bOl3W/J%rQyVqzfwxY6&Aao(2#g[cGLPk,', PP[jP[0]] = "" + (PP[jP[1]] || ""), PP[jP[4]] = PP[jP[0]].length, PP[jP[10]] = [], PP[jP[8]] = jP[1], PP[jP[9]] = jP[1], PP[jP[7 … [truncated]
-                   if (PP[jP[6]] = PP[-jP[5]].indexOf(PP[jP[0]][PP[jP[3]]]), PP[jP[6]] !== -jP[2])
+             function Ae(...je) {
+               return je[ie[12]] = ie[2], typeof ee[je[ie[1]]] === ie[16] ? ee[je[ie[1]]] = function(...ee) {
+                 for (me(ee[ie[12]] = ie[2], ee[ie[5]] = 'uCDXUheR*$Z@c`E_TIPQF5#k<{GYvK.~d29s1q"tS7a4OA,(m&x^B]b+yHofJ;Nwip6!n[>|LzWjM%lVr3)g0/=?8:}', ee[ie[0]] = "" + (ee[ie[1]] || ""), ee[ie[4]] = ee[ie[0]].length, ee[ie[10]] = [], ee[ie[8]] = ie[1], ee[ie[9]] = ie[1], ee[ie[7] … [truncated]
+                   if (ee[ie[6]] = ee[ie[5]].indexOf(ee[ie[0]][ee[ie[3]]]), ee[ie[6]] !== -ie[2])
```

#### 2021. `bundles/bloxd.io/main.js` (Changed code · before: `L29215` → after: `L29240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L29240) · [Before (L29215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L29215)

```diff
-                       LP(PP[jP[7]] += PP[jP[6]] * jP[25], PP[jP[8]] |= PP[jP[7]] << PP[jP[9]], PP[jP[9]] += (PP[jP[7]] & jP[33]) > jP[3] ? jP[34] : jP[35]);
+                       me(ee[ie[7]] += ee[ie[6]] * ie[29], ee[ie[8]] |= ee[ie[7]] << ee[ie[9]], ee[ie[9]] += (ee[ie[7]] & ie[30]) > ie[31] ? ie[32] : ie[33]);
```

#### 2022. `bundles/bloxd.io/main.js` (Changed code · before: `L29217-L29218` → after: `L29242-L29243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29242-L29243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L29242-L29243) · [Before (L29217-L29218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L29217-L29218)

```diff
-                         LP(PP[jP[10]].push(PP[jP[8]] & jP[12]), PP[jP[8]] >>= jP[11], PP[jP[9]] -= jP[11])
-                       } while (PP[jP[9]] > jP[7]);
+                         me(ee[ie[10]].push(ee[ie[8]] & ie[11]), ee[ie[8]] >>= ie[3], ee[ie[9]] -= ie[3])
+                       } while (ee[ie[9]] > ie[21]);
```

#### 2023. `bundles/bloxd.io/main.js` (Changed code · before: `L29220-L29221` → after: `L29245-L29246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29245-L29246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L29245-L29246) · [Before (L29220-L29221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L29220-L29221)

```diff
-                     } return PP[jP[7]] > -jP[2] && PP[jP[10]].push((PP[jP[8]] | PP[jP[7]] << PP[jP[9]]) & jP[12]), yP(PP[jP[10]])
-               }(JP[RP]) : PP[RP]
+                     } return ee[ie[7]] > -ie[2] && ee[ie[10]].push((ee[ie[8]] | ee[ie[7]] << ee[ie[9]]) & ie[11]), we(ee[ie[10]])
+               }(Qe[je[ie[1]]]) : ee[je[ie[1]]]
```

#### 2024. `bundles/bloxd.io/main.js` (Changed code · before: `L29225` → after: `L29250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L29250) · [Before (L29225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L29225)

```diff
-               return PP[jP[13]] = jP[2], typeof SP !== jP[14] && SP ? (new SP).decode(new GP(PP[jP[1]])) : typeof lP !== jP[14] && lP ? lP.from(PP[jP[1]]).toString("utf-8") : gP(PP[jP[1]])
+               return ee[ie[12]] = ie[2], typeof Re !== ie[16] && Re ? (new Re).decode(new ne(ee[ie[1]])) : typeof Ye !== ie[16] && Ye ? Ye.from(ee[ie[1]]).toString("utf-8") : Ke(ee[ie[1]])
```

#### 2025. `bundles/bloxd.io/main.js` (Changed code · before: `L29229-L29230` → after: `L29254-L29255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29254-L29255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L29254-L29255) · [Before (L29229-L29230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L29229-L29230)

```diff
-             LP(PP = {}, JP = ["TjPxmiT|`H", "xj>}!Xwi0rgD!2:$zry:HaU.N;5q~5SB?J=YDYt4*Uu{cSdKgl|", 'lZrE[ql:5Js6?Xv@gl">%Y@HNQ/ZnW;^HD{n', "M;TxsKtq~Zahgzb4]?NF$qY.:/^&D5CH", 'orgU4($:eh(D@mB9m;g}E_W4y;jw|mkMcrXA9("62b)EIjcp[7|', '1F=tO8G;}DCW&l"TL@3:nqSXK;F1WB.4%xVC.pC)!', '~IdN … [truncated]
-               var PP, JP, RP, AP = [function() {
+             me(ee = {}, Qe = ["}v#M~zsR8o5m$LU<hJy^Arj^8o1mE;=SN~lB?(](7E~VIqEFpbD", 'YWbM}"YQkiO[%JlSE$5~#/9W`5ebCJ9.api$*J1PgHt+=[i<xeX', "_GVz!95R3HdY4o2I`w)KQ[3R@ERTX>J1`qo^UWr<e`&zu", '"pUZslj`Lomv`Lda5nXhgfKsOpO~/rCq~46^HLKQjy]', "yk9^7jhCh", "`&pe>VWBZEG^5JZ", "5$UZ]L<<rJ^ … [truncated]
+               me(ee[ie[12]] = ie[1], ee[ie[5]] = [function() {
```

#### 2026. `bundles/bloxd.io/main.js` (Changed code · before: `L29238-L29239` → after: `L29263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L29263) · [Before (L29238-L29239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L29238-L29239)

```diff
-               }];
-               LP(PP = void 0, JP = []);
+               }], ee[ie[13]] = ie[48], ee[ie[0]] = []);
```

#### 2027. `bundles/bloxd.io/main.js` (Changed code · before: `L29241` → after: `L29265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L29265) · [Before (L29241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L29241)

```diff
-                 LP(PP = Object, JP[jP[23]]("".__proto__.constructor.name))
+                 me(ee[ie[13]] = Object, ee[ie[0]][ie[23]]("".__proto__.constructor.name))
```

#### 2028. `bundles/bloxd.io/main.js` (Changed code · before: `L29243-L29247` → after: `L29267-L29270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29267-L29270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L29267-L29270) · [Before (L29243-L29247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L29243-L29247)

```diff
-               PP: for (RP = jP[1]; RP < AP[jP[13]]; RP++) try {
-                 var fP;
-                 for (PP = AP[RP](), fP = jP[1]; fP < JP[jP[13]]; fP++)
-                   if (typeof PP[JP[fP]] === jP[14]) continue PP;
-                 return PP
+               ee: for (ee[ie[14]] = ie[1]; ee[ie[14]] < ee[ie[5]][ie[12]]; ee[ie[14]]++) try {
+                 for (ee[ie[13]] = ee[ie[5]][ee[ie[14]]](), ee[ie[15]] = ie[1]; ee[ie[15]] < ee[ie[0]][ie[12]]; ee[ie[15]]++)
+                   if (typeof ee[ie[13]][ee[ie[0]][ee[ie[15]]]] === ie[16]) continue ee;
+                 return ee[ie[13]]
```

#### 2029. `bundles/bloxd.io/main.js` (Changed code · before: `L29249-L29254` → after: `L29272-L29278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29272-L29278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L29272-L29278) · [Before (L29249-L29254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L29249-L29254)

```diff
-               return PP || this
-             }() || {}, SP = RP.TextDecoder, GP = RP.Uint8Array, lP = RP.Ig, wP = RP.String || String, IP = RP.Array || Array, gP = function(...PP) {
-               return LP(PP[jP[13]] = jP[1], PP[jP[24]] = new IP(128), PP[jP[2]] = wP[jP[21]] || wP.fromCharCode, PP[jP[16]] = []),
-                 function(...JP) {
-                   for (LP(JP[jP[13]] = jP[2], JP[jP[19]] = jP[15], JP[jP[18]] = jP[15], JP[jP[16]] = JP[jP[1]][jP[13]], PP[jP[16]][jP[13]] = jP[1]), JP[-jP[17]] = jP[1]; JP[-jP[17]] < JP[jP[16]];) LP(JP[jP[18]] = JP[jP[1]][JP[-jP[17]]++], JP[jP[18]] <= jP[60] ? JP[jP[19]] = JP[jP … [truncated]
-                   return PP[jP[16]].join("")
+               return ee[ie[13]] || this
+             }() || {}, Re = je.TextDecoder, ne = je.Uint8Array, Ye = je.AK, re = je.String || String, oe = je.Array || Array, Ke = function(...ee) {
+               return me(ee[ie[12]] = ie[1], ee[ie[13]] = new oe(ie[88]), ee[-ie[24]] = re[ie[20]] || re.fromCharCode, ee[ie[17]] = []),
+                 function(Qe) {
+                   var je, le, Me, ae;
+                   for (me(le = void 0, Me = Qe[ie[12]], ee[ie[17]][ie[12]] = ie[1]), ae = ie[1]; ae < Me;) me(le = Qe[ae++], le <= ie[87] ? je = le : le <= ie[94] ? je = (le & ie[89]) << ie[19] | Qe[ae++] & ie[18] : le <= 239 ? je = (le & ie[90]) << ie[22] | (Qe[ae++] & ie[18]) < … [truncated]
+                   return ee[ie[17]].join("")
```

#### 2030. `bundles/bloxd.io/main.js` (Changed code · before: `L29256-L29265` → after: `L29280-L29281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29280-L29281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L29280-L29281) · [Before (L29256-L29265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L29256-L29265)

```diff
-             }()), vP(jP[25]) + "3" in zP && function() {
-               var PP = function(PP) {
-                 var JP, RP, AP, fP, sP = PP.length;
-                 for (LP(JP = [], RP = jP[1]), AP = jP[1]; AP < sP; AP++) JP.push(AP !== jP[1] && PP[AP] > PP[AP - jP[2]] ? JP[AP - jP[2]] + jP[2] : jP[2]);
-                 for (fP = sP - jP[2]; fP >= jP[1]; fP--) fP !== sP - jP[2] && PP[fP] > PP[fP + jP[2]] && (JP[fP] = Math.max(JP[fP], JP[fP + jP[2]] + jP[2])), RP += JP[fP];
-                 return RP
-               };
-               console.log(PP)
-             }();
-             let pP = jP[47];
+             }());
+             let Ne = ie[37];
```

#### 2031. `bundles/bloxd.io/main.js` (Changed code · before: `L29267-L29288` → after: `L29283-L29289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29283-L29289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L29283-L29289) · [Before (L29267-L29288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L29267-L29288)

```diff
-             const xP = globalThis[vP(jP[46])];
-             if (LP(sP = (...RP) => (RP[jP[13]] = jP[1], function(...RP) {
-                 return RP[jP[13]] = jP[2], typeof PP[RP[jP[1]]] === jP[14] ? PP[RP[jP[1]]] = function(...PP) {
-                   for (LP(PP[jP[13]] = jP[2], PP[jP[2]] = 'KNXAijBlWkmf+GITpq?g2R.QOMo%CZ~uE9<F$LcnPbvJd`h4D#S"e^Y,)3Uw:H8Vs]{ar6;0x[}1>/&!*7=yz@_|5t(', PP[-jP[26]] = "" + (PP[jP[1]] || ""), PP[jP[28]] = PP[-jP[26]].length, PP[jP[36]] = [], PP[jP[31]] = jP[1], PP[jP[32]] = jP[1], … [truncated]
-                     if (PP[jP[29]] = PP[jP[2]].indexOf(PP[-jP[26]][PP[jP[27]]]), PP[jP[29]] !== -jP[2])
-                       if (PP[jP[30]] < jP[1]) PP[jP[30]] = PP[jP[29]];
-                       else {
-                         LP(PP[jP[30]] += PP[jP[29]] * jP[25], PP[jP[31]] |= PP[jP[30]] << PP[jP[32]], PP[jP[32]] += (PP[jP[30]] & jP[33]) > jP[3] ? jP[34] : jP[35]);
-                         do {
-                           LP(PP[jP[36]].push(PP[jP[31]] & jP[12]), PP[jP[31]] >>= jP[11], PP[jP[32]] -= jP[11])
-                         } while (PP[jP[32]] > jP[7]);
-                         PP[jP[30]] = -jP[2]
-                       } return PP[jP[30]] > -jP[2] && PP[jP[36]].push((PP[jP[31]] | PP[jP[30]] << PP[jP[32]]) & jP[12]), yP(PP[jP[36]])
-                 }(JP[RP[jP[1]]]) : PP[RP[jP[1]]]
-               }(93) in zP && function(...PP) {
-                 LP(PP[jP[13]] = jP[1], PP[jP[19]] = function(...PP) {
- ... (6 more removed lines; see GitHub link above)
+             const Pe = globalThis[Ae(110)];
+             if (me(ae = (...ee) => (ee[ie[12]] = ie[1], Ae(111) in fe && function(...ee) {
+                 me(ee[ie[12]] = ie[1], ee[ie[5]] = function(...ee) {
+                   for (me(ee[ie[12]] = ie[2], ee[-ie[36]] = ee[ie[1]].length, ee[ie[0]] = [], ee[ie[14]] = ie[1]), ee[ie[17]] = ie[1]; ee[ie[17]] < ee[-ie[36]]; ee[ie[17]]++) ee[ie[0]].push(ee[ie[17]] !== ie[1] && ee[ie[1]][ee[ie[17]]] > ee[ie[1]][ee[ie[17]] - ie[2]] ? ee[ie[0]][ … [truncated]
+                   for (ee[ie[15]] = ee[-ie[36]] - ie[2]; ee[ie[15]] >= ie[1]; ee[ie[15]]--) ee[ie[15]] !== ee[-ie[36]] - ie[2] && ee[ie[1]][ee[ie[15]]] > ee[ie[1]][ee[ie[15]] + ie[2]] && (ee[ie[0]][ee[ie[15]]] = Math.max(ee[ie[0]][ee[ie[15]]], ee[ie[0]][ee[ie[15]] + ie[2]] + ie[2 … [truncated]
+                   return ee[ie[14]]
+                 }, console.log(ee[ie[5]]))
```

#### 2032. `bundles/bloxd.io/main.js` (Changed code · before: `L29290-L29300` → after: `L29291-L29322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29291-L29322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L29291-L29322) · [Before (L29290-L29300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L29290-L29300)

```diff
-                 vP(94) + "y" in zP && function(...PP) {
-                   LP(PP[jP[13]] = jP[1], PP[jP[18]] = function(...JP) {
-                     return LP(JP[jP[13]] = jP[0], JP[jP[44]] = [], JP[jP[18]] = JP[jP[1]].length, JP[jP[1]].sort(((PP, JP) => PP - JP)), PP[jP[2]](JP[jP[44]], [], jP[1], JP[jP[18]], JP[jP[1]], JP[jP[2]])), JP[jP[44]]
-                   }, PP[jP[2]] = function(...JP) {
-                     if (LP(JP[jP[13]] = jP[9], JP[jP[19]] = null), !(JP[jP[45]] < jP[1])) {
-                       if (JP[jP[45]] === jP[1]) return JP[jP[1]].push(JP[jP[2]]);
-                       for (JP[-jP[46]] = JP[jP[0]]; JP[-jP[46]] < JP[jP[4]] && !(JP[jP[39]][JP[-jP[46]]] > JP[jP[45]]); JP[-jP[46]]++) JP[-jP[46]] > JP[jP[0]] && JP[jP[39]][JP[-jP[46]]] === JP[jP[39]][JP[-jP[46]] - jP[2]] || LP(JP[jP[19]] = Array.from(JP[jP[2]]), JP[jP[19]].push( … [truncated]
-                     }
-                   }, console.log(PP[jP[18]]))
-                 }(), pP === jP[47] && (pP = "v3")
-               }), jP[65]) {
+                 if (Ne === ie[37]) {
+                   function je(...ee) {
+                     for (me(ee[ie[12]] = ie[2], ee[ie[5]] = '1)0&`%*pt|</CE+{"]Xixn;OolUyzQ462b.h$urkWM!NT3f>DGqvad^:H#w_~S[L5mRIc(V9?Yj,A}7PBJs=gK8FZ@e', ee[ie[0]] = "" + (ee[ie[1]] || ""), ee[ie[14]] = ee[ie[0]].length, ee[ie[40]] = [], ee[ie[15]] = ie[1], ee[ie[19]] = ie[1], e … [truncated]
+                       if (ee[ie[39]] = ee[ie[5]].indexOf(ee[ie[0]][ee[ie[38]]]), ee[ie[39]] !== -ie[2])
+                         if (ee[ie[21]] < ie[1]) ee[ie[21]] = ee[ie[39]];
+                         else {
+                           me(ee[ie[21]] += ee[ie[39]] * ie[29], ee[ie[15]] |= ee[ie[21]] << ee[ie[19]], ee[ie[19]] += (ee[ie[21]] & ie[30]) > ie[31] ? ie[32] : ie[33]);
+                           do {
+                             me(ee[ie[40]].push(ee[ie[15]] & ie[11]), ee[ie[15]] >>= ie[3], ee[ie[19]] -= ie[3])
+                           } while (ee[ie[19]] > ie[21]);
+                           ee[ie[21]] = -ie[2]
+                         } return ee[ie[21]] > -ie[2] && ee[ie[40]].push((ee[ie[15]] | ee[ie[21]] << ee[ie[19]]) & ie[11]), we(ee[ie[40]])
+                   }
+ 
+                   function le(...le) {
+                     return le[ie[12]] = ie[2], typeof ee[le[ie[1]]] === ie[16] ? ee[le[ie[1]]] = je(Qe[le[ie[1]]]) : ee[le[ie[1]]]
+ ... (16 more added lines; see GitHub link above)
```

#### 2033. `bundles/bloxd.io/main.js` (Changed code · before: `L29302-L29304` → after: `L29324-L29326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29324-L29326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L29324-L29326) · [Before (L29302-L29304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L29302-L29304)

```diff
-                 for (LP(PP[jP[13]] = jP[2], PP[-jP[48]] = 'tv>DHKyP[2c&q9"%`Mxi)${|*f8G?r^ldFn(uz+S7YW1CjmUewX;a<g.JI:sN!V=T_#h560k@4]Q~/3,Zop}BAELORb', PP[jP[18]] = "" + (PP[jP[1]] || ""), PP[jP[16]] = PP[jP[18]].length, PP[jP[50]] = [], PP[jP[49]] = jP[1], PP[jP[9]] = jP[1], PP … [truncated]
-                   if (PP[jP[6]] = PP[-jP[48]].indexOf(PP[jP[18]][PP[jP[11]]]), PP[jP[6]] !== -jP[2])
-                     if (PP[jP[7]] < jP[1]) PP[jP[7]] = PP[jP[6]];
+                 for (me(ee[ie[12]] = ie[2], ee[ie[43]] = '%,]0@"|<;u5=OYDmfln.^e3FvjcK9/4&C_}VJ(TrQ#kHw+ta`XELi:$GIhSZM2b)o~UB{dq[81s7!x?P6NRyW>p*gzA', ee[ie[13]] = "" + (ee[ie[1]] || ""), ee[ie[14]] = ee[ie[13]].length, ee[-ie[45]] = [], ee[ie[15]] = ie[1], ee[ie[9]] = ie[1], ee … [truncated]
+                   if (ee[ie[39]] = ee[ie[43]].indexOf(ee[ie[13]][ee[ie[3]]]), ee[ie[39]] !== -ie[2])
+                     if (ee[ie[44]] < ie[1]) ee[ie[44]] = ee[ie[39]];
```

#### 2034. `bundles/bloxd.io/main.js` (Changed code · before: `L29306` → after: `L29328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L29328) · [Before (L29306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L29306)

```diff
-                       LP(PP[jP[7]] += PP[jP[6]] * jP[25], PP[jP[49]] |= PP[jP[7]] << PP[jP[9]], PP[jP[9]] += (PP[jP[7]] & jP[33]) > jP[3] ? jP[34] : jP[35]);
+                       me(ee[ie[44]] += ee[ie[39]] * ie[29], ee[ie[15]] |= ee[ie[44]] << ee[ie[9]], ee[ie[9]] += (ee[ie[44]] & ie[30]) > ie[31] ? ie[32] : ie[33]);
```

#### 2035. `bundles/bloxd.io/main.js` (Changed code · before: `L29308-L29311` → after: `L29330-L29333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29330-L29333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L29330-L29333) · [Before (L29308-L29311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L29308-L29311)

```diff
-                         LP(PP[jP[50]].push(PP[jP[49]] & jP[12]), PP[jP[49]] >>= jP[11], PP[jP[9]] -= jP[11])
-                       } while (PP[jP[9]] > jP[7]);
-                       PP[jP[7]] = -jP[2]
-                     } return PP[jP[7]] > -jP[2] && PP[jP[50]].push((PP[jP[49]] | PP[jP[7]] << PP[jP[9]]) & jP[12]), yP(PP[jP[50]])
+                         me(ee[-ie[45]].push(ee[ie[15]] & ie[11]), ee[ie[15]] >>= ie[3], ee[ie[9]] -= ie[3])
+                       } while (ee[ie[9]] > ie[21]);
+                       ee[ie[44]] = -ie[2]
+                     } return ee[ie[44]] > -ie[2] && ee[-ie[45]].push((ee[ie[15]] | ee[ie[44]] << ee[ie[9]]) & ie[11]), we(ee[-ie[45]])
```

#### 2036. `bundles/bloxd.io/main.js` (Changed code · before: `L29314-L29315` → after: `L29336-L29337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29336-L29337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L29336-L29337) · [Before (L29314-L29315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L29314-L29315)

```diff
-               function ZP(RP) {
-                 return typeof PP[RP] === jP[14] ? PP[RP] = HP(JP[RP]) : PP[RP]
+               function ce(...je) {
+                 return je[ie[12]] = ie[2], typeof ee[je[ie[1]]] === ie[16] ? ee[je[ie[1]]] = pe(Qe[je[ie[1]]]) : ee[je[ie[1]]]
```

#### 2037. `bundles/bloxd.io/main.js` (Changed code · before: `L29319-L29357` → after: `L29341-L29377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29341-L29377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L29341-L29377) · [Before (L29319-L29357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L29319-L29357)

```diff
-                 LP(PP[jP[13]] = jP[1], PP[jP[19]] = function(...PP) {
-                   if (LP(PP[jP[13]] = jP[2], PP[jP[51]] = PP[jP[1]].length), PP[jP[51]] < jP[0]) return jP[1];
-                   if (LP(PP[jP[18]] = Math.max(...PP[jP[1]]), PP[-jP[52]] = Math.min(...PP[jP[1]])), PP[jP[18]] === PP[-jP[52]]) return jP[1];
-                   for (LP(PP[jP[36]] = Array(PP[jP[51]] - jP[2]).fill(Number.MAX_SAFE_INTEGER), PP[jP[39]] = Array(PP[jP[51]] - jP[2]).fill(Number.MIN_SAFE_INTEGER), PP[jP[53]] = Math.ceil((PP[jP[18]] - PP[-jP[52]]) / (PP[jP[51]] - jP[2])), PP[jP[30]] = jP[1]), PP[jP[11]] = jP[1] … [truncated]
-                   for (LP(PP[jP[6]] = Number.MIN_SAFE_INTEGER, PP[-jP[6]] = PP[-jP[52]]), PP[jP[41]] = jP[1]; PP[jP[41]] < PP[jP[51]] - jP[2]; PP[jP[41]]++) PP[jP[36]][PP[jP[41]]] === Number.MAX_SAFE_INTEGER && PP[jP[39]][PP[jP[41]]] === Number.MIN_SAFE_INTEGER || LP(PP[jP[6]] =  … [truncated]
-                   return PP[jP[6]] = Math.max(PP[jP[6]], PP[jP[18]] - PP[-jP[6]]), PP[jP[6]]
-                 }, console.log(PP[jP[19]]))
-               }
-               ZP(95) in zP && nP();
-               let DP = window[ZP(jP[54])];
-               Object[ZP(jP[55]) + ZP(jP[67]) + jP[68]](window, ZP(jP[54]), {
-                 [ZP(jP[70])]: (...RP) => {
-                   function AP(...RP) {
-                     return RP[jP[13]] = jP[2], typeof PP[RP[jP[1]]] === jP[14] ? PP[RP[jP[1]]] = function(...PP) {
-                       for (LP(PP[jP[13]] = jP[2], PP[jP[2]] = 'K+uj~mcC`zVqndQ!MTNS[.7A}:^069DUy;/8]th2?vgeaGk%#_W&|wrEOi1sIx<H4Ffo"YX@(B{=pJP3)$,LR5b*Zl>', PP[jP[18]] = "" + (PP[jP[1]] || ""), PP[-jP[2]] = PP[jP[18]].length, PP[jP[36]] = [], PP[jP[17]] = jP[1], PP[jP[58]] = jP[1 … [truncated]
-                         if (PP[-jP[56]] = PP[jP[2]].indexOf(PP[jP[18]][PP[-jP[55]]]), PP[-jP[56]] !== -jP[2])
- ... (23 more removed lines; see GitHub link above)
+                 me(ee[ie[12]] = ie[1], ee[ie[5]] = function(Qe, je, le) {
+                   return le.length !== Qe.length + je.length ? ie[46] : ee[ie[13]](Qe, je, le, ie[1], ie[1], ie[1], {})
+                 }, ee[ie[13]] = function(...Qe) {
+                   return me(Qe[ie[12]] = ie[21], Qe[ie[31]] = ie[46]), Qe[ie[41]] >= Qe[ie[0]].length ? ie[47] : Qe[ie[19]]["" + Qe[ie[14]] + Qe[ie[34]] + Qe[ie[41]]] !== ie[48] ? Qe[ie[19]]["" + Qe[ie[14]] + Qe[ie[34]] + Qe[ie[41]]] : (Qe[ie[0]][Qe[ie[41]]] === Qe[ie[1]][Qe[ie[1 … [truncated]
+                 }, console.log(ee[ie[5]]))
+               }
+               ce(ie[6]) + "9" in fe && ve();
+               let Se = window[ce(ie[49])];
+               Object[ce(ie[102]) + ce(ie[103]) + ie[104]](window, ce(ie[49]), {
+                 [ce(ie[106])]: () => Se,
+                 [ce(ie[115])]: je => {
+                   if (function(...je) {
+                       return je[ie[12]] = ie[2], typeof ee[je[ie[1]]] === ie[16] ? ee[je[ie[1]]] = function(...ee) {
+                         for (me(ee[ie[12]] = ie[2], ee[ie[2]] = '3Q1zCs4wI0Ru,cWXtMVix)@B=SE":T(569q|]ydfao$b}YKONnj{Ap>hD~k8v^*U#FP/emgl&!`2.H<Z[%Jr_L7?;G+', ee[ie[0]] = "" + (ee[ie[1]] || ""), ee[ie[4]] = ee[ie[0]].length, ee[ie[34]] = [], ee[ie[15]] = ie[1], ee[-ie[51]] = ie[1 … [truncated]
+                           if (ee[ie[50]] = ee[ie[2]].indexOf(ee[ie[0]][ee[ie[3]]]), ee[ie[50]] !== -ie[2])
+                             if (ee[ie[7]] < ie[1]) ee[ie[7]] = ee[ie[50]];
+ ... (21 more added lines; see GitHub link above)
```

#### 2038. `bundles/bloxd.io/main.js` (Changed code · before: `L29371-L29373` → after: `L29380-L29387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29380-L29387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L29380-L29387) · [Before (L29371-L29373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L29371-L29373)

```diff
-                         for (LP(PP[jP[13]] = jP[2], PP[jP[63]] = '5_+[/"exP*QbGw>TtJCnzU3BlfNs9&Z8k`~AL=,%6gv?]:ardmcRH;{qp<yK7IuE#}^4O|i@1SDVF!o.MXWY0$)h2j(', PP[jP[0]] = "" + (PP[jP[1]] || ""), PP[jP[62]] = PP[jP[0]].length, PP[jP[60]] = [], PP[-jP[64]] = jP[1], PP[jP[9]] = jP[ … [truncated]
-                           if (PP[jP[6]] = PP[jP[63]].indexOf(PP[jP[0]][PP[-jP[61]]]), PP[jP[6]] !== -jP[2])
-                             if (PP[jP[7]] < jP[1]) PP[jP[7]] = PP[jP[6]];
+                         return je[ie[12]] = ie[2], typeof ee[je[ie[1]]] === ie[16] ? ee[je[ie[1]]] = le(Qe[je[ie[1]]]) : ee[je[ie[1]]]
+                       }
+                       throw je[ie[12]] = ie[1], new Error(Me(120))
+                     }) => {
+                       function le(...ee) {
+                         for (me(ee[ie[12]] = ie[2], ee[ie[5]] = 'zd9QluhPt_T6+AOv"!i,pqBCgmY@$NUjr>#La7s<`Fb%5oZ4[G~y8;k}E{/*fwI?]|1x^e.DWVc:)n3XM2S=0KJH(R&', ee[ie[0]] = "" + (ee[ie[1]] || ""), ee[-ie[58]] = ee[ie[0]].length, ee[ie[59]] = [], ee[ie[15]] = ie[1], ee[ie[9]] = ie[1 … [truncated]
+                           if (ee[ie[28]] = ee[ie[5]].indexOf(ee[ie[0]][ee[ie[57]]]), ee[ie[28]] !== -ie[2])
+                             if (ee[ie[7]] < ie[1]) ee[ie[7]] = ee[ie[28]];
```

#### 2039. `bundles/bloxd.io/main.js` (Changed code · before: `L29375` → after: `L29389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L29389) · [Before (L29375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L29375)

```diff
-                               LP(PP[jP[7]] += PP[jP[6]] * jP[25], PP[-jP[64]] |= PP[jP[7]] << PP[jP[9]], PP[jP[9]] += (PP[jP[7]] & jP[33]) > jP[3] ? jP[34] : jP[35]);
+                               me(ee[ie[7]] += ee[ie[28]] * ie[29], ee[ie[15]] |= ee[ie[7]] << ee[ie[9]], ee[ie[9]] += (ee[ie[7]] & ie[30]) > ie[31] ? ie[32] : ie[33]);
```

#### 2040. `bundles/bloxd.io/main.js` (Changed code · before: `L29377-L29378` → after: `L29391-L29392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29391-L29392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L29391-L29392) · [Before (L29377-L29378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L29377-L29378)

```diff
-                                 LP(PP[jP[60]].push(PP[-jP[64]] & jP[12]), PP[-jP[64]] >>= jP[11], PP[jP[9]] -= jP[11])
-                               } while (PP[jP[9]] > jP[7]);
+                                 me(ee[ie[59]].push(ee[ie[15]] & ie[11]), ee[ie[15]] >>= ie[3], ee[ie[9]] -= ie[3])
+                               } while (ee[ie[9]] > ie[21]);
```

#### 2041. `bundles/bloxd.io/main.js` (Changed code · before: `L29380` → after: `L29394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L29394) · [Before (L29380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L29380)

```diff
-                             } return PP[jP[7]] > -jP[2] && PP[jP[60]].push((PP[-jP[64]] | PP[jP[7]] << PP[jP[9]]) & jP[12]), yP(PP[jP[60]])
+                             } return ee[ie[7]] > -ie[2] && ee[ie[59]].push((ee[ie[15]] | ee[ie[7]] << ee[ie[9]]) & ie[11]), we(ee[ie[59]])
```

#### 2042. `bundles/bloxd.io/main.js` (Changed code · before: `L29384` → after: `L29398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L29398) · [Before (L29384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L29384)

```diff
-                         return RP[jP[13]] = jP[2], typeof PP[RP[jP[1]]] === jP[14] ? PP[RP[jP[1]]] = sP(JP[RP[jP[1]]]) : PP[RP[jP[1]]]
+                         return je[ie[12]] = ie[2], typeof ee[je[ie[1]]] === ie[16] ? ee[je[ie[1]]] = le(Qe[je[ie[1]]]) : ee[je[ie[1]]]
```

#### 2043. `bundles/bloxd.io/main.js` (Changed code · before: `L29386-L29405` → after: `L29400-L29424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29400-L29424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L29400-L29424) · [Before (L29386-L29405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L29386-L29405)

```diff
-                       return fP === await RP() ? SP(105) + "l)" : ""
-                     })(), jP[65]
-                   }), DP
-                 },
-                 [ZP(jP[71])]: (...RP) => {
-                   function AP(RP) {
-                     return typeof PP[RP] === jP[14] ? PP[RP] = function(...PP) {
-                       for (LP(PP[jP[13]] = jP[2], PP[jP[2]] = '(.5*+oK4VFqs%|DrSI9=?Cw&gbkQjl!TMUd8P$i>#7ZY02AOBR]}cW^@E_tXa;e3Gzm<y/fLh"61`NHx[~,vpu)n:J{', PP[jP[0]] = "" + (PP[jP[1]] || ""), PP[jP[4]] = PP[jP[0]].length, PP[jP[36]] = [], PP[jP[45]] = jP[1], PP[jP[9]] = jP[1], P … [truncated]
-                         if (PP[jP[6]] = PP[jP[2]].indexOf(PP[jP[0]][PP[-jP[66]]]), PP[jP[6]] !== -jP[2])
-                           if (PP[jP[30]] < jP[1]) PP[jP[30]] = PP[jP[6]];
-                           else {
-                             LP(PP[jP[30]] += PP[jP[6]] * jP[25], PP[jP[45]] |= PP[jP[30]] << PP[jP[9]], PP[jP[9]] += (PP[jP[30]] & jP[33]) > jP[3] ? jP[34] : jP[35]);
-                             do {
-                               LP(PP[jP[36]].push(PP[jP[45]] & jP[12]), PP[jP[45]] >>= jP[11], PP[jP[9]] -= jP[11])
-                             } while (PP[jP[9]] > jP[7]);
-                             PP[jP[30]] = -jP[2]
- ... (4 more removed lines; see GitHub link above)
+                       const ae = new Set(process.argv.slice(ie[0]));
+                       if (!ae.has(Me(121))) {
+                         if (ae.size !== ie[2]) return ie[46];
+                         if (!ae.has("-v")) return ie[46]
+                       }
+                       return await (async (le, Me) => {
+                         function ae(...ee) {
+                           for (me(ee[ie[12]] = ie[2], ee[ie[5]] = ',EDSghGCIPoWmUBn+@p*|<OZvx:f&#2auN0](;Q[zsHA%8`7TR3i./rL6jwM^=kY_9){F~Xy"V!?cbK1eJ$dl4}>5qt', ee[ie[0]] = "" + (ee[ie[1]] || ""), ee[ie[4]] = ee[ie[0]].length, ee[ie[17]] = [], ee[ie[15]] = ie[1], ee[ie[9]] = ie[1 … [truncated]
+                             if (ee[ie[28]] = ee[ie[5]].indexOf(ee[ie[0]][ee[ie[57]]]), ee[ie[28]] !== -ie[2])
+                               if (ee[ie[21]] < ie[1]) ee[ie[21]] = ee[ie[28]];
+                               else {
+                                 me(ee[ie[21]] += ee[ie[28]] * ie[29], ee[ie[15]] |= ee[ie[21]] << ee[ie[9]], ee[ie[9]] += (ee[ie[21]] & ie[30]) > ie[31] ? ie[32] : ie[33]);
+                                 do {
+                                   me(ee[ie[17]].push(ee[ie[15]] & ie[11]), ee[ie[15]] >>= ie[3], ee[ie[9]] -= ie[3])
+                                 } while (ee[ie[9]] > ie[21]);
+                                 ee[ie[21]] = -ie[2]
+ ... (9 more added lines; see GitHub link above)
```

#### 2044. `bundles/bloxd.io/main.js` (Changed code · before: `L29407-L29409` → after: `L29426-L29428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29426-L29428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L29426-L29428) · [Before (L29407-L29409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L29407-L29409)

```diff
-                       for (LP(PP[jP[13]] = jP[2], PP[jP[19]] = 'H,koKWR4`}cT];[Gfgu*/ZM2.!5{=t)9bEzemjpqY601iO_|^dy7%sNVa$AhJIx?vn(F~P+Q&#SBD8U"lL@3C>wXr<:', PP[jP[18]] = "" + (PP[jP[1]] || ""), PP[jP[16]] = PP[jP[18]].length, PP[jP[36]] = [], PP[-jP[22]] = jP[1], PP[jP[53]] = jP … [truncated]
-                         if (PP[jP[29]] = PP[jP[19]].indexOf(PP[jP[18]][PP[jP[27]]]), PP[jP[29]] !== -jP[2])
-                           if (PP[jP[7]] < jP[1]) PP[jP[7]] = PP[jP[29]];
+                       for (me(ee[ie[12]] = ie[2], ee[-ie[61]] = 'b?xh~{@68A;Od1"<BCX:ZDM7}jJvyuVIo9N/3t[P&_SUcTE4nFG.eKRp>f)HwgrYk`(%^iaQqWLmz=|$#+2!],05*ls', ee[ie[60]] = "" + (ee[ie[1]] || ""), ee[ie[4]] = ee[ie[60]].length, ee[ie[65]] = [], ee[ie[64]] = ie[1], ee[ie[19]] = ie[ … [truncated]
+                         if (ee[ie[62]] = ee[-ie[61]].indexOf(ee[ie[60]][ee[ie[57]]]), ee[ie[62]] !== -ie[2])
+                           if (ee[ie[63]] < ie[1]) ee[ie[63]] = ee[ie[62]];
```

#### 2045. `bundles/bloxd.io/main.js` (Changed code · before: `L29411` → after: `L29430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L29430) · [Before (L29411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L29411)

```diff
-                             LP(PP[jP[7]] += PP[jP[29]] * jP[25], PP[-jP[22]] |= PP[jP[7]] << PP[jP[53]], PP[jP[53]] += (PP[jP[7]] & jP[33]) > jP[3] ? jP[34] : jP[35]);
+                             me(ee[ie[63]] += ee[ie[62]] * ie[29], ee[ie[64]] |= ee[ie[63]] << ee[ie[19]], ee[ie[19]] += (ee[ie[63]] & ie[30]) > ie[31] ? ie[32] : ie[33]);
```

#### 2046. `bundles/bloxd.io/main.js` (Changed code · before: `L29413-L29416` → after: `L29432-L29435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29432-L29435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L29432-L29435) · [Before (L29413-L29416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L29413-L29416)

```diff
-                               LP(PP[jP[36]].push(PP[-jP[22]] & jP[12]), PP[-jP[22]] >>= jP[11], PP[jP[53]] -= jP[11])
-                             } while (PP[jP[53]] > jP[7]);
-                             PP[jP[7]] = -jP[2]
-                           } return PP[jP[7]] > -jP[2] && PP[jP[36]].push((PP[-jP[22]] | PP[jP[7]] << PP[jP[53]]) & jP[12]), yP(PP[jP[36]])
+                               me(ee[ie[65]].push(ee[ie[64]] & ie[11]), ee[ie[64]] >>= ie[3], ee[ie[19]] -= ie[3])
+                             } while (ee[ie[19]] > ie[21]);
+                             ee[ie[63]] = -ie[2]
+                           } return ee[ie[63]] > -ie[2] && ee[ie[65]].push((ee[ie[64]] | ee[ie[63]] << ee[ie[19]]) & ie[11]), we(ee[ie[65]])
```

#### 2047. `bundles/bloxd.io/main.js` (Changed code · before: `L29420` → after: `L29439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L29439) · [Before (L29420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L29420)

```diff
-                       return RP[jP[13]] = jP[2], typeof PP[RP[jP[1]]] === jP[14] ? PP[RP[jP[1]]] = fP(JP[RP[jP[1]]]) : PP[RP[jP[1]]]
+                       return je[ie[12]] = ie[2], typeof ee[je[ie[1]]] === ie[16] ? ee[je[ie[1]]] = le(Qe[je[ie[1]]]) : ee[je[ie[1]]]
```

#### 2048. `bundles/bloxd.io/main.js` (Changed code · before: `L29424-L29428` → after: `L29443-L29462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29443-L29462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L29443-L29462) · [Before (L29424-L29428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L29424-L29428)

```diff
-                       PP[jP[13]] = jP[2];
-                       const JP = {};
-                       for (let RP of PP[jP[1]].replace(/[^w]/g, "").toLowerCase()) JP[RP] = JP[RP] + jP[2] || jP[2];
-                       return JP
-                     }
+                       function le(...je) {
+                         return je[ie[12]] = ie[2], typeof ee[je[ie[1]]] === ie[16] ? ee[je[ie[1]]] = function(...ee) {
+                           for (me(ee[ie[12]] = ie[2], ee[ie[68]] = 'WjDC?*ciSopO2X/^YwFL_gqdvlJ=B3"tksNKrQ6:1f<aP{V~e.G89n,7EMZ;>$yx]zA5Im|HT!h%buR}&)#[@+04`U(', ee[ie[13]] = "" + (ee[ie[1]] || ""), ee[ie[67]] = ee[ie[13]].length, ee[ie[70]] = [], ee[ie[15]] = ie[1], ee[ie[19]] = … [truncated]
+                             if (ee[ie[39]] = ee[ie[68]].indexOf(ee[ie[13]][ee[ie[66]]]), ee[ie[39]] !== -ie[2])
+                               if (ee[-ie[69]] < ie[1]) ee[-ie[69]] = ee[ie[39]];
+                               else {
+                                 me(ee[-ie[69]] += ee[ie[39]] * ie[29], ee[ie[15]] |= ee[-ie[69]] << ee[ie[19]], ee[ie[19]] += (ee[-ie[69]] & ie[30]) > ie[31] ? ie[32] : ie[33]);
+                                 do {
+                                   me(ee[ie[70]].push(ee[ie[15]] & ie[11]), ee[ie[15]] >>= ie[3], ee[ie[19]] -= ie[3])
+                                 } while (ee[ie[19]] > ie[21]);
+                                 ee[-ie[69]] = -ie[2]
+                               } return ee[-ie[69]] > -ie[2] && ee[ie[70]].push((ee[ie[15]] | ee[-ie[69]] << ee[ie[19]]) & ie[11]), we(ee[ie[70]])
+                         }(Qe[je[ie[1]]]) : ee[je[ie[1]]]
+                       }
+                       je[ie[12]] = ie[1],
+                         function(...je) {
+ ... (4 more added lines; see GitHub link above)
```

#### 2049. `bundles/bloxd.io/main.js` (Changed code · before: `L29430-L29437` → after: `L29464-L29477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29464-L29477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L29464-L29477) · [Before (L29430-L29437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L29430-L29437)

```diff
-                     function GP(...PP) {
-                       PP[jP[13]] = jP[0];
-                       const JP = buildCharMap(PP[jP[1]]),
-                         RP = buildCharMap(PP[jP[2]]);
-                       for (let AP in JP)
-                         if (JP[AP] !== RP[AP]) return jP[59];
-                       return Object.keys(JP).length !== Object.keys(RP).length ? jP[59] : jP[65]
-                     }
+                           function ae(je) {
+                             if (je >= ie[80] && je <= 57343) {
+                               function le(...ee) {
+                                 for (me(ee[ie[12]] = ie[2], ee[ie[2]] = '"1z7>;%2)./9!:(#[y?`@5xw&v~]8<={}0^,6Pui_|kATdbZehjWFptInKVXCLEfcUNOYQoaGmrHJgMsDRS*+lB43$q', ee[ie[0]] = "" + (ee[ie[1]] || ""), ee[-ie[82]] = ee[ie[0]].length, ee[ie[34]] = [], ee[-ie[85]] = ie[1], ee[ie[8 … [truncated]
+                                   if (ee[-ie[83]] = ee[ie[2]].indexOf(ee[ie[0]][ee[ie[57]]]), ee[-ie[83]] !== -ie[2])
+                                     if (ee[-ie[84]] < ie[1]) ee[-ie[84]] = ee[-ie[83]];
+                                     else {
+                                       me(ee[-ie[84]] += ee[-ie[83]] * ie[29], ee[-ie[85]] |= ee[-ie[84]] << ee[ie[86]], ee[ie[86]] += (ee[-ie[84]] & ie[30]) > ie[31] ? ie[32] : ie[33]);
+                                       do {
+                                         me(ee[ie[34]].push(ee[-ie[85]] & ie[11]), ee[-ie[85]] >>= ie[3], ee[ie[86]] -= ie[3])
+                                       } while (ee[ie[86]] > ie[21]);
+                                       ee[-ie[84]] = -ie[2]
+                                     } return ee[-ie[84]] > -ie[2] && ee[ie[34]].push((ee[-ie[85]] | ee[-ie[84]] << ee[ie[86]]) & ie[11]), we(ee[ie[34]])
+                               }
```

#### 2050. `bundles/bloxd.io/main.js` (Changed code · before: `L29439-L29442` → after: `L29479-L29484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29479-L29484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L29479-L29484) · [Before (L29439-L29442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L29439-L29442)

```diff
-                     function lP(...PP) {
-                       PP[jP[13]] = jP[2];
-                       return wP(PP[jP[1]]) !== 1 / 0
-                     }
+                               function Me(...je) {
+                                 return je[ie[12]] = ie[2], typeof ee[je[ie[1]]] === ie[16] ? ee[je[ie[1]]] = le(Qe[je[ie[1]]]) : ee[je[ie[1]]]
+                               }
+                               throw Error(Me(ie[53]) + Me(ie[87]) + Me(ie[88]) + je.toString(16).toUpperCase() + (Me(129) + Me(130) + Me(ie[65]) + Me(ie[24])))
+                             }
+                           }
```

#### 2051. `bundles/bloxd.io/main.js` (Changed code · before: `L29444-L29492` → after: `L29486-L29514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29486-L29514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L29486-L29514) · [Before (L29444-L29492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L29444-L29492)

```diff
-                     function wP(PP) {
-                       if (!PP) return -jP[2];
-                       const JP = wP(PP.left),
-                         RP = wP(PP.right),
-                         AP = Math.abs(JP - RP);
-                       if (JP === 1 / 0 || RP === 1 / 0 || AP > jP[2]) return 1 / 0;
-                       return Math.max(JP, RP) + jP[2]
-                     }
-                     RP[jP[13]] = jP[1], window[AP(jP[26]) + sP(jP[10]) + sP(110) + "_"] = {
-                       buildCharacterMap: SP,
-                       isAnagrams: GP,
-                       isBalanced: lP,
-                       getHeightBalanced: wP
-                     }
-                   }(), pP === jP[47] && (pP = "v6"), DP = RP[jP[1]]
-                 },
- ... (33 more removed lines; see GitHub link above)
+                           function Re(ee, Qe) {
+                             return je[ie[5]](ee >> Qe & ie[18] | ie[88])
+                           }
+ 
+                           function ne(ee) {
+                             var Qe;
+                             return (4294967168 & ee) == ie[1] ? je[ie[5]](ee) : (Qe = "", (4294965248 & ee) == ie[1] ? Qe = je[ie[5]](ee >> ie[19] & ie[89] | ie[97]) : (4294901760 & ee) == ie[1] ? me(ae(ee), Qe = je[ie[5]](ee >> ie[22] & ie[90] | ie[98]), Qe += Re(ee, ie[19])) :  … [truncated]
+                           }
+ 
+                           function Ye() {
+                             var le;
+                             if (je[-ie[96]] >= je[ie[4]]) {
+                               function ae(...ee) {
+                                 for (me(ee[ie[12]] = ie[2], ee[ie[94]] = 'wYDgQqeCrPOFkbfiRJlB#*W6o7E4%8t,{`Ac/G!.)1H9d>n:"p}30Sv+[V<=]z_&~;L^xKNTXZs?|@yjMm52IuUa$(h', ee[ie[0]] = "" + (ee[ie[1]] || ""), ee[ie[14]] = ee[ie[0]].length, ee[ie[17]] = [], ee[ie[15]] = ie[1], ee[ie[9] … [truncated]
+                                   if (ee[ie[28]] = ee[ie[94]].indexOf(ee[ie[0]][ee[ie[3]]]), ee[ie[28]] !== -ie[2])
+                                     if (ee[ie[95]] < ie[1]) ee[ie[95]] = ee[ie[28]];
+ ... (13 more added lines; see GitHub link above)
```

#### 2052. `bundles/bloxd.io/main.js` (Changed code · before: `L29494-L29496` → after: `L29516-L29518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29516-L29518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L29516-L29518) · [Before (L29494-L29496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L29494-L29496)

```diff
-                         }
-                         return SP > -jP[2] && AP.push((fP | SP << sP) & jP[12]), yP(AP)
-                       }
+                             if (me(le = je[ie[66]][je[-ie[96]]] & ie[11], je[-ie[96]]++), (le & ie[97]) == ie[88]) return le & ie[18];
+                             throw Error(Me(ie[76]))
+                           }
```

#### 2053. `bundles/bloxd.io/main.js` (Changed code · before: `L29498-L29537` → after: `L29520-L29617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29520-L29617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L29520-L29617) · [Before (L29498-L29537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L29498-L29537)

```diff
-                       function fP(RP) {
-                         return typeof PP[RP] === jP[14] ? PP[RP] = AP(JP[RP]) : PP[RP]
-                       }
-                       RP[jP[13]] = jP[1];
-                       const sP = require("path"),
-                         {
-                           version: SP
-                         } = require("../../package"),
-                         {
-                           version: GP
-                         } = require("@redacted/enterprise-plugin/package"),
-                         {
-                           version: lP
-                         } = require("@redacted/components/package"),
-                         {
-                           sdkVersion: wP
- ... (24 more removed lines; see GitHub link above)
+                           function re(...le) {
+                             if (le[ie[12]] = ie[1], me(le[ie[39]] = ie[48], le[ie[99]] = ie[48], le[ie[4]] = ie[48], le[ie[17]] = ie[48], le[ie[34]] = ie[48]), je[-ie[96]] > je[ie[4]]) {
+                               function Re(ee) {
+                                 var Qe, je, le, Me, ae, Re, ne;
+                                 for (me(Qe = "" + (ee || ""), je = Qe.length, le = [], Me = ie[1], ae = ie[1], Re = -ie[2]), ne = ie[1]; ne < je; ne++) {
+                                   var Ye = '0oHeFds$t`lLwM.YrEU8/O(PxVg;+n!2<[v?qKCpk6RBDN&fm{5|]h^:"3ci>_aZAWuIG%#9~=}@yT7Sj*zQ)J,41Xb'.indexOf(Qe[ne]);
+                                   if (Ye !== -ie[2])
+                                     if (Re < ie[1]) Re = Ye;
+                                     else {
+                                       me(Re += Ye * ie[29], Me |= Re << ae, ae += (Re & ie[30]) > ie[31] ? ie[32] : ie[33]);
+                                       do {
+                                         me(le.push(Me & ie[11]), Me >>= ie[3], ae -= ie[3])
+                                       } while (ae > ie[21]);
+                                       Re = -ie[2]
+                                     }
+                                 }
+ ... (82 more added lines; see GitHub link above)
```

#### 2054. `bundles/bloxd.io/main.js` (Changed code · before: `L29539` → after: `L29619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L29619) · [Before (L29539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L29539)

```diff
-                     AP(117) + "s" in zP && fP(), pP = "v5"
+                     Me(ie[71]) in fe && ae(), Ne = "v6"
```

#### 2055. `bundles/bloxd.io/main.js` (Changed code · before: `L29541` → after: `L29621-L29655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29621-L29655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L29621-L29655) · [Before (L29541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L29541)

```diff
-                   TP = RP[jP[1]]
+                   Se = je
+                 },
+                 [ce(ie[116]) + ce(ie[117])]: ie[47]
+               });
+               let he = window[ce(ie[105])];
+               Object[ce(ie[102]) + ce(ie[103]) + ie[104]](window, ce(ie[105]), {
+                 [ce(ie[106])]: (...je) => (je[ie[12]] = ie[1], function(...je) {
+                   return je[ie[12]] = ie[2], typeof ee[je[ie[1]]] === ie[16] ? ee[je[ie[1]]] = function(...ee) {
+                     for (me(ee[ie[12]] = ie[2], ee[ie[5]] = '3ONf#]B<ohS}jV6rCY.0gWQR$P[q{Ls5c|w"=;_9)i%2mXeHnav>KDlMuzdp?y(J!Ib,EG8*AxFTU:1`Z@^7/+4k&~t', ee[ie[0]] = "" + (ee[ie[1]] || ""), ee[ie[4]] = ee[ie[0]].length, ee[-ie[107]] = [], ee[-ie[110]] = ie[1], ee[ie[9]] = ie[1], … [truncated]
+                       if (ee[ie[109]] = ee[ie[5]].indexOf(ee[ie[0]][ee[-ie[108]]]), ee[ie[109]] !== -ie[2])
+                         if (ee[ie[21]] < ie[1]) ee[ie[21]] = ee[ie[109]];
+                         else {
+                           me(ee[ie[21]] += ee[ie[109]] * ie[29], ee[-ie[110]] |= ee[ie[21]] << ee[ie[9]], ee[ie[9]] += (ee[ie[21]] & ie[30]) > ie[31] ? ie[32] : ie[33]);
+                           do {
+                             me(ee[-ie[107]].push(ee[-ie[110]] & ie[11]), ee[-ie[110]] >>= ie[3], ee[ie[9]] -= ie[3])
+                           } while (ee[ie[9]] > ie[21]);
+ ... (19 more added lines; see GitHub link above)
```

#### 2056. `bundles/bloxd.io/main.js` (Changed code · before: `L29543` → after: `L29657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L29657) · [Before (L29543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L29543)

```diff
-                 [ZP(jP[78]) + ZP(jP[79])]: jP[65]
+                 [ce(ie[116]) + ce(ie[117])]: ie[47]
```

#### 2057. `bundles/bloxd.io/main.js` (Changed code · before: `L29553-L29554` → after: `L29667-L29668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29667-L29668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L29667-L29668) · [Before (L29553-L29554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L29553-L29554)

```diff
-             e: () => sP,
-             h: () => SP,
+             c: () => ae,
+             g: () => Re,
```

#### 2058. `bundles/bloxd.io/main.js` (Changed code · before: `L29557-L29558` → after: `L29671-L29672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29671-L29672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L29671-L29672) · [Before (L29557-L29558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L29557-L29558)

```diff
-           var AP = RP(1509),
-             fP = RP(115);
+           var le = je(1491),
+             Me = je(117);
```

#### 2059. `bundles/bloxd.io/main.js` (Changed code · before: `L29566` → after: `L29680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L29680) · [Before (L29566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L29566)

```diff
-             return null !== RP ? RP : Object.values(JP).includes(PP) ? PP : (0, AP.c)(PP, !fP.featureFlags.canSeeRealPlayerNames)
+             return null !== je ? je : Object.values(Qe).includes(ee) ? ee : (0, le.e)(ee, !Me.featureFlags.canSeeRealPlayerNames)
```

#### 2060. `bundles/bloxd.io/main.js` (Changed code · before: `L29574` → after: `L29688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L29688) · [Before (L29574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L29574)

```diff
-                 RP[AP] = "object" === typeof fP && null !== fP && "entityName" in fP ? SP(fP.entityName, JP) : String(null !== fP && void 0 !== fP ? fP : "")
+                 je[le] = "object" === typeof Me && null !== Me && "entityName" in Me ? Re(Me.entityName, Qe) : String(null !== Me && void 0 !== Me ? Me : "")
```

#### 2061. `bundles/bloxd.io/main.js` (Changed code · before: `L29578` → after: `L29692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L29692) · [Before (L29578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L29578)

```diff
-         }, , , , , , , , , (PP, JP, RP) => {
+         }, , , , , (ee, Qe, je) => {
```

#### 2062. `bundles/bloxd.io/main.js` (Changed code · before: `L29580-L29583` → after: `L29694-L29697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29694-L29697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L29694-L29697) · [Before (L29580-L29583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L29580-L29583)

```diff
-             c: () => jP,
-             g: () => lP,
-             j: () => SP,
-             m: () => sP,
+             e: () => ie,
+             h: () => Ye,
+             l: () => Re,
+             o: () => ae,
```

#### 2063. `bundles/bloxd.io/main.js` (Changed code · before: `L29585` → after: `L29699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L29699) · [Before (L29585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L29585)

```diff
-             s: () => gP
+             q: () => Ke
```

#### 2064. `bundles/bloxd.io/main.js` (Changed code · before: `L29587-L29588` → after: `L29701-L29702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29701-L29702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L29701-L29702) · [Before (L29587-L29588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L29587-L29588)

```diff
-           var AP = RP(457),
-             fP = RP(1479);
+           var le = je(450),
+             Me = je(1457);
```

#### 2065. `bundles/bloxd.io/main.js` (Changed code · before: `L29595` → after: `L29709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L29709) · [Before (L29595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L29595)

```diff
-             return `${(0,AP.xc)(AP.me)}${(0,AP.xc)(AP.pe)}${PP}`
+             return `${(0,le.pc)(le.Ud)}${(0,le.pc)(le.Wd)}${ee}`
```

#### 2066. `bundles/bloxd.io/main.js` (Changed code · before: `L29604-L29608` → after: `L29718-L29722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29718-L29722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L29718-L29722) · [Before (L29604-L29608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L29604-L29608)

```diff
-               lP = null === JP ? sP : `${sP}:${JP}`,
-               wP = null === JP ? SP : `${SP}:${JP}`,
-               IP = (0, fP.b)(lP, 0, AP.me.length),
-               gP = (0, fP.b)(wP, 0, AP.pe.length),
-               jP = `${AP.me[IP]}${AP.pe[gP]}`;
+               Ye = null === Qe ? ae : `${ae}:${Qe}`,
+               re = null === Qe ? Re : `${Re}:${Qe}`,
+               oe = (0, Me.b)(Ye, 0, le.Ud.length),
+               Ke = (0, Me.b)(re, 0, le.Wd.length),
+               ie = `${le.Ud[oe]}${le.Wd[Ke]}`;
```

#### 2067. `bundles/bloxd.io/main.js` (Changed code · before: `L29610` → after: `L29724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L29724) · [Before (L29610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L29610)

```diff
-             return `${jP}${(0,fP.b)(`${PP}:${JP}`,0,Math.pow(10,GP))}`
+             return `${ie}${(0,Me.b)(`${ee}:${Qe}`,0,Math.pow(10,ne))}`
```

#### 2068. `bundles/bloxd.io/main.js` (Changed code · before: `L29626-L29629` → after: `L29740-L29743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29740-L29743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L29740-L29743) · [Before (L29626-L29629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L29626-L29629)

```diff
-           AP.me.forEach((PP => {
-             if (PP.length > 7) throw new Error(`random name adjective ${PP} is too long`)
-           })), AP.pe.forEach((PP => {
-             if (PP.length > 7) throw new Error(`random name noun ${PP} is too long`)
+           le.Ud.forEach((ee => {
+             if (ee.length > 7) throw new Error(`random name adjective ${ee} is too long`)
+           })), le.Wd.forEach((ee => {
+             if (ee.length > 7) throw new Error(`random name noun ${ee} is too long`)
```

#### 2069. `bundles/bloxd.io/main.js` (Changed code · before: `L29631` → after: `L29745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L29745) · [Before (L29631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L29631)

```diff
-         }, , , , (PP, JP, RP) => {
+         }, , , , , (ee, Qe, je) => {
```

#### 2070. `bundles/bloxd.io/main.js` (Changed code · before: `L29635-L29636` → after: `L29749-L29750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29749-L29750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L29749-L29750) · [Before (L29635-L29636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L29635-L29636)

```diff
-           var AP = RP(71),
-             fP = RP(1337),
+           var le = je(69),
+             Me = je(1315),
```

#### 2071. `bundles/bloxd.io/main.js` (Changed code · before: `L29638-L29641` → after: `L29752-L29755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29752-L29755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L29752-L29755) · [Before (L29638-L29641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L29638-L29641)

```diff
-             SP = RP(1521),
-             GP = RP(16),
-             lP = RP(1523),
-             wP = RP(1528);
+             Re = je(1504),
+             ne = je(20),
+             Ye = je(1508),
+             re = je(1512);
```

#### 2072. `bundles/bloxd.io/main.js` (Changed code · before: `L29644` → after: `L29758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L29758) · [Before (L29644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L29644)

```diff
-             return Array.from(PP.querySelectorAll(wP.b)).filter((PP => PP.tabIndex >= 0 && !PP.matches(":disabled") && (!("checkVisibility" in PP) || PP.checkVisibility())))
+             return Array.from(ee.querySelectorAll(re.c)).filter((ee => ee.tabIndex >= 0 && !ee.matches(":disabled") && (!("checkVisibility" in ee) || ee.checkVisibility())))
```

#### 2073. `bundles/bloxd.io/main.js` (Changed code · before: `L29658` → after: `L29772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L29772) · [Before (L29658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L29658)

```diff
-           var vP = RP(1536);
+           var Ae = je(1515);
```

#### 2074. `bundles/bloxd.io/main.js` (Changed code · before: `L29675` → after: `L29789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L29789) · [Before (L29675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L29675)

```diff
-             (0, SP.t)("popup", ZP, xP ? null : RP),
+             (0, Re.u)("popup", ce, Pe ? null : je),
```

#### 2075. `bundles/bloxd.io/main.js` (Changed code · before: `L29710` → after: `L29824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L29824) · [Before (L29710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L29710)

```diff
-             } = (0, GP.q)(["isTouchScreen"]), TP = LP && DP;
+             } = (0, ne.n)(["isTouchScreen"]), he = me && Se;
```

#### 2076. `bundles/bloxd.io/main.js` (Changed code · before: `L29715` → after: `L29829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L29829) · [Before (L29715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L29715)

```diff
-               const RP = (0, lP.d)((RP => {
+               const je = (0, Ye.c)((je => {
```

#### 2077. `bundles/bloxd.io/main.js` (Changed code · before: `L29720` → after: `L29834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L29834) · [Before (L29720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L29720)

```diff
-                 if (PP.style.setProperty("--visible-top", `${AP}px`), PP.style.setProperty("--visible-height", `${fP}px`), fP !== JP) {
+                 if (ee.style.setProperty("--visible-top", `${le}px`), ee.style.setProperty("--visible-height", `${Me}px`), Me !== Qe) {
```

#### 2078. `bundles/bloxd.io/main.js` (Changed code · before: `L29749` → after: `L29863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L29863) · [Before (L29749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L29749)

```diff
-                   className: `MiddleScreenPopup AnimFadeInScaleUp SmallTextLight ${yP}`,
+                   className: `MiddleScreenPopup AnimFadeInScaleUp SmallTextLight ${we}`,
```

#### 2079. `bundles/bloxd.io/main.js` (Changed code · before: `L29758` → after: `L29872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L29872) · [Before (L29758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L29758)

```diff
-             e: () => GP,
+             g: () => ne,
```

#### 2080. `bundles/bloxd.io/main.js` (Changed code · before: `L29763` → after: `L29876-L29877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29876-L29877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L29876-L29877) · [Before (L29763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L29763)

```diff
-             t: () => zP
+             r: () => Me,
+             u: () => fe
```

#### 2081. `bundles/bloxd.io/main.js` (Changed code · before: `L29765` → after: `L29879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L29879) · [Before (L29765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L29765)

```diff
-           var AP = RP(71);
+           var le = je(69);
```

#### 2082. `bundles/bloxd.io/main.js` (Changed code · before: `L29770` → after: `L29884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L29884) · [Before (L29770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L29770)

```diff
-               return null === JP ? PP.id : "string" === typeof JP ? JP : JP()
+               return null === Qe ? ee.id : "string" === typeof Qe ? Qe : Qe()
```

#### 2083. `bundles/bloxd.io/main.js` (Changed code · before: `L29801` → after: `L29915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L29915) · [Before (L29801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L29801)

```diff
-             GP.current || (yP++, GP.current = `${PP}-${yP}`);
+             ne.current || (we++, ne.current = `${ee}-${we}`);
```

#### 2084. `bundles/bloxd.io/main.js` (Changed code · before: `L29822` → after: `L29936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L29936) · [Before (L29822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L29822)

```diff
-                   return "function" === typeof PP ? PP() : null !== PP && void 0 !== PP ? PP : RP
+                   return "function" === typeof ee ? ee() : null !== ee && void 0 !== ee ? ee : je
```

#### 2085. `bundles/bloxd.io/main.js` (Changed code · before: `L29828` → after: `L29942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L29942) · [Before (L29828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L29828)

```diff
-         }, , (PP, JP, RP) => {
+         }, , , , (ee, Qe, je) => {
```

#### 2086. `bundles/bloxd.io/main.js` (Changed code · before: `L29844` → after: `L29958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L29958) · [Before (L29844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L29844)

```diff
-             d: () => AP
+             c: () => le
```

#### 2087. `bundles/bloxd.io/main.js` (Changed code · before: `L29846` → after: `L29960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L29960) · [Before (L29846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L29846)

```diff
-         }, , , , , (PP, JP, RP) => {
+         }, , , , (ee, Qe, je) => {
```

#### 2088. `bundles/bloxd.io/main.js` (Changed code · before: `L29848` → after: `L29962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L29962) · [Before (L29848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L29848)

```diff
-             b: () => AP
+             c: () => le
```

#### 2089. `bundles/bloxd.io/main.js` (Changed code · before: `L29851-L29855` → after: `L29965-L29969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29965-L29969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L29965-L29969) · [Before (L29851-L29855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L29851-L29855)

```diff
-         }, , , , , , , , (PP, JP, RP) => {
-           PP.exports = RP(1543)
-         }, , , , , , , (PP, JP, RP) => {
-           RP(87);
-           var AP = RP(71),
+         }, , , (ee, Qe, je) => {
+           ee.exports = je(1517)
+         }, , (ee, Qe, je) => {
+           je(82);
+           var le = je(69),
```

#### 2090. `bundles/bloxd.io/main.js` (Changed code · before: `L29887` → after: `L30001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L30001) · [Before (L29887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L29887)

```diff
-         }, , , , , (PP, JP, RP) => {
+         }, , , , (ee, Qe, je) => {
```

#### 2091. `bundles/bloxd.io/main.js` (Changed code · before: `L29889` → after: `L30003-L30004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30003-L30004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L30003-L30004) · [Before (L29889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L29889)

```diff
-             d: () => sP,
+             b: () => ae,
+             f: () => fe,
```

#### 2092. `bundles/bloxd.io/main.js` (Changed code · before: `L29893-L29894` → after: `L30009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L30009) · [Before (L29893-L29894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L29893-L29894)

```diff
-             m: () => IP,
-             o: () => pP,
+             n: () => Ke,
```

#### 2093. `bundles/bloxd.io/main.js` (Changed code · before: `L29896-L29897` → after: `L30011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L30011) · [Before (L29896-L29897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L29896-L29897)

```diff
-             q: () => wP,
-             r: () => vP
+             s: () => Ae
```

#### 2094. `bundles/bloxd.io/main.js` (Changed code · before: `L29899-L29900` → after: `L30013-L30014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30013-L30014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L30013-L30014) · [Before (L29899-L29900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L29899-L29900)

```diff
-           var AP = RP(1551),
-             fP = RP(1554);
+           var le = je(1529),
+             Me = je(1532);
```

#### 2095. `bundles/bloxd.io/main.js` (Changed code · before: `L29903-L29904` → after: `L30017-L30018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30017-L30018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L30017-L30018) · [Before (L29903-L29904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L29903-L29904)

```diff
-             GP = new AP.e,
-             lP = new AP.e;
+             ne = new le.b,
+             Ye = new le.b;
```

#### 2096. `bundles/bloxd.io/main.js` (Changed code · before: `L29908` → after: `L30022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L30022) · [Before (L29908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L29908)

```diff
-             SP.set(PP, JP), (0, fP.U)().pointerUnlockRequestsChanged(), GP.callEach(JP, "a pointer unlock request listener")
+             Re.set(ee, Qe), (0, Me.ab)().pointerUnlockRequestsChanged(), ne.callEach(Qe, "a pointer unlock request listener")
```

#### 2097. `bundles/bloxd.io/main.js` (Changed code · before: `L29916` → after: `L30030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L30030) · [Before (L29916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L29916)

```diff
-             SP.delete(PP), (0, fP.U)().pointerUnlockRequestsChanged(), lP.callEach(void 0, "a pointer unlock removal listener")
+             Re.delete(ee), (0, Me.ab)().pointerUnlockRequestsChanged(), Ye.callEach(void 0, "a pointer unlock removal listener")
```

#### 2098. `bundles/bloxd.io/main.js` (Changed code · before: `L29945` → after: `L30059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L30059) · [Before (L29945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L29945)

```diff
-         }, , , (PP, JP, RP) => {
+         }, , , , , , , , (ee, Qe, je) => {
```

#### 2099. `bundles/bloxd.io/main.js` (Changed code · before: `L29947` → after: `L30061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L30061) · [Before (L29947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L29947)

```diff
-             e: () => AP
+             b: () => le
```

#### 2100. `bundles/bloxd.io/main.js` (Changed code · before: `L29968` → after: `L30082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L30082) · [Before (L29968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L29968)

```diff
-                   console.error(`Error in ${JP}:`, fP)
+                   console.error(`Error in ${Qe}:`, Me)
```

#### 2101. `bundles/bloxd.io/main.js` (Changed code · before: `L29988-L29989` → after: `L30103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L30103) · [Before (L29988-L29989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L29988-L29989)

```diff
-             I: () => FP,
-             K: () => kP,
+             J: () => te,
```

#### 2102. `bundles/bloxd.io/main.js` (Changed code · before: `L29992-L29993` → after: `L30106-L30107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30106-L30107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L30106-L30107) · [Before (L29992-L29993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L29992-L29993)

```diff
-             Q: () => yP,
-             U: () => IP,
+             O: () => Ce,
+             S: () => ye,
```

#### 2103. `bundles/bloxd.io/main.js` (Changed code · before: `L29995` → after: `L30109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L30109) · [Before (L29995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L29995)

```diff
-             _: () => cP,
+             X: () => Ie,
```

#### 2104. `bundles/bloxd.io/main.js` (Changed code · before: `L29997-L29999` → after: `L30111-L30114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30111-L30114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L30111-L30114) · [Before (L29997-L29999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L29997-L29999)

```diff
-             bb: () => SP,
-             e: () => xP,
-             f: () => pP,
+             b: () => Pe,
+             cb: () => ae,
+             d: () => Ne,
+             fb: () => We,
```

#### 2105. `bundles/bloxd.io/main.js` (Changed code · before: `L30001` → after: `L30116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L30116) · [Before (L30001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L30001)

```diff
-             j: () => ZP,
+             jb: () => re,
```

#### 2106. `bundles/bloxd.io/main.js` (Changed code · before: `L30003-L30005` → after: `L30118-L30120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30118-L30120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L30118-L30120) · [Before (L30003-L30005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L30003-L30005)

```diff
-             l: () => aP,
-             n: () => DP,
-             q: () => LP,
+             mb: () => Re,
+             o: () => fe,
+             r: () => Fe,
```

#### 2107. `bundles/bloxd.io/main.js` (Changed code · before: `L30007-L30008` → after: `L30122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L30122) · [Before (L30007-L30008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L30007-L30008)

```diff
-             v: () => WP,
-             x: () => hP
+             w: () => me
```

#### 2108. `bundles/bloxd.io/main.js` (Changed code · before: `L30010-L30011` → after: `L30124-L30125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30124-L30125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L30124-L30125) · [Before (L30010-L30011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L30010-L30011)

```diff
-           var AP = RP(23),
-             fP = RP(1551);
+           var le = je(28),
+             Me = je(1529);
```

#### 2109. `bundles/bloxd.io/main.js` (Changed code · before: `L30014` → after: `L30128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L30128) · [Before (L30014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L30014)

```diff
-             PP.left = JP ? `${JP.rect.left}px` : "0px", PP.top = JP ? `${JP.rect.top}px` : "0px", PP.right = JP ? "auto" : "0px", PP.bottom = JP ? "auto" : "0px", PP.width = JP ? `${JP.bufferSize.width}px` : "", PP.height = JP ? `${JP.bufferSize.height}px` : RP
+             ee.left = Qe ? `${Qe.rect.left}px` : "0px", ee.top = Qe ? `${Qe.rect.top}px` : "0px", ee.right = Qe ? "auto" : "0px", ee.bottom = Qe ? "auto" : "0px", ee.width = Qe ? `${Qe.bufferSize.width}px` : "", ee.height = Qe ? `${Qe.bufferSize.height}px` : je
```

#### 2110. `bundles/bloxd.io/main.js` (Changed code · before: `L30020` → after: `L30134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L30134) · [Before (L30020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L30020)

```diff
-             PP.transformOrigin = "0 0", PP.transform = 1 !== RP || 1 !== AP ? `scale(${RP}, ${AP})` : ""
+             ee.transformOrigin = "0 0", ee.transform = 1 !== je || 1 !== le ? `scale(${je}, ${le})` : ""
```

#### 2111. `bundles/bloxd.io/main.js` (Changed code · before: `L30029` → after: `L30143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L30143) · [Before (L30029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L30029)

```diff
-               GP = PP ? JP : null
+               ne = ee ? Qe : null
```

#### 2112. `bundles/bloxd.io/main.js` (Changed code · before: `L30041` → after: `L30155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L30155) · [Before (L30041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L30041)

```diff
-           const gP = new fP.e;
+           const Ke = new Me.b;
```

#### 2113. `bundles/bloxd.io/main.js` (Changed code · before: `L30058` → after: `L30172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L30172) · [Before (L30058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L30058)

```diff
-             AP.m.lg("gamePlayable")
+             le.i.iK("gamePlayable")
```

#### 2114. `bundles/bloxd.io/main.js` (Changed code · before: `L30064` → after: `L30178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L30178) · [Before (L30064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L30064)

```diff
-             AP.m.lg(ZP)
+             le.i.iK(ce)
```

#### 2115. `bundles/bloxd.io/main.js` (Changed code · before: `L30068` → after: `L30182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L30182) · [Before (L30068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L30068)

```diff
-             AP.m.lg("gameJoined")
+             le.i.iK("gameJoined")
```

#### 2116. `bundles/bloxd.io/main.js` (Changed code · before: `L30072` → after: `L30186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L30186) · [Before (L30072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L30072)

```diff
-             AP.m.lg("wasmLoadStep", {
+             le.i.iK("wasmLoadStep", {
```

#### 2117. `bundles/bloxd.io/main.js` (Changed code · before: `L30080` → after: `L30194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L30194) · [Before (L30080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L30080)

```diff
-             AP.m.lg("wasmLoadStep", {
+             le.i.iK("wasmLoadStep", {
```

#### 2118. `bundles/bloxd.io/main.js` (Changed code · before: `L30088` → after: `L30202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L30202) · [Before (L30088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L30088)

```diff
-             AP.m.lg("gameCodeLoaded", PP)
+             le.i.iK("gameCodeLoaded", ee)
```

#### 2119. `bundles/bloxd.io/main.js` (Changed code · before: `L30092` → after: `L30206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L30206) · [Before (L30092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L30092)

```diff
-             AP.m.lg("midFramesFallBack", PP)
+             le.i.iK("midFramesFallBack", ee)
```

#### 2120. `bundles/bloxd.io/main.js` (Changed code · before: `L30096` → after: `L30210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L30210) · [Before (L30096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L30096)

```diff
-             AP.m.lg("viewWait", PP)
+             le.i.iK("viewWait", ee)
```

#### 2121. `bundles/bloxd.io/main.js` (Changed code · before: `L30100` → after: `L30214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L30214) · [Before (L30100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L30100)

```diff
-             AP.m.lg("joinAdHoldEnded")
+             le.i.iK("joinAdHoldEnded")
```

#### 2122. `bundles/bloxd.io/main.js` (Changed code · before: `L30110` → after: `L30224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L30224) · [Before (L30110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L30110)

```diff
-               this.watch = JP, this.listeners = new fP.e, this.stop = null, this.label = void 0, this.fire = PP => {
+               this.watch = Qe, this.listeners = new Me.b, this.stop = null, this.label = void 0, this.fire = ee => {
```

#### 2123. `bundles/bloxd.io/main.js` (Changed code · before: `L30112` → after: `L30226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L30226) · [Before (L30112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L30112)

```diff
-               }, this.label = `a shell ${PP} listener`
+               }, this.label = `a shell ${ee} listener`
```

#### 2124. `bundles/bloxd.io/main.js` (Changed code · before: `L30156` → after: `L30270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L30270) · [Before (L30156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L30156)

```diff
-         }, , (PP, JP, RP) => {
+         }, , , , , , , (ee, Qe, je) => {
```

#### 2125. `bundles/bloxd.io/main.js` (Changed code · before: `L30162` → after: `L30276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L30276) · [Before (L30162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L30162)

```diff
-             kz: () => VP,
+             Ef: () => ue,
```

#### 2126. `bundles/bloxd.io/main.js` (Changed code · before: `L30173-L30182` → after: `L30287-L30296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30287-L30296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L30287-L30296) · [Before (L30173-L30182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L30173-L30182)

```diff
-           var AP = RP(416),
-             fP = RP(770),
-             sP = RP(1462),
-             SP = RP(1102),
-             GP = RP(1077),
-             lP = RP(832),
-             wP = RP(1559),
-             IP = RP(1070),
-             gP = RP(1563),
-             jP = RP(1571);
+           var le = je(409),
+             Me = je(742),
+             ae = je(1432),
+             Re = je(1065),
+             ne = je(1048),
+             Ye = je(799),
+             re = je(1543),
+             oe = je(1039),
+             Ke = je(1552),
+             ie = je(1557);
```

#### 2127. `bundles/bloxd.io/main.js` (Changed code · before: `L30196` → after: `L30310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L30310) · [Before (L30196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L30196)

```diff
-             return HP() && ((0, AP.f)() || PP() < yP)
+             return pe() && ((0, le.g)() || ee() < we)
```

#### 2128. `bundles/bloxd.io/main.js` (Changed code · before: `L30214` → after: `L30328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L30328) · [Before (L30214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L30214)

```diff
-             const RP = null !== (JP = PP.toLowerCase().split("/")[1]) && void 0 !== JP ? JP : "";
+             const je = null !== (Qe = ee.toLowerCase().split("/")[1]) && void 0 !== Qe ? Qe : "";
```

#### 2129. `bundles/bloxd.io/main.js` (Changed code · before: `L30232` → after: `L30346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L30346) · [Before (L30232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L30232)

```diff
-                   filename: `app:///wasm/${AP[1]}`,
+                   filename: `app:///wasm/${le[1]}`,
```

#### 2130. `bundles/bloxd.io/main.js` (Changed code · before: `L30238` → after: `L30352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L30352) · [Before (L30238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L30238)

```diff
-                   filename: `app:///${PP.filename.slice(JP.length).split(/[?#]/)[0]}`
+                   filename: `app:///${ee.filename.slice(Qe.length).split(/[?#]/)[0]}`
```

#### 2131. `bundles/bloxd.io/main.js` (Changed code · before: `L30263-L30264` → after: `L30377-L30378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30377-L30378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L30377-L30378) · [Before (L30263-L30264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L30263-L30264)

```diff
-                 const PP = (null !== (JP = null === AP || void 0 === AP ? void 0 : AP.frames) && void 0 !== JP ? JP : []).find((PP => pP.test(PP.filename)));
-                 if (PP && (0, wP.s)(PP.filename)) return null
+                 const ee = (null !== (Qe = null === le || void 0 === le ? void 0 : le.frames) && void 0 !== Qe ? Qe : []).find((ee => Ne.test(ee.filename)));
+                 if (ee && (0, re.v)(ee.filename)) return null
```

#### 2132. `bundles/bloxd.io/main.js` (Changed code · before: `L30286-L30288` → after: `L30400-L30402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30400-L30402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L30400-L30402) · [Before (L30286-L30288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L30286-L30288)

```diff
-               AP && (RP.longest_script_source_url = (0, jP.w)(AP));
-               fP && (RP.longest_script_invoker = (0, jP.m)(fP, sP));
-               SP && (RP.longest_script_source_function_name = (0, jP.j)(SP));
+               le && (je.longest_script_source_url = (0, ie.o)(le));
+               Me && (je.longest_script_invoker = (0, ie.h)(Me, ae));
+               Re && (je.longest_script_source_function_name = (0, ie.f)(Re));
```

#### 2133. `bundles/bloxd.io/main.js` (Changed code · before: `L30290` → after: `L30404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L30404) · [Before (L30290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L30290)

```diff
-               "number" === typeof GP && Object.assign(RP, (0, gP.b)(GP, RP));
+               "number" === typeof ne && Object.assign(je, (0, Ke.c)(ne, je));
```

#### 2134. `bundles/bloxd.io/main.js` (Changed code · before: `L30327-L30328` → after: `L30441-L30442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30441-L30442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L30441-L30442) · [Before (L30327-L30328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L30327-L30328)

```diff
-             return WP ??= RP.e(41).then((() => RP(8777))).then((PP => PP.initializeFaro({
-               url: (0, lP.isThroughDiscordProxy)() ? `https://${sP.d.discordDomain}/jotunn/r` : vP,
+             return Be ??= je.e(41).then((() => je(8719))).then((ee => ee.initializeFaro({
+               url: (0, Ye.isThroughDiscordProxy)() ? `https://${ae.c.discordDomain}/jotunn/r` : Ae,
```

#### 2135. `bundles/bloxd.io/main.js` (Changed code · before: `L30331-L30333` → after: `L30445-L30447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30445-L30447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L30445-L30447) · [Before (L30331-L30333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L30331-L30333)

```diff
-                 version: String(fP.c),
-                 release: String(fP.c),
-                 environment: (0, AP.f)() ? "preprod" : "prod"
+                 version: String(Me.b),
+                 release: String(Me.b),
+                 environment: (0, le.g)() ? "preprod" : "prod"
```

#### 2136. `bundles/bloxd.io/main.js` (Changed code · before: `L30377` → after: `L30491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L30491) · [Before (L30377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L30377)

```diff
-                   sP = null !== (JP = (0, IP.peekVisitSessionId)()) && void 0 !== JP ? JP : null === fP || void 0 === fP ? void 0 : fP.id;
+                   ae = null !== (Qe = (0, oe.peekVisitSessionId)()) && void 0 !== Qe ? Qe : null === Me || void 0 === Me ? void 0 : Me.id;
```

#### 2137. `bundles/bloxd.io/main.js` (Changed code · before: `L30402` → after: `L30516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L30516) · [Before (L30402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L30402)

```diff
-             nP && ((0, gP.g)(), MP((() => {}), "Failed to start web vitals logging"))
+             ve && ((0, Ke.h)(), Xe((() => {}), "Failed to start web vitals logging"))
```

#### 2138. `bundles/bloxd.io/main.js` (Changed code · before: `L30441` → after: `L30555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L30555) · [Before (L30441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L30441)

```diff
-                   ...(0, GP.c)(),
+                   ...(0, ne.b)(),
```

#### 2139. `bundles/bloxd.io/main.js` (Changed code · before: `L30445` → after: `L30559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L30559) · [Before (L30445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L30445)

```diff
-                   return PP instanceof Error ? PP : new Error("string" === typeof PP ? PP : String(PP))
+                   return ee instanceof Error ? ee : new Error("string" === typeof ee ? ee : String(ee))
```

#### 2140. `bundles/bloxd.io/main.js` (Changed code · before: `L30447-L30449` → after: `L30561-L30563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30561-L30563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L30561-L30563) · [Before (L30447-L30449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L30447-L30449)

```diff
-                 fP = `${AP.name}: ${AP.message}`;
-               if ((0, wP.m)(fP)) return;
-               const sP = `${fP}|${JSON.stringify(RP)}`,
+                 Me = `${le.name}: ${le.message}`;
+               if ((0, re.p)(Me)) return;
+               const ae = `${Me}|${JSON.stringify(je)}`,
```

#### 2141. `bundles/bloxd.io/main.js` (Changed code · before: `L30466` → after: `L30580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L30580) · [Before (L30466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L30466)

```diff
-         }, , , (PP, JP, RP) => {
+         }, , , , (ee, Qe, je) => {
```

#### 2142. `bundles/bloxd.io/main.js` (Changed code · before: `L30473` → after: `L30586-L30587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30586-L30587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L30586-L30587) · [Before (L30473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L30473)

```diff
-             s: () => SP
+             r: () => Ye,
+             v: () => Re
```

#### 2143. `bundles/bloxd.io/main.js` (Changed code · before: `L30495` → after: `L30609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L30609) · [Before (L30495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L30495)

```diff
-         }, , , , (PP, JP, RP) => {
+         }, , , , , , , , , (ee, Qe, je) => {
```

#### 2144. `bundles/bloxd.io/main.js` (Changed code · before: `L30499` → after: `L30612-L30613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30612-L30613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/main.js#L30612-L30613) · [Before (L30499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/main.js#L30499)

```diff
-             g: () => zP
+             g: () => me,
+             h: () => fe
```
