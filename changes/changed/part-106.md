# Changed — Bundle Modifications Report (Part 106 / 106)

- **Updated at**: `2026-12-15T01:35 JST`
- **Part**: `106 / 106` (**25** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 105](part-105.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/main.js` (li2brt.08939313 → wzxp2c.0107583b · continued)

- **File**: `bundles/preprod.bloxd.io/main.js` (2174 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78)

#### 2150. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31703` → after: `L31874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/main.js#L31874) · [Before (L31703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/main.js#L31703)

```diff
-             })), console.log(`[debug] topics on: ${[...wT].join(", ")} (version ${dT.c}). Run bloxdDebug.save() to download the log; open the page with ?debug=off to stop.`)) : null !== VT && (GT = VT), GT
+             })), console.log(`[debug] topics on: ${[...op].join(", ")} (version ${Zp.e}). Run bloxdDebug.save() to download the log; open the page with ?debug=off to stop.`)) : null !== Ip && (ap = Ip), ap
```

#### 2151. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31707` → after: `L31878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/main.js#L31878) · [Before (L31707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/main.js#L31707)

```diff
-             null === GT ? VT = TT : console.warn("A diag claim's debug topics came after the page read its topics, so they stay off")
+             null === ap ? Ip = pp : console.warn("A diag claim's debug topics came after the page read its topics, so they stay off")
```

#### 2152. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31724` → after: `L31895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/main.js#L31895) · [Before (L31724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/main.js#L31724)

```diff
-             return RT(), null !== (wT = null === (NT = oT) || void 0 === NT ? void 0 : NT.get(TT)) && void 0 !== wT ? wT : null
+             return ip(), null !== (op = null === (gp = Bp) || void 0 === gp ? void 0 : gp.get(pp)) && void 0 !== op ? op : null
```

#### 2153. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31729` → after: `L31900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/main.js#L31900) · [Before (L31729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/main.js#L31729)

```diff
-             const dT = `[debug:${TT}] ${wT}`;
+             const Zp = `[debug:${pp}] ${op}`;
```

#### 2154. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31731` → after: `L31902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/main.js#L31902) · [Before (L31731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/main.js#L31731)

```diff
-             const yT = `${(new Date).toISOString()} ${dT}`;
+             const Tp = `${(new Date).toISOString()} ${Zp}`;
```

#### 2155. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31760` → after: `L31931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/main.js#L31931) · [Before (L31760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/main.js#L31760)

```diff
-             return mT.length < YT ? mT : [...mT.slice(WT), ...mT.slice(0, WT)]
+             return bp.length < Dp ? bp : [...bp.slice(jp), ...bp.slice(0, jp)]
```

#### 2156. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31765` → after: `L31936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/main.js#L31936) · [Before (L31765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/main.js#L31765)

```diff
-             const NT = [`Bloxd debug log: ${[...RT()].join(",")}`, `version ${dT.c}`, `page ${window.location.href}`, `ua ${navigator.userAgent}`, ...null !== (TT = null === (wT = FT) || void 0 === wT ? void 0 : wT()) && void 0 !== TT ? TT : ["device lines not loaded"]],
+             const gp = [`Bloxd debug log: ${[...ip()].join(",")}`, `version ${Zp.e}`, `page ${window.location.href}`, `ua ${navigator.userAgent}`, ...null !== (pp = null === (op = Cp) || void 0 === op ? void 0 : op()) && void 0 !== pp ? pp : ["device lines not loaded"]],
```

#### 2157. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31768` → after: `L31939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/main.js#L31939) · [Before (L31768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/main.js#L31768)

```diff
-                 return `\n== ${wT} ==\n${NT}`
+                 return `\n== ${op} ==\n${gp}`
```

#### 2158. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31785` → after: `L31956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/main.js#L31956) · [Before (L31785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/main.js#L31785)

```diff
-         }, , , , , , , , , (TT, wT, NT) => {
+         }, , , , , (pp, op, gp) => {
```

#### 2159. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31788` → after: `L31959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/main.js#L31959) · [Before (L31788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/main.js#L31788)

```diff
-             return null !== (TT = null === (wT = performance.getEntriesByType("navigation")[0]) || void 0 === wT ? void 0 : wT.activationStart) && void 0 !== TT ? TT : 0
+             return null !== (pp = null === (op = performance.getEntriesByType("navigation")[0]) || void 0 === op ? void 0 : op.activationStart) && void 0 !== pp ? pp : 0
```

#### 2160. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31791` → after: `L31962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/main.js#L31962) · [Before (L31791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/main.js#L31791)

```diff
-             d: () => dT
+             c: () => Zp
```

#### 2161. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31793` → after: `L31964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/main.js#L31964) · [Before (L31793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/main.js#L31793)

```diff
-         }, , , , , (TT, wT, NT) => {
+         }, , (pp, op, gp) => {
```

#### 2162. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31795` → after: `L31966-L31967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31966-L31967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/main.js#L31966-L31967) · [Before (L31795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/main.js#L31795)

```diff
-             e: () => GT,
+             d: () => ap,
+             g: () => Up,
```

#### 2163. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31797-L31798` → after: `L31969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/main.js#L31969) · [Before (L31797-L31798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/main.js#L31797-L31798)

```diff
-             j: () => DT,
-             k: () => RT
+             j: () => ip
```

#### 2164. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31800-L31802` → after: `L31971-L31973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31971-L31973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/main.js#L31971-L31973) · [Before (L31800-L31802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/main.js#L31800-L31802)

```diff
-           var dT = NT(1597),
-             yT = NT(1617);
-           const rT = [...dT.c, "googletagservices.com", "adservice.google", "imasdk.googleapis.com", "nitropay", "amazon-adsystem.com", "adnxs.com", "pubmatic.com", "rubiconproject.com", "criteo", "casalemedia.com", "openx.net", "adsrvr.org", "page-kit.io", "3lift.com", "sharethr … [truncated]
+           var Zp = gp(1722),
+             Tp = gp(1740);
+           const zp = [...Zp.d, "googletagservices.com", "adservice.google", "imasdk.googleapis.com", "nitropay", "amazon-adsystem.com", "adnxs.com", "pubmatic.com", "rubiconproject.com", "criteo", "casalemedia.com", "openx.net", "adsrvr.org", "page-kit.io", "3lift.com", "sharethr … [truncated]
```

#### 2165. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31817-L31819` → after: `L31988-L31990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31988-L31990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/main.js#L31988-L31990) · [Before (L31817-L31819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/main.js#L31817-L31819)

```diff
-             const oT = `.${yT}`,
-               VT = TT => oT.includes(`.${TT}`);
-             return rT.some(VT) || dT.d.some((TT => NT.pathname.includes(TT))) ? "ad" : xT.some(VT) ? "portal" : YT.some(VT) ? "analytics" : "other"
+             const Bp = `.${Tp}`,
+               Ip = pp => Bp.includes(`.${pp}`);
+             return zp.some(Ip) || Zp.g.some((pp => gp.pathname.includes(pp))) ? "ad" : Op.some(Ip) ? "portal" : Dp.some(Ip) ? "analytics" : "other"
```

#### 2166. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31823` → after: `L31994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/main.js#L31994) · [Before (L31823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/main.js#L31823)

```diff
-             return "finished" === TT ? TT : wT.responseEnd <= NT ? "finished" : "started"
+             return "finished" === pp ? pp : op.responseEnd <= gp ? "finished" : "started"
```

#### 2167. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31830-L31831` → after: `L32001-L32002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R32001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L32001-L32002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/main.js#L32001-L32002) · [Before (L31830-L31831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/main.js#L31830-L31831)

```diff
-             const yT = null !== (NT = TT.split(">").pop()) && void 0 !== NT ? NT : "",
-               rT = yT.startsWith("#") ? "" : null !== (dT = yT.split(".")[0]) && void 0 !== dT ? dT : "";
+             const Tp = null !== (gp = pp.split(">").pop()) && void 0 !== gp ? gp : "",
+               zp = Tp.startsWith("#") ? "" : null !== (Zp = Tp.split(".")[0]) && void 0 !== Zp ? Zp : "";
```

#### 2168. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31883` → after: `L32054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R32054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L32054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/main.js#L32054) · [Before (L31883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/main.js#L31883)

```diff
-               }(NT, TT + (0, yT.d)(), location.hostname, dT, {
+               }(gp, pp + (0, Tp.c)(), location.hostname, Zp, {
```

#### 2169. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31896` → after: `L32067`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R32067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L32067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/main.js#L32067) · [Before (L31896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/main.js#L31896)

```diff
-         }, , , , , (TT, wT, NT) => {
+         }, , , , (pp, op, gp) => {
```

#### 2170. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31898` → after: `L32069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R32069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L32069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/main.js#L32069) · [Before (L31898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/main.js#L31898)

```diff
-             e: () => dT,
+             b: () => Zp,
```

#### 2171. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31903-L31904` → after: `L32075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R32075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L32075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/main.js#L32075) · [Before (L31903-L31904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/main.js#L31903-L31904)

```diff
-             q: () => rT,
-             t: () => YT
+             q: () => Dp
```

#### 2172. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31931` → after: `L32102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R32102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L32102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/main.js#L32102) · [Before (L31931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/main.js#L31931)

```diff
-             return "data:" === wT.protocol ? "data:" : "blob:" === wT.protocol ? `blob:${wT.origin}` : `${wT.protocol}//${wT.host}${wT.pathname}`.slice(0, NT)
+             return "data:" === op.protocol ? "data:" : "blob:" === op.protocol ? `blob:${op.origin}` : `${op.protocol}//${op.host}${op.pathname}`.slice(0, gp)
```

#### 2173. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31936` → after: `L32107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R32107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L32107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/main.js#L32107) · [Before (L31936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/main.js#L31936)

```diff
-             return "classic-script" === wT || "module-script" === wT ? YT(TT, NT) : TT.replace(/(\[src=)(.*)(\][^\]]*)$/, ((TT, wT, NT, dT) => `${wT}${function(TT){let wT;try{wT=new URL(TT)}catch{return""}return""===wT.host?"":`
+             return "classic-script" === op || "module-script" === op ? Dp(pp, gp) : pp.replace(/(\[src=)(.*)(\][^\]]*)$/, ((pp, op, gp, Zp) => `${op}${function(pp){let op;try{op=new URL(pp)}catch{return""}return""===op.host?"":`
```

#### 2174. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31939` → after: `L32110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R32110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L32110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/main.js#L32110) · [Before (L31939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/main.js#L31939)

```diff
-                   } //${wT.host}`}(NT)}${dT}`)).slice(0,NT)}function oT(TT){return TT.slice(0,yT)}class VT{constructor(TT,wT){this.client=TT,this.send=wT,this.worst=null,this.longFrameCount=0,this.sent=!0,this.windowWorst=null,this.windowLongFrameCount=0}onEntry(TT){this.windowLo … [truncated]
+                   } //${op.host}`}(gp)}${Zp}`)).slice(0,gp)}function Bp(pp){return pp.slice(0,Tp)}class Ip{constructor(pp,op){this.client=pp,this.send=op,this.worst=null,this.longFrameCount=0,this.sent=!0,this.windowWorst=null,this.windowLongFrameCount=0}onEntry(pp){this.windowLo … [truncated]
```
