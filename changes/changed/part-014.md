# Changed — Bundle Modifications Report (Part 014 / 080)

- **Updated at**: `2026-12-16T01:15 JST`
- **Part**: `14 / 80` (**292** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 013](part-013.md) · [Part 015 →](part-015.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/294.js` (wzxp2c.0107583b → f5x29.8b65fa83 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/294.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79)

#### 9. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L130-L219` → after: `L349-L359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L349-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/294.js#L349-L359) · [Before (L130-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/294.js#L130-L219)

```diff
-           pp.setCosmetic(Op, null !== (Zp = op.cosmetics[Op]) && void 0 !== Zp ? Zp : (0, ip.c)(Op))
-         }
-         const Tp = Promise.all(Cp.n.map((op => pp.untilDrawn(op)))).then((() => !0)),
-           zp = new Promise((pp => {
-             setTimeout((() => {
-               gp((() => {
-                 pp(!1)
-               }))
-             }), rp)
-           }));
-         return Promise.race([Tp, zp])
-       }(jp, op, zp.c))).then((async pp => {
-         if (!dp && jp.isReady() && await sp() && pp) return (0, Bp.c)(jp.dev.canvas(), (() => !dp && jp.isReady()), ap, Up)
-       })).catch((pp => {
-         console.warn("[loading-character] a figure couldn't draw", pp)
-       })), {
- ... (74 more removed lines; see GitHub link above)
+           return "string" === typeof DD && (null === (JD = (0, sD.j)(DD)) || void 0 === JD ? void 0 : JD.scope) === UD.W
+         }))),
+         FD = xD.g.filter((DD => JD.has(DD)));
+       return [...new Set([...FD, ...JD])].slice(0, zD)
+     }
+   },
+   38950: (DD, JD, FD) => {
+     FD.d(JD, {
+       e: () => kD
+     });
+     const kD = 10
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/295.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/295.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad)

#### 1. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/295.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/295.js#L2)

```diff
- export const ids = [295];
+ export const ids = [293, 295];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L4` → after: `L4-L262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L4-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/295.js#L4-L262) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/295.js#L4)

```diff
-   43186: (pp, op, gp) => {
+   55352: (DD, JD, FD) => {
+     FD.r(JD), FD.d(JD, {
+       GameAchievementsPanel: () => TD,
+       default: () => bD
+     });
+     FD(41656);
+     var kD = FD(66),
+       sD = FD(1319),
+       UD = FD.n(sD),
+       xD = FD(1299),
+       dD = FD(12639),
+       uD = FD(44587),
+       pD = FD(1447),
+       zD = FD(44573),
+       jD = FD(1530),
+       tD = FD(1862),
+ ... (243 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L6-L7` → after: `L264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/295.js#L264) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/295.js#L6-L7)

```diff
-       e: () => Op,
-       f: () => zp
+       e: () => kD
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L9-L952` → after: `L266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/295.js#L266) · [Before (L9-L952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/295.js#L9-L952)

```diff
-     var Zp = gp(2994),
-       Tp = gp(792);
- 
-     function zp(pp, op) {
-       return null !== pp.gameSource && (0, Zp.m)(op, pp.gameSource)
-     }
- 
-     function Op(pp, op) {
-       if (null === pp.gameSource || "" === pp.gameSource || null === op) return !0;
-       const gp = (0, Tp.l)(op) ? (0, Tp.t)(op) : null;
-       return null !== gp && zp(pp, gp)
-     }
-   },
-   43129: (pp, op, gp) => {
-     gp.d(op, {
-       d: () => Dp
- ... (928 more removed lines; see GitHub link above)
+     const kD = 10
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/296.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/296.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L4-L6` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/296.js#L4-L8) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/296.js#L4-L6)

```diff
-   40627: (pp, op, gp) => {
-     gp.r(op), gp.d(op, {
-       rasterNametag: () => Op
+   38972: (DD, JD, FD) => {
+     FD.d(JD, {
+       b: () => SD,
+       e: () => fD,
+       h: () => LD
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L8-L11` → after: `L10-L314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L10-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/296.js#L10-L314) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/296.js#L8-L11)

```diff
-     var Zp = gp(40636),
-       Tp = gp(40642),
-       zp = gp(40728);
-     async function Op(pp) {
+     var kD = FD(1319),
+       sD = FD.n(kD),
+       UD = FD(1988),
+       xD = FD(693),
+       dD = FD(4090),
+       uD = FD(1447),
+       pD = FD(2227),
+       zD = FD(1862),
+       jD = FD(2845),
+       tD = FD(2342),
+       eD = FD(2445),
+       yD = FD(4494),
+       hD = FD(3881),
+       rD = FD(4664),
+       GD = FD(5112),
+       BD = FD(1349);
+ ... (289 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L13-L33` → after: `L316-L434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L316-L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/296.js#L316-L434) · [Before (L13-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/296.js#L13-L33)

```diff
-       await zp.j.load();
-       const gp = {
-           name: pp.name,
-           info: null,
-           colour: null !== (op = pp.nameColour) && void 0 !== op ? op : "default",
-           ranks: pp.ranks,
-           effects: [],
-           health: null,
-           Wa: null,
-           hideNameSeed: null,
-           player: !pp.isYou && void 0 === pp.relation
-         },
-         Op = document.createElement("canvas");
-       Op.getContext("2d", {
-         willReadFrequently: !0
-       });
- ... (5 more removed lines; see GitHub link above)
+       null === (DD = gD) || void 0 === DD || DD.tearDownNotification()
+     }
+     const OD = {
+       held: "gift",
+       claimed: "check",
+       claimable: "gift",
+       needsHyper: "lock",
+       locked: "lock"
+     };
+ 
+     function QD(DD) {
+       var JD;
+       let {
+         reward: FD,
+         rewardKey: sD,
+         confirmedSkipPrice: dD
+ ... (103 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L37-L46` → after: `L483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/296.js#L483) · [Before (L37-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/296.js#L37-L46)

```diff
-   40646: (pp, op, gp) => {
-     function Zp(pp, op, gp) {
-       if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(pp, op).getContext("2d", gp);
-       const Zp = document.createElement("canvas");
-       return Zp.width = pp, Zp.height = op, Zp.getContext("2d", gp)
-     }
- 
-     function Tp(pp, op) {
-       return pp.getContext("2d", op)
-     }
+   38968: (DD, JD, FD) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L50-L51` → after: `L487-L594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L487-L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/296.js#L487-L594) · [Before (L50-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/296.js#L50-L51)

```diff
-     })
-   }
+     });
+     FD(5120);
+     var kD = FD(1902),
+       sD = FD(2326),
+       UD = FD(4915),
+       xD = FD(5147),
+       dD = FD(4518),
+       uD = FD(4975),
+       pD = FD(1349);
+ 
+     function zD(DD, JD, FD, kD, sD) {
+       const xD = (0, pD.jsxs)(pD.Fragment, {
+         children: [(0, pD.jsx)("div", {
+           className: "PremiumCurrencyPurchaseIcon SeasonPassSkipCardIcon",
+           children: (0, pD.jsx)(uD.d, {
+             reward: FD
+ ... (92 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/297.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/297.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e)

#### 1. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L4` → after: `L4-L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L4-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/297.js#L4-L231) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/297.js#L4)

```diff
-   40735: (pp, op, gp) => {
+   55379: (DD, JD, FD) => {
+     FD.r(JD), FD.d(JD, {
+       CharacterCustomisationUI: () => fJ
+     });
+     var kD = FD(66),
+       sD = FD(3876),
+       UD = FD(6261),
+       xD = FD(6225),
+       dD = FD(1385),
+       uD = FD(1393),
+       pD = FD(1319),
+       zD = FD.n(pD),
+       jD = FD(757),
+       tD = FD(702),
+       eD = FD(693),
+       yD = FD(414),
+ ... (212 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L6-L10` → after: `L233-L237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L233-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/297.js#L233-L237) · [Before (L6-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/297.js#L6-L10)

```diff
-       return gp(40739)
-     }
- 
-     function Tp() {
-       return gp(40744)
+       (0, lD.m)({
+         mode: "self",
+         source: "characterCustomisation",
+         openItem: "superRank"
+       })
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L14-L15` → after: `L241-L1111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L241-L1111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/297.js#L241-L1111) · [Before (L14-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/297.js#L14-L15)

```diff
-       return ["pl", "ru", "tr", "uk", "vi"].includes(pp)
-     }
+       let {
+         BD: JD,
+         LD: FD,
+         missingRanks: kD,
+         playerRanks: sD,
+         canBuy: UD,
+         closePopup: xD
+       } = DD;
+       const {
+         t: dD
+       } = (0, hD.I)(), uD = (0, qD.o)(Date.now()), pD = eD.o.find((DD => sD.includes(DD.rank))), zD = dD((void 0 === pD ? uD : (0, qD.j)(pD.id)).nameKey), {
+         title: jD,
+         subtitle: yD,
+         textOpts: rD,
+         soldRankUnlocks: GD
+       } = function(DD, JD, FD, kD) {
+ ... (855 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L19-L20` → after: `L1181-L1202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR1181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L1181-L1202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/297.js#L1181-L1202) · [Before (L19-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/297.js#L19-L20)

```diff
-       g: () => Tp
-     })
+       i: () => dD
+     });
+     var kD = FD(132);
+     const sD = JSON.parse('{"aura_rising_embers":{"offset":[0,-0.51,0],"ownInFirstPerson":false,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[254,11,11,1],"timeFraction":0},{"minColor":[254,192,57,0],"timeFraction":1}],"depth":0.5,"dir1":[-0.2,-1,-0.2]," … [truncated]
+     let UD = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brow … [truncated]
+       xD = sD;
+     new Map, new Map, new Map;
+ 
+     function dD(DD) {
+       var JD;
+       return null !== (JD = (0, kD.b)(UD, DD)) && void 0 !== JD ? JD : null
+     }
+ 
+     function uD(DD) {
+       var JD;
+       return null !== (JD = (0, kD.b)(xD, DD)) && void 0 !== JD ? JD : null
+ ... (6 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L22-L26` → after: `L1204-L1219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR1204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L1204-L1219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/297.js#L1204-L1219) · [Before (L22-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/297.js#L22-L26)

```diff
-   40739: (pp, op, gp) => {
-     pp.exports = gp.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
-   },
-   40744: (pp, op, gp) => {
-     pp.exports = gp.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
+   46524: (DD, JD, FD) => {
+     FD.d(JD, {
+       d: () => UD,
+       e: () => xD
+     });
+     var kD = FD(132),
+       sD = FD(44955);
+ 
+     function UD(DD, JD) {
+       return "pet" === DD || "aura" === DD ? (0, sD.d)(JD, DD) : null
+     }
+ 
+     function xD(DD, JD) {
+       var FD, UD, xD;
+       return null !== (FD = null !== (UD = (0, kD.b)(DD, JD)) && void 0 !== UD ? UD : null === (xD = (0, sD.f)(JD)) || void 0 === xD ? void 0 : xD.ownInFirstPerson) && void 0 !== FD && FD
+     }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/298.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/298.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f)

#### 1. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L4-L8` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/298.js#L4-L7) · [Before (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/298.js#L4-L8)

```diff
-   43549: (pp, op, gp) => {
-     gp.r(op), gp.d(op, {
-       openMobLineupPreview: () => Qp,
-       openMobPreview: () => xp,
-       openPetPreview: () => Ep
+   39089: (DD, JD, FD) => {
+     FD.d(JD, {
+       c: () => sD,
+       d: () => UD
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L10-L29` → after: `L9-L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L9-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/298.js#L9-L118) · [Before (L10-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/298.js#L10-L29)

```diff
-     var Zp = gp(42133),
-       Tp = gp(42425),
-       zp = gp(43555),
-       Op = gp(42738),
-       Dp = gp(42747),
-       ap = gp(42625),
-       Bp = gp(43565),
-       Ip = gp(44455),
-       lp = gp(44464),
-       bp = gp(41204),
-       jp = gp(43570),
-       qp = gp(43585),
-       Cp = gp(43600),
-       ip = gp(43603),
-       Up = gp(43744),
-       rp = gp(43613),
- ... (4 more removed lines; see GitHub link above)
+     var kD = FD(6005);
+ 
+     function sD() {
+       if ("undefined" === typeof BroadcastChannel) return null;
+       const DD = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
+       try {
+         const JD = new BroadcastChannel(kD.g);
+         JD.postMessage({
+           stored: DD
+         }), JD.close()
+       } catch {
+         return null
+       }
+       return DD
+     }
+ 
+ ... (94 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L32-L127` → after: `L121-L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L121-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/298.js#L121-L126) · [Before (L32-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/298.js#L32-L127)

```diff
-       const gp = function(pp) {
-         return pp.flatMap((pp => {
-           var op;
-           let [gp, Zp] = pp;
-           const Tp = void 0 === Zp || null === (op = (0, vp.j)(gp, Zp)) || void 0 === op ? void 0 : op.attachments;
-           return null !== Tp && void 0 !== Tp ? Tp : []
-         }))
-       }(op).map((op => function(pp, op) {
-         const {
-           modelGlb: gp,
-           texture: Zp
-         } = op, Tp = (0, Up.d)(op), zp = `${(0,rp.e)(gp,Zp)}|${Tp.keepTransforms}`;
-         let Op = Sp.get(zp);
-         return Op || (Op = (0, Vp.e)(pp, gp, Zp, Tp).then(Vp.i, (pp => {
-           throw Sp.delete(zp), pp
-         })), Sp.set(zp, Op)), Op
- ... (80 more removed lines; see GitHub link above)
+       if (null === DD || "player" === JD || !yD(DD)) return DD;
+       const FD = {
+         ...DD
+       };
+       return DD.textureOverrides && (FD.textureOverrides = GD(DD.textureOverrides, UD, "texture")), DD.modelOverrides && (FD.modelOverrides = GD(DD.modelOverrides, UD, "model")), DD.skyBoxes && (FD.skyBoxes = GD(DD.skyBoxes, xD, "sky")), DD.customCss && (FD.customCss = function(D … [truncated]
+         const JD = DD => GD(DD, (DD => "string" === typeof DD && !eD(DD)), "CSS"),
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L129-L235` → after: `L128-L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L128-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/298.js#L128-L182) · [Before (L129-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/298.js#L129-L235)

```diff
-             hitBoxDimensions: Hp
-           } = (0, Ip.d)(Tp),
-           Yp = Fp.d / Math.max(Hp.height, Hp.width);
-         if (Xp = (0, ip.g)(Tp, Yp * Sp, !0, !0), Pp.setPosition(Xp, Up, -Hp.height * Yp / 2 + (null !== (op = null === ap || void 0 === ap ? void 0 : ap.lift) && void 0 !== op ? op : 0) * Fp.e, 0), Pp.setRotationEulerY(Xp, Lp), cp.meshApi instanceof yp.e && kp.length > 0) {
-           for (const [pp, op] of kp) cp.meshApi.updatePlayerCosmetic(null, Xp, pp, op, !0);
-           ! function(pp, op) {
-             const gp = (0, dp.g)().sl.fY;
-             for (const {
-                 attachment: zp,
-                 nodes: Op
-               }
-               of pp) {
-               const pp = Op.get(zp.modelNode);
-               if (!pp) {
-                 console.error(`Mob preview: attachment node ${zp.modelNode} not found in ${zp.modelGlb}`);
-                 continue
- ... (91 more removed lines; see GitHub link above)
+             fontFaces: FD,
+             classStyles: kD
+           } = rD(DD) ? DD : {},
+           sD = {};
+         for (const [UD, xD] of Object.entries(rD(kD) ? kD : {})) sD[UD] = JD(xD);
+         return {
+           fontFaces: (Array.isArray(FD) ? FD : []).map(JD),
+           classStyles: sD
+         }
+       }(DD.customCss)), FD
+     }
+ 
+     function rD(DD) {
+       return "object" === typeof DD && null !== DD && !Array.isArray(DD)
+     }
+ 
+ ... (39 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L238-L259` → after: `L185-L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L185-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/298.js#L185-L251) · [Before (L238-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/298.js#L238-L259)

```diff
-         this.preview = void 0, this.view = {
-           figures: [],
-           shown: []
-         }, this.aspect = 1, this.placed = [], this.drawnView = null, this.preview = new Hp(pp, (() => () => {}), .3)
-       }
-       show(pp) {
-         pp.figures !== this.view.figures && this.preload(pp.figures), this.view = pp, this.place()
-       }
-       resize(pp, op) {
-         this.preview.resize(pp, op), this.aspect = pp / op, this.place()
-       }
-       close() {
-         this.preview.close();
-         for (const pp of this.placed) null === pp || void 0 === pp || pp.remove();
-         this.placed = [], this.drawnView = null
-       }
- ... (6 more removed lines; see GitHub link above)
+         this.host = DD, this.ready = void 0, this.state = eD, this.playerPack = null, this.onGamePack = !1, this.confirmGamePack = null, this.skippedKey = null, this.ownAnnouncements = new Set, this.listeners = new Map, this.ownListeners = new Set, this.changes = 0, this.picks =  … [truncated]
+       }
+       readyWithin(DD) {
+         return Promise.race([this.ready, new Promise((JD => {
+           setTimeout(JD, DD)
+         }))])
+       }
+       current() {
+         return this.state
+       }
+       playerState() {
+         return {
+           pack: this.playerPack,
+           gameSource: null
+         }
+       }
+ ... (51 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L261-L263` → after: `L253-L326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L253-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/298.js#L253-L326) · [Before (L261-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/298.js#L261-L263)

```diff
-           of pp) null !== gp && Gp(gp).catch(op), Rp(Wp().ip, Zp).catch(op)
-       }
-       place() {
+         }(2e4);
+         try {
+           const DD = await Promise.race([JD.packKey(uD), yD.passed]);
+           if (null !== DD && this.onGamePack && this.state.gameSource === DD) return void dD();
+           if (null !== DD && DD === this.skippedKey) return void(this.ue || this.picks !== UD || this.usePlayerPack());
+           jD = null === DD ? null : await Promise.race([hD(uD, DD, JD), yD.passed])
+         } catch (BD) {
+           const DD = !this.ue && this.picks === UD && this.holdsOtherGamePack(uD);
+           this.host.warn(`the texture pack of ${uD} didn't load: ${DD?"the player's own shows":"the pack in play stays"}`, BD), DD && this.usePlayerPack(), dD(), eD = {
+             error: BD
+           }
+         } finally {
+           yD.clear()
+         }
+         if (null !== eD) return void(xD() || this.isUsingCustomGameTexturePack(uD) || !await this.retryAfterFailure(uD, eD.error) || xD() || await this.packForGame(DD, JD, void 0, sD));
+         if (xD()) return void dD();
+ ... (58 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L265-L356` → after: `L328-L458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L328-L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/298.js#L328-L458) · [Before (L265-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/298.js#L265-L356)

```diff
-           figures: pp,
-           shown: op
-         } = this.view, gp = pp.map(((gp, Zp) => {
-           var Tp;
-           const zp = null !== (Tp = this.placed[Zp]) && void 0 !== Tp ? Tp : null;
-           if (!op[Zp]) return null === zp || void 0 === zp || zp.remove(), null;
-           const Op = (Dp = (Zp + .5) / pp.length, ap = this.aspect, (.5 - Dp) * Fp.e * ap);
-           var Dp, ap;
-           if (null !== zp && zp.figure === gp && zp.x === Op) return zp;
-           null === zp || void 0 === zp || zp.remove();
-           const Bp = {
-             figure: gp,
-             x: Op,
-             placed: !1,
-             remove: () => {}
-           };
- ... (76 more removed lines; see GitHub link above)
+           store: DD,
+           warn: JD
+         } = this.host;
+         await Promise.all([!1 === this.host.oneShot ? void 0 : (0, uD.c)(DD, !0, (DD => {
+           JD("the custom game's texture pack wasn't removed from storage", DD)
+         })).then((DD => {
+           this.takeOneShot(DD)
+         }), (DD => {
+           JD("the custom game's texture pack didn't read: the player's own shows", DD)
+         })), DD.getItem(xD.b, !0).then((DD => {
+           this.takeStoredOwn(DD)
+         }), (DD => {
+           JD("the stored texture pack didn't read: the default pack shows", DD), this.takeStoredOwn(null)
+         }))]), this.update()
+       }
+       takeOneShot(DD) {
+ ... (115 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/299.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/299.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/299.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/299.js#L4)

```diff
-   40831: (pp, op, gp) => {
+   39107: (DD, JD, FD) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L6-L8` → after: `L6-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/299.js#L6-L9) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/299.js#L6-L8)

```diff
-       d: () => Lp,
-       g: () => tp,
-       j: () => hp,
+       c: () => hD,
+       e: () => yD,
+       i: () => GD,
+       k: () => xD,
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L10-L12` → after: `L11-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L11-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/299.js#L11-L16) · [Before (L10-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/299.js#L10-L12)

```diff
-       p: () => Gp,
-       t: () => Qp,
-       v: () => Yp
+       n: () => UD,
+       q: () => rD,
+       s: () => tD,
+       u: () => eD,
+       w: () => uD,
+       y: () => jD
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L14-L36` → after: `L18-L300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L18-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/299.js#L18-L300) · [Before (L14-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/299.js#L14-L36)

```diff
-     var Zp = gp(937),
-       Tp = gp(106),
-       zp = gp(848),
-       Op = gp(1008),
-       Dp = gp(5778),
-       ap = gp(6543),
-       Bp = gp(1259),
-       Ip = gp(1697),
-       lp = gp(6546),
-       bp = gp(3084),
-       jp = gp(6558),
-       qp = gp(40835),
-       Cp = gp(40839),
-       ip = gp(40843);
-     const Up = 1048576,
-       rp = 1024 * Up,
- ... (7 more removed lines; see GitHub link above)
+     const kD = 1179937895,
+       sD = 1313821514;
+     class UD extends Error {
+       constructor(DD) {
+         super(`GLB refused: it ${DD}`), this.reason = DD, this.name = "GlbRefused"
+       }
+     }
+     class xD extends Error {
+       constructor(DD) {
+         super(DD), this.name = "GlbError"
+       }
+     }
+     class dD extends xD {
+       constructor(DD, JD, FD) {
+         super(`fetching ${DD} failed: ${0===JD?FD:`${JD} ${FD}`}`), this.status = JD
+       }
+ ... (267 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L39-L296` → after: `L303-L307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L303-L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/299.js#L303-L307) · [Before (L39-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/299.js#L39-L296)

```diff
-       const {
-         os: gp,
-         deviceMemory: Zp
-       } = pp;
-       if (pp.oldIosLowMem) return {
-         footprintBytes: Ap,
-         basis: "ios-old",
-         namesLimit: !0
-       };
-       if ("ios" === gp) switch ((0, Op.f)(pp)) {
-         case "ipad_m":
-           return {
-             footprintBytes: Jp(qp.e, op), basis: "ipad-m", namesLimit: !1
-           };
-         case "ipad":
-           return {
- ... (242 more removed lines; see GitHub link above)
+       const FD = Object.keys(JD);
+       if (0 === FD.length) return null;
+       if (1 === FD.length) return rD(DD, FD[0], JD[FD[0]]);
+       const kD = FD.map((DD => `"${DD}" ${JD[DD]}`)).join("; ");
+       return `Texture pack "${DD}": ${FD.length} models were not loaded (${kD}). The default models are used instead.`
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/300.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/300.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03)

#### 1. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/300.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/300.js#L4)

```diff
-   42956: (pp, op, gp) => {
+   39102: (DD, JD, FD) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L6-L7` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/300.js#L6-L8) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/300.js#L6-L7)

```diff
-       b: () => Zp,
-       d: () => Tp
+       e: () => iD,
+       h: () => TD,
+       i: () => bD
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L9-L27` → after: `L10-L119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L10-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/300.js#L10-L119) · [Before (L9-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/300.js#L9-L27)

```diff
-     const Zp = "The world isn't loaded, so no blocks can be seen.",
-       Tp = "The world isn't loaded, so nothing in it can be seen."
-   },
-   42897: (pp, op, gp) => {
-     gp.d(op, {
-       b: () => Cp,
-       e: () => dp,
-       g: () => rp,
-       j: () => ip
-     });
-     var Zp = gp(20),
-       Tp = gp(42906),
-       zp = gp(40925),
-       Op = gp(42912),
-       Dp = gp(42892),
-       ap = gp(42921),
- ... (3 more removed lines; see GitHub link above)
+     var kD = FD(39107);
+     const sD = {
+         fileBytes: 4194304,
+         vertices: 65535,
+         indices: 196608,
+         accessorElements: 196608,
+         primitives: 64,
+         nodes: 128,
+         meshes: 64,
+         materials: 8,
+         images: 8,
+         imageSide: 1024
+       },
+       UD = {
+         items: 1024,
+         perFile: 1024,
+ ... (94 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L29-L765` → after: `L121-L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L121-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/300.js#L121-L124) · [Before (L29-L765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/300.js#L29-L765)

```diff
-       const Zp = (0, zp.h)();
-       return Zp ? null === (op = (0, Tp.b)(Zp.api, pp[0], pp[1], pp[2])) || void 0 === op || null === (gp = op.persisted) || void 0 === gp ? void 0 : gp.shared : void 0
-     }
- 
-     function lp(pp) {
-       return `${pp[0]},${pp[1]},${pp[2]}`
-     }
-     const bp = new Map;
-     let jp = null,
-       qp = 0;
- 
-     function Cp() {
-       return qp
-     }
- 
-     function ip(pp) {
- ... (721 more removed lines; see GitHub link above)
+       const UD = null === (kD = DD.bufferViews) || void 0 === kD ? void 0 : kD[FD];
+       if (!UD || !JD || 0 !== UD.buffer) return null;
+       const xD = null !== (sD = UD.byteOffset) && void 0 !== sD ? sD : 0;
+       return !LD(xD) || !LD(UD.byteLength) || xD + UD.byteLength > JD.byteLength ? null : JD.subarray(xD, xD + UD.byteLength)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L769-L808` → after: `L128-L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L128-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/300.js#L128-L144) · [Before (L769-L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/300.js#L769-L808)

```diff
-       if (Op(pp)) throw pp;
-       console.error(op, pp)
-     }
- 
-     function ap(pp, op, gp, Tp, zp) {
-       if (op % Tp !== 0 || op + gp > pp.byteLength) throw new Zp(`${zp}: ${gp} bytes at ${op}, ${Tp}-aligned, outside ${pp.byteLength} bytes of memory`)
-     }
- 
-     function Bp(pp, op, gp, Zp, Tp) {
-       return 0 === gp ? null : (ap(op, gp, Zp * pp.BYTES_PER_ELEMENT, pp.BYTES_PER_ELEMENT, Tp), new pp(op, gp, Zp))
-     }
- 
-     function Ip(pp, op, gp, Zp, Tp) {
-       return 0 === op ? null : (ap(pp, op, gp, Zp, Tp), new DataView(pp, op, gp))
-     }
-   },
- ... (24 more removed lines; see GitHub link above)
+       var FD, sD, UD;
+       const xD = kD.q[JD.type],
+         dD = kD.c[JD.componentType];
+       if (!xD || !dD || !Number.isInteger(JD.count) || JD.count < 0) return !1;
+       if (void 0 === JD.bufferView) return !0;
+       const uD = null === (FD = DD.bufferViews) || void 0 === FD ? void 0 : FD[JD.bufferView],
+         pD = null !== (sD = JD.byteOffset) && void 0 !== sD ? sD : 0;
+       if (!uD || !LD(pD) || pD % dD !== 0) return !1;
+       const zD = xD * dD,
+         jD = null !== (UD = uD.byteStride) && void 0 !== UD ? UD : zD;
+       if (jD < zD) return !1;
+       return (0 === JD.count ? 0 : pD + jD * (JD.count - 1) + zD) <= uD.byteLength
+     }
+ 
+     function bD(DD) {
+       return DD > sD.fileBytes ? `is ${(DD/xD).toFixed(1)} MiB (the limit is ${sD.fileBytes/xD} MiB)` : null
+ ... (1 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L812` → after: `L148-L391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L148-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/300.js#L148-L391) · [Before (L812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/300.js#L812)

```diff
-         pp(op)
+         return function(DD, JD) {
+           var FD, xD, jD, rD, LD, bD, TD, iD, mD, KD, ED, YD, MD, ND, aD, RD, HD;
+           const oD = Array.isArray(DD.extensionsUsed) && DD.extensionsUsed.includes("KHR_draco_mesh_compression");
+           if (function(DD, JD) {
+               var FD, kD;
+               const {
+                 items: sD,
+                 perFile: xD,
+                 surfaces: dD,
+                 few: uD,
+                 bounds: pD,
+                 attributeMembers: zD
+               } = UD;
+               if (SD(DD.extensionsRequired, uD) || SD(DD.animations, 1 / 0) || SD(DD.skins, 1 / 0)) return !0;
+               if (null !== (FD = DD.animations) && void 0 !== FD && FD.length || null !== (kD = DD.skins) && void 0 !== kD && kD.length) return !1;
+               if ([
+ ... (228 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L814` → after: `L393-L394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L393-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/300.js#L393-L394) · [Before (L814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/300.js#L814)

```diff
-         console.error("[bloxd-wasm-client] the game chunk's listener failed", gp)
+         if (FD instanceof kD.n) return FD.reason;
+         throw FD
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/301.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/301.js` (18 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9)

#### 1. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L4-L22` → after: `L5-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L5-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/301.js#L5-L8) · [Before (L4-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/301.js#L4-L22)

```diff
-   41031: (pp, op, gp) => {
-     gp.r(op), gp.d(op, {
-       default: () => sp
-     });
-     var Zp = gp(1396),
-       Tp = gp.n(Zp),
-       zp = gp(64),
-       Op = gp(2030),
-       Dp = gp(1381),
-       ap = gp(129),
-       Bp = gp(1521),
-       Ip = gp(2629),
-       lp = gp(1954),
-       bp = gp(2023),
-       jp = gp(6317),
-       qp = gp(1875),
- ... (3 more removed lines; see GitHub link above)
+   42493: (DD, JD, FD) => {
+     function kD() {
+       return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
+     }
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L25-L31` → after: `L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/301.js#L11) · [Before (L25-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/301.js#L25-L31)

```diff
-       return "firstPartyGame" === pp.type ? {
-         type: "game",
-         gameNameWithVariation: pp.gameNameWithVariation
-       } : {
-         type: "preview",
-         preview: pp.preview
-       }
+       return DD instanceof Uint8Array && (!kD() || !Buffer.isBuffer(DD))
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L35-L47` → after: `L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/301.js#L15) · [Before (L35-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/301.js#L35-L47)

```diff
-       let {
-         game: op,
-         showPlaceholder: gp
-       } = pp;
-       return null !== op ? (0, ip.jsx)(Cp.e, {
-         source: rp(op),
-         gameWidth: "100%",
-         useLongRatio: !0,
-         entrySource: "customGamePlace"
-       }) : gp ? (0, ip.jsx)(Cp.d, {
-         gameWidth: "100%",
-         useLongRatio: !0
-       }) : null
+       return DD instanceof ArrayBuffer
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L51-L97` → after: `L19-L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L19-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/301.js#L19-L105) · [Before (L51-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/301.js#L51-L97)

```diff
-       var op;
-       let {
-         category: gp,
-         title: Zp,
-         tintColour: Tp,
-         layout: zp,
-         gameCount: Op,
-         games: Dp,
-         landscape: ap = !1
-       } = pp;
-       const Bp = null !== (op = null === Dp || void 0 === Dp ? void 0 : Dp.slice(0, Op)) && void 0 !== op ? op : [],
-         Ip = {
-           "--custom-game-place-tint": Tp
-         },
-         lp = zp.bigTiles ? "calc(var(--custom-game-place-tile-width) * 2 + var(--custom-game-place-inner-gap))" : "var(--custom-game-place-tile-width)",
-         jp = zp.bigTiles ? 1 : Up;
- ... (31 more removed lines; see GitHub link above)
+       return !!kD() && Buffer.isBuffer(DD)
+     }
+     var dD = FD(42501).c,
+       uD = FD(42503).e,
+       pD = "Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";
+     JD.c = function(DD) {
+       if (!sD(DD) && !UD(DD) && !xD(DD)) throw new TypeError(pD);
+       var JD = !1,
+         FD = !1;
+       sD(DD) ? JD = !0 : UD(DD) && (FD = !0, DD = new Uint8Array(DD));
+       var kD, dD, zD, jD = new uD(DD),
+         tD = jD.maxCompressedLength();
+       if (JD ? (kD = new Uint8Array(tD), zD = jD.compressToBuffer(kD)) : FD ? (kD = new ArrayBuffer(tD), dD = new Uint8Array(kD), zD = jD.compressToBuffer(dD)) : (kD = Buffer.alloc(tD), zD = jD.compressToBuffer(kD)), !kD.slice) {
+         var eD = new Uint8Array(Array.prototype.slice.call(kD, 0, zD));
+         if (JD) return eD;
+         if (FD) return eD.buffer;
+ ... (71 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L126-L136` → after: `L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/301.js#L109) · [Before (L126-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/301.js#L126-L136)

```diff
-       let {
-         place: op,
-         categories: gp
-       } = pp;
-       return vp[op]((pp => {
-         const op = gp[pp];
-         return (0, ip.jsx)(Vp, {
-           ...op,
-           landscape: !0
-         }, op.id)
-       }))
+       this.array = DD
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L138-L161` → after: `L111-L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L111-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/301.js#L111-L129) · [Before (L138-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/301.js#L138-L161)

```diff
-     const Rp = {
-       parkourPlace: [{
-         columnCount: 2
-       }, {
-         columnCount: 6
-       }, {
-         columnCount: 4
-       }, {
-         columnCount: 3
-       }, {
-         columnCount: 1
-       }, {
-         columnCount: 4
-       }],
-       holidayPlace: [{
-         columnCount: 1,
- ... (8 more removed lines; see GitHub link above)
+     zD.prototype.maxCompressedLength = function() {
+       var DD = this.array.length;
+       return 32 + DD + Math.floor(DD / 6)
+     }, zD.prototype.compressToBuffer = function(DD) {
+       var JD, FD = this.array,
+         kD = FD.length,
+         sD = 0,
+         UD = 0;
+       for (UD = function(DD, JD, FD) {
+           do {
+             JD[FD] = 127 & DD, (DD >>>= 7) > 0 && (JD[FD] += 128), FD += 1
+           } while (DD > 0);
+           return FD
+         }(kD, DD, UD); sD < kD;) UD = pD(FD, sD, JD = Math.min(kD - sD, 65536), DD, UD), sD += JD;
+       return UD
+     }, JD.e = zD
+ ... (3 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L163` → after: `L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/301.js#L131) · [Before (L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/301.js#L163)

```diff
-     function sp() {
+     function kD(DD, JD, FD, kD, sD) {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L165-L188` → after: `L133-L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L133-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/301.js#L133-L182) · [Before (L165-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/301.js#L165-L188)

```diff
-       const {
-         t: op
-       } = (0, Bp.D)(), gp = (0, Op.x)(), Zp = (0, Fp.i)(), qp = (0, jp.c)({
-         refresh: !0
-       }), Cp = function(pp) {
-         const [op, gp] = (0, zp.useState)((() => Date.now())), Zp = (0, Dp.w)(pp) ? (0, Dp.k)(pp, op) : null;
-         return (0, zp.useEffect)((() => {
-           if (null === Zp) return;
-           const pp = setTimeout((() => {
-             gp(Date.now())
-           }), Math.min(Zp, Ip.d));
-           return () => {
-             clearTimeout(pp)
-           }
-         }), [Zp]), yp && (0, Dp.w)(pp) ? (0, Dp.t)(pp, op) : null
-       }(gp.customGamePlace), Up = gp.customGamePlace;
- ... (8 more removed lines; see GitHub link above)
+       for (UD = 0; UD < sD; UD++) FD[kD + UD] = DD[JD + UD]
+     }
+ 
+     function sD(DD, JD, FD, kD) {
+       var sD;
+       for (sD = 0; sD < kD; sD++) DD[JD + sD] = DD[JD - FD + sD]
+     }
+ 
+     function UD(DD) {
+       this.array = DD, this.pos = 0
+     }
+     UD.prototype.readUncompressedLength = function() {
+       for (var DD, JD, FD = 0, kD = 0; kD < 32 && this.pos < this.array.length;) {
+         if (DD = this.array[this.pos], this.pos += 1, (JD = 127 & DD) << kD >>> kD !== JD) return -1;
+         if (FD |= JD << kD, DD < 128) return FD;
+         kD += 7
+ ... (34 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L190-L197` → after: `L184-L187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L184-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/301.js#L184-L187) · [Before (L190-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/301.js#L190-L197)

```diff
-           return {
-             id: pp.id,
-             category: pp.category,
-             title: op(pp.displayTranslationKey),
-             tintColour: pp.tintColour,
-             layout: sp[gp],
-             gameCount: pp.maxGames,
-             games: null !== (Zp = null === vp || void 0 === vp ? void 0 : vp[pp.id]) && void 0 !== Zp ? Zp : null
+           try {
+             UD = new sD.Blob([DD])
+           } catch (pD) {
+             (UD = new(sD.BlobBuilder || sD.WebKitBlobBuilder || sD.MozBlobBuilder || sD.MSBlobBuilder)).append(DD), UD = UD.getBlob()
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L199-L230` → after: `L189-L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L189-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/301.js#L189-L199) · [Before (L199-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/301.js#L199-L230)

```diff
-         }));
-       return (0, ip.jsxs)("div", {
-         className: Tp()("CustomGamePlaceContainer", "AnimFadeIn", {
-           HolidayPlace: "holidayPlace" === Up
-         }),
-         children: [(0, ip.jsx)("div", {
-           className: "BackgroundImage",
-           style: {
-             backgroundImage: `url(/textures/games/${Up}/${rp.largePicture}.png)`
-           }
-         }), (0, ip.jsx)("h1", {
-           className: "VisuallyHidden",
-           children: op(rp.title)
-         }), (0, ip.jsx)("div", {
-           className: "CustomGamePlaceHeaderContainer",
-           children: (0, ip.jsx)(lp.b, {
- ... (16 more removed lines; see GitHub link above)
+           var xD = sD.URL || sD.webkitURL,
+             dD = xD.createObjectURL(UD),
+             uD = new sD[JD](dD, FD);
+           return xD.revokeObjectURL(dD), uD
+         } catch (pD) {
+           return new sD[JD]("data:application/javascript,".concat(encodeURIComponent(DD)), FD)
+         }
+       } catch (pD) {
+         if (!kD) throw Error("Inline worker is not supported");
+         return new sD[JD](kD, FD)
+       }
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L233` → after: `L202-L304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L202-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/301.js#L202-L304) · [Before (L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/301.js#L233)

```diff
-   41018: (pp, op, gp) => {
+   42647: (DD, JD, FD) => {
+     FD.d(JD, {
+       c: () => UD,
+       e: () => sD,
+       g: () => pD,
+       i: () => eD,
+       m: () => xD,
+       o: () => yD
+     });
+     var kD = FD(42655);
+     const sD = [96e3, 88200, 64e3, 48e3, 44100, 32e3, 24e3, 22050, 16e3, 12e3, 11025, 8e3, 7350],
+       UD = [-1, 1, 2, 3, 4, 5, 6, 8],
+       xD = DD => {
+         if (!DD || DD.byteLength < 2) throw new TypeError("AAC description must be at least 2 bytes long.");
+         const JD = new kD.d(DD),
+           FD = dD(JD),
+ ... (87 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L237-L271` → after: `L308-L467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L308-L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/301.js#L308-L467) · [Before (L237-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/301.js#L237-L271)

```diff
-     var Zp = gp(1607),
-       Tp = gp(1390),
-       zp = gp(1396),
-       Op = gp.n(zp),
-       Dp = gp(64),
-       ap = gp(2011),
-       Bp = gp(4861),
-       Ip = gp(1521),
-       lp = gp(4036),
-       bp = gp(1962),
-       jp = gp(4782),
-       qp = gp(4537),
-       Cp = gp(4904),
-       ip = gp(1437),
-       Up = gp(1620);
-     const rp = 15e3,
- ... (19 more removed lines; see GitHub link above)
+     class kD {
+       constructor(DD) {
+         this.bytes = DD, this.pos = 0
+       }
+       seekToByte(DD) {
+         this.pos = 8 * DD
+       }
+       readBit() {
+         const DD = Math.floor(this.pos / 8),
+           JD = this.bytes[DD] ?? 0,
+           FD = 7 - (7 & this.pos),
+           kD = (JD & 1 << FD) >> FD;
+         return this.pos++, kD
+       }
+       readBits(DD) {
+         if (1 === DD) return this.readBit();
+ ... (144 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L273-L294` → after: `L469-L675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L469-L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/301.js#L469-L675) · [Before (L273-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/301.js#L273-L294)

```diff
-         });
-         return (0, Dp.useEffect)((() => {
-           if (Zp) return;
-           let zp, Dp = !1;
-           const Bp = async () => {
-             if ("visible" === document.visibilityState) try {
-               const Zp = await ap.d.getGameEventLeaderboard(gp, {
-                 event: pp,
-                 scope: op
-               });
-               Dp || Op({
-                 requestKey: Tp,
-                 leaderboard: {
-                   status: "loaded",
-                   leaderboard: Zp
-                 }
- ... (6 more removed lines; see GitHub link above)
+           UD += JD, kD.set(xD, UD), UD += xD.byteLength
+         }
+         return kD
+       },
+       LD = DD => {
+         try {
+           const JD = [],
+             FD = [],
+             kD = [];
+           for (const sD of tD(DD)) {
+             const UD = DD.subarray(sD.offset, sD.offset + sD.length),
+               xD = yD(UD[0]);
+             xD === uD.SPS ? JD.push(UD) : xD === uD.PPS ? FD.push(UD) : xD === uD.SPS_EXT && kD.push(UD)
+           }
+           if (0 === JD.length) return null;
+           if (0 === FD.length) return null;
+ ... (191 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L296` → after: `L677-L734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L677-L734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/301.js#L677-L734) · [Before (L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/301.js#L296)

```diff
-               }))
+               }
+           }(0, sD.zc)(FD);
+           const eD = (0, sD.zc)(FD);
+           if (0 === eD)(0, sD.zc)(FD);
+           else if (1 === eD) {
+             FD.skipBits(1), (0, sD.Cc)(FD), (0, sD.Cc)(FD);
+             const DD = (0, sD.zc)(FD);
+             for (let JD = 0; JD < DD; JD++)(0, sD.Cc)(FD)
+           }(0, sD.zc)(FD), FD.skipBits(1);
+           const yD = (0, sD.zc)(FD),
+             rD = (0, sD.zc)(FD),
+             GD = 16 * (yD + 1),
+             BD = 16 * (rD + 1);
+           let LD = GD,
+             SD = BD;
+           const fD = FD.readBits(1);
+ ... (42 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L298` → after: `L736-L1017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L736-L1017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/301.js#L736-L1017) · [Before (L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/301.js#L298)

```diff
-             Dp || (zp = setTimeout(Bp, rp))
+             FD.readBits(1) && ((0, sD.zc)(FD), (0, sD.zc)(FD));
+             FD.readBits(1) && (FD.skipBits(32), FD.skipBits(32), FD.skipBits(1));
+             const DD = FD.readBits(1);
+             DD && ID(FD);
+             const JD = FD.readBits(1);
+             JD && ID(FD), (DD || JD) && FD.skipBits(1), FD.skipBits(1), iD = FD.pos, mD = FD.readBits(1), mD && (FD.skipBits(1), (0, sD.zc)(FD), (0, sD.zc)(FD), (0, sD.zc)(FD), (0, sD.zc)(FD), bD = (0, sD.zc)(FD), TD = (0, sD.zc)(FD))
+           }
+           if (null === bD) {
+             (0, sD.N)(null === TD);
+             if (44 !== UD && 86 !== UD && 100 !== UD && 110 !== UD && 122 !== UD && 244 !== UD || !(16 & xD)) {
+               const DD = yD + 1,
+                 JD = (2 - fD) * (rD + 1),
+                 FD = kD.f.find((DD => DD.level >= dD)) ?? (0, sD.gc)(kD.f),
+                 UD = Math.min(Math.floor(FD.maxDpbMbs / (DD * JD)), 16);
+               bD = UD, TD = UD
+             } else bD = 0, TD = 0
+ ... (266 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L300-L322` → after: `L1019-L1107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R1019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L1019-L1107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/301.js#L1019-L1107) · [Before (L300-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/301.js#L300-L322)

```diff
-           return Bp(), () => {
-             Dp = !0, clearTimeout(zp)
-           }
-         }), [pp, op, Tp, gp, Zp]), zp.requestKey === Tp ? zp.leaderboard : {
-           status: "loading"
-         }
-       }(gp, yp), Lp = function(pp) {
-         const op = (0, Dp.useRef)(null),
-           gp = (0, Dp.useRef)(0),
-           Zp = (0, Dp.useRef)(),
-           [Tp, zp] = (0, Dp.useState)({});
-         return (0, Dp.useEffect)((() => {
-           const Tp = null === pp || void 0 === pp ? void 0 : pp.entries;
-           if (!Tp) return;
-           const Op = new Map(Tp.map((pp => [pp.player.name, pp.value]))),
-             Dp = op.current;
- ... (7 more removed lines; see GitHub link above)
+           else {
+             const DD = nD[JD];
+             DD && (uD = DD)
+           }
+         }
+         return DD.readBits(1) && DD.readBits(1), DD.readBits(1) && (DD.readBits(3), xD = DD.readBits(1), DD.readBits(1) && (FD = DD.readBits(8), kD = DD.readBits(8), UD = DD.readBits(8))), DD.readBits(1) && ((0, sD.zc)(DD), (0, sD.zc)(DD)), DD.readBits(1), DD.readBits(1), DD.read … [truncated]
+           pixelAspectRatio: uD,
+           colourPrimaries: FD,
+           transferCharacteristics: kD,
+           matrixCoefficients: UD,
+           fullRangeFlag: xD,
+           minSpatialSegmentationIdc: dD
+         }
+       },
+       KD = (DD, JD, FD) => {
+         let kD = !1,
+ ... (73 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L325-L363` → after: `L1110-L1424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R1110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L1110-L1424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/301.js#L1110-L1424) · [Before (L325-L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/301.js#L325-L363)

```diff
-           0 !== Object.keys(ap).length && (zp(ap), clearTimeout(Zp.current), Zp.current = setTimeout((() => {
-             zp({})
-           }), dp))
-         }), [pp]), (0, Dp.useEffect)((() => () => {
-           clearTimeout(Zp.current)
-         }), []), Tp
-       }("loaded" === Jp.status ? Jp.leaderboard : null), kp = function(pp) {
-         const [op, gp] = (0, Dp.useState)(null), Zp = "loaded" === pp.status ? pp.leaderboard.goalProgress : void 0;
-         return (0, Dp.useEffect)((() => {
-           Zp && gp(Zp)
-         }), [Zp]), op
-       }(Jp), Mp = lp.d[`profileEffect_${Rp.prizePack}`], np = Mp ? null : (0, Bp.e)(Rp.prizePack);
-       if (Fp) return null;
-       const Xp = "loaded" === Jp.status ? Jp.leaderboard : null,
-         mp = null !== (op = null === Xp || void 0 === Xp ? void 0 : Xp.entries) && void 0 !== op ? op : null,
-         Wp = null !== Xp && void 0 !== Xp && Xp.own && null !== mp && !mp.some((pp => pp.isOwn)) ? Xp.own : null;
- ... (23 more removed lines; see GitHub link above)
+           return {
+             configurationVersion: kD,
+             generalProfileSpace: xD,
+             generalTierFlag: dD,
+             generalProfileIdc: uD,
+             generalProfileCompatibilityFlags: pD,
+             generalConstraintIndicatorFlags: zD,
+             generalLevelIdc: jD,
+             minSpatialSegmentationIdc: tD,
+             parallelismType: eD,
+             chromaFormatIdc: yD,
+             bitDepthLumaMinus8: hD,
+             bitDepthChromaMinus8: rD,
+             avgFrameRate: GD,
+             constantFrameRate: LD,
+             numTemporalLayers: SD,
+ ... (299 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L365-L519` → after: `L1426-L8303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R1426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L1426-L8303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/301.js#L1426-L8303) · [Before (L365-L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/301.js#L365-L519)

```diff
-                 })]
-               })]
-             }), (0, Up.jsx)("h2", {
-               className: "GameEventPanelTitle",
-               children: Sp(Rp.titleKey)
-             }), Rp.descriptionKey && (0, Up.jsx)("p", {
-               className: "GameEventPanelDescription",
-               children: Sp(Rp.descriptionKey)
-             }), (0, Up.jsxs)("div", {
-               className: "GameEventPanelPrize",
-               children: [(0, Up.jsxs)("div", {
-                 className: "GameEventPanelPrizeSummary",
-                 children: [(Mp || np) && (0, Up.jsxs)("div", {
-                   className: "GameEventPanelPrizePreview",
-                   children: [Mp && (0, Up.jsx)(Mp, {}), np && (0, Up.jsx)("img", {
-                     className: "GameEventPanelPrizeImage",
- ... (139 more removed lines; see GitHub link above)
+                   let JD = 0;
+                   for (;;) {
+                     const DD = kD[UD++];
+                     if (void 0 === DD) break;
+                     if (JD += DD, DD < 255) break
+                   }
+                   if (DD === 6) {
+                     const DD = new zD.d(kD);
+                     DD.pos = 8 * UD;
+                     const JD = (0, sD.zc)(DD),
+                       FD = DD.readBits(1);
+                     if (0 === JD && 1 === FD) return "key"
+                   }
+                   UD += JD
+                 } while (UD < kD.length - 1)
+               }
+ ... (6862 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/302.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/302.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/302.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/302.js#L4-L6)

```diff
-   41056: (pp, op, gp) => {
-     gp.d(op, {
-       b: () => Up
+   45781: (DD, JD, FD) => {
+     FD.r(JD), FD.d(JD, {
+       default: () => UD
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L8-L341` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/302.js#L8-L9) · [Before (L8-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/302.js#L8-L341)

```diff
-     var Zp = gp(64),
-       Tp = gp(1396),
-       zp = gp.n(Tp),
-       Op = gp(41060),
-       Dp = gp(4400),
-       ap = gp(4406);
-     const Bp = new Map([
-       [ap.kb, () => gp.e(348).then((() => gp(54241))).then((pp => pp.default))]
-     ]);
-     var Ip = gp(1875),
-       lp = gp(1620);
-     const bp = new Map;
- 
-     function jp(pp) {
-       var op;
-       const [gp, Tp] = (0, Zp.useState)(null);
- ... (318 more removed lines; see GitHub link above)
+     var kD = FD(41146),
+       sD = FD.n(kD);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L344-L345` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/302.js#L12) · [Before (L344-L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/302.js#L344-L345)

```diff
-       jp.clear();
-       for (const pp of qp) pp()
+       return sD()('/*! For license information please see replayMoments.worker.03ecca4b.worker.js.LICENSE.txt */\n(()=>{var DD={13:(DD,JD,FD)=>{var kD=FD(15),sD=FD(28);DD.exports={Protocol:kD.Service,assemble:kD.assembleProtocol},sD.copyOwnProperties(kD,DD.exports)},15:(DD,JD,FD) … [truncated]
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L347-L360` → after: `L14-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L14-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/302.js#L14-L18) · [Before (L347-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/302.js#L347-L360)

```diff
- 
-     function ip(pp) {
-       var op, gp, Zp;
-       return `${null!==(op=pp.playerUrlId)&&void 0!==op?op:""}|${null!==(gp=pp.playerLowerCaseName)&&void 0!==gp?gp:""}|${null!==(Zp=pp.achScope)&&void 0!==Zp?Zp:""}|${!0===pp.achAll}`
-     }
-     const Up = new Set([420, 435]),
-       rp = new WeakSet;
-     const dp = 1500;
- 
-     function Vp(pp, op) {
-       const gp = ip(op),
-         Zp = jp.get(gp);
-       if ((null === Zp || void 0 === Zp ? void 0 : Zp.userContext) === pp) return Zp.response;
-       const Tp = async function(pp, op) {
+   },
+   41146: DD => {
+     DD.exports = function(DD, JD, FD, kD) {
+       var sD = self || window;
+       try {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L365-L424` → after: `L21-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/302.js#L21-L24) · [Before (L365-L424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/302.js#L365-L424)

```diff
-           if (!(Zp instanceof Op.b) || 429 !== Zp.httpCode) throw Zp;
-           if (await (0, Dp.J)((0, Ip.h)(Math.max(dp, null !== (gp = Zp.retryAfterMs) && void 0 !== gp ? gp : 0))), !op()) throw rp.add(Zp), Zp;
-           return pp()
-         }
-       }((() => Bp.d.makeSocialApiRequest("/social/get-player-achievements", pp, op)), (() => {
-         var pp;
-         return (null === (pp = jp.get(gp)) || void 0 === pp ? void 0 : pp.response) === Tp
-       })).then((pp => function(pp) {
-         var op, gp;
-         return null === pp.achView ? pp : {
-           ...pp,
-           achReleasedScopes: null !== (op = pp.achReleasedScopes) && void 0 !== op ? op : [],
-           achOwnAll: null !== (gp = pp.achOwnAll) && void 0 !== gp ? gp : null
-         }
-       }(pp)));
-       return jp.set(gp, {
- ... (44 more removed lines; see GitHub link above)
+           try {
+             UD = new sD.Blob([DD])
+           } catch (pD) {
+             (UD = new(sD.BlobBuilder || sD.WebKitBlobBuilder || sD.MozBlobBuilder || sD.MSBlobBuilder)).append(DD), UD = UD.getBlob()
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L426-L449` → after: `L26-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L26-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/302.js#L26-L31) · [Before (L426-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/302.js#L426-L449)

```diff
-         })), Vp(op, {
-           playerUrlId: Tp,
-           playerLowerCaseName: zp,
-           achScope: Op,
-           achAll: Dp
-         }).then((gp => {
-           pp && Ip({
-             key: ap,
-             userContext: op,
-             state: {
-               status: "loaded",
-               response: gp
-             }
-           })
-         })).catch((gp => {
-           console.error("Failed to load player achievements", gp), pp && Ip({
- ... (8 more removed lines; see GitHub link above)
+           var xD = sD.URL || sD.webkitURL,
+             dD = xD.createObjectURL(UD),
+             uD = new sD[JD](dD, FD);
+           return xD.revokeObjectURL(dD), uD
+         } catch (pD) {
+           return new sD[JD]("data:application/javascript,".concat(encodeURIComponent(DD)), FD)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L451-L452` → after: `L33-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L33-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/302.js#L33-L35) · [Before (L451-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/302.js#L451-L452)

```diff
-       }), [ap, gp, op, lp]), Bp.key === ap ? Bp.state : {
-         status: "loading"
+       } catch (pD) {
+         if (!kD) throw Error("Inline worker is not supported");
+         return new sD[JD](kD, FD)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/303.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/303.js` (34 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405)

#### 1. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L4-L8` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/303.js#L4-L7) · [Before (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/303.js#L4-L8)

```diff
-   41069: (pp, op, gp) => {
-     gp.d(op, {
-       d: () => Ip,
-       f: () => bp,
-       i: () => lp
+   66154: (DD, JD, FD) => {
+     FD.r(JD), FD.d(JD, {
+       loadGlbAsset: () => CJ,
+       loadGlbTree: () => cJ
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L10` → after: `L9-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L9-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/303.js#L9-L11) · [Before (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/303.js#L10)

```diff
-     var Zp = gp(4406);
+     var kD = FD(43318),
+       sD = FD(791),
+       UD = FD(1459);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L13` → after: `L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/303.js#L14) · [Before (L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/303.js#L13)

```diff
-       return Number.isInteger(pp) && pp > 0 && pp <= Zp.r
+       return (0, sD.isThroughDiscordProxy)() ? `https://${UD.e.discordDomain}/${DD.href}` : DD.href
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L16-L18` → after: `L24-L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L24-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/303.js#L24-L72) · [Before (L16-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/303.js#L16-L18)

```diff
-     function zp(pp, op, gp, zp) {
-       const ap = (0, Zp.vb)(op);
-       return void 0 === op.reward || zp && Tp(op.reward) || ap.push(`reward must be an integer 1-${Zp.r}, in a set with a reward`), (0, Zp.ob)(pp) || ap.push(`id must match ${Zp.f} and not be a prototype key`), op.progress && (Object.hasOwn(gp, op.progress.counter) || ap.push(`pr … [truncated]
+     function jD() {
+       return zD()('(()=>{class DD extends Error{}function JD(JD,FD){const kD=JD._malloc(FD);if(0===kD)throw new DD(`Draco: the decoder\'s heap refused ${FD} bytes`);return kD}function FD(FD,kD,sD,UD){let xD=null,dD=null,uD=null;try{xD=new FD.Decoder,dD=new FD.DecoderBuffer,dD.Ini … [truncated]
+     }
+     var tD = FD(105),
+       eD = FD(6623),
+       yD = FD(977);
+     const hD = 2;
+     const rD = 1e3;
+     let GD = null,
+       BD = null;
+     const LD = [],
+       SD = [];
+     let fD = 0;
+     const nD = {
+       decodes: 0,
+       workersStarted: 0,
+ ... (33 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L23` → after: `L76-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L76-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/303.js#L76-L78) · [Before (L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/303.js#L23)

```diff
-       return void 0 === pp || /(Z|[+-]\d\d:\d\d)$/.test(pp) && !Number.isNaN(Date.parse(pp))
+       const JD = LD.indexOf(DD); - 1 !== JD && LD.splice(JD, 1);
+       const FD = SD.shift();
+       FD && ZD(FD)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L27-L150` → after: `L82-L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L82-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/303.js#L82-L102) · [Before (L27-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/303.js#L27-L150)

```diff
-       return void 0 === op || void 0 !== pp.retiresAt && Date.parse(pp.retiresAt) <= Date.parse(op) ? pp : {
-         ...pp,
-         retiresAt: op
-       }
-     }
-     const Bp = function(pp) {
-         var op, gp, Bp, Ip, lp;
-         const bp = null !== (op = pp.counters) && void 0 !== op ? op : {},
-           jp = function(pp) {
-             const op = [],
-               gp = pp.scope === Zp.kb;
-             (0, Zp.ob)(pp.scope) || op.push(`scope must match ${Zp.f} and not be a prototype key`), gp !== (pp.games === Zp.B) ? op.push(`games is "${Zp.B}" exactly for the ${Zp.kb} set`) : 0 === pp.games.length && op.push("games must list at least one analytics id"), Number.isNa … [truncated]
-             const {
-               seedVersion: Tp = null
-             } = pp;
-             null === Tp || Number.isInteger(Tp) && Tp > 0 || op.push("seedVersion must be a positive integer");
- ... (108 more removed lines; see GitHub link above)
+       DD.busy = !0, DD.releaseTimer && (clearTimeout(DD.releaseTimer), DD.releaseTimer = null);
+       DD.worker.then((FD => {
+         const kD = fD++;
+         FD.onmessage = sD => {
+           let {
+             data: UD
+           } = sD;
+           if (("decoded" === UD.id || "decodeError" === UD.id) && UD.seq === kD) {
+             if (FD.onmessage = null, FD.onerror = null, "decoded" === UD.id) return nD.decodes++, JD.resolve({
+               indices: UD.indices,
+               attributes: UD.attributes,
+               totalVertices: UD.totalVertices
+             }), void(() => {
+               const JD = SD.shift();
+               JD ? CD(DD, JD) : (DD.busy = !1, DD.releaseTimer = setTimeout((() => {
+                 const JD = LD.indexOf(DD); - 1 !== JD && LD.splice(JD, 1), DD.worker.then((DD => {
+ ... (5 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L152-L495` → after: `L104-L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L104-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/303.js#L104-L186) · [Before (L152-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/303.js#L152-L495)

```diff
-         },
-         achievements: {
-           welcome: {
-             title: "Welcome to Bloxd",
-             description: "Join your first game",
-             category: "general"
-           },
-           games_10: {
-             title: "Regular",
-             description: "Play 10 games",
-             category: "general",
-             progress: {
-               counter: "games_played",
-               target: 10
-             }
-           },
- ... (328 more removed lines; see GitHub link above)
+         }, FD.onerror = kD => {
+           FD.onmessage = null, FD.onerror = null, FD.terminate(), JD.reject(new Error(`Draco: the decode worker failed: ${kD.message}`)), cD(DD)
+         };
+         const sD = {
+           id: "decode",
+           seq: kD,
+           data: JD.data,
+           attributeIds: JD.attributeIds,
+           expected: JD.expected
+         };
+         FD.postMessage(sD, [JD.data.buffer])
+       }), (FD => {
+         JD.reject(FD instanceof Error ? FD : new Error(String(FD))), cD(DD)
+       }))
+     }
+ 
+ ... (67 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L497-L507` → after: `L188-L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L188-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/303.js#L188-L207) · [Before (L497-L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/303.js#L497-L507)

```diff
-             difficulty: "medium",
-             secret: !0,
-             hint: "What could be inside all those boxes?"
-           },
-           chests_1000: {
-             title: "Treasure Hoarder",
-             description: "Open 1,000 chests",
-             category: "exploration",
-             progress: {
-               counter: "chests_opened",
-               target: 1e3
+             LD = new Map,
+             SD = JD => {
+               let FD = LD.get(JD);
+               if (!FD) {
+                 var kD;
+                 const sD = DD.accessors[JD];
+                 FD = {
+                   index: JD,
+                   count: sD.count,
+                   type: sD.type,
+                   numComponents: iD.q[sD.type],
+                   componentType: sD.componentType,
+                   normalized: null !== (kD = sD.normalized) && void 0 !== kD && kD,
+                   byteOffset: sD.byteOffset,
+                   bufferView: void 0 === sD.bufferView ? null : BD(sD.bufferView),
+                   min: sD.min,
+ ... (4 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L509-L520` → after: `L209-L410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L209-L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/303.js#L209-L410) · [Before (L509-L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/303.js#L509-L520)

```diff
-             difficulty: "hard",
-             secret: !0,
-             hint: "Leave no lid unlifted",
-             addedAt: "2026-12-04"
-           },
-           jumps_1000: {
-             title: "Bouncy",
-             description: "Jump 1,000 times",
-             category: "exploration",
-             progress: {
-               counter: "jumps",
-               target: 1e3
+             fD = null !== (FD = null === (kD = DD.extensionsUsed) || void 0 === kD ? void 0 : kD.includes("KHR_draco_mesh_compression")) && void 0 !== FD && FD,
+             nD = (null !== (sD = DD.meshes) && void 0 !== sD ? sD : []).map(((JD, FD) => {
+               const kD = JD.primitives.map(((JD, FD) => {
+                 var kD, sD, UD;
+                 const xD = fD ? null === (kD = JD.extensions) || void 0 === kD ? void 0 : kD.KHR_draco_mesh_compression : void 0;
+                 let dD = null;
+                 const uD = [];
+                 if (xD) {
+                   const FD = {
+                     vertices: DD.accessors[JD.attributes.POSITION].count,
+                     indices: void 0 === JD.indices ? 0 : DD.accessors[JD.indices].count,
+                     components: {}
+                   };
+                   dD = {
+                     bufferView: BD(xD.bufferView),
+                     attributeIds: {},
+ ... (186 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L684-L689` → after: `L413-L432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L413-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/303.js#L413-L432) · [Before (L684-L689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/303.js#L684-L689)

```diff
-         }
-       }),
-       Ip = [{
-         set: Bp
-       }],
-       lp = Ip.map((pp => {
+           const dD = null !== (JD = UD.byteStride) && void 0 !== JD ? JD : xD * iD.c[sD.componentType];
+           return {
+             kind: kD,
+             data: UD.bytes,
+             offset: null !== (FD = sD.byteOffset) && void 0 !== FD ? FD : 0,
+             stride: dD,
+             components: xD,
+             glType: sD.componentType,
+             isNormalized: sD.normalized
+           }
+         })),
+         FD = DD.indices,
+         kD = FD && ND(FD, aD),
+         sD = DD.position;
+       return new TD.g(JD, kD, sD.count, ...RD(sD, JD))
+     }
+ ... (4 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L691` → after: `L434-L439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L434-L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/303.js#L434-L439) · [Before (L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/303.js#L691)

```diff
-           set: op
+           kind: JD,
+           data: FD,
+           size: kD,
+           byteOffset: sD,
+           byteStride: UD,
+           normalized: xD
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L693` → after: `L441-L449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L441-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/303.js#L441-L449) · [Before (L693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/303.js#L693)

```diff
-         return op.scope
+         return {
+           kind: JD,
+           data: FD,
+           offset: sD,
+           stride: UD,
+           components: kD,
+           glType: 5120 + oD.indexOf(FD.constructor),
+           isNormalized: xD
+         }
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L695-L700` → after: `L451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/303.js#L451) · [Before (L695-L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/303.js#L695-L700)

```diff
- 
-     function bp(pp, op) {
-       var gp;
-       let Zp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "achievement";
-       const Tp = null === (gp = Ip.find((op => op.set.scope === pp))) || void 0 === gp ? void 0 : gp.set;
-       return void 0 !== Tp && Object.hasOwn("achievement" === Zp ? Tp.achievements : Tp.counters, op)
+       return new TD.g(FD, JD.indices, JD.totalVertices, ...RD(DD.position, FD))
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L723` → after: `L455-L456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L455-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/303.js#L455-L456) · [Before (L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/303.js#L723)

```diff
-       return pp < Op ? ap[pp + 1] - ap[pp] : zp
+       const JD = DD.lastIndexOf("/");
+       return JD < 0 ? DD : DD.substring(JD + 1)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L727` → after: `L460-L461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L460-L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/303.js#L460-L461) · [Before (L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/303.js#L727)

```diff
-       return pp <= Op ? ap[Math.max(pp, 1)] : ap[Op] + (pp - Op) * zp
+       const JD = DD.lastIndexOf("/");
+       return JD < 0 ? "" : DD.substring(0, JD + 1)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L731-L750` → after: `L465-L470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L465-L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/303.js#L465-L470) · [Before (L731-L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/303.js#L731-L750)

```diff
-       let op;
-       if (pp >= ap[Op]) op = Op + Math.floor((pp - ap[Op]) / zp);
-       else
-         for (op = 1; ap[op + 1] <= pp;) op++;
-       return {
-         level: op,
-         xpIntoLevel: pp - Ip(op),
-         xpForNextLevel: Bp(op)
-       }
-     }
-     const bp = [
-         ["plain", 1],
-         ["bronze", 10],
-         ["silver", 20],
-         ["gold", 30],
-         ["diamond", 40],
- ... (4 more removed lines; see GitHub link above)
+       return DD.name || `node${DD.index}`
+     }
+     const OD = {
+         rotation: [0, 1, 0, 0],
+         scale: [1, 1, -1]
+       },
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L752-L759` → after: `L472-L484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L472-L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/303.js#L472-L484) · [Before (L752-L759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/303.js#L752-L759)

```diff
-         plain: "#959eab",
-         bronze: "#e3965a",
-         silver: "#aac6ea",
-         gold: "#f5d142",
-         diamond: "#66e6f5",
-         emerald: "#5fe08a",
-         amethyst: "#c79bff",
-         ruby: "#ff6b81"
+         9728: 12,
+         9729: 2,
+         9984: 9,
+         9985: 11,
+         9986: 10
+       },
+       XD = {
+         9728: 1,
+         9729: 7,
+         9984: 4,
+         9985: 5,
+         9986: 8,
+         9987: 6
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L763-L769` → after: `L488-L490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L488-L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/303.js#L488-L490) · [Before (L763-L769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/303.js#L763-L769)

```diff
-       return jp[function(pp) {
-         var op;
-         return (null !== (op = bp.findLast((op => {
-           let [, gp] = op;
-           return pp >= gp
-         }))) && void 0 !== op ? op : bp[0])[0]
-       }(pp)]
+       var JD, FD, kD, sD;
+       const UD = null !== (JD = DD.minFilter) && void 0 !== JD ? JD : 9987;
+       return 9729 === (null !== (FD = DD.magFilter) && void 0 !== FD ? FD : 9729) ? null !== (kD = QD[UD]) && void 0 !== kD ? kD : 3 : null !== (sD = XD[UD]) && void 0 !== sD ? sD : 4
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L771-L789` → after: `L492-L495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L492-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/303.js#L492-L495) · [Before (L771-L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/303.js#L771-L789)

```diff
-   },
-   41080: (pp, op, gp) => {
-     gp.d(op, {
-       e: () => ap,
-       h: () => Dp,
-       i: () => bp,
-       j: () => Bp,
-       m: () => jp
-     });
-     var Zp = gp(133),
-       Tp = gp(4400),
-       zp = gp(4406),
-       Op = gp(4396);
-     const Dp = 3,
-       ap = 64,
-       Bp = 20,
- ... (3 more removed lines; see GitHub link above)
+     const WD = {
+       33071: 0,
+       33648: 2
+     };
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L791-L805` → after: `L497-L503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L497-L503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/303.js#L497-L503) · [Before (L791-L805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/303.js#L791-L805)

```diff
-     function bp() {
-       return {
-         unlocks: (0, Zp.i)(),
-         claims: (0, Zp.i)(),
-         counters: (0, Zp.i)(),
-         modesPlayed: [],
-         showcase: [],
-         showcaseChosenAt: 0,
-         creatorGames: [],
-         seeds: (0, Zp.i)(),
-         companions: (0, Zp.i)(),
-         announcedOutOfGame: [],
-         schema: lp,
-         unknownFields: (0, Zp.i)()
-       }
+     function AD(DD) {
+       var JD;
+       return null !== (JD = WD[null !== DD && void 0 !== DD ? DD : 10497]) && void 0 !== JD ? JD : 1
+     }
+ 
+     function DJ(DD) {
+       return 9728 === DD.minFilter || 9729 === DD.minFilter
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L809` → after: `L507-L550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L507-L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/303.js#L507-L550) · [Before (L809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/303.js#L809)

```diff
-       const op = new Set(pp.filter((pp => {
+       var JD, FD, kD;
+       const sD = Float64Array.from(null !== (JD = DD.scale) && void 0 !== JD ? JD : [1, 1, 1]);
+       return DD.hasCamera && (sD[0] = -1), {
+         translation: Float64Array.from(null !== (FD = DD.translation) && void 0 !== FD ? FD : [0, 0, 0]),
+         rotation: Float64Array.from(null !== (kD = DD.rotation) && void 0 !== kD ? kD : [0, 0, 0, 1]),
+         scale: sD
+       }
+     }
+ 
+     function FJ(DD, JD) {
+       let {
+         translation: FD,
+         rotation: kD,
+         scale: sD
+       } = DD;
+       const UD = new Float32Array(16);
+ ... (28 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L811-L814` → after: `L552-L711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L552-L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/303.js#L552-L711) · [Before (L811-L814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/303.js#L811-L814)

```diff
-           return "string" === typeof pp && (null === (op = (0, Tp.o)(pp)) || void 0 === op ? void 0 : op.scope) === zp.kb
-         }))),
-         gp = Op.g.filter((pp => op.has(pp)));
-       return [...new Set([...gp, ...op])].slice(0, Ip)
+           return null !== (JD = this.own.get(DD)) && void 0 !== JD ? JD : []
+         }))
+       }
+       decodeGeometries() {
+         const DD = new Map;
+         return Promise.all(this.primitives.map((async JD => {
+           const {
+             primitive: FD
+           } = JD, kD = FD.draco;
+           let sD = kD ? DD.get(kD.bufferView.index) : Promise.resolve(HD(FD));
+           sD || (sD = YD(FD, this.decode).then((DD => gD(FD, DD))), DD.set(kD.bufferView.index, sD)), JD.geometry = await sD
+         })))
+       }
+       parentOf(DD) {
+         var JD;
+         return null !== (JD = this.parents.get(DD)) && void 0 !== JD ? JD : null
+ ... (144 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L826-L840` → after: `L714-L833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L714-L833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/303.js#L714-L833) · [Before (L826-L840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/303.js#L826-L840)

```diff
-       constructor(pp) {
-         this.sets = pp, this.globalSet = void 0, this.setByScope = new Map, this.setsByGame = new Map;
-         const op = pp.filter((pp => pp.games === Tp.B));
-         if (1 !== op.length) throw new Error(`Expected one global achievement set, got ${op.length}`);
-         this.globalSet = op[0];
-         for (const gp of pp) this.add(gp);
-         for (const gp of this.setsByGame.values()) gp.sort(((pp, op) => pp.games.length - op.games.length))
-       }
-       add(pp) {
-         if (this.setByScope.has(pp.scope) || (0, Zp.k)(pp.scope)) throw new Error(`Achievement set scope ${pp.scope} is taken by another set or reads as a custom game's`);
-         if (this.setByScope.set(pp.scope, pp), pp.games !== Tp.B)
-           for (const gp of pp.games) {
-             var op;
-             const Zp = null !== (op = this.setsByGame.get(gp)) && void 0 !== op ? op : [];
-             Zp.push(pp), this.setsByGame.set(gp, Zp)
+       constructor(DD, JD) {
+         this.OF = DD, this.decode = JD, this.bufferData = Promise.resolve(), this.viewData = new Map, this.viewBuffers = new Map, this.vertexBuffers = new Map, this.dracoGeometry = new Map
+       }
+       viewBytes(DD) {
+         let JD = this.viewData.get(DD.index);
+         return JD || (JD = this.bufferData.then((() => DD.bytes)), this.viewData.set(DD.index, JD)), JD
+       }
+       viewBuffer(DD) {
+         let JD = this.viewBuffers.get(DD.index);
+         return JD || (JD = this.viewBytes(DD).then((DD => new((0, UJ.e)().jj)(this.OF.vG(), DD, !1))), this.viewBuffers.set(DD.index, JD)), JD
+       }
+       vertexBuffer(DD, JD) {
+         const {
+           kind: FD,
+           data: kD
+         } = JD, sD = `${DD.index}:${FD}`;
+ ... (104 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L843` → after: `L850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/303.js#L850) · [Before (L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/303.js#L843)

```diff
-       getAchievementSet(pp) {
+       dispose() {
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L845` → after: `L852-L861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L852-L861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/303.js#L852-L861) · [Before (L845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/303.js#L845)

```diff
-         return null !== (op = this.setByScope.get(pp)) && void 0 !== op ? op : null
+         for (const JD of [this.meshes, this.materials, this.geometries, this.transformNodes, this.textures]) {
+           for (const DD of JD.slice()) DD.dispose();
+           JD.length = 0
+         }
+         null === (DD = this.release) || void 0 === DD || DD.call(this), this.release = null
+       }
+     }
+     class qJ {
+       constructor(DD, JD, FD, kD, sD, UD, xD) {
+         this.asset = DD, this.OF = JD, this.tree = FD, this.geometryData = sD, this.materials = UD, this.lite = xD, this.container = void 0, this.root = null, this.nodeObjects = new Map, this.nodePrimitives = new Map, this.materialData = new Map, this.container = kD ? FD : null
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L847` → after: `L863-L877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L863-L877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/303.js#L863-L877) · [Before (L847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/303.js#L847)

```diff
-       getAchievementSetsForGame(pp) {
+       create(DD) {
+         if (this.lite) return DD();
+         const JD = this.OF;
+         JD._blockEntityCollection = !!this.container;
+         try {
+           const JD = DD();
+           return this.container && (JD._parentContainer = this.container), JD
+         } finally {
+           JD._blockEntityCollection = !1
+         }
+       }
+       node(DD, JD) {
+         return this.create((() => this.lite ? JD ? (0, yJ.b)(this.lite, DD) : (0, yJ.i)(this.lite, DD) : JD ? new((0, UJ.e)().Mesh)(DD, this.OF) : new((0, UJ.e)().TransformNode)(DD, this.OF)))
+       }
+       async load() {
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L849` → after: `L879-L915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L879-L915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/303.js#L879-L915) · [Before (L849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/303.js#L849)

```diff
-         return null !== (op = this.setsByGame.get(pp)) && void 0 !== op ? op : []
+         this.asset.model.json.nodes && this.createRoot();
+         const JD = this.lite ? null : this.OF,
+           FD = null !== (DD = null === JD || void 0 === JD ? void 0 : JD.blockMaterialDirtyMechanism) && void 0 !== DD && DD;
+         let kD;
+         JD && (JD.blockMaterialDirtyMechanism = !0);
+         try {
+           kD = this.loadScene()
+         } finally {
+           null === JD || void 0 === JD || JD._forceBlockMaterialDirtyMechanism(FD)
+         }
+         await kD;
+         const {
+           root: sD,
+           tree: UD
+         } = this;
+         sD && (sD.pI(!0), UD.meshes.push(sD), UD.rootNodes.push(sD));
+ ... (21 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L851-L853` → after: `L917-L947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L917-L947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/303.js#L917-L947) · [Before (L851-L853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/303.js#L851-L853)

```diff
-       getModeKey(pp) {
-         var op, gp;
-         return null !== (op = null === (gp = this.getAchievementSetsForGame(pp)[0]) || void 0 === gp ? void 0 : gp.scope) && void 0 !== op ? op : pp
+       loadNode(DD, JD) {
+         const FD = `/nodes/${DD.index}`,
+           kD = [],
+           sD = sD => {
+             if (LJ(sD, FD), fJ(DD, sD), DD.hasCamera && !this.OF.useRightHandedSystem) {
+               const {
+                 ij: DD
+               } = sD;
+               DD.set(-1, DD.y, DD.z)
+             }
+             for (const JD of DD.children) kD.push(this.loadNode(this.asset.model.nodes[JD], (DD => {
+               DD.parent = sD
+             })));
+             (FD => {
+               SJ(FD, DD.extras), JD(FD)
+             })(sD)
+ ... (15 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L855-L858` → after: `L949-L967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L949-L967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/303.js#L949-L967) · [Before (L855-L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/303.js#L855-L858)

```diff
-       getDefinition(pp) {
-         const op = (0, Zp.o)(pp),
-           gp = op && this.getAchievementSet(op.scope);
-         return gp && Object.hasOwn(gp.achievements, op.name) ? gp.achievements[op.name] : null
+       loadMesh(DD, JD, FD, kD) {
+         const sD = [],
+           UD = lD(JD);
+         if (1 === FD.primitives.length) {
+           const kD = FD.primitives[0];
+           sD.push(this.loadPrimitive(`${DD}/primitives/${kD.index}`, UD, kD, (DD => {
+             this.nodeObjects.set(JD.index, DD), this.nodePrimitives.set(JD.index, [DD])
+           })))
+         } else {
+           const kD = this.node(UD, !1);
+           this.nodeObjects.set(JD.index, kD);
+           const xD = [];
+           this.nodePrimitives.set(JD.index, xD);
+           for (const JD of FD.primitives) sD.push(this.loadPrimitive(`${DD}/primitives/${JD.index}`, `${UD}_primitive${JD.index}`, JD, (DD => {
+             DD.parent = kD, xD.push(DD)
+           })))
+ ... (3 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L860-L863` → after: `L969-L985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L969-L985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/303.js#L969-L985) · [Before (L860-L863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/303.js#L860-L863)

```diff
-       getReward(pp) {
-         const op = (0, Zp.o)(pp),
-           gp = op && this.getAchievementSet(op.scope);
-         return gp ? (0, Tp.Y)(gp, op.name) : null
+       loadPrimitive(DD, JD, FD, kD) {
+         const sD = [],
+           UD = this.node(JD, !0);
+         if (UD.sideOrientation = this.OF.useRightHandedSystem ? hJ.b.CounterClockWiseSideOrientation : hJ.b.ClockWiseSideOrientation, sD.push(this.geometryData.load(DD, FD, UD).then((DD => {
+             if ((0, xJ.f)(UD)) {
+               var JD, FD;
+               const kD = DD;
+               UD.replaceModel(kD, Int32Array.of(0, null !== (JD = null === (FD = kD.indexData) || void 0 === FD ? void 0 : FD.length) && void 0 !== JD ? JD : kD.vertexCount, 0, kD.vertexCount))
+             } else this.create((() => (DD.applyToMesh(UD), DD)))
+           }))), this.materials) {
+           const DD = 0 === FD.mode ? hJ.b.PointListDrawMode : hJ.b.TriangleFillMode,
+             JD = null === FD.material ? null : this.asset.model.materials[FD.material];
+           sD.push(this.loadMaterial(JD, DD, (DD => {
+             UD.material = DD
+           })))
+         }
+ ... (1 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L865` → after: `L987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/303.js#L987) · [Before (L865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/303.js#L865)

```diff
-       isClaimableIn(pp, op) {
+       loadMaterial(DD, JD, FD) {
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L867-L869` → after: `L989-L991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L989-L991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/303.js#L989-L991) · [Before (L867-L869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/303.js#L867-L869)

```diff
-         if (null === this.getReward(pp)) return !0;
-         const Tp = null === (gp = (0, Zp.o)(pp)) || void 0 === gp ? void 0 : gp.scope;
-         return void 0 !== Tp && op.includes(Tp)
+         const sD = `${null!==(kD=null===DD||void 0===DD?void 0:DD.index)&&void 0!==kD?kD:"default"}:${JD}`;
+         let UD = this.materialData.get(sD);
+         return UD || (UD = this.createMaterial(DD, JD), this.materialData.set(sD, UD)), FD(UD.material), UD.promise
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L871-L872` → after: `L993-L1026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L993-L1026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/303.js#L993-L1026) · [Before (L871-L872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/303.js#L871-L872)

```diff
-       getKnownKeys(pp) {
-         return pp.filter((pp => null !== this.getDefinition(pp)))
+       createMaterial(DD, JD) {
+         const FD = DD ? DD.name || `material${DD.index}` : "__GLTFLoader._default",
+           {
+             style: kD,
+             unlit: sD
+           } = this.materials;
+         let UD;
+         const xD = this.create((() => {
+           const xD = (0, BJ.g)({
+             name: FD,
+             OF: this.OF,
+             sets: {
+               ...(0, dJ.b)(this.asset, DD, kD, sD),
+               fillMode: JD
+             },
+             unrendered: !0
+ ... (18 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L875-L880` → after: `L1029-L1087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R1029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L1029-L1087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/303.js#L1029-L1087) · [Before (L875-L880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/303.js#L875-L880)

```diff
-     const Dp = new Op(zp.d.map((pp => {
-       let {
-         set: op
-       } = pp;
-       return op
-     })).sort(((pp, op) => Number(op.games === Tp.B) - Number(pp.games === Tp.B) || (pp.scope < op.scope ? -1 : pp.scope > op.scope ? 1 : 0))))
+ 
+     function IJ() {
+       tJ.e.dracoDecodes = nD.decodes, tJ.e.dracoWorkersStarted = nD.workersStarted, tJ.e.dracoMostWorkers = nD.mostWorkers
+     }
+     async function cJ(DD, JD, FD, sD, UD) {
+       try {
+         return await async function(DD, JD, FD, sD, UD, xD) {
+           var dD;
+           let uD;
+           const pD = null === (dD = (0, GJ.e)()) || void 0 === dD ? void 0 : dD.Kj,
+             zD = null !== pD && void 0 !== pD && pD.oV && JD === pD.pW() ? pD : null,
+             jD = UD && !zD;
+           return await sJ(DD, JD, FD, sD, kD.b, (DD => (uD = new nJ(JD, jD), new qJ(DD, JD, uD, jD, new zJ(JD, sD), xD, zD).load())), !UD), uD
+         }(DD, JD, FD, VD, sD, UD)
+       } finally {
+         IJ()
+ ... (43 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/304.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/304.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L4-L183` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/304.js#L4) · [Before (L4-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/304.js#L4-L183)

```diff
-   41118: (pp, op, gp) => {
-     gp.d(op, {
-       c: () => Ip,
-       d: () => Dp,
-       g: () => Bp,
-       h: () => ap,
-       j: () => dp
-     });
-     var Zp = gp(784),
-       Tp = gp(2360),
-       zp = gp(7419);
-     class Op {
-       constructor(pp, op) {
-         this.width = pp, this.capacity = op, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(pp * op)
-       }
-       push(pp) {
- ... (164 more removed lines; see GitHub link above)
+   66172: (DD, JD, FD) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L185-L189` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/304.js#L6) · [Before (L185-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/304.js#L185-L189)

```diff
-       LOOK_DEBUG_HEADER: () => Ip,
-       endLookDebugTake: () => Up,
-       noteLookDroppedCopy: () => rp,
-       saveLookCapture: () => dp,
-       startLookDebug: () => ip
+       default: () => UD
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L191-L207` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/304.js#L8-L9) · [Before (L191-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/304.js#L191-L207)

```diff
-     var Zp = gp(7419),
-       Tp = gp(1735),
-       zp = gp(2550);
-     const Op = new Map(Object.entries(Zp.k).map((pp => {
-       let [op, gp] = pp;
-       return [gp, op]
-     })));
- 
-     function Dp(pp) {
-       return (0, zp.p)(pp).toFixed(1)
-     }
- 
-     function ap(pp, op) {
-       return `camera set by ${Op.get(pp[op+1])}: heading ${`${Dp(pp[op+2])} -> ${Dp(pp[op+4])}`} deg, pitch ${`${Dp(pp[op+3])} -> ${Dp(pp[op+5])}`} deg, at ${pp[op].toFixed(1)} ms`
-     }
-     var Bp = gp(41118);
- ... (1 more removed lines; see GitHub link above)
+     var kD = FD(41146),
+       sD = FD.n(kD);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L209-L231` → after: `L11-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L11-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/304.js#L11-L12) · [Before (L209-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/304.js#L209-L231)

```diff
-     function lp(pp) {
-       return Number.isFinite(pp) ? String(Math.round(10 * pp) / 10) : String(pp)
-     }
- 
-     function bp(pp) {
-       return Number.isFinite(pp) ? pp.toFixed(1) : String(pp)
-     }
-     class jp {
-       constructor() {
-         this.frames = 0, this.looked = 0, this.idle = 0, this.jop = 0, this.pastLimit = 0, this.lockSkips = 0, this.wb = 0, this.lost = 0, this.dropped = 0, this.longFrames = 0, this.dtMin = 1 / 0, this.dtMax = 0, this.dtSum = 0, this.raw = [0, 0], this.rawFrames = 0, this.turned … [truncated]
-       }
-       moved() {
-         return this.events > 0 || 0 !== this.raw[0] || 0 !== this.raw[1] || this.lockSkips > 0 || this.jop > 0 || this.dropped > 0 || this.cameraSets > 0
-       }
-       unlooked() {
-         return this.locklessFrames > 0 && this.pointerMoves >= 2 && 0 === this.rawFrames
- ... (7 more removed lines; see GitHub link above)
+     function UD() {
+       return sD()('/*! For license information please see f5x29.procGen.worker.99801c2e.worker.js.LICENSE.txt */\n(()=>{var DD={37:DD=>{const JD="object"===typeof performance&&performance&&"function"===typeof performance.now?performance:Date,FD=()=>JD.now(),kD=DD=>DD===1/0||(DD=> … [truncated]
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L233-L264` → after: `L14-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L14-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/304.js#L14-L19) · [Before (L233-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/304.js#L233-L264)

```diff
-     class qp {
-       constructor() {
-         var pp = this;
-         this.topicOn = (0, Tp.o)("look"), this.remote = (0, Tp.p)(), this.tally = new jp, this.takes = null, this.started = !1, this.unlookedAtMs = -1 / 0, this.record = function(op) {
-           let gp = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-           if (Bp.j.step(op, gp), !pp.topicOn) return;
-           const Zp = op[gp],
-             Tp = op[gp + 1],
-             zp = op[gp + 2],
-             Op = op[gp + 3],
-             Dp = op[gp + 4],
-             ap = op[gp + 5],
-             Ip = op[gp + 6],
-             jp = op[gp + 7],
-             qp = op[gp + 8],
-             Cp = op[gp + 9],
- ... (16 more removed lines; see GitHub link above)
+   },
+   41146: DD => {
+     DD.exports = function(DD, JD, FD, kD) {
+       var sD = self || window;
+       try {
+         try {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L266-L294` → after: `L21-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/304.js#L21-L24) · [Before (L266-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/304.js#L266-L294)

```diff
-           const gp = null !== document.pointerLockElement;
-           if (Bp.j.mouseMove(pp, gp), !this.topicOn) return;
-           const Zp = this.tally,
-             {
-               movementX: Tp,
-               movementY: zp
-             } = pp;
-           Zp.events++, Zp.pointers.set(this.pointerType, (null !== (op = Zp.pointers.get(this.pointerType)) && void 0 !== op ? op : 0) + 1);
-           const Op = Math.max(Math.abs(Tp), Math.abs(zp));
-           Zp.eventMax = Math.max(Zp.eventMax, Op), Op > 0 && ("touch" !== this.pointerType || this.pointerMoved) && Zp.pointerMoves++, Op >= 200 && (Zp.bigEvents++, this.eventOutlier(`big mousemove (${Tp}, ${zp}) at ${bp(pp.timeStamp)} ms, lock ${gp?"held":"free"}`))
-         }, this.onLockChange = () => {
-           const pp = document.pointerLockElement;
-           pp ? Bp.j.lockGained() : Bp.j.change(Bp.c.lockLost), this.topicOn && (0, Tp.l)("look", `pointer lock ${pp?`gained (${pp.tagName.toLowerCase()})`:"lost"} at ${bp(performance.now())} ms`)
-         }, this.onLockError = () => {
-           Bp.j.change(Bp.c.lockError), this.topicOn && (0, Tp.l)("look", `pointer lock request failed at ${bp(performance.now())} ms`)
-         }, this.onVisibility = () => {
- ... (13 more removed lines; see GitHub link above)
+           try {
+             UD = new sD.Blob([DD])
+           } catch (pD) {
+             (UD = new(sD.BlobBuilder || sD.WebKitBlobBuilder || sD.MozBlobBuilder || sD.MSBlobBuilder)).append(DD), UD = UD.getBlob()
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L296-L319` → after: `L26-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L26-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/304.js#L26-L31) · [Before (L296-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/304.js#L296-L319)

```diff
-           const op = pp.looked > 0 ? pp.dtSum / pp.looked : NaN,
-             gp = [`${pp.frames} frames (${pp.looked} looked, ${pp.idle} idle${"wasm"===Bp.j.client?`, ${pp.wb} carried`:""})`, `dt avg ${bp(op)} min ${bp(pp.dtMin)} max ${bp(pp.dtMax)}, ${pp.longFrames} long`, `${pp.events} mousemoves (max ${lp(pp.eventMax)} px, ${pp.bigEvents} b … [truncated]
-           pp.dropped > 0 && gp.push(`${pp.dropped} doubled spike copies dropped`), pp.cameraSets > 0 && gp.push(`${pp.cameraSets} camera sets`), pp.cameraSetsLost > 0 && gp.push(`${pp.cameraSetsLost} camera set records lost`), pp.lost > 0 && gp.push(`${pp.lost} records lost`), pp … [truncated]
-           const Zp = [];
-           pp.events > 0 && Zp.push(`moves by pointer: ${Array.from(pp.pointers,(pp=>{let[op,gp]=pp;return`${op} ${gp}`})).join(", ")}`), "wasm" === Bp.j.client && Zp.push(`menu ${pp.menuFrames}, frozen ${pp.frozenFrames}, lockless ${pp.locklessFrames} frames`, `moves dropped: unp … [truncated]
-         }
-       }
-       start(pp, op) {
-         if (Bp.j.start(pp, null !== document.pointerLockElement), this.takes = op, this.topicOn) {
-           const {
-             screen: op
-           } = window;
-           (0, Tp.l)("look", `start: ${pp} client, dpr ${window.devicePixelRatio}, screen ${op.width}x${op.height}, pointer lock ${document.pointerLockElement?"held":"free"}`)
-         }
-         if (!this.started) {
-           if (this.started = !0, window.addEventListener("mousemove", this.onMouseMove, {
- ... (8 more removed lines; see GitHub link above)
+           var xD = sD.URL || sD.webkitURL,
+             dD = xD.createObjectURL(UD),
+             uD = new sD[JD](dD, FD);
+           return xD.revokeObjectURL(dD), uD
+         } catch (pD) {
+           return new sD[JD]("data:application/javascript,".concat(encodeURIComponent(DD)), FD)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/305.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/305.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f)

#### 1. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L4` → after: `L4-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L4-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/305.js#L4-L13) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/305.js#L4)

```diff
-   41129: (pp, op, gp) => {
+   41240: (DD, JD, FD) => {
+     function kD(DD, JD, FD) {
+       if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(DD, JD).getContext("2d", FD);
+       const kD = document.createElement("canvas");
+       return kD.width = DD, kD.height = JD, kD.getContext("2d", FD)
+     }
+ 
+     function sD(DD, JD) {
+       return DD.getContext("2d", JD)
+     }
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L6` → after: `L15-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L15-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/305.js#L15-L21) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/305.js#L6)

```diff
-       showInterestPopup: () => ap
+       c: () => sD,
+       f: () => kD
+     })
+   },
+   41519: (DD, JD, FD) => {
+     FD.d(JD, {
+       d: () => dD
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L8-L13` → after: `L23-L872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L23-L872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/305.js#L23-L872) · [Before (L8-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/305.js#L8-L13)

```diff
-     gp(6762);
-     var Zp = gp(64),
-       Tp = gp(1840),
-       zp = gp(6766),
-       Op = gp(6443),
-       Dp = gp(1620);
+     const kD = 1 << 20,
+       sD = 1 << 21,
+       UD = 1024,
+       xD = 2048;
+ 
+     function dD(DD, JD, FD) {
+       const dD = DD + kD,
+         uD = JD + UD,
+         pD = FD + kD;
+       return dD < 0 || dD >= sD || pD < 0 || pD >= sD || uD < 0 || uD >= xD ? -1 : (dD * sD + pD) * xD + uD
+     }
+   },
+   41510: (DD, JD, FD) => {
+     FD.d(JD, {
+       c: () => kD,
+       f: () => xD,
+ ... (834 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L16-L17` → after: `L875-L952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L875-L952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/305.js#L875-L952) · [Before (L16-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/305.js#L16-L17)

```diff
-       const pp = {
-         saved: !1
+       const DD = sD;
+       if (null === DD) return (0, kD.b)();
+       const JD = (0, kD.b)(!DD.scanned);
+       return DD.scanned = !0, JD
+     }
+   },
+   41630: (DD, JD, FD) => {
+     FD.d(JD, {
+       c: () => kD
+     });
+     const kD = {
+       webgpu: "rust_webgpu",
+       webgl: "rust_webgl2",
+       webgl1: "rust_webgl1"
+     }
+   },
+ ... (62 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L19-L33` → after: `L954-L958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L954-L958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/305.js#L954-L958) · [Before (L19-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/305.js#L19-L33)

```diff
-       return Tp.NotificationProvider.showCustomPopup({
-         body: op => (0, Dp.jsx)(Bp, {
-           onSave: gp => {
-             pp.saved = !0, (0, Op.j)(gp), op()
-           },
-           onSkip: op
-         }),
-         middleScreenPopupClassName: "InterestPopup",
-         disableExitButton: !0,
-         ignoreBackgroundPress: !0,
-         onClose: () => {
-           pp.saved || (0, Op.n)("popup")
-         }
-       })
-     }
+       return {
+         arrayBufferDetached: (0, kD.T)(null === (JD = (0, kD.M)(FD, "detached")) || void 0 === JD ? void 0 : JD.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
+       }
+     }
+     const uD = 500;
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L36-L46` → after: `L961-L971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L961-L971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/305.js#L961-L971) · [Before (L36-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/305.js#L36-L46)

```diff
-       let {
-         onSave: op,
-         onSkip: gp
-       } = pp;
-       return (0, Zp.useEffect)((() => {
-         (0, Op.i)()
-       }), []), (0, Dp.jsx)(zp.b, {
-         onSave: op,
-         onSkip: gp,
-         padDefaultFocus: !0
-       })
+       let JD = "[object Object]";
+       try {
+         JD = String(DD)
+       } catch {}
+       if ("[object Object]" !== JD) return JD;
+       try {
+         var FD, kD;
+         return null !== (FD = null === (kD = JSON.stringify(DD)) || void 0 === kD ? void 0 : kD.slice(0, uD)) && void 0 !== FD ? FD : JD
+       } catch {
+         return JD
+       }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/306.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/306.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/306.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/306.js#L4)

```diff
-   41181: (pp, op, gp) => {
+   41180: (DD, JD, FD) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L6` → after: `L6-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L6-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/306.js#L6-L10) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/306.js#L6)

```diff
-       PartyStripFigures: () => Vp
+       ITEM_FILES_WITHOUT_SPRITE: () => dD,
+       ITEM_SPRITES: () => UD,
+       ITEM_SPRITES_WITHOUT_FILE: () => xD,
+       ITEM_SPRITE_RUNS: () => sD,
+       MAX_SPRITE_ITEM_ID: () => kD
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L8-L277` → after: `L12-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L12-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/306.js#L12-L16) · [Before (L8-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/306.js#L8-L277)

```diff
-     var Zp = gp(64),
-       Tp = gp(6860),
-       zp = gp(38382),
-       Op = gp(41184),
-       Dp = gp(41209),
-       ap = gp(6840),
-       Bp = gp(40600),
-       Ip = gp(40615),
-       lp = gp(6855);
- 
-     function bp(pp) {
-       return (0, Bp.c)(pp)
-     }
-     class jp {
-       constructor(pp, op, gp) {
-         this.container = pp, this.onDone = gp, this.keys = void 0, this.shownSince = new Map, this.frame = 0, this.cancelFrame = void 0, this.timeoutIds = [], this.drawnSeen = !1, this.stopped = !1, this.Ll = () => {
- ... (254 more removed lines; see GitHub link above)
+     const kD = 10404,
+       sD = "$######$################################################%=####################################################################################################################################################$########################################$#################### … [truncated]
+       UD = "unloaded|dirt|coarse_dirt|sand|clay|gravel|snow|log_maple|log_pine|log_plum|log_cedar|log_aspen|log_jungle|planks_maple|planks_aspen|planks_plum|planks_jungle|planks_pine|planks_cedar|stripped_maple_log|stripped_aspen_log|stripped_plum_log|stripped_jungle_log|stripped … [truncated]
+       xD = "############################################################################################################################################4+##&###############%####$##3########################0######&#####&####$%###############<#####$#&###%##########'*######G%#####-$ … [truncated]
+       dD = "amethite_armour_2|astral_armour_2|beetroot_plant_stage0|beetroot_plant_stage1|beetroot_plant_stage2|berry_bush_stage0|book_page|camel_painting_option2|carrot_plant_stage0|carrot_plant_stage1|carrot_plant_stage2|crimson_trapdoor|cursemetal_armour_2|date_pudding_option2 … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/307.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/307.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710)

#### 1. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/307.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/307.js#L4)

```diff
-   54594: (pp, op, gp) => {
+   41224: (DD, JD, FD) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/307.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/307.js#L6)

```diff
-       PostMatchWinners: () => jp
+       rasterNametag: () => xD
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L8-L19` → after: `L8-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L8-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/307.js#L8-L58) · [Before (L8-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/307.js#L8-L19)

```diff
-     var Zp = gp(64),
-       Tp = gp(1396),
-       zp = gp.n(Tp),
-       Op = gp(38382),
-       Dp = gp(41184),
-       ap = gp(41209),
-       Bp = gp(2670),
-       Ip = gp(41499),
-       lp = gp(41504),
-       bp = gp(1620);
-     const jp = (0, Zp.memo)((function(pp) {
-       var op, gp;
+     var kD = FD(41229),
+       sD = FD(41231),
+       UD = FD(41337);
+     async function xD(DD) {
+       var JD;
+       await UD.k.load();
+       const FD = {
+           name: DD.name,
+           info: null,
+           colour: null !== (JD = DD.nameColour) && void 0 !== JD ? JD : "default",
+           ranks: DD.ranks,
+           effects: [],
+           health: null,
+           Dp: null,
+           hideNameSeed: null,
+           player: !DD.isYou && void 0 === DD.relation
+ ... (35 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L21` → after: `L60-L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L60-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/307.js#L60-L62) · [Before (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/307.js#L21)

```diff
-         view: Tp
+         canvas: FD,
+         x: kD,
+         width: sD
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L23-L85` → after: `L64-L130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L64-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/307.js#L64-L130) · [Before (L23-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/307.js#L23-L85)

```diff
-       const jp = (0, Bp.i)("players"),
-         qp = (0, Zp.useRef)(null),
-         Cp = Tp.winners.slice(0, (0, Ip.o)(Tp)),
-         ip = Tp.winners.length - Cp.length,
-         Up = (0, Zp.useMemo)((() => Cp.map((pp => ({
-           cosmetics: (0, Ip.e)(pp, jp.byId),
-           size: 1.15,
-           Fy: null,
-           animation: Dp.i
-         })))), [Tp.bl]),
-         rp = (0, Zp.useMemo)((() => ({
-           figures: Up,
-           shown: Up.map((() => !0))
-         })), [Up]);
-       return (0, ap.e)(qp, Op.f, rp), (0, bp.jsxs)("div", {
-         className: "PostMatchWinners",
- ... (47 more removed lines; see GitHub link above)
+       if (0 === sD || 0 === FD.height) return null;
+       if (eD ??= document.createElement("canvas").getContext("2d", {
+           willReadFrequently: !0
+         }), null === eD) return null;
+       const UD = eD.canvas;
+       UD.height = Math.min(FD.height, JD), UD.width = Math.max(1, Math.round(sD * UD.height / FD.height));
+       const xD = eD;
+       return xD.imageSmoothingQuality = "high", xD.drawImage(FD, kD, 0, sD, FD.height, 0, 0, UD.width, UD.height), {
+         cols: UD.width,
+         rows: UD.height,
+         pixels: xD.getImageData(0, 0, UD.width, UD.height).data
+       }
+     }
+     var hD = FD(757),
+       rD = FD(4429);
+     const GD = 30,
+ ... (51 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L87-L142` → after: `L132-L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L132-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/307.js#L132-L189) · [Before (L87-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/307.js#L87-L142)

```diff
-       }), [pp, op]), (0, Zp.useEffect)((() => {
-         Op <= 0 || Dp <= 0 || zp.current.resize(Op, Dp)
-       }), [Op, Dp]), (0, Zp.useEffect)((() => {
-         zp.current.show(gp)
-       }), [gp])
-     }
-   },
-   41184: (pp, op, gp) => {
-     gp.d(op, {
-       c: () => bp,
-       e: () => lp,
-       i: () => ap
-     });
-     var Zp = gp(41198),
-       Tp = gp(41189);
- 
- ... (40 more removed lines; see GitHub link above)
+         const sD = Promise.all(hD.s.map((JD => DD.untilDrawn(JD)))).then((() => !0)),
+           UD = new Promise((DD => {
+             setTimeout((() => {
+               FD((() => {
+                 DD(!1)
+               }))
+             }), BD)
+           }));
+         return Promise.race([sD, UD])
+       }(eD, JD, UD.d))).then((async DD => {
+         if (!LD && eD.isReady() && await ZD() && DD) return (0, pD.h)(eD.dev.canvas(), (() => !LD && eD.isReady()), uD, GD)
+       })).catch((DD => {
+         console.warn("[loading-character] a figure couldn't draw", DD)
+       })), {
+         resize: (DD, JD) => {
+           const kD = (0, xD.h)(DD, JD, window.devicePixelRatio, void 0, qD),
+ ... (42 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L146-L151` → after: `L193-L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L193-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/307.js#L193-L205) · [Before (L146-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/307.js#L146-L151)

```diff
-     const Dp = Op([0, 0, 0], [0, 0, 0], .07),
-       ap = (0, Tp.d)((0, Zp.h)(Dp), "mobIdle"),
-       Bp = Op([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
-       Ip = Op([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
-       lp = (0, Tp.d)((0, Zp.h)(Bp), "gunReady"),
-       bp = (0, Tp.d)((0, Zp.h)(Ip), "gunAimed")
+ 
+     function cD(DD, JD) {
+       return new Promise((FD => {
+         const kD = sD => {
+           (0, UD.d)((() => {
+             if (!JD()) return void FD(null);
+             const UD = DD.isConnected ? (0, pD.j)((0, pD.e)(DD)) : null;
+             null !== UD || sD <= 1 || !DD.isConnected ? FD(UD) : kD(sD - 1)
+           }))
+         };
+         kD(GD)
+       }))
+     }
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L153` → after: `L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/307.js#L207) · [Before (L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/307.js#L153)

```diff
-   41189: (pp, op, gp) => {
+   41205: (DD, JD, FD) => {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L158-L166` → after: `L212-L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L212-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/307.js#L212-L218) · [Before (L158-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/307.js#L158-L166)

```diff
-     const Zp = new WeakMap;
- 
-     function Tp(pp, op) {
-       return Zp.set(pp, op), pp
-     }
- 
-     function zp(pp) {
-       var op;
-       return null !== (op = Zp.get(pp)) && void 0 !== op ? op : null
+     const kD = 4e5,
+       sD = 2;
+ 
+     function UD(DD, JD, FD) {
+       let [UD, xD] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [DD, JD], dD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : kD, uD = Math.min(Number.isFinite(FD) && FD > 0 ? FD : 1, sD);
+       const pD = Math.max(0, UD, DD) * Math.max(0, xD, JD) * uD * uD;
+       return pD > dD && (uD *= Math.sqrt(dD / pD)), [Math.max(1, Math.floor(Math.max(0, DD) * uD)), Math.max(1, Math.floor(Math.max(0, JD) * uD))]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/308.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/308.js` (44 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f)

#### 1. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/308.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/308.js#L4)

```diff
-   41200: (pp, op, gp) => {
+   44098: (DD, JD, FD) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L6-L8` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/308.js#L6-L7) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/308.js#L6-L8)

```diff
-       d: () => Dp,
-       h: () => Op,
-       j: () => Tp
+       c: () => xD,
+       e: () => UD
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L10-L32` → after: `L9-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L9-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/308.js#L9-L40) · [Before (L10-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/308.js#L10-L32)

```diff
-     const Zp = 1024,
-       Tp = 16,
-       zp = 36e4;
-     class Op {
-       constructor(pp) {
-         this.boneCount = pp, this.rotation = void 0, this.position = void 0, this.scale = void 0, this.touched = void 0, this.rotation = new Float64Array(3 * pp), this.position = new Float64Array(3 * pp), this.scale = new Float64Array(3 * pp).fill(1), this.touched = new Uint8Arra … [truncated]
-       }
-       clampToLimits() {
-         for (let pp = 0; pp < this.boneCount; pp++)
-           if (0 !== this.touched[pp])
-             for (let op = 3 * pp; op < 3 * pp + 3; op++) {
-               const pp = this.rotation[op],
-                 gp = this.position[op],
-                 Op = this.scale[op];
-               pp >= -36e4 && pp <= zp || (this.rotation[op] = ap(pp, zp)), gp >= -1024 && gp <= Zp || (this.position[op] = ap(gp, Zp)), Op >= -Tp && Op <= Tp || (this.scale[op] = ap(Op, Tp, 1))
-             }
- ... (7 more removed lines; see GitHub link above)
+     var kD = FD(3047),
+       sD = FD(734);
+ 
+     function UD(DD, JD) {
+       return null !== DD.gameSource && (0, kD.o)(JD, DD.gameSource)
+     }
+ 
+     function xD(DD, JD) {
+       if (null === DD.gameSource || "" === DD.gameSource || null === JD) return !0;
+       const FD = (0, sD.n)(JD) ? (0, sD.y)(JD) : null;
+       return null !== FD && UD(DD, FD)
+     }
+   },
+   44063: (DD, JD, FD) => {
+     FD.d(JD, {
+       e: () => dD
+ ... (16 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L35-L55` → after: `L43-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L43-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/308.js#L43-L47) · [Before (L35-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/308.js#L35-L55)

```diff
-     class Dp {
-       constructor(pp) {
-         this.rotation = void 0, this.position = void 0, this.scaleDelta = void 0, this.boneWeight = void 0, this.touched = void 0, this.overrides = void 0, this.touchedBones = void 0, this.touchedCount = 0, this.rotation = new Float64Array(3 * pp), this.position = new Float64Arra … [truncated]
-       }
-       touch(pp, op, gp) {
-         0 === this.touched[pp] && (this.touched[pp] = 1, this.touchedBones[this.touchedCount++] = pp), this.boneWeight[pp] += op, gp && (this.overrides[pp] = 1)
-       }
-       applyTo(pp, op, gp) {
-         let Zp = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-         for (let Tp = 0; Tp < this.touchedCount; Tp++) {
-           const zp = this.touchedBones[Tp],
-             Op = this.boneWeight[zp];
-           if (gp || 1 === this.overrides[zp]) {
-             const gp = op * Math.min(1, Op);
-             for (let op = 3 * zp; op < 3 * zp + 3; op++) pp.rotation[op] += (this.rotation[op] / Op - pp.rotation[op]) * gp, pp.position[op] += (this.position[op] / Op - pp.position[op]) * gp, pp.scale[op] += (1 + this.scaleDelta[op] / Op - pp.scale[op]) * gp
-           } else {
- ... (5 more removed lines; see GitHub link above)
+     const dD = new class {
+       constructor() {
+         let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : xD,
+           JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : sD.n;
+         this.decode = DD, this.register = JD, this.decoded = new Map
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L57-L61` → after: `L49-L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L49-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/308.js#L49-L80) · [Before (L57-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/308.js#L57-L61)

```diff
-       clear() {
-         for (let pp = 0; pp < this.touchedCount; pp++) {
-           const op = this.touchedBones[pp];
-           this.touched[op] = 0, this.overrides[op] = 0, this.boneWeight[op] = 0;
-           for (let pp = 3 * op; pp < 3 * op + 3; pp++) this.rotation[pp] = 0, this.position[pp] = 0, this.scaleDelta[pp] = 0
+       warm() {
+         for (let DD = 0; DD < kD.b.length; DD++) this.part(DD).catch((JD => {
+           console.warn(`The grayscale armour ${kD.b[DD]} image didn't decode ahead of use`, JD)
+         }))
+       }
+       async load(DD, JD) {
+         const {
+           width: FD,
+           height: UD,
+           pixels: xD
+         } = await this.part(DD), dD = new ImageData(function(DD, JD) {
+           const FD = new Uint8ClampedArray(DD.length);
+           for (let kD = 0; kD < DD.length; kD += 4) FD[kD] = Math.round(DD[kD] * JD[0] / 255), FD[kD + 1] = Math.round(DD[kD + 1] * JD[1] / 255), FD[kD + 2] = Math.round(DD[kD + 2] * JD[2] / 255), FD[kD + 3] = DD[kD + 3];
+           return FD
+         }(xD, function(DD) {
+           return [DD >>> 16 & 255, DD >>> 8 & 255, 255 & DD]
+ ... (16 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L65-L69` → after: `L83-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L83-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/308.js#L83-L92) · [Before (L65-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/308.js#L65-L69)

```diff
-     }
- 
-     function ap(pp, op) {
-       let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-       return Number.isNaN(pp) ? gp : Math.min(op, Math.max(-op, pp))
+       part(DD) {
+         const JD = this.decoded.get(DD);
+         if (void 0 !== JD) return JD;
+         const FD = this.decode(DD).catch((JD => {
+           throw this.decoded.delete(DD), JD instanceof sD.b ? JD : new sD.b("decode", `grayscale armour ${kD.b[DD]}`, {
+             cause: JD
+           })
+         }));
+         return this.decoded.set(DD, FD), FD
+       }
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L72` → after: `L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/308.js#L95) · [Before (L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/308.js#L72)

```diff
-   41198: (pp, op, gp) => {
+   44003: (DD, JD, FD) => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L74-L75` → after: `L97-L133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L97-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/308.js#L97-L133) · [Before (L74-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/308.js#L74-L75)

```diff
-       e: () => ap,
-       h: () => Dp
+       e: () => xD
+     });
+     var kD = FD(992),
+       sD = FD(987),
+       UD = FD(5748);
+     const xD = new class {
+       constructor(DD) {
+         this.deps = DD, this.enabled = void 0, this.restoredCount = 0
+       }
+       beforeFrame(DD, JD) {
+         this.enabled ??= this.deps.on();
+         const FD = this.enabled && this.restoredCount < 3 && this.deps.hidden(JD),
+           {
+             p_: kD
+           } = DD;
+         null === kD || void 0 === kD || kD(FD)
+ ... (21 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L77-L80` → after: `L135-L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L135-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/308.js#L135-L160) · [Before (L77-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/308.js#L77-L80)

```diff
-     var Zp = gp(41204),
-       Tp = gp(441),
-       zp = gp(2550),
-       Op = gp(41200);
+     var kD = FD(41592),
+       sD = FD(41587),
+       UD = FD(44063),
+       xD = FD(44068);
+     const dD = 396,
+       uD = 1,
+       pD = 2,
+       zD = 3,
+       jD = {
+         Glb: 1,
+         LifeformAtlas: 2,
+         ArmourAtlas: 3,
+         Cape: 4,
+         GroupAtlas: 5,
+         Particle: 6,
+         AttachmentImage: 7,
+ ... (10 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L83-L89` → after: `L163-L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L163-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/308.js#L163-L178) · [Before (L83-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/308.js#L83-L89)

```diff
-       if ("ez" in pp) return Ap.createAnimationScript(pp);
-       return new Ip(pp).createAnimationScript()
-     }
- 
-     function ap(pp, op, gp, Tp) {
-       const zp = pp.ez <= 0 ? 1 : op + gp * Math.max(0, Tp) / pp.ez;
-       return pp.fz === Zp.g.LoopOnLastFrame ? zp % 1 : pp.fz === Zp.g.NoLoop && zp >= 1 ? null : Math.min(1, zp)
+       const JD = (0, kD.o)();
+       JD.catch((() => {}));
+       let sD = null;
+       return {
+         glbUrl: DD,
+         lifeformAtlasUrl: async DD => (await JD).lifeformAtlasUrl(DD),
+         armourAtlasUrl: async () => (await FD.e(10).then((() => FD(39111)))).armourAtlasUrl,
+         capeUrl: async DD => (await JD).capeUrl(DD),
+         attachmentImageUrl: async DD => (await JD).attachmentImageUrl(DD),
+         blockImageUrl: async DD => (await JD).blockImageUrl(DD),
+         groupAtlasUrl: async DD => (await JD).groupAtlasUrl(DD),
+         particleTextureUrl: async DD => (await JD).particleTextureUrl(DD),
+         particleItemUrl: async DD => (sD ??= FD.e(52).then((() => FD(56555))).catch((DD => {
+           throw sD = null, DD
+         })), (await sD).particleItemUrl(DD))
+       }
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L92-L102` → after: `L181-L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L181-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/308.js#L181-L189) · [Before (L92-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/308.js#L92-L102)

```diff
-       createAnimationScript(pp) {
-         const {
-           ez: op,
-           loop: gp,
-           Kz: Zp
-         } = pp;
-         return {
-           ez: Math.round(op),
-           fz: this.createLoopMode(null !== gp && void 0 !== gp && gp),
-           Kz: this.createNodeSkeletonAnimationScript(null !== Zp && void 0 !== Zp ? Zp : null)
-         }
+       constructor(DD, JD) {
+         var FD, dD, uD, pD, zD;
+         let jD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+         this.sources = DD, this.onFailure = JD, this.loading = new Map, this.glbImages = new Map, this.glbWrittenImages = new Map, this.glbTakenCount = new Map, this.answered = new Map, this.ready = [], this.load = void 0, this.release = void 0, this.fetchFile = void 0, this.grey … [truncated]
+         const tD = null !== (FD = jD.pace) && void 0 !== FD ? FD : sD.f,
+           eD = null !== (dD = jD.load) && void 0 !== dD ? dD : (DD, JD, FD) => (0, xD.j)(this, DD, jD.fetchImage, JD, FD);
+         this.load = (DD, JD, FD) => tD((() => eD(DD, JD, FD))), this.release = null !== (uD = jD.release) && void 0 !== uD ? uD : DD => {
+           (0, xD.r)(this, DD)
+         }, this.fetchFile = null !== (pD = jD.fetchFile) && void 0 !== pD ? pD : DD => (0, kD.i)(DD), this.greyscaleArmour = null !== (zD = jD.greyscaleArmour) && void 0 !== zD ? zD : UD.e
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L104-L122` → after: `L191-L192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L191-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/308.js#L191-L192) · [Before (L104-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/308.js#L104-L122)

```diff
-       createLoopMode(pp) {
-         switch (pp) {
-           case !1:
-             return Zp.g.NoLoop;
-           case !0:
-             return Zp.g.LoopOnLastFrame;
-           case "hold-on-last-frame":
-             return Zp.g.HoldOnLastFrame
-         }
-         throw new Error(`Invalid loop mode schema: ${pp}`)
-       }
-       createNodeSkeletonAnimationScript(pp) {
-         if (null === pp) return null;
-         const op = {};
-         for (const gp in pp) {
-           const Zp = pp[gp];
- ... (3 more removed lines; see GitHub link above)
+       get waiting() {
+         return this.ready.length
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L124-L132` → after: `L194-L202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L194-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/308.js#L194-L202) · [Before (L124-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/308.js#L124-L132)

```diff
-       createNodeAnimationScript(pp) {
-         const {
-           timeline: op
-         } = pp, gp = op.filter((pp => Number.isFinite(pp.timeFraction)));
-         return gp.sort(((pp, op) => pp.timeFraction - op.timeFraction)), {
-           rotation: this.createTimelineFromKeyframes(gp, "rotation", jp),
-           position: this.createTimelineFromKeyframes(gp, "position", Cp),
-           scale: this.createTimelineFromKeyframes(gp, "scale", Cp, Up)
-         }
+       get inFlight() {
+         return this.loading.size
+       }
+       glbWritten(DD, JD) {
+         this.glbWrittenImages.set(DD, ID(JD))
+       }
+       glbTaken(DD, JD) {
+         const FD = this.glbWrittenImages.get(DD);
+         this.glbWrittenImages.delete(DD), JD && this.setGlbImages(DD, void 0 !== FD && FD.length > 0 ? FD : void 0)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L134-L135` → after: `L204-L206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L204-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/308.js#L204-L206) · [Before (L134-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/308.js#L134-L135)

```diff
-       createTimelineFromKeyframes(pp, op, gp) {
-         let Zp = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : pp => pp;
+       setGlbImages(DD, JD) {
+         var FD;
+         this.glbTakenCount.set(DD, (null !== (FD = this.glbTakenCount.get(DD)) && void 0 !== FD ? FD : 0) + 1), void 0 === JD ? this.glbImages.delete(DD) : this.glbImages.set(DD, JD);
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L137-L141` → after: `L208-L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L208-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/308.js#L208-L209) · [Before (L137-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/308.js#L137-L141)

```diff
-         for (const Bp of pp) {
-           const pp = Bp[op];
-           if (pp) {
-             const op = this.createAnimationFrameWithoutPrecomputes(Bp.timeFraction, pp, Zp);
-             lp(op) && Tp.push(op)
+         for (const {
+             key: sD
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L144-L156` → after: `L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/308.js#L219) · [Before (L144-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/308.js#L144-L156)

```diff
-         const zp = [];
-         for (let Bp = 0; Bp < Tp.length; Bp++) {
-           var Op, Dp, ap;
-           const pp = Tp[Bp],
-             op = null !== (Op = Tp[Bp - 1]) && void 0 !== Op ? Op : pp,
-             Zp = null !== (Dp = Tp[Bp + 1]) && void 0 !== Dp ? Dp : pp,
-             Ip = null !== (ap = Tp[Bp + 2]) && void 0 !== ap ? ap : Zp;
-           zp.push({
-             ...pp,
-             ...gp(op.post, op.timeFraction, pp.post, pp.timeFraction, Zp.pre, Zp.timeFraction, Ip.pre, Ip.timeFraction)
-           })
-         }
-         return zp
+         this.loadAgain(kD)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L158-L170` → after: `L221-L236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L221-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/308.js#L221-L236) · [Before (L158-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/308.js#L158-L170)

```diff
-       createAnimationFrameWithoutPrecomputes(pp, op, gp) {
-         let Zp, Tp, zp = null;
-         var Op;
-         if ("object" === typeof op && "point" in op) zp = null !== (Op = op.oO) && void 0 !== Op ? Op : null, Zp = op.point, Tp = op.point;
-         else if ("object" === typeof op && "pre" in op) {
-           var Dp;
-           zp = null !== (Dp = op.oO) && void 0 !== Dp ? Dp : null, Zp = op.pre, Tp = op.post
-         } else Zp = op, Tp = op;
-         return {
-           timeFraction: pp,
-           oO: this.createLerpMode(zp),
-           pre: gp(Zp),
-           post: gp(Tp)
+       onEvent(DD) {
+         if (this.ue) return;
+         const JD = new DataView(DD.buffer, DD.byteOffset, DD.byteLength);
+         for (let FD = 0; FD + 8 <= DD.byteLength; FD += 8) {
+           const DD = JD.getUint8(FD),
+             kD = JD.getUint32(FD + 4, !0);
+           if (DD === zD) {
+             this.answered.delete(kD), this.release(kD);
+             continue
+           }
+           const sD = {
+             kind: JD.getUint8(FD + 1),
+             index: JD.getUint8(FD + 2),
+             word: kD
+           };
+           DD === uD ? this.want(sD) : DD === pD && this.loading.delete(BD(sD))
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L173-L174` → after: `L239-L246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L239-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/308.js#L239-L246) · [Before (L173-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/308.js#L173-L174)

```diff
-       createLerpMode(pp) {
-         return null === pp ? Zp.e.Linear : Bp.LERP_MODE_SCHEMA_MAPPING[pp]
+       reload(DD, JD) {
+         const FD = FD => DD.includes(FD.kind) && (void 0 === JD || JD(FD)),
+           kD = new Map;
+         for (const sD of this.answered.values()) FD(sD) && kD.set(BD(sD), sD);
+         for (const [sD, {
+             key: UD
+           }] of this.loading) FD(UD) && kD.set(sD, UD);
+         this.loadAgain(kD.values())
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L176-L183` → after: `L248-L249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L248-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/308.js#L248-L249) · [Before (L176-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/308.js#L176-L183)

```diff
-     }
-     Bp.LERP_MODE_SCHEMA_MAPPING = {
-       linear: Zp.e.Linear,
-       "catmull-rom-spline": Zp.e.CatmullRomSpline
-     };
-     class Ip {
-       constructor(pp) {
-         this.animationSchema = pp
+       loadAgain(DD) {
+         for (const JD of DD) this.loading.delete(BD(JD)), this.want(JD)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L185-L195` → after: `L251-L256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L251-L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/308.js#L251-L256) · [Before (L185-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/308.js#L185-L195)

```diff
-       createAnimationScript() {
-         const {
-           animation_length: pp,
-           loop: op,
-           bones: gp
-         } = this.animationSchema;
-         return {
-           ez: Math.round(1e3 * pp),
-           fz: this.createLoopMode(null !== op && void 0 !== op && op),
-           Kz: this.createNodeSkeletonAnimationScript(null !== gp && void 0 !== gp ? gp : null)
-         }
+       drain(DD) {
+         if (null !== DD)
+           for (; this.ready.length > 0;) {
+             if (!DD(dD, 0, this.ready[0].record)) return;
+             this.ready.shift()
+           }
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L197-L215` → after: `L258-L261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L258-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/308.js#L258-L261) · [Before (L197-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/308.js#L197-L215)

```diff
-       createLoopMode(pp) {
-         switch (pp) {
-           case !1:
-             return Zp.g.NoLoop;
-           case !0:
-             return Zp.g.LoopOnLastFrame;
-           case "hold_on_last_frame":
-             return Zp.g.HoldOnLastFrame
-         }
-         throw new Error(`Invalid Blockbench loop mode schema: ${pp}`)
-       }
-       createNodeSkeletonAnimationScript(pp) {
-         if (null === pp) return null;
-         const op = {};
-         for (const gp in pp) {
-           const Zp = pp[gp];
- ... (3 more removed lines; see GitHub link above)
+       dispose() {
+         this.ue = !0, this.loading.clear(), this.ready.length = 0;
+         for (const DD of this.answered.keys()) this.release(DD);
+         this.answered.clear()
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L217-L226` → after: `L263-L314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L263-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/308.js#L263-L314) · [Before (L217-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/308.js#L217-L226)

```diff
-       createNodeAnimationScript(pp) {
-         const {
-           rotation: op,
-           position: gp,
-           scale: Zp
-         } = pp;
-         return {
-           rotation: this.createAnimationTimeline(null !== op && void 0 !== op ? op : null, dp, jp, !0),
-           position: this.createAnimationTimeline(null !== gp && void 0 !== gp ? gp : null, vp, Cp, !1),
-           scale: this.createAnimationTimeline(null !== Zp && void 0 !== Zp ? Zp : null, ip, Cp, !1)
+       want(DD) {
+         const JD = BD(DD);
+         if (this.loading.has(JD)) return;
+         const FD = {
+           key: DD
+         };
+         this.loading.set(JD, FD), this.loadKey(DD).then((kD => {
+           this.ue || this.loading.get(JD) !== FD ? this.release(kD.id) : (this.loading.delete(JD), this.answered.set(kD.id, DD), this.ready.push({
+             record: SD(DD, eD, kD),
+             key: DD,
+             id: kD.id
+           }))
+         }), (kD => {
+           if (this.ue || this.loading.get(JD) !== FD) return;
+           this.loading.delete(JD), this.onFailure({
+             key: DD,
+ ... (36 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L229-L249` → after: `L317-L327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L317-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/308.js#L317-L327) · [Before (L229-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/308.js#L229-L249)

```diff
-       createAnimationTimeline(pp, op, gp, Zp) {
-         if (null === pp) return [];
-         (Array.isArray(pp) || "number" === typeof pp) && (pp = {
-           "0.0": pp
-         });
-         const Tp = Object.entries(pp).map((pp => {
-           let [gp, Zp] = pp;
-           const Tp = Number(gp) / this.animationSchema.animation_length;
-           return this.createAnimationFrameWithoutPrecomputes(Tp, Zp, op)
-         })).filter(lp);
-         Tp.sort(((pp, op) => pp.timeFraction - op.timeFraction)), Zp && function(pp) {
-           for (let op = 1; op < pp.length; op++) {
-             const gp = pp[op - 1].post,
-               Zp = pp[op],
-               Tp = Sp(Zp.pre),
-               zp = Sp(Zp.post),
- ... (5 more removed lines; see GitHub link above)
+       async glbImage(DD) {
+         var JD;
+         let FD = this.glbImages.get(DD.word);
+         if (void 0 === FD) {
+           const JD = this.glbTakenCount.get(DD.word),
+             kD = LD(await this.sources.glbUrl(DD.word), DD);
+           try {
+             FD = ID(await this.fetchFile(kD))
+           } catch (sD) {
+             throw new xD.b("fetch", kD, {
+               cause: sD
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L252-L263` → after: `L330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/308.js#L330) · [Before (L252-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/308.js#L252-L263)

```diff
-         }(Tp);
-         const zp = [];
-         for (let Bp = 0; Bp < Tp.length; Bp++) {
-           var Op, Dp, ap;
-           const pp = Tp[Bp],
-             op = null !== (Op = Tp[Bp - 1]) && void 0 !== Op ? Op : pp,
-             Zp = null !== (Dp = Tp[Bp + 1]) && void 0 !== Dp ? Dp : pp,
-             Ip = null !== (ap = Tp[Bp + 2]) && void 0 !== ap ? ap : Zp;
-           zp.push({
-             ...pp,
-             ...gp(op.post, op.timeFraction, pp.post, pp.timeFraction, Zp.pre, Zp.timeFraction, Ip.pre, Ip.timeFraction)
-           })
+           this.glbTakenCount.get(DD.word) === JD && this.glbImages.set(DD.word, FD)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L267-L274` → after: `L338-L423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L338-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/308.js#L338-L423) · [Before (L267-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/308.js#L267-L274)

```diff
-       createAnimationFrameWithoutPrecomputes(pp, op, gp) {
-         let Zp, Tp, zp = null;
-         if ("object" === typeof op && "post" in op) {
-           var Op;
-           zp = null !== (Op = op.lerp_mode) && void 0 !== Op ? Op : null, Tp = gp(op.post), Zp = void 0 !== op.pre ? gp(op.pre) : Tp
-         } else {
-           const pp = gp(op);
-           Tp = pp, Zp = pp
+     }
+ 
+     function BD(DD) {
+       let {
+         kind: JD,
+         index: FD,
+         word: kD
+       } = DD;
+       return `${JD}:${FD}:${kD}`
+     }
+ 
+     function LD(DD, JD) {
+       if (null === DD) throw new xD.b("fetch", `no URL for image ${BD(JD)}`, {
+         cause: null
+       });
+       return DD
+ ... (70 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L276-L280` → after: `L425-L441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L425-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/308.js#L425-L441) · [Before (L276-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/308.js#L276-L280)

```diff
-         return {
-           timeFraction: pp,
-           oO: this.createLerpMode(zp),
-           pre: Zp,
-           post: Tp
+       }
+       setFollower(DD) {
+         this.follower = DD, this.startFollower()
+       }
+       wanted() {
+         this.isWanted = !0;
+         for (const DD of [...this.wantedListeners]) DD();
+         this.startFollower()
+       }
+       onWanted(DD) {
+         return this.wantedListeners.add(DD), () => {
+           this.wantedListeners.delete(DD)
+         }
+       }
+       onChange(DD) {
+         return this.listeners.add(DD), () => {
+ ... (1 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L283-L284` → after: `L444-L494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L444-L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/308.js#L444-L494) · [Before (L283-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/308.js#L283-L284)

```diff
-       createLerpMode(pp) {
-         return null === pp ? Zp.e.Linear : Ip.LERP_MODE_SCHEMA_MAPPING[pp]
+       startFollower() {
+         const DD = this.follower;
+         this.isWanted && null !== DD && (this.follower = null, DD((() => {
+           this.follower = DD
+         })))
+       }
+       change(DD) {
+         const JD = this.current;
+         if (DD(), this.current !== JD)
+           for (const FD of this.listeners) FD()
+       }
+     };
+ 
+     function xD(DD, JD) {
+       return {
+         ...DD,
+ ... (35 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L289` → after: `L501-L530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L501-L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/308.js#L501-L530) · [Before (L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/308.js#L289)

```diff
-       return Number.isFinite(pp.timeFraction) && bp(pp.pre) && bp(pp.post)
+       const JD = [kD.h.ArmourAtlas, kD.h.LifeformAtlas, kD.h.GroupAtlas, kD.h.BlockImage, kD.h.Particle];
+       DD.reload(JD, (DD => {
+         switch (DD.kind) {
+           case kD.h.Particle:
+             return DD.index === kD.l.Item;
+           case kD.h.LifeformAtlas:
+             return DD.word !== zD;
+           default:
+             return !0
+         }
+       }))
+     }
+   },
+   43989: (DD, JD, FD) => {
+     FD.d(JD, {
+       c: () => kD,
+ ... (14 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L293` → after: `L534-L536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L534-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/308.js#L534-L536) · [Before (L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/308.js#L293)

```diff
-       return Number.isFinite(pp[0]) && Number.isFinite(pp[1]) && Number.isFinite(pp[2])
+       uD((() => {
+         window.location.replace(DD(window.location.href))
+       }))
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L296-L305` → after: `L539-L547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L539-L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/308.js#L539-L547) · [Before (L296-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/308.js#L296-L305)

```diff
-     function jp(pp, op, gp, Zp, Tp, zp, Op, Dp) {
-       const ap = zp - op,
-         Bp = zp - Zp,
-         Ip = Dp - Zp,
-         lp = [null, null, null];
-       for (let bp = 0; bp < lp.length; bp++) lp[bp] = qp(pp[bp], gp[bp], Tp[bp], Op[bp], ap, Ip);
-       return {
-         gO: Bp,
-         ZO: lp
-       }
+     function dD(DD) {
+       Promise.resolve().then((() => FD(121))).then((JD => {
+         let {
+           currentUrl: FD
+         } = JD;
+         xD((() => FD.mergeSearchParamsInto(DD)))
+       }), (() => {
+         xD((() => DD))
+       }))
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L308-L312` → after: `L550-L592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L550-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/308.js#L550-L592) · [Before (L308-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/308.js#L308-L312)

```diff
-     function qp(pp, op, gp, Zp, zp, Op) {
-       return {
-         OO: Tp.d.computeShortestRotation(pp, gp) / zp,
-         DO: Tp.d.computeShortestRotation(op, Zp) / Op,
-         delta: Tp.d.computeShortestRotation(op, gp)
+     function uD(DD) {
+       null !== window.onbeforeunload ? Promise.resolve().then((() => FD(2481))).then((JD => {
+         let {
+           prepareForUnloadWithoutConfirmation: FD
+         } = JD;
+         try {
+           FD()
+         } catch (kD) {
+           console.warn("[bloxd-wasm-client] prepareForUnloadWithoutConfirmation threw: leaving plainly", kD), window.onbeforeunload = null
+         }
+         DD()
+       }), (() => {
+         window.onbeforeunload = null, DD()
+       })) : DD()
+     }
+   },
+ ... (27 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L316-L324` → after: `L596-L600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L596-L600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/308.js#L596-L600) · [Before (L316-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/308.js#L316-L324)

```diff
-     function Cp(pp, op, gp, Zp, Tp, zp, Op, Dp) {
-       const ap = zp - op,
-         Bp = zp - Zp,
-         Ip = Dp - Zp,
-         lp = [null, null, null];
-       for (let bp = 0; bp < lp.length; bp++) lp[bp] = {
-         OO: (Tp[bp] - pp[bp]) / ap,
-         DO: (Op[bp] - gp[bp]) / Ip,
-         delta: Tp[bp] - gp[bp]
+     function eD() {
+       let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : sD;
+       xD + dD.length === 0 && (uD = !1);
+       const JD = {
+         fps: DD
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L326-L328` → after: `L602-L604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L602-L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/308.js#L602-L604) · [Before (L326-L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/308.js#L326-L328)

```diff
-       return {
-         gO: Bp,
-         ZO: lp
+       return dD.push(JD), () => {
+         const DD = dD.indexOf(JD);
+         DD >= 0 && dD.splice(DD, 1)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L333` → after: `L609-L613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L609-L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/308.js#L609-L613) · [Before (L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/308.js#L333)

```diff
-       return Up("number" === typeof pp ? [pp, pp, pp] : pp)
+       DD && (pD = !0)
+     }
+ 
+     function hD() {
+       return pD
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L337` → after: `L617-L621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L617-L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/308.js#L617-L621) · [Before (L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/308.js#L337)

```diff
-       return [rp(pp[0]), rp(pp[1]), rp(pp[2])]
+       uD = DD
+     }
+ 
+     function GD() {
+       return xD > 0
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L341` → after: `L625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/308.js#L625) · [Before (L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/308.js#L341)

```diff
-       return Number.isFinite(pp) ? Math.min(Op.j, Math.max(-Op.j, pp)) : pp
+       return (0, kD.d)(DD), !(xD + dD.length > 0 && (uD || DD - zD < 1e3 / Math.min(xD > 0 ? sD : 1 / 0, ...dD.map((DD => DD.fps))) - UD)) && (zD = DD, !0)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L345-L346` → after: `L629-L690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L629-L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/308.js#L629-L690) · [Before (L345-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/308.js#L345-L346)

```diff
-       const [op, gp, Zp] = pp, Op = -(0, zp.e)(op), Dp = -(0, zp.e)(gp), ap = (0, zp.e)(Zp), Bp = Tp.d.quaternionFromEulerZYX(Op, Dp, ap);
-       return Tp.d.eulerYXZFromQuaternion(Bp)
+       return jD.push(DD), () => {
+         jD = jD.filter((JD => JD !== DD))
+       }
+     }
+ 
+     function SD() {
+       if (0 === jD.length) return;
+       const DD = jD;
+       jD = [];
+       for (const FD of DD) try {
+         FD()
+       } catch (JD) {
+         console.warn("[bloxd-previews] an after-draw callback threw", JD)
+       }
+     }
+   },
+ ... (46 more added lines; see GitHub link above)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L355` → after: `L694-L696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L694-L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/308.js#L694-L696) · [Before (L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/308.js#L355)

```diff
-       return [-pp[0] * Vp, pp[1] * Vp, pp[2] * Vp]
+       const JD = (0, xD.l)(),
+         [FD, kD] = BD().size(JD);
+       return (0, xD.k)(FD, kD, JD, DD.n)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L359-L360` → after: `L700-L705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L700-L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/308.js#L700-L705) · [Before (L359-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/308.js#L359-L360)

```diff
-       const [op, gp, Zp] = pp;
-       return [op >= 0 ? Math.PI - op : -Math.PI - op, Rp(gp + Math.PI), Rp(Zp + Math.PI)]
+       var JD, FD, kD, sD;
+       const UD = (0, xD.l)(),
+         [uD, pD] = BD().size(UD);
+       if (uD <= 0 || pD <= 0) return null;
+       const zD = (0, xD.k)(uD, pD, UD, tD().n);
+       return (0, xD.g)(DD, zD), DD.style.left = `${null!==(JD=null===(FD=rD)||void 0===FD?void 0:FD.rect.left)&&void 0!==JD?JD:0}px`, DD.style.top = `${null!==(kD=null===(sD=rD)||void 0===sD?void 0:sD.rect.top)&&void 0!==kD?kD:0}px`, (0, dD.nb)(DD.style, rD), zD
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L364` → after: `L709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/308.js#L709) · [Before (L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/308.js#L364)

```diff
-       return Tp.d.mod(pp + Math.PI, 2 * Math.PI) - Math.PI
+       rD = DD, BD(), (0, dD.db)(yD.style, DD, ""), GD()
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L368` → after: `L713-L724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L713-L724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/308.js#L713-L724) · [Before (L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/308.js#L368)

```diff
-       return Math.abs(Tp.d.computeShortestRotation(pp[0], op[0])) + Math.abs(Tp.d.computeShortestRotation(pp[1], op[1])) + Math.abs(Tp.d.computeShortestRotation(pp[2], op[2]))
+       DD.style.imageRendering = (0, xD.E)(JD.pixelated)
+     }
+ 
+     function qD(DD, JD) {
+       const FD = (0, UD.j)("appManagerUpdated|clientEscMenuOptions", (() => {
+           nD(DD, tD()), JD()
+         })),
+         kD = (0, uD.B)(JD),
+         sD = (0, pD.u)(JD);
+       return BD(), hD.add(JD), () => {
+         FD(), kD(), sD(), hD.delete(JD)
+       }
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L372` → after: `L727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/308.js#L727) · [Before (L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/308.js#L372)

```diff
-   41204: (pp, op, gp) => {
+   44095: (DD, JD, FD) => {
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L374-L377` → after: `L729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/308.js#L729) · [Before (L374-L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/308.js#L374-L377)

```diff
-       c: () => Op,
-       d: () => zp,
-       e: () => Zp,
-       g: () => Tp
+       c: () => UD
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L379-L390` → after: `L731-L984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L731-L984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/308.js#L731-L984) · [Before (L379-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/308.js#L379-L390)

```diff
-     let Zp = function(pp) {
-         return pp[pp.Linear = 0] = "Linear", pp[pp.CatmullRomSpline = 1] = "CatmullRomSpline", pp
-       }({}),
-       Tp = function(pp) {
-         return pp[pp.NoLoop = 0] = "NoLoop", pp[pp.LoopOnLastFrame = 1] = "LoopOnLastFrame", pp[pp.HoldOnLastFrame = 2] = "HoldOnLastFrame", pp
-       }({}),
-       zp = function(pp) {
-         return pp[pp.Movement = 0] = "Movement", pp[pp.Action = 1] = "Action", pp[pp.Emote = 2] = "Emote", pp[pp.Custom = 3] = "Custom", pp
-       }({}),
-       Op = function(pp) {
-         return pp[pp.Start = 0] = "Start", pp[pp.Stop = 1] = "Stop", pp
-       }({})
+     var kD = FD(44098),
+       sD = FD(44091);
+     const UD = new class {
+       constructor(DD) {
+         this.pack = DD, this.game = void 0, this.settle = null, this.hold = null, this.endedWhileHeld = !1, this.gameListeners = new Set, DD.onWanted((() => {
+           this.release()
+         }))
+       }
+       setGame(DD) {
+         if (void 0 === DD && null !== this.hold) return void(this.endedWhileHeld = !0);
+         this.hold = null, this.endedWhileHeld = !1;
+         const JD = this.inGame();
+         if (this.game = DD, this.update(), this.inGame() !== JD)
+           for (const FD of this.gameListeners) FD()
+       }
+       inGame() {
+ ... (238 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/309.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/309.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd)

#### 1. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/309.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/309.js#L4-L6)

```diff
-   41219: (pp, op, gp) => {
-     gp.d(op, {
-       settleGuestBackupConflict: () => jp
+   41224: (DD, JD, FD) => {
+     FD.r(JD), FD.d(JD, {
+       rasterNametag: () => xD
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L8-L56` → after: `L8-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L8-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/309.js#L8-L33) · [Before (L8-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/309.js#L8-L56)

```diff
-     var Zp = gp(1235),
-       Tp = gp(2527),
-       zp = gp(1682),
-       Op = gp(2474),
-       Dp = gp(18),
-       ap = gp(2924),
-       Bp = gp(1531),
-       Ip = gp(1178),
-       lp = gp(1446),
-       bp = gp(2948);
-     async function jp() {
-       try {
-         await Op.e;
-         const op = await lp.userContextManager.getCurrentUserContext(),
-           gp = Ip.e.heldConflict();
-         if (null === gp) return;
- ... (33 more removed lines; see GitHub link above)
+     var kD = FD(41229),
+       sD = FD(41231),
+       UD = FD(41337);
+     async function xD(DD) {
+       var JD;
+       await UD.k.load();
+       const FD = {
+           name: DD.name,
+           info: null,
+           colour: null !== (JD = DD.nameColour) && void 0 !== JD ? JD : "default",
+           ranks: DD.ranks,
+           effects: [],
+           health: null,
+           Dp: null,
+           hideNameSeed: null,
+           player: !DD.isYou && void 0 === DD.relation
+ ... (10 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L61-L65` → after: `L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/309.js#L45) · [Before (L61-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/309.js#L61-L65)

```diff
-       let {
-         whamm: gp,
-         type: zp
-       } = pp;
-       return gp === op.pageAccountId && null !== zp && (zp === Zp.d.ANONYMOUS || (0, Tp.b)(zp)) && !(0, Dp.f)(Dp.b.get("gameState"))
+       return DD.getContext("2d", JD)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L67-L80` → after: `L47-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L47-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/309.js#L47-L50) · [Before (L67-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/309.js#L67-L80)

```diff
- 
-     function Cp(pp, op) {
-       let {
-         unread: gp,
-         pageAccountId: Zp,
-         backup: Tp
-       } = op;
-       (0, zp.logClientLineFromEveryPage)("guest_backup_conflict", {
-         outcome: pp,
-         unread: gp ? "1" : "0",
-         page: Zp,
-         backup: Tp.accountId
-       })
-     }
+     FD.d(JD, {
+       c: () => sD,
+       f: () => kD
+     })
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/310.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/310.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6)

#### 1. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L4-L20` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/310.js#L4-L6) · [Before (L4-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/310.js#L4-L20)

```diff
-   43042: (pp, op, gp) => {
-     gp.r(op), gp.d(op, {
-       reportShaderPackCouldntRun: () => lp,
-       reportShaderPackFailedInGame: () => bp,
-       reportShaderPackSession: () => jp
-     });
-     var Zp = gp(762),
-       Tp = gp(923),
-       zp = gp(1998),
-       Op = gp(2397),
-       Dp = gp(2011),
-       ap = gp(41241),
-       Bp = gp(1265),
-       Ip = gp(5574);
- 
-     function lp(pp) {
- ... (1 more removed lines; see GitHub link above)
+   41351: (DD, JD, FD) => {
+     function kD() {
+       return FD(41357)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L24-L78` → after: `L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/310.js#L10) · [Before (L24-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/310.js#L24-L78)

```diff
-       lp("shaderPack:failedToCompile"), Ip.shaderPackPage.loadActivePreset().then((async pp => {
-         if (null !== pp && void 0 !== pp && pp.presetCopy) {
-           const {
-             turnOffFailedPreset: op
-           } = await gp.e(175).then((() => gp(9309)));
-           await op(pp.presetCopy)
-         }
-       })).catch((pp => {
-         console.error("Failed to turn off the shader pack preset", pp)
-       }))
-     }
-     async function jp(pp, op) {
-       var gp;
-       const Zp = null === (gp = await Ip.shaderPackPage.preload()) || void 0 === gp ? void 0 : gp.listing,
-         Op = (0, ap.b)();
-       Zp && null !== Op && await Dp.d.reportShaderPackSession(pp, {
- ... (39 more removed lines; see GitHub link above)
+       return FD(41363)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L82-L101` → after: `L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/310.js#L14) · [Before (L82-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/310.js#L82-L101)

```diff
-       let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Op.n;
-       const gp = (0, zp.b)(op, Dp),
-         Ip = function(pp) {
-           const op = pp.getItem(ap);
-           return "string" !== typeof op ? null : op
-         }(op),
-         lp = function() {
-           return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Op.n).getItem(Bp)
-         }(op);
-       let bp;
-       return bp = null !== gp && null !== Ip && (0, zp.e)(op, Dp) && function(pp, op, gp) {
-           const Tp = (0, Zp.Ob)(pp),
-             zp = (0, Zp.Ob)(op),
-             Op = (0, Zp.Lb)(pp),
-             Dp = (0, Zp.Lb)(op);
-           return !(Tp !== zp || !gp) || Tp === zp && Op === Dp
- ... (4 more removed lines; see GitHub link above)
+       return ["pl", "ru", "tr", "uk", "vi"].includes(DD)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/311.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/311.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L4-L7` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/311.js#L4-L8) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/311.js#L4-L7)

```diff
-   43269: (pp, op, gp) => {
-     gp.d(op, {
-       d: () => zp,
-       g: () => Op
+   44802: (DD, JD, FD) => {
+     FD.r(JD), FD.d(JD, {
+       openMobLineupPreview: () => vD,
+       openMobPreview: () => gD,
+       openPetPreview: () => PD
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L9-L10` → after: `L10-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L10-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/311.js#L10-L65) · [Before (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/311.js#L9-L10)

```diff
-     var Zp = gp(2623);
-     let Tp = !1;
+     var kD = FD(43101),
+       sD = FD(43382),
+       UD = FD(44809),
+       xD = FD(43680),
+       dD = FD(43682),
+       uD = FD(43555),
+       pD = FD(44820),
+       zD = FD(45655),
+       jD = FD(45660),
+       tD = FD(41799),
+       eD = FD(44823),
+       yD = FD(44841),
+       hD = FD(44855),
+       rD = FD(44858),
+       GD = FD(44978),
+       BD = FD(44868),
+ ... (40 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L13-L17` → after: `L68-L314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L68-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/311.js#L68-L314) · [Before (L13-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/311.js#L13-L17)

```diff
-       Tp = !0
-     }
- 
-     function Op() {
-       Tp && (Tp = !1, (0, Zp.d)())
+       if (null !== mD) return mD;
+       const DD = document.createElement("canvas");
+       DD.classList.add("MobPreviewCanvas");
+       const JD = new kD.d(DD, !0, {
+         preserveDrawingBuffer: !0
+       });
+       JD.YH = (0, LD.e)().Kj.engine.YH;
+       const FD = new sD.d(JD);
+       FD.clearColor = new xD.f(0, 0, 0, 0), FD.ambientColor = new xD.d(1, 1, 1);
+       const pD = new UD.d("Qt", Math.PI / 2, Math.PI / 2, 1, dD.g.Zero(), FD),
+         zD = new uD.b("light", new dD.g(-.1, 1, -.3), FD);
+       return zD.diffuse = new xD.d(1, 1, 1), zD.specular = new xD.d(1, 1, 1), zD.groundColor = new xD.d(.5, .5, .5), FD.onBeforeCameraRenderObservable.add((() => {
+         const DD = (0, LD.e)();
+         DD.Ej && DD.Kj.iH.flushWithoutCulling()
+       })), mD = {
+         engine: JD,
+ ... (231 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L20` → after: `L317-L327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L317-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/311.js#L317-L327) · [Before (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/311.js#L20)

```diff
-   41261: (pp, op, gp) => {
+   41385: (DD, JD, FD) => {
+     function kD(DD) {
+       let JD = UD[DD];
+       const FD = DD.split(" ");
+       if (FD.splice(FD.length - 2, 2), FD.length > 0) {
+         const DD = FD.join(" "),
+           kD = sD[DD];
+         kD && (JD = kD)
+       }
+       return JD
+     }
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L23-L24` → after: `L330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/311.js#L330) · [Before (L23-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/311.js#L23-L24)

```diff
-       h: () => Op,
-       l: () => Dp
+       h: () => kD
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L397-L731` → after: `L333-L348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L333-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/311.js#L333-L348) · [Before (L397-L731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/311.js#L397-L731)

```diff
-       localEffectUpdated: {
-         watch: pp => Ip.add(pp)
-       }
-     }
-   },
-   43236: (pp, op, gp) => {
-     gp.d(op, {
-       b: () => Ip
-     });
-     var Zp = gp(7419),
-       Tp = gp(7417),
-       zp = gp(42929),
-       Op = gp(42936);
-     const Dp = new Set(Zp.Q),
-       ap = Zp.Q.map((pp => (new TextEncoder).encode(pp))),
-       Bp = new Map;
- ... (319 more removed lines; see GitHub link above)
+         Black: [29, 29, 33],
+         Red: [176, 46, 38],
+         Green: [94, 124, 22],
+         Brown: [131, 84, 50],
+         Blue: [60, 68, 170],
+         Purple: [137, 50, 184],
+         Cyan: [22, 156, 156],
+         "Light Gray": [157, 157, 151],
+         Gray: [71, 79, 82],
+         Pink: [243, 139, 170],
+         Lime: [128, 199, 31],
+         Yellow: [254, 216, 61],
+         "Light Blue": [58, 179, 218],
+         Magenta: [199, 78, 189],
+         Orange: [249, 128, 29],
+         White: [249, 255, 254]
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L734-L995` → after: `L351-L356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L351-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/311.js#L351-L356) · [Before (L734-L995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/311.js#L734-L995)

```diff
-         localPos() {
-           const pp = (0, Bp.h)();
-           if (null === pp) return Jp;
-           const op = pp.api.apiView;
-           for (let gp = 0; gp < 3; gp++) Lp[gp] = Dp.u.localPos(op, 0, gp);
-           return Lp
-         },
-         targetedBlockPos() {
-           const pp = (0, Bp.h)();
-           if (null === pp || Dp.u.targetBlockId(pp.api.apiView, 0) === Dp.Tc) return null;
-           for (let op = 0; op < 3; op++) kp[op] = Dp.u.targetBlock(pp.api.apiView, 0, op);
-           return kp
-         }
-       }
-   },
-   42906: (pp, op, gp) => {
- ... (246 more removed lines; see GitHub link above)
+         "Wood Helmet": [163, 120, 69],
+         "Wood Chestplate": [163, 120, 69],
+         "Wood Leggings": [163, 120, 69],
+         "Wood Boots": [163, 120, 69],
+         "Wood Gauntlets": [163, 120, 69]
+       }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/312.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/312.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5)

#### 1. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L4-L480` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/312.js#L4) · [Before (L4-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/312.js#L4-L480)

```diff
-   41323: (pp, op, gp) => {
-     gp.d(op, {
-       e: () => Ip,
-       g: () => ap
-     });
-     var Zp = gp(1981),
-       Tp = gp(2637),
-       zp = gp(2611);
-     const Op = 1e4;
-     let Dp = 0;
- 
-     function ap(pp) {
-       const op = ++Dp;
-       return new Promise((gp => {
-         const Dp = op => {
-             ap(), clearTimeout(Bp), !1 === (null === op || void 0 === op ? void 0 : op.ok) && (0, Zp.reportAnalyticsClick)({
- ... (461 more removed lines; see GitHub link above)
+   41450: (DD, JD, FD) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L484` → after: `L8-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/312.js#L8-L12) · [Before (L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/312.js#L484)

```diff
-       k: () => lp
+       k: () => lD,
+       m: () => PD,
+       o: () => ND,
+       p: () => vD,
+       r: () => oD
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L486-L493` → after: `L14-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L14-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/312.js#L14-L36) · [Before (L486-L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/312.js#L486-L493)

```diff
-     var Zp = gp(756),
-       Tp = gp(1521),
-       zp = gp(2153),
-       Op = gp(5219),
-       Dp = gp(4782),
-       ap = gp(1954),
-       Bp = gp(41594),
-       Ip = gp(1620);
+     var kD = FD(870),
+       sD = FD(105),
+       UD = FD(791),
+       xD = FD(938),
+       dD = FD(5759),
+       uD = FD(6612),
+       pD = FD(1183),
+       zD = FD(1600),
+       jD = FD(6615),
+       tD = FD(3138),
+       eD = FD(6623),
+       yD = FD(41453),
+       hD = FD(41458),
+       rD = FD(41463);
+     const GD = 1048576,
+       BD = 1024 * GD,
+ ... (7 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L498-L506` → after: `L124-L184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L124-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/312.js#L124-L184) · [Before (L498-L506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/312.js#L498-L506)

```diff
-         isError: !1,
-         name: pp,
-         ranks: [...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : []],
-         cosmetics: null !== op && void 0 !== op ? op : {},
-         nameColour: null !== (gp = null === op || void 0 === op ? void 0 : op.nameColour) && void 0 !== gp ? gp : Zp.c,
-         location: {
-           status: "offline"
-         }
-       }
+         footprintBytes: hD,
+         shedFootprintBytes: GD ? Math.max(hD, VD(fD, tD)) : null,
+         chunkCap: fD,
+         maxHorizDistance: null !== (uD = null === qD || void 0 === qD ? void 0 : qD.horizontal) && void 0 !== uD ? uD : kD.g.maxChunkHorizAddDistance,
+         maxVertDistance: null !== (pD = null === qD || void 0 === qD ? void 0 : qD.vertical) && void 0 !== pD ? pD : kD.g.maxChunkVertAddDistance,
+         basis: rD
+       }
+     }
+     let mD = null,
+       KD = null,
+       ED = null;
+ 
+     function YD() {
+       var DD, JD, FD;
+       return mD ??= {
+         os: (0, sD.getOperatingSystem)(),
+ ... (45 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L510-L544` → after: `L188-L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L188-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/312.js#L188-L205) · [Before (L510-L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/312.js#L510-L544)

```diff
-       let {
-         player: op,
-         isFriend: gp = !1,
-         status: Zp,
-         showLocation: ap = void 0 === Zp,
-         Ll: lp,
-         onSendFriendRequest: bp,
-         actions: jp,
-         zIndex: qp
-       } = pp;
-       const {
-         t: Cp
-       } = (0, Tp.D)();
-       let ip = Zp;
-       null !== lp && void 0 !== lp && lp.on && (ip = (0, Ip.jsxs)(Ip.Fragment, {
-         children: [null !== Zp && void 0 !== Zp ? Zp : (0, Ip.jsx)(Dp.e, {
- ... (19 more removed lines; see GitHub link above)
+       const JD = (0, zD.n)(),
+         FD = JSON.stringify(DD);
+       try {
+         null === JD || void 0 === JD || JD.setItem(aD, FD)
+       } catch {
+         return !1
+       }
+       return (0, zD.j)(JD, aD) === FD
+     }
+ 
+     function vD() {
+       let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now(),
+         JD = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+       const FD = HD();
+       return null === FD.halvedAt ? gD({
+         halvedAt: DD,
+ ... (2 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L546-L581` → after: `L207-L221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L207-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/312.js#L207-L221) · [Before (L546-L581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/312.js#L546-L581)

```diff
-         Ll: lp,
-         children: jp
-       }) : (0, Ip.jsx)(Op.i, {
-         ...Up,
-         opensProfileCard: !1,
-         children: jp || void 0
-       })
-     }
- 
-     function jp(pp) {
-       let {
-         row: op,
-         Ll: gp,
-         canInvite: Zp,
-         invited: zp,
-         onInvite: Op,
- ... (20 more removed lines; see GitHub link above)
+         reloadSpent: !0
+       }) ? "reload" : (console.warn("[bloxd-wasm-client] the tab's memory record wouldn't keep: no further step"), "spent")
+     }
+ 
+     function PD() {
+       return KD ??= MD(), KD
+     }
+ 
+     function lD() {
+       var DD;
+       return (null !== (DD = KD) && void 0 !== DD ? DD : MD()).basis
+     }
+ 
+     function OD(DD, JD) {
+       return DD.setChunkCap(JD.chunkCap)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L584-L736` → after: `L224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/312.js#L224) · [Before (L584-L736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/312.js#L584-L736)

```diff
-   41567: (pp, op, gp) => {
-     gp.d(op, {
-       e: () => ap,
-       h: () => Op,
-       k: () => Bp
-     });
-     var Zp = gp(64),
-       Tp = gp(3033),
-       zp = gp(2167);
- 
-     function Op(pp) {
-       const op = {
-         lobbyName: pp,
-         answer: null,
-         response: Tp.e.getSocialSettings(pp)
-       };
- ... (137 more removed lines; see GitHub link above)
+   41458: (DD, JD, FD) => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L741-L749` → after: `L229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/312.js#L229) · [Before (L741-L749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/312.js#L741-L749)

```diff
-       m: () => Zp,
-       p: () => Bp,
-       r: () => Op,
-       u: () => ap
-     })
-   },
-   41785: (pp, op, gp) => {
-     gp.d(op, {
-       c: () => zp
+       j: () => pD
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L751-L767` → after: `L231-L299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L231-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/312.js#L231-L299) · [Before (L751-L767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/312.js#L751-L767)

```diff
-     var Zp = gp(64),
-       Tp = gp(4239);
- 
-     function zp() {
-       const pp = (0, Tp.h)("lobbyLeaderboardInfo");
-       return (0, Zp.useMemo)((() => function(pp) {
-         if (null === pp) return null;
-         const op = Object.entries(pp),
-           gp = op.filter((pp => {
-             let [, op] = pp;
-             return void 0 !== op
-           }));
-         if (gp.length === op.length) return pp;
-         const Zp = Object.fromEntries(gp),
-           Tp = Object.keys(pp).filter((pp => !Object.hasOwn(Zp, pp)));
-         return console.warn(`lobbyLeaderboardInfo left out its undefined columns: ${Tp.join(", ")}`), Zp
- ... (1 more removed lines; see GitHub link above)
+     var kD = FD(41153);
+     const sD = 216 * kD.f,
+       UD = 92 * kD.c,
+       xD = 64 * kD.f,
+       dD = 136 * kD.f,
+       uD = 16 * kD.f;
+ 
+     function pD() {
+       var DD, JD;
+       return null !== (DD = null === (JD = performance.memory) || void 0 === JD ? void 0 : JD.uB) && void 0 !== DD ? DD : null
+     }
+ 
+     function zD(DD) {
+       return "floor" === DD ? dD : xD
+     }
+     class jD {
+ ... (53 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/313.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/313.js` (58 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207)

#### 1. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L4-L6` → after: `L4-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/313.js#L4-L17) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/313.js#L4-L6)

```diff
-   42125: (pp, op, gp) => {
-     gp.r(op), gp.d(op, {
-       default: () => Io
+   43890: (DD, JD, FD) => {
+     FD.d(JD, {
+       b: () => kD,
+       f: () => sD
+     });
+     const kD = "The world isn't loaded, so no blocks can be seen.",
+       sD = "The world isn't loaded, so nothing in it can be seen."
+   },
+   43844: (DD, JD, FD) => {
+     FD.d(JD, {
+       d: () => hD,
+       e: () => LD,
+       f: () => BD,
+       h: () => rD
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8-L21` → after: `L19-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L19-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/313.js#L19-L25) · [Before (L8-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/313.js#L8-L21)

```diff
-     gp(9052);
-     var Zp = gp(64),
-       Tp = gp(42133),
-       zp = gp(42425),
-       Op = gp(42560),
-       Dp = gp(42625),
-       ap = gp(42635),
-       Bp = gp(42738),
-       Ip = gp(42747),
-       lp = gp(42311),
-       bp = gp(42390),
-       jp = gp(42751),
-       qp = gp(42764),
-       Cp = gp(42784);
+     var kD = FD(22),
+       sD = FD(43848),
+       UD = FD(41551),
+       xD = FD(43852),
+       dD = FD(43835),
+       uD = FD(43855),
+       pD = FD(43873);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L24-L73` → after: `L28-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L28-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/313.js#L28-L30) · [Before (L24-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/313.js#L24-L73)

```diff
-       let op = [0, 1, 2, 0, 2, 3, 4, 5, 6, 4, 6, 7, 8, 9, 10, 8, 10, 11, 12, 13, 14, 12, 14, 15, 16, 17, 18, 16, 18, 19, 20, 21, 22, 20, 22, 23];
-       const gp = [0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0],
-         Zp = [],
-         Tp = pp.width || pp.size || 1,
-         zp = pp.height || pp.size || 1,
-         Op = pp.depth || pp.size || 1,
-         Dp = pp.wrap || !1;
-       let ap = void 0 === pp.topBaseAt ? 1 : pp.topBaseAt,
-         Bp = void 0 === pp.bottomBaseAt ? 0 : pp.bottomBaseAt;
-       ap = (ap + 4) % 4, Bp = (Bp + 4) % 4;
-       let Ip = [2, 0, 3, 1][ap],
-         jp = [2, 0, 1, 3][Bp],
-         ip = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1];
-       if (Dp) {
-         op = [2, 3, 0, 2, 0, 1, 4, 5, 6, 4, 6, 7, 9, 10, 11, 9, 11, 8, 12, 14, 15, 12, 13, 14], ip = [-1, 1, 1, 1, 1, 1, 1, -1, 1, -1, -1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, 1, 1, 1, -1, 1, -1, -1, 1, -1, 1, -1, 1, -1, -1, 1, 1, -1, -1, 1, -1, -1, -1];
-         let pp = [
- ... (34 more removed lines; see GitHub link above)
+       var JD, FD;
+       const kD = (0, UD.h)();
+       return kD ? null === (JD = (0, sD.b)(kD.api, DD[0], DD[1], DD[2])) || void 0 === JD || null === (FD = JD.persisted) || void 0 === FD ? void 0 : FD.shared : void 0
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L77-L93` → after: `L34-L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L34-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/313.js#L34-L42) · [Before (L77-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/313.js#L77-L93)

```diff
-       let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
-         gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-       const Zp = new jp.c(pp, gp);
-       op.sideOrientation = jp.c._GetDefaultSideOrientation(op.sideOrientation), Zp._originalBuilderSideOrientation = op.sideOrientation;
-       return ip(op).applyToMesh(Zp, op.updatable), Zp
-     }
-     let rp = !1;
-     rp || (rp = !0, qp.e.CreateBox = ip, jp.c.CreateBox = function(pp, op) {
-       return Up(pp, {
-         size: op,
-         sideOrientation: arguments.length > 4 ? arguments[4] : void 0,
-         updatable: arguments.length > 3 ? arguments[3] : void 0
-       }, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
-     });
-     var dp = gp(42798),
-       Vp = gp(42482),
- ... (1 more removed lines; see GitHub link above)
+       return `${DD[0]},${DD[1]},${DD[2]}`
+     }
+     const tD = new Map;
+     let eD = null,
+       yD = 0;
+ 
+     function hD() {
+       return yD
+     }
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L96-L120` → after: `L45-L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L45-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/313.js#L45-L55) · [Before (L96-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/313.js#L96-L120)

```diff
-       const op = [],
-         gp = [],
-         Zp = pp.lines,
-         Tp = pp.colors,
-         zp = [];
-       let Op = 0;
-       for (let ap = 0; ap < Zp.length; ap++) {
-         const pp = Zp[ap];
-         for (let Zp = 0; Zp < pp.length; Zp++) {
-           const {
-             x: Dp,
-             y: Bp,
-             z: Ip
-           } = pp[Zp];
-           if (gp.push(Dp, Bp, Ip), Tp) {
-             const pp = Tp[ap],
- ... (9 more removed lines; see GitHub link above)
+       const JD = null !== eD && eD.key === jD(DD.pos) ? eD.type : null;
+       if (null === JD) return DD;
+       let FD = null;
+       if ("Iron" === JD) {
+         const {
+           cachedPasskey: JD,
+           ...kD
+         } = GD(DD.pos);
+         FD = {
+           mu: null !== JD && void 0 !== JD ? JD : [0, 0, 0, 0],
+           ...kD
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L123-L124` → after: `L58-L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L58-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/313.js#L58-L62) · [Before (L123-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/313.js#L123-L124)

```diff
-       const Dp = new qp.e;
-       return Dp.indices = op, Dp.positions = gp, Tp && (Dp.colors = zp), Dp
+       return {
+         ...DD,
+         type: JD,
+         ironChest: FD
+       }
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L128-L142` → after: `L66-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L66-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/313.js#L66-L79) · [Before (L128-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/313.js#L128-L142)

```diff
-       const op = pp.dashSize || 3,
-         gp = pp.gapSize || 1,
-         Zp = pp.dashNb || 200,
-         Tp = pp.points,
-         zp = [],
-         Op = [],
-         Dp = lp.r.Zero();
-       let ap, Bp, Ip, bp = 0,
-         jp = 0;
-       for (Ip = 0; Ip < Tp.length - 1; Ip++) Tp[Ip + 1].subtractToRef(Tp[Ip], Dp), bp += Dp.length();
-       const Cp = bp / Zp,
-         ip = op * Cp / (op + gp);
-       for (Ip = 0; Ip < Tp.length - 1; Ip++) {
-         Tp[Ip + 1].subtractToRef(Tp[Ip], Dp), ap = Math.floor(Dp.length() / Cp), Dp.normalize();
-         for (let pp = 0; pp < ap; pp++) Bp = Cp * pp, zp.push(Tp[Ip].x + Bp * Dp.x, Tp[Ip].y + Bp * Dp.y, Tp[Ip].z + Bp * Dp.z), zp.push(Tp[Ip].x + (Bp + ip) * Dp.x, Tp[Ip].y + (Bp + ip) * Dp.y, Tp[Ip].z + (Bp + ip) * Dp.z), Op.push(jp, jp + 1), jp += 2
+       const JD = zD(DD),
+         FD = null === JD || void 0 === JD ? void 0 : JD.ownerDbId,
+         kD = function(DD) {
+           var JD;
+           let FD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : zD(DD);
+           const kD = jD(DD),
+             sD = tD.get(kD);
+           return sD ? sD.lastOpened < (null !== (JD = null === FD || void 0 === FD ? void 0 : FD.passkeyLastUpdated) && void 0 !== JD ? JD : 0) ? (tD.delete(kD), null) : [...sD.mu] : null
+         }(DD, JD);
+       return void 0 === FD ? {
+         cachedPasskey: kD
+       } : {
+         ownerDbId: FD,
+         cachedPasskey: kD
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L144-L145` → after: `L81-L184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L81-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/313.js#L81-L184) · [Before (L144-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/313.js#L144-L145)

```diff
-       const Up = new qp.e;
-       return Up.positions = zp, Up.indices = Op, Up
+     }(0, pD.l)(xD.e, (DD => {
+       const JD = (0, uD.d)(xD.e, DD);
+       if (!(0, uD.b)(JD) || JD.Ns) return;
+       if (yD++, !JD.Ts || null === JD.Ys) return void(eD = null);
+       const FD = jD(JD.Ys);
+       eD = {
+         key: FD,
+         type: JD.Es
+       }, null !== JD.Ms && tD.set(FD, {
+         mu: [...JD.Ms],
+         lastOpened: Date.now()
+       })
+     })), (0, pD.f)((() => {
+       tD.clear(), eD = null, yD++
+     })), (0, pD.i)((() => {
+       kD.h.zj("gameConnectionResumed"), null !== eD && (eD = null, yD++, kD.h.zj("chestToggleFromServer", !1, !0))
+ ... (88 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L148-L161` → after: `L189-L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L189-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/313.js#L189-L197) · [Before (L148-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/313.js#L148-L161)

```diff
-     function Fp(pp, op) {
-       let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-       const Zp = op.instance,
-         Tp = op.lines,
-         zp = op.colors;
-       if (Zp) {
-         const pp = Zp.getVerticesData(Vp.i.PositionKind);
-         let op, gp;
-         zp && (op = Zp.getVerticesData(Vp.i.ColorKind));
-         let Op = 0,
-           Dp = 0;
-         for (let Zp = 0; Zp < Tp.length; Zp++) {
-           const ap = Tp[Zp];
-           for (let Tp = 0; Tp < ap.length; Tp++) pp[Op] = ap[Tp].x, pp[Op + 1] = ap[Tp].y, pp[Op + 2] = ap[Tp].z, zp && op && (gp = zp[Zp], op[Dp] = gp[Tp].r, op[Dp + 1] = gp[Tp].g, op[Dp + 2] = gp[Tp].b, op[Dp + 3] = gp[Tp].a, Dp += 4), Op += 3
+     function pD() {
+       const DD = (0, UD.h)();
+       if (null === DD) return;
+       let JD = null;
+       for (const kD of dD) try {
+         kD.follow(DD)
+       } catch (FD) {
+         JD ??= {
+           error: FD
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L165-L167` → after: `L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/313.js#L200) · [Before (L165-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/313.js#L165-L167)

```diff
-       const Op = !!zp,
-         Dp = new dp.e(pp, gp, null, void 0, void 0, Op, op.useVertexAlpha, op.material);
-       return Sp(op).applyToMesh(Dp, op.updatable), Dp
+       if (null !== JD) throw JD.error
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L170-L180` → after: `L203-L229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L203-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/313.js#L203-L229) · [Before (L170-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/313.js#L170-L180)

```diff
-     function Ap(pp, op) {
-       let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-       const Zp = op.colors ? [op.colors] : null;
-       return Fp(pp, {
-         lines: [op.points],
-         updatable: op.updatable,
-         instance: op.instance,
-         colors: Zp,
-         useVertexAlpha: op.useVertexAlpha,
-         material: op.material
-       }, gp)
+     function zD(DD) {
+       let JD = null,
+         FD = null,
+         kD = !1;
+       const xD = {
+         follow(sD) {
+           if (kD || sD === JD) return;
+           const UD = FD;
+           if (JD = sD, FD = null, null === UD || void 0 === UD || UD(), kD) return;
+           const xD = DD(sD);
+           kD ? xD() : FD = xD
+         }
+       };
+       dD.add(xD), uD ??= (0, sD.t)(pD);
+       const zD = () => {
+           var DD;
+ ... (11 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L183-L203` → after: `L232-L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L232-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/313.js#L232-L245) · [Before (L183-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/313.js#L183-L203)

```diff
-     function yp(pp, op) {
-       let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-       const Zp = op.points,
-         Tp = op.instance,
-         zp = op.gapSize || 1,
-         Op = op.dashSize || 3;
-       if (Tp) {
-         const pp = pp => {
-           const op = lp.r.Zero(),
-             gp = pp.length / 6;
-           let zp, Op, Dp, ap, Bp = 0,
-             Ip = 0;
-           for (Dp = 0; Dp < Zp.length - 1; Dp++) Zp[Dp + 1].subtractToRef(Zp[Dp], op), Bp += op.length();
-           const bp = Bp / gp,
-             jp = Tp._creationDataStorage.dashSize,
-             qp = jp * bp / (jp + Tp._creationDataStorage.gapSize);
- ... (5 more removed lines; see GitHub link above)
+     function jD(DD, JD, FD) {
+       return {
+         current: () => {
+           const FD = (0, UD.h)();
+           return null === FD ? JD : DD(FD)()
+         },
+         watch: JD => zD((kD => {
+           const sD = DD(kD);
+           let UD = sD();
+           return JD(UD), FD((() => {
+             const DD = sD();
+             DD !== UD && (UD = DD, JD(DD))
+           }))
+         }))
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L205-L223` → after: `L247-L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L247-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/313.js#L247-L251) · [Before (L205-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/313.js#L205-L223)

```diff
-       const Dp = new dp.e(pp, gp, null, void 0, void 0, void 0, op.useVertexAlpha, op.material);
-       return Rp(op).applyToMesh(Dp, op.updatable), Dp._creationDataStorage = new jp.h, Dp._creationDataStorage.dashSize = Op, Dp._creationDataStorage.gapSize = zp, Dp
-     }
-     let sp = !1;
-     sp || (sp = !0, qp.e.CreateLineSystem = Sp, qp.e.CreateDashedLines = Rp, jp.c.CreateLines = function(pp, op) {
-       return Ap(pp, {
-         points: op,
-         updatable: arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
-         instance: arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null
-       }, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
-     }, jp.c.CreateDashedLines = function(pp, op, gp, Zp, Tp) {
-       return yp(pp, {
-         points: op,
-         dashSize: gp,
-         gapSize: Zp,
-         dashNb: Tp,
- ... (3 more removed lines; see GitHub link above)
+     }
+   },
+   43875: (DD, JD, FD) => {
+     FD.d(JD, {
+       d: () => pD
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L225-L243` → after: `L253-L304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L253-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/313.js#L253-L304) · [Before (L225-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/313.js#L225-L243)

```diff
-     gp(42812);
-     var Jp = gp(421),
-       Lp = gp(937),
-       kp = gp(1521),
-       Mp = gp(18),
-       np = gp(5545),
-       Xp = gp(1954),
-       mp = gp(1875),
-       Wp = gp(9050),
-       cp = gp(9054),
-       Gp = gp(42819),
-       wp = gp(41542),
-       Pp = gp(1620);
-     const Hp = 1.2,
-       Yp = .2,
-       xp = new Set(["Escape", "KeyG"]),
- ... (3 more removed lines; see GitHub link above)
+     var kD = FD(41551),
+       sD = FD(43880),
+       UD = FD(43887);
+ 
+     function xD() {
+       var DD, JD;
+       return null !== (DD = null === (JD = (0, kD.h)()) || void 0 === JD ? void 0 : JD.itemBridgeSources) && void 0 !== DD ? DD : UD.e
+     }
+ 
+     function dD(DD) {
+       return {
+         current: () => xD().states[DD].current(),
+         watch: JD => (0, sD.k)((FD => {
+           const kD = FD.itemBridgeSources.states[DD];
+           return JD(kD.current()), kD.watch(JD)
+         }))
+ ... (36 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L245-L273` → after: `L306-L316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L306-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/313.js#L306-L316) · [Before (L245-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/313.js#L245-L273)

```diff
-       Ep = "ArrowUp",
-       hp = new Set([...Object.keys(Qp), Ep, "ArrowDown"]),
-       tp = 32,
-       ep = 1,
-       fp = 10,
-       Kp = "F4",
-       Np = "Period",
-       po = Math.PI / 2 - .001,
-       oo = Math.PI / 6,
-       go = Math.PI / 6,
-       Zo = 1.08,
-       To = [{
-         name: "X",
-         direction: [1, 0, 0],
-         colour: "#e5534b"
-       }, {
- ... (13 more removed lines; see GitHub link above)
+       queries: {
+         enchantingOffer: DD => xD().queries.enchantingOffer(DD)
+       }
+     }
+   },
+   43887: (DD, JD, FD) => {
+     FD.d(JD, {
+       e: () => uD
+     });
+     var kD = FD(43890),
+       sD = FD(42215);
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L276-L395` → after: `L319-L399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L319-L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/313.js#L319-L399) · [Before (L276-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/313.js#L276-L395)

```diff
-       let {
-         heatmap: op,
-         scale: gp,
-         fullyOpaqueFrom: lp,
-         bounds: bp,
-         fitBounds: jp,
-         schematic: qp,
-         controls: Cp,
-         onStepTime: ip,
-         onShowAllTime: rp,
-         onTogglePlaying: dp,
-         getReadout: Vp = null
-       } = pp;
-       const {
-         t: vp
-       } = (0, kp.D)(), {
- ... (104 more removed lines; see GitHub link above)
+       return {
+         current: () => DD,
+         watch: () => () => {}
+       }
+     }
+ 
+     function xD() {}
+     const dD = Object.freeze([0, 0, 0]),
+       uD = {
+         states: {
+           health: UD({
+             health: null,
+             maxHealth: null,
+             shield: null,
+             maxShield: null
+           }),
+ ... (65 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L397-L468` → after: `L401-L402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L401-L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/313.js#L401-L402) · [Before (L397-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/313.js#L397-L468)

```diff
-           onZoomChange: yo
-         });
-       (0, Zp.useEffect)((() => {
-         const pp = Ap.current;
-         if (!pp) return;
-         let op;
-         try {
-           op = function(pp, op) {
-             const gp = new Tp.c(pp, !0, {
-                 stencil: !1
-               }, !0),
-               Zp = new zp.e(gp),
-               [lp, bp, jp] = Wp.L;
-             Zp.clearColor = new Bp.e(lp / 255, bp / 255, jp / 255, 1);
-             const qp = new Op.e("Heatmap3DCamera", Ip.j.Zero(), Zp);
-             qp.fov = op, qp.minZ = .05;
- ... (56 more removed lines; see GitHub link above)
+           hotbarScrolled: {
+             watch: () => () => {}
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L470-L471` → after: `L404-L405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L404-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/313.js#L404-L405) · [Before (L470-L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/313.js#L470-L471)

```diff
-           gp = () => {
-             Oo.current && (Oo.current = !1, zo(!1))
+           hotbarDropRequested: {
+             watch: () => () => {}
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L473-L566` → after: `L407-L408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L407-L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/313.js#L407-L408) · [Before (L473-L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/313.js#L473-L566)

```diff
-           Zp = op => {
-             const gp = !uo.current.canLock && document.activeElement === pp && 0 !== (1 & op.buttons);
-             if (document.pointerLockElement !== pp && !gp) return;
-             const Zp = uo.current.mouseSensitivity * wp.h;
-             ko((pp => function(pp, op, gp) {
-               const Zp = 2 * Math.PI;
-               return {
-                 ...pp,
-                 heading: ((pp.heading + op) % Zp + Zp) % Zp,
-                 pitch: Math.max(-po, Math.min(po, pp.pitch + gp))
-               }
-             }(null !== pp && void 0 !== pp ? pp : uo.current.fittedView, op.movementX * Zp, op.movementY * Zp)))
-           };
-         return document.addEventListener("pointerlockchange", op), document.addEventListener("pointerlockerror", gp), document.addEventListener("pointermove", Zp), () => {
-           document.removeEventListener("pointerlockchange", op), document.removeEventListener("pointerlockerror", gp), document.removeEventListener("pointermove", Zp), document.pointerLockElement === pp && (0, Gp.b)()
-         }
- ... (78 more removed lines; see GitHub link above)
+           inventoryDropRequested: {
+             watch: () => () => {}
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L568-L579` → after: `L410-L411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L410-L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/313.js#L410-L411) · [Before (L568-L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/313.js#L568-L579)

```diff
-           tabIndex: 0,
-           "aria-label": vp("3D heatmap"),
-           onClick: () => {
-             const pp = Ap.current;
-             if (null === pp) return;
-             if (pp.focus({
-                 preventScroll: !0
-               }), go || !To) return;
-             const op = pp.requestPointerLock();
-             op instanceof Promise ? op.catch((pp => {
-               pp instanceof DOMException && ("WrongDocumentError" === pp.name || "NotSupportedError" === pp.name) && zo(!1)
-             })) : Oo.current = !0
+           numberKeyPressed: {
+             watch: () => () => {}
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L581-L588` → after: `L413-L414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L413-L414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/313.js#L413-L414) · [Before (L581-L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/313.js#L581-L588)

```diff
-           ...xo,
-           onKeyDown: pp => {
-             if (Io && xp.has(pp.code)) return pp.preventDefault(), void(() => {
-               const pp = Ap.current;
-               null !== pp && document.pointerLockElement === pp ? (0, Gp.b)() : null === pp || void 0 === pp || pp.blur()
-             })();
-             const op = Qp[pp.code];
-             return Io && void 0 !== op ? (pp.preventDefault(), void ip(op)) : Io && (0, cp.c)("replayPlayPause", pp.code) && !(0, cp.c)("Zoom", pp.code) ? (pp.preventDefault(), void(pp.repeat || dp())) : Io && pp.code === Ep ? (pp.preventDefault(), void rp()) : Io && pp.code ===  … [truncated]
+           chestToggled: {
+             watch: () => () => {}
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L590-L591` → after: `L416-L417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L416-L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/313.js#L416-L417) · [Before (L590-L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/313.js#L590-L591)

```diff
-           onFocus: () => {
-             Bo(!0)
+           chestRefreshed: {
+             watch: () => () => {}
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L593-L616` → after: `L419-L420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L419-L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/313.js#L419-L420) · [Before (L593-L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/313.js#L593-L616)

```diff
-           onBlur: () => {
-             Bo(!1), xo.onBlur()
-           }
-         }), ep && (0, Pp.jsx)("div", {
-           className: "StudioHeatmap3DUnavailable SmallTextLight",
-           children: vp("3D view isn't available in this browser.")
-         }), Io && (0, Pp.jsx)("div", {
-           className: "StudioHeatmap3DCrosshair"
-         }), (0, Pp.jsx)("div", {
-           className: "StudioHeatmap3DCoordinates SmallTextLight",
-           children: Ho.position.map(((pp, op) => (pp + Mo[op]).toFixed(2))).join(" ")
-         }), so && (0, Pp.jsx)(bo, {
-           heading: Ho.heading,
-           pitch: Ho.pitch,
-           onViewFrom: pp => {
-             const op = Ao(pp, -1),
- ... (8 more removed lines; see GitHub link above)
+           inventorySynced: {
+             watch: () => () => {}
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L618-L624` → after: `L422-L423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L422-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/313.js#L422-L423) · [Before (L618-L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/313.js#L618-L624)

```diff
-           onTurn: (pp, op) => {
-             ko((gp => function(pp, op, gp, Zp) {
-               return vo(pp, op, {
-                 heading: pp.heading + gp * ao,
-                 pitch: Math.max(-po, Math.min(po, pp.pitch + Zp * ao))
-               })
-             }(null !== gp && void 0 !== gp ? gp : uo.current.fittedView, So(wo), pp, op)))
+           enchantingTableOpened: {
+             watch: () => () => {}
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L626-L697` → after: `L425-L456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L425-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/313.js#L425-L456) · [Before (L626-L697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/313.js#L626-L697)

```diff
-           onFlip: () => {
-             ko((pp => function(pp, op) {
-               return vo(pp, op, {
-                 heading: pp.heading + Math.PI,
-                 pitch: -pp.pitch
-               })
-             }(null !== pp && void 0 !== pp ? pp : uo.current.fittedView, So(wo))))
-           }
-         }), null !== Yo && (0, Pp.jsx)("div", {
-           className: "StudioHeatmapMapReadout SmallTextLight",
-           children: null === Vp ? vp("studio:heatmapBlockReadout", {
-             x: Yo.x,
-             y: Yo.y,
-             z: Yo.z,
-             count: (0, Jp.H)(Yo.value)
-           }) : Vp(Yo.x, Yo.y, Yo.z, Yo.value)
- ... (56 more removed lines; see GitHub link above)
+           cosmeticsUpdated: {
+             watch: () => () => {}
+           },
+           shotDamageToShow: {
+             watch: () => () => {}
+           },
+           boardEditRequested: {
+             watch: () => () => {}
+           },
+           kill: {
+             watch: () => () => {}
+           },
+           chatReceived: {
+             watch: () => () => {}
+           },
+           chatRemoved: {
+ ... (16 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L700-L709` → after: `L459-L531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L459-L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/313.js#L459-L531) · [Before (L700-L709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/313.js#L700-L709)

```diff
-         onPointerMove: pp => {
-           const op = ap.current;
-           if (null === op || op.pointerId !== pp.pointerId) return;
-           const gp = pp.clientX - op.x,
-             Zp = pp.clientY - op.y;
-           op.x = pp.clientX, op.y = pp.clientY, op.travel += Math.abs(gp) + Math.abs(Zp), op.travel >= Bo && zp(gp, Zp)
-         },
-         onPointerUp: pp => {
-           const op = ap.current;
-           ap.current = null, null === op || op.pointerId !== pp.pointerId || op.travel >= Bo || (null !== op.side ? Tp(op.side) : op.isOnMiddle && Op())
+         commands: {
+           selectHotbarSlot: xD,
+           removeInventoryItem: () => !1,
+           swapInventorySlots: () => !1,
+           moveInventoryItem: () => !1,
+           quickMoveInventoryItem: () => null,
+           closeChest: xD,
+           setInventoryOpen: xD,
+           changeIronChestPasskey: xD,
+           dragReplayCamera: xD,
+           applyTemporaryThirdPerson: xD,
+           holdEmoteWheel: xD,
+           recordFlyingMiddleText: xD,
+           focusCrafting: xD,
+           craftRecipe: () => ({
+             xp: 0,
+ ... (57 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L711-L712` → after: `L533-L539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L533-L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/313.js#L533-L539) · [Before (L711-L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/313.js#L711-L712)

```diff
-         onPointerCancel: () => {
-           ap.current = null
+         queries: {
+           enchantingOffer: () => ({
+             perks: [],
+             options: []
+           }),
+           worldCodeAiChunk: () => kD.b,
+           worldCodeAiGameState: () => kD.f
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L714-L764` → after: `L541-L581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L541-L581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/313.js#L541-L581) · [Before (L714-L764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/313.js#L714-L764)

```diff
-         children: [jp.map(((pp, op) => {
-           const gp = pp.sign > 0;
-           return (0, Pp.jsxs)("g", {
-             children: [(0, Pp.jsx)("line", {
-               x1: bp,
-               y1: bp,
-               x2: pp.endX,
-               y2: pp.endY,
-               stroke: pp.colour,
-               strokeOpacity: gp ? 1 : .5,
-               strokeWidth: 2,
-               strokeLinecap: "round"
-             }), (0, Pp.jsx)("circle", {
-               className: "StudioHeatmap3DGizmoEnd",
-               "data-end": op,
-               cx: pp.endX,
- ... (35 more removed lines; see GitHub link above)
+         lookups: {
+           localPos: () => dD,
+           targetedBlockPos: () => null,
+           blockAtViewPoint: () => null,
+           momentumFrac: () => 0,
+           screenPos: () => ({
+             x: 0,
+             y: 0
+           }),
+           cameraZoom: () => 0,
+           freeCameraPos: () => null,
+           blocksStandingOn: () => [],
+           dropAhead: () => !1,
+           replayCamera: () => null,
+           leaveGameReloadsPage: () => !1,
+           codeBlockClickable: () => !1
+ ... (25 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L767-L789` → after: `L584-L593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L584-L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/313.js#L584-L593) · [Before (L767-L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/313.js#L767-L789)

```diff
-       var op, gp, Zp;
-       const {
-         chunkGridOrigin: Tp,
-         camera: zp
-       } = pp;
-       if (null === Tp) return;
-       const Op = [zp.position.x, zp.position.y, zp.position.z],
-         Dp = [0, 2].map((pp => Math.floor((Op[pp] + Tp[pp]) / Lp.e.dl))),
-         ap = pp.chunkGridCentre;
-       if (null !== ap && ap.every(((pp, op) => pp === Dp[op]))) return;
-       const lp = null === (op = null === (gp = pp.chunkGrid) || void 0 === gp ? void 0 : gp.isVisible) || void 0 === op || op;
-       null === (Zp = pp.chunkGrid) || void 0 === Zp || Zp.dispose();
-       const [bp, jp] = [0, 2].map(((pp, op) => {
-         const gp = [];
-         for (let Zp = Dp[op] - fp; Zp <= Dp[op] + fp + 1; Zp++) gp.push(Zp * Lp.e.dl - Tp[pp]);
-         return gp
- ... (7 more removed lines; see GitHub link above)
+       const JD = new Map,
+         FD = FD => {
+           if ("string" !== typeof FD) return;
+           let kD = JD.get(FD);
+           return void 0 === kD && (kD = DD(FD), void 0 !== kD && JD.set(FD, kD)), kD
+         };
+       return new Proxy({}, {
+         get: (DD, JD) => FD(JD),
+         has: (DD, JD) => void 0 !== FD(JD)
+       })
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L792-L800` → after: `L596-L598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L596-L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/313.js#L596-L598) · [Before (L792-L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/313.js#L792-L800)

```diff
-     function qo(pp, op, gp, Zp) {
-       pp.nG("matrix", function(pp, op) {
-         const gp = new Float32Array(16 * op);
-         for (let Zp = 0; Zp < op; Zp++) {
-           const op = 16 * Zp;
-           gp[op] = 1, gp[op + 5] = 1, gp[op + 10] = 1, gp[op + 12] = pp[3 * Zp], gp[op + 13] = pp[3 * Zp + 1], gp[op + 14] = pp[3 * Zp + 2], gp[op + 15] = 1
-         }
-         return gp
-       }(op, Zp), 16, !0), pp.nG("color", gp, 4, !0), pp.isVisible = Zp > 0
+     function BD(DD) {
+       const JD = (0, dD.e)(DD);
+       return void 0 !== JD && (0, dD.g)(JD) === DD
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L805-L816` → after: `L611-L740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L611-L740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/313.js#L611-L740) · [Before (L805-L816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/313.js#L805-L816)

```diff
-         camera: op,
-         translucent: gp
-       } = pp, Zp = [op.position.x, op.position.y, op.position.z], Tp = pp.translucentSortedFrom;
-       if (null !== Tp && Math.hypot(Zp[0] - Tp[0], Zp[1] - Tp[1], Zp[2] - Tp[2]) < ep) return;
-       pp.translucentSortedFrom = Zp;
-       const zp = new Float64Array(gp.count),
-         Op = new Uint32Array(gp.count);
-       for (let Bp = 0; Bp < gp.count; Bp++) {
-         const pp = gp.Tj[3 * Bp] - Zp[0],
-           op = gp.Tj[3 * Bp + 1] - Zp[1],
-           Tp = gp.Tj[3 * Bp + 2] - Zp[2];
-         zp[Bp] = pp * pp + op * op + Tp * Tp, Op[Bp] = Bp
+         rootName: UD
+       } = FD.getMetaInfo(DD);
+       UD !== DD && (kD.rootName = UD);
+       const xD = FD.getItemStat(DD, "armourReduction");
+       return void 0 !== xD && null !== xD && (kD.armourReduction = xD), kD
+     }(0, zD.t)((DD => {
+       rD = DD
+     }));
+     const SD = (0, xD.f)("DisplayName", "Description");
+ 
+     function fD() {
+       return Boolean(UD.e.get("useInventory") && UD.e.get("useFullInventory"))
+     }
+     let nD = null;
+     const qD = {
+         inventory: function() {
+ ... (114 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L818-L824` → after: `L742-L752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L742-L752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/313.js#L742-L752) · [Before (L818-L824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/313.js#L818-L824)

```diff
-       Op.sort(((pp, op) => zp[op] - zp[pp]));
-       const Dp = new Float32Array(3 * gp.count),
-         ap = new Float32Array(4 * gp.count);
-       Op.forEach(((pp, op) => {
-         Dp.set(gp.Tj.subarray(3 * pp, 3 * pp + 3), 3 * op), ap.set(gp.colours.subarray(4 * pp, 4 * pp + 4), 4 * op)
-       })), qo(pp.translucentCells, Dp, ap, gp.count), pp.needsRender = !0
-     }
+   },
+   43848: (DD, JD, FD) => {
+     FD.d(JD, {
+       b: () => pD,
+       d: () => uD,
+       e: () => dD
+     });
+     var kD = FD(1517),
+       sD = FD(43822);
+     const UD = new TextDecoder,
+       xD = new TextEncoder;
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L827-L839` → after: `L755-L761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L755-L761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/313.js#L755-L761) · [Before (L827-L839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/313.js#L827-L839)

```diff
-       const gp = (gp, Zp, Tp) => new Ip.j(0 === gp ? pp[0] : op[0], 0 === Zp ? pp[1] : op[1], 0 === Tp ? pp[2] : op[2]),
-         Zp = [];
-       for (const Tp of [0, 1])
-         for (const pp of [0, 1]) Zp.push([gp(0, Tp, pp), gp(1, Tp, pp)], [gp(Tp, 0, pp), gp(Tp, 1, pp)], [gp(Tp, pp, 0), gp(Tp, pp, 1)]);
-       return Zp
-     }
- 
-     function Uo(pp) {
-       return [Math.sin(pp.heading) * Math.cos(pp.pitch), -Math.sin(pp.pitch), Math.cos(pp.heading) * Math.cos(pp.pitch)]
-     }
- 
-     function ro(pp) {
-       return [Math.cos(pp), 0, -Math.sin(pp)]
+       const FD = DD.queries.entityName(JD);
+       if (FD === sD.$c) return;
+       const xD = DD.memoryData(DD.scratch(), 4 + FD, 4, "entity_name's answer");
+       if (!xD) return;
+       const dD = xD.getUint32(0, !0),
+         uD = UD.decode(new Uint8Array(xD.buffer, xD.byteOffset + 4, FD));
+       return (0, kD.d)(uD, !1, dD === sD.ae ? null : dD)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L843-L865` → after: `L765-L768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L765-L768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/313.js#L765-L768) · [Before (L843-L865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/313.js#L843-L865)

```diff
-       let Zp = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {
-         heading: oo,
-         pitch: go
-       };
-       const Tp = [pp.max[0] - pp.min[0], pp.max[1] - pp.min[1], pp.max[2] - pp.min[2]],
-         zp = Uo(Zp),
-         Op = ro(Zp.heading),
-         Dp = so(zp, Op),
-         ap = Math.tan(gp / 2),
-         Bp = ap * op;
-       let Ip = 1;
-       for (const lp of [-Tp[0] / 2, Tp[0] / 2])
-         for (const pp of [-Tp[1] / 2, Tp[1] / 2])
-           for (const op of [-Tp[2] / 2, Tp[2] / 2]) {
-             const gp = [lp, pp, op],
-               Zp = yo(gp, zp);
- ... (7 more removed lines; see GitHub link above)
+       const kD = xD.encode(FD);
+       if (kD.length > sD.Lb) return !1;
+       const UD = DD.memoryView(Uint8Array, DD.scratch(), kD.length, "has_effect's name");
+       return !!UD && (UD.set(kD), 1 === DD.queries.hasEffect(JD, kD.length))
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L868-L876` → after: `L771-L789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L771-L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/313.js#L771-L789) · [Before (L868-L876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/313.js#L868-L876)

```diff
-     function vo(pp, op, gp) {
-       const Zp = Ro(pp),
-         Tp = Ro(gp),
-         zp = Fo(pp.position, Ao(op, -1)),
-         Op = [0, 1, 2].reduce(((pp, op) => Fo(pp, Ao(Tp[op], yo(zp, Zp[op])))), [0, 0, 0]);
-       return {
-         position: Fo(op, Op),
-         heading: gp.heading,
-         pitch: gp.pitch
+     function pD(DD, JD, FD, kD) {
+       const xD = DD.queries.blockData(JD, FD, kD);
+       if (xD === sD.$c) return;
+       const dD = DD.memoryView(Uint8Array, DD.scratch(), xD, "block_data's answer");
+       return dD ? JSON.parse(UD.decode(dD)) : void 0
+     }
+   },
+   41507: (DD, JD, FD) => {
+     FD.d(JD, {
+       e: () => kD,
+       f: () => zD,
+       g: () => xD,
+       j: () => sD,
+       n: () => dD,
+       r: () => pD
+     });
+ ... (3 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L881` → after: `L794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/313.js#L794) · [Before (L881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/313.js#L881)

```diff
-       return Ao(Fo(pp.min, pp.max), .5)
+       return DD instanceof RangeError && /call stack/i.test(DD.message) || DD instanceof Error && "InternalError" === DD.name && /recursion/i.test(DD.message)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L885-L887` → after: `L799-L800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L799-L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/313.js#L799-L800) · [Before (L885-L887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/313.js#L885-L887)

```diff
-       const op = Uo(pp),
-         gp = ro(pp.heading);
-       return [op, gp, so(op, gp)]
+       var JD;
+       return DD instanceof WebAssembly.RuntimeError || DD instanceof kD || sD(DD) && UD.test(null !== (JD = DD.stack) && void 0 !== JD ? JD : "")
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L891` → after: `L804-L805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L804-L805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/313.js#L804-L805) · [Before (L891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/313.js#L891)

```diff
-       return [pp[0] + op[0], pp[1] + op[1], pp[2] + op[2]]
+       if (xD(DD)) throw DD;
+       console.error(JD, DD)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L894-L895` → after: `L808-L809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L808-L809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/313.js#L808-L809) · [Before (L894-L895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/313.js#L894-L895)

```diff
-     function Ao(pp, op) {
-       return [pp[0] * op, pp[1] * op, pp[2] * op]
+     function uD(DD, JD, FD, sD, UD) {
+       if (JD % sD !== 0 || JD + FD > DD.byteLength) throw new kD(`${UD}: ${FD} bytes at ${JD}, ${sD}-aligned, outside ${DD.byteLength} bytes of memory`)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L898-L899` → after: `L812-L813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L812-L813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/313.js#L812-L813) · [Before (L898-L899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/313.js#L898-L899)

```diff
-     function yo(pp, op) {
-       return pp[0] * op[0] + pp[1] * op[1] + pp[2] * op[2]
+     function pD(DD, JD, FD, kD, sD) {
+       return 0 === FD ? null : (uD(JD, FD, kD * DD.BYTES_PER_ELEMENT, DD.BYTES_PER_ELEMENT, sD), new DD(JD, FD, kD))
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L902-L903` → after: `L816-L817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L816-L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/313.js#L816-L817) · [Before (L902-L903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/313.js#L902-L903)

```diff
-     function so(pp, op) {
-       return [pp[1] * op[2] - pp[2] * op[1], pp[2] * op[0] - pp[0] * op[2], pp[0] * op[1] - pp[1] * op[0]]
+     function zD(DD, JD, FD, kD, sD) {
+       return 0 === JD ? null : (uD(DD, JD, FD, kD, sD), new DataView(DD, JD, FD))
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L906` → after: `L820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/313.js#L820) · [Before (L906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/313.js#L906)

```diff
-   41542: (pp, op, gp) => {
+   41551: (DD, JD, FD) => {
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L908-L911` → after: `L822-L823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L822-L823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/313.js#L822-L823) · [Before (L908-L911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/313.js#L908-L911)

```diff
-       A: () => Bp,
-       B: () => ap,
-       C: () => Ip,
-       e: () => Zp,
+       b: () => kD,
+       d: () => GD,
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L914-L915` → after: `L827-L828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L827-L828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/313.js#L827-L828) · [Before (L914-L915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/313.js#L914-L915)

```diff
-       n: () => lp,
-       r: () => Dp,
+       o: () => eD,
+       s: () => zD,
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L917` → after: `L830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/313.js#L830) · [Before (L917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/313.js#L917)

```diff
-       w: () => Cp
+       x: () => yD
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L919-L925` → after: `L832-L837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L832-L837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/313.js#L832-L837) · [Before (L919-L925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/313.js#L919-L925)

```diff
-     const Zp = Math.PI / 2 - .001,
-       Tp = .0066 * Math.PI / 180,
-       zp = 2 * Math.PI,
-       Op = 1e-9;
- 
-     function Dp(pp, op) {
-       op.heading = pp.heading, op.pitch = pp.pitch
+     class kD extends Error {
+       constructor(DD) {
+         super(`the join's code did not load: ${DD instanceof Error?DD.message:String(DD)}`, {
+           cause: DD
+         }), this.request = void 0, this.name = "GameCodeLoadError", this.request = null === DD || void 0 === DD ? void 0 : DD.request
+       }
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L929-L930` → after: `L846-L850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L846-L850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/313.js#L846-L850) · [Before (L929-L930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/313.js#L929-L930)

```diff
-       const gp = op - pp;
-       return gp - zp * Math.floor((gp + Math.PI) / zp)
+       try {
+         DD(JD)
+       } catch (FD) {
+         console.error("[bloxd-wasm-client] the game chunk's listener failed", FD)
+       }
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L933-L936` → after: `L853-L854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L853-L854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/313.js#L853-L854) · [Before (L933-L936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/313.js#L933-L936)

```diff
-     function Bp(pp) {
-       if (!Number.isFinite(pp)) return pp;
-       const op = pp - zp * Math.floor(pp / zp);
-       return op < zp ? op : 0
+     function zD() {
+       return uD
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L939-L940` → after: `L857-L858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L857-L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/313.js#L857-L858) · [Before (L939-L940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/313.js#L939-L940)

```diff
-     function Ip(pp, op) {
-       return pp + ap(pp, op)
+     function jD(DD) {
+       null === uD ? dD.push(DD) : pD(DD, uD)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L944` → after: `L862-L876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L862-L876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/313.js#L862-L876) · [Before (L944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/313.js#L944)

```diff
-       return Math.max(-Zp, Math.min(Zp, pp))
+       return sD ??= Promise.all([FD.e(134), FD.e(100), FD.e(206), FD.e(107), FD.e(247), FD.e(287), FD.e(132), FD.e(305), FD.e(284), FD.e(127), FD.e(343), FD.e(344), FD.e(121), FD.e(110), FD.e(59), FD.e(125), FD.e(214), FD.e(329), FD.e(163), FD.e(323), FD.e(345), FD.e(82)]).then(( … [truncated]
+         JD.loadAudio(DD), uD = JD;
+         for (const DD of dD.splice(0)) pD(DD, JD);
+         return JD
+       })).catch((DD => {
+         throw sD = null, DD
+       })), sD
+     }
+     async function eD(DD, JD) {
+       try {
+         const FD = await tD(DD);
+         await FD.loadClientGame(JD)
+       } catch (FD) {
+         throw new kD(FD)
+       }
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L947-L949` → after: `L879-L883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L879-L883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/313.js#L879-L883) · [Before (L947-L949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/313.js#L947-L949)

```diff
-     function bp(pp, op, gp) {
-       const Zp = Math.cos(op);
-       return gp[0] = Zp * Math.sin(pp), gp[1] = -Math.sin(op), gp[2] = Zp * Math.cos(pp), gp
+     function yD(DD, JD) {
+       UD = {
+         running: DD,
+         shell: JD
+       }
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L952-L954` → after: `L886-L887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L886-L887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/313.js#L886-L887) · [Before (L952-L954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/313.js#L952-L954)

```diff
-     function jp(pp, op, gp, Zp) {
-       const Tp = Math.sqrt(pp * pp + gp * gp);
-       return Tp < Op && Math.abs(op) < Op || (Tp >= Op && (Zp.heading = Math.atan2(pp, gp)), Zp.pitch = lp(Math.atan2(-op, Tp) + 0)), Zp
+     function hD() {
+       return xD
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L956-L958` → after: `L889-L898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L889-L898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/313.js#L889-L898) · [Before (L956-L958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/313.js#L956-L958)

```diff
- 
-     function qp(pp, op) {
-       return jp(pp[0], pp[1], pp[2], op)
+     async function rD(DD) {
+       const JD = UD;
+       if ((null === JD || void 0 === JD ? void 0 : JD.running) !== DD) throw new Error("the core's session has ended");
+       const FD = await tD(JD.shell.audio).catch((DD => {
+         throw new kD(DD)
+       }));
+       if (null !== xD) return xD;
+       if (UD !== JD || DD.isStopped) throw new Error("the core stopped while the game code loaded");
+       if (xD = FD.startGameHost(DD, JD.shell), null === xD) throw new Error("the core's shared tables didn't read, so the game can't start");
+       return xD
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L961-L962` → after: `L901-L902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L901-L902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/313.js#L901-L902) · [Before (L961-L962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/313.js#L961-L962)

```diff
-     function Cp(pp, op, gp) {
-       return jp(op[0] - pp[0], op[1] - pp[1], op[2] - pp[2], gp)
+     function GD() {
+       null !== xD && (null !== uD ? uD.endGameHost(xD) : xD.closeGame()), xD = null, UD = null
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L965` → after: `L905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/313.js#L905) · [Before (L965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/313.js#L965)

```diff
-   42819: (pp, op, gp) => {
+   43895: (DD, JD, FD) => {
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L967` → after: `L907-L908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L907-L908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/313.js#L907-L908) · [Before (L967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/313.js#L967)

```diff
-       b: () => Op
+       e: () => UD,
+       h: () => dD
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L969-L970` → after: `L910-L913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L910-L913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/313.js#L910-L913) · [Before (L969-L970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/313.js#L969-L970)

```diff
-     var Zp = gp(4213),
-       Tp = gp(4220);
+     var kD = FD(424),
+       sD = FD(12758);
+     const UD = new Set(sD.l),
+       xD = new Map;
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L972-L978` → after: `L915-L919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L915-L919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/313.js#L915-L919) · [Before (L972-L978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/313.js#L972-L978)

```diff
-     function zp() {
-       document.pointerLockElement && document.exitPointerLock()
-     }
- 
-     function Op() {
-       let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : zp;
-       (0, Tp.u)(Zp.f.PointerLock, Zp.h.Releasing, 0, 0, 0), pp()
+     function dD(DD, JD) {
+       let FD = xD.get(JD);
+       void 0 === FD && (FD = new Map, xD.set(JD, FD));
+       let sD = FD.get(DD);
+       return void 0 === sD && (sD = `${DD}${(0,kD.y)(JD)}`, FD.set(DD, sD)), sD
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/314.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/314.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c)

#### 1. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/314.js#L4-L6) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/314.js#L4-L7)

```diff
-   43356: (pp, op, gp) => {
-     gp.d(op, {
-       e: () => ap,
-       h: () => Dp
+   41648: (DD, JD, FD) => {
+     FD.r(JD), FD.d(JD, {
+       default: () => ZD
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L9-L12` → after: `L8-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L8-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/314.js#L8-L22) · [Before (L9-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/314.js#L9-L12)

```diff
-     var Zp = gp(4406),
-       Tp = gp(1521),
-       zp = gp(41077),
-       Op = gp(1620);
+     var kD = FD(1319),
+       sD = FD.n(kD),
+       UD = FD(66),
+       xD = FD(1952),
+       dD = FD(1311),
+       uD = FD(128),
+       pD = FD(1447),
+       zD = FD(2736),
+       jD = FD(6352),
+       tD = FD(1942),
+       eD = FD(6334),
+       yD = FD(1788),
+       hD = FD(6275),
+       rD = FD(1349);
+     const GD = 2;
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L15` → after: `L25-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L25-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/314.js#L25-L31) · [Before (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/314.js#L15)

```diff
-       return `AchievementDifficulty-${pp}`
+       return "firstPartyGame" === DD.type ? {
+         type: "game",
+         gameNameWithVariation: DD.gameNameWithVariation
+       } : {
+         type: "preview",
+         preview: DD.preview
+       }
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L20-L21` → after: `L36-L260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L36-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/314.js#L36-L260) · [Before (L20-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/314.js#L20-L21)

```diff
-         difficulty: op,
-         labelShown: gp = !0
+         game: JD,
+         showPlaceholder: FD
+       } = DD;
+       return null !== JD ? (0, rD.jsx)(hD.h, {
+         source: BD(JD),
+         gameWidth: "100%",
+         useLongRatio: !0,
+         entrySource: "customGamePlace"
+       }) : FD ? (0, rD.jsx)(hD.e, {
+         gameWidth: "100%",
+         useLongRatio: !0
+       }) : null
+     }
+ 
+     function SD(DD) {
+       var JD;
+ ... (209 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L25-L36` → after: `L264-L517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L264-L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/314.js#L264-L517) · [Before (L25-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/314.js#L25-L36)

```diff
-       } = (0, Tp.D)(), Bp = Zp.c.indexOf(op) + 1;
-       return (0, Op.jsxs)("span", {
-         className: `AchievementDifficultyPips ${Dp(op)}`,
-         children: [(0, Op.jsx)("span", {
-           className: "AchievementDifficultyPipRow",
-           "aria-hidden": !0,
-           children: Zp.c.map(((pp, op) => (0, Op.jsx)("span", {
-             className: op < Bp ? "AchievementDifficultyPip Filled" : "AchievementDifficultyPip"
-           }, pp)))
-         }), (0, Op.jsx)("span", {
-           className: gp ? "AchievementDifficultyLabel" : "VisuallyHidden",
-           children: (0, zp.o)(ap, op)
+       } = (0, zD.I)(), qD = sD.c[FD], [ID, cD] = (0, dD.useState)((() => Date.now() >= qD.endsAt.getTime())), [CD, ZD] = (0, dD.useState)("overall"), VD = function(DD, JD) {
+         const {
+           userContext: FD,
+           isUserContextUpdating: kD
+         } = (0, rD.b)(), sD = `${DD}:${JD}`, [UD, xD] = (0, dD.useState)({
+           requestKey: sD,
+           leaderboard: {
+             status: "loading"
+           }
+         });
+         return (0, dD.useEffect)((() => {
+           if (kD) return;
+           let UD, dD = !1;
+           const pD = async () => {
+             if ("visible" === document.visibilityState) try {
+               const kD = await uD.b.getGameEventLeaderboard(FD, {
+ ... (238 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L40-L699` → after: `L521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/314.js#L521) · [Before (L40-L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/314.js#L40-L699)

```diff
-   },
-   43388: (pp, op, gp) => {
-     gp.d(op, {
-       c: () => Dp
-     });
-     var Zp = gp(1396),
-       Tp = gp.n(Zp),
-       zp = gp(1521),
-       Op = gp(1620);
- 
-     function Dp(pp) {
-       let {
-         value: op,
-         target: gp,
-         compact: Zp = !1
-       } = pp;
- ... (644 more removed lines; see GitHub link above)
+   }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/315.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/315.js` (85 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9)

#### 1. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/315.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/315.js#L4)

```diff
-   41894: (pp, op, gp) => {
+   44567: (DD, JD, FD) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L6` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/315.js#L6-L8) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/315.js#L6)

```diff
-       d: () => Bp
+       e: () => UD,
+       f: () => xD,
+       j: () => sD
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L8-L19` → after: `L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/315.js#L10) · [Before (L8-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/315.js#L8-L19)

```diff
-     var Zp = gp(6937);
-     const Tp = ["recordings", "videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail", "timeline"];
- 
-     function zp(pp) {
-       return new Promise(((op, gp) => {
-         pp.onsuccess = () => {
-           op(pp.result)
-         }, pp.onerror = () => {
-           gp(pp.error)
-         }
-       }))
-     }
+     var kD = FD(41696);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L22-L29` → after: `L13-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L13-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/315.js#L13-L22) · [Before (L22-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/315.js#L22-L29)

```diff
-       return new Promise(((op, gp) => {
-         pp.oncomplete = () => {
-           op()
-         }, pp.onerror = () => {
-           gp(pp.error)
-         }, pp.onabort = () => {
-           var op;
-           gp(null !== (op = pp.error) && void 0 !== op ? op : new Error("IndexedDB transaction aborted"))
+       const JD = new Map;
+       for (const kD of DD) {
+         var FD;
+         if (kD) JD.set(kD.currency, (null !== (FD = JD.get(kD.currency)) && void 0 !== FD ? FD : 0) + kD.amount)
+       }
+       return [...JD].map((DD => {
+         let [JD, FD] = DD;
+         return {
+           currency: JD,
+           amount: FD
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L35` → after: `L28-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L28-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/315.js#L28-L48) · [Before (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/315.js#L35)

```diff
-       return IDBKeyRange.bound([pp], [pp, []])
+       let JD = 0;
+       for (const FD of DD.achClaims) JD += FD.achXp;
+       return {
+         keys: DD.achClaims.map((DD => {
+           let {
+             achKey: JD
+           } = DD;
+           return JD
+         })),
+         xp: JD,
+         rewards: sD(DD.achClaims.map((DD => {
+           let {
+             achReward: JD
+           } = DD;
+           return JD && {
+             currency: JD.achCurrency,
+ ... (5 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L39` → after: `L52-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L52-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/315.js#L52-L58) · [Before (L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/315.js#L39)

```diff
-       return IDBKeyRange.bound([pp, op], [pp, op, []])
+       const FD = [DD.newLevel, JD.newLevel].filter((DD => null !== DD));
+       return {
+         keys: [...DD.keys, ...JD.keys],
+         xp: DD.xp + JD.xp,
+         rewards: sD([...DD.rewards, ...JD.rewards]),
+         newLevel: 0 === FD.length ? null : Math.max(...FD)
+       }
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L42-L43` → after: `L75-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L75-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/315.js#L75-L78) · [Before (L42-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/315.js#L42-L43)

```diff
-       constructor() {
-         this.db = null, this.opening = null, this.failed = !1, this.tailRecordings = new Set
+       constructor(DD, JD) {
+         let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0,
+           kD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, dD.d)(JD, "all");
+         this.record = DD, this.Sj = JD, this.isScopeUnlockable = FD, this.releaseNow = kD
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L45-L46` → after: `L80-L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L80-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/315.js#L80-L81) · [Before (L45-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/315.js#L45-L46)

```diff
-       get working() {
-         return !this.failed
+       get release() {
+         return "function" === typeof this.releaseNow ? this.releaseNow() : this.releaseNow
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L48-L53` → after: `L83-L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L83-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/315.js#L83-L84) · [Before (L48-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/315.js#L48-L53)

```diff
-       static get supported() {
-         try {
-           return "undefined" !== typeof indexedDB
-         } catch {
-           return !1
-         }
+       isUnlocked(DD) {
+         return Object.hasOwn(this.record.unlocks, DD)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L55-L58` → after: `L86-L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L86-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/315.js#L86-L87) · [Before (L55-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/315.js#L55-L58)

```diff
-       putRecording(pp) {
-         this.write(["recordings"], (op => {
-           op.objectStore("recordings").put(pp)
-         }))
+       isClaimed(DD) {
+         return Object.hasOwn(this.record.claims, DD)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L60-L67` → after: `L89-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L89-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/315.js#L89-L90) · [Before (L60-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/315.js#L60-L67)

```diff
-       putVideoSequence(pp, op, gp) {
-         this.write(["recordings", "videoSequences"], (Zp => {
-           Zp.objectStore("recordings").put(pp), Zp.objectStore("videoSequences").put({
-             recordingId: pp.recordingId,
-             segmentId: op,
-             sequence: gp
-           })
-         }))
+       isClaimable(DD) {
+         return this.isUnlocked(DD) && !this.isClaimed(DD) && null !== this.Sj.getDefinition(DD) && this.release.isKeyShown(DD)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L69-L74` → after: `L92-L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L92-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/315.js#L92-L97) · [Before (L69-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/315.js#L69-L74)

```diff
-       appendVideo(pp, op) {
-         this.write(["videoHeaders", "videoChunks"], (gp => {
-           gp.objectStore("videoHeaders").put(pp);
-           const Zp = gp.objectStore("videoChunks");
-           for (const pp of op) Zp.put(pp)
-         }))
+       getClaimableKeys() {
+         let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
+         return Object.keys(this.record.unlocks).filter((JD => {
+           var FD;
+           return this.isClaimable(JD) && (null === DD || (null === (FD = (0, kD.j)(JD)) || void 0 === FD ? void 0 : FD.scope) === DD)
+         })).sort(((DD, JD) => this.record.unlocks[DD] - this.record.unlocks[JD]))
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L76-L85` → after: `L99-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L99-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/315.js#L99-L101) · [Before (L76-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/315.js#L76-L85)

```diff
-       putVideoProgress(pp, op) {
-         this.write(["videoProgress", "videoChunks"], (gp => {
-           if (gp.objectStore("videoProgress").put(pp), op > 0) {
-             const {
-               recordingId: Zp,
-               segmentId: Tp
-             } = pp;
-             gp.objectStore("videoChunks").delete(IDBKeyRange.bound([Zp, Tp, 0], [Zp, Tp, op], !1, !0))
-           }
-         }))
+       getCounter(DD, JD) {
+         var FD;
+         return DD === sD.W && sD.A.includes(JD) ? this.getDerivedCounters()[JD] : null !== (FD = this.record.counters[(0, kD.f)(DD, JD)]) && void 0 !== FD ? FD : 0
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L87-L90` → after: `L103-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L103-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/315.js#L103-L115) · [Before (L87-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/315.js#L87-L90)

```diff
-       removeVideoChunks(pp, op) {
-         this.write(["videoChunks"], (gp => {
-           gp.objectStore("videoChunks").delete(ap(pp, op))
-         }))
+       getDerivedCounters() {
+         const {
+           shown: DD
+         } = this.release;
+         let JD = 0;
+         for (const kD in this.record.unlocks) !kD.startsWith(`${sD.W}/`) && DD.getDefinition(kD) && JD++;
+         const FD = DD.sets.filter((JD => JD !== DD.globalSet && this.isSetMastered(JD))).length;
+         return {
+           modes_played: this.record.modesPlayed.length,
+           achievements_unlocked: JD,
+           achievement_xp: this.getAchievementXp(),
+           games_mastered: FD
+         }
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L92-L95` → after: `L117-L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L117-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/315.js#L117-L124) · [Before (L92-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/315.js#L92-L95)

```diff
-       removeVideo(pp, op) {
-         this.write(["videoHeaders", "videoChunks", "videoSequences", "videoProgress"], (gp => {
-           gp.objectStore("videoHeaders").delete([pp, op]), gp.objectStore("videoChunks").delete(ap(pp, op)), gp.objectStore("videoSequences").delete([pp, op]), gp.objectStore("videoProgress").delete([pp, op])
-         }))
+       getShownDerivedCounters() {
+         const DD = this.getDerivedCounters(),
+           JD = {};
+         for (const FD of sD.A) {
+           const UD = (0, kD.f)(sD.W, FD);
+           this.release.isCounterShown(UD) && (JD[UD] = DD[FD])
+         }
+         return JD
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L97-L100` → after: `L126-L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L126-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/315.js#L126-L132) · [Before (L97-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/315.js#L97-L100)

```diff
-       putTelemetry(pp) {
-         this.write(["telemetry"], (op => {
-           op.objectStore("telemetry").put(pp)
-         }))
+       getAchievementXp() {
+         let DD = 0;
+         for (const JD in this.record.claims) {
+           const FD = this.Sj.getDefinition(JD);
+           FD && this.isUnlocked(JD) && (DD += (0, sD.Q)(FD))
+         }
+         return DD
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L102-L105` → after: `L134-L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L134-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/315.js#L134-L136) · [Before (L102-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/315.js#L102-L105)

```diff
-       removeTelemetry(pp, op) {
-         this.write(["telemetry"], (gp => {
-           gp.objectStore("telemetry").delete([pp, op])
-         }))
+       getPlayXp() {
+         var DD;
+         return Math.floor(null !== (DD = this.record.counters[kD.b]) && void 0 !== DD ? DD : 0) * uD.e
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L107-L110` → after: `L138-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L138-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/315.js#L138-L139) · [Before (L107-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/315.js#L107-L110)

```diff
-       putDom(pp) {
-         this.write(["dom"], (op => {
-           op.objectStore("dom").put(pp)
-         }))
+       getXp() {
+         return this.getPlayXp() + this.getAchievementXp()
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L112-L119` → after: `L141-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L141-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/315.js#L141-L142) · [Before (L112-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/315.js#L112-L119)

```diff
-       queueDom(pp, op, gp) {
-         this.write(["recordings", "dom", "domTail"], (Zp => {
-           Zp.objectStore("recordings").put(pp), Zp.objectStore("dom").put(op), Zp.objectStore("domTail").delete(ap(op.recordingId, gp))
-         }), (Zp => {
-           console.warn(`Session replay couldn't journal page recording chunk ${op.sequence}; a closing tab may lose it.`, Zp), this.write(["recordings", "domTail"], (Zp => {
-             Zp.objectStore("recordings").put(pp), Zp.objectStore("domTail").delete(ap(op.recordingId, gp))
-           }))
-         }))
+       getLevel() {
+         return (0, pD.j)(this.getXp())
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L121-L124` → after: `L144-L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L144-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/315.js#L144-L146) · [Before (L121-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/315.js#L121-L124)

```diff
-       putDomTail(pp) {
-         this.tailRecordings.add(pp.recordingId), this.write(["domTail"], (op => {
-           op.objectStore("domTail").put(pp)
-         }))
+       isSetMastered(DD) {
+         const JD = (0, sD.S)(DD);
+         return (0, sD.S)(DD, Number.POSITIVE_INFINITY).length > 0 && JD.length > 0 && JD.every((JD => this.isUnlocked((0, kD.f)(DD.scope, JD))))
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L126-L129` → after: `L148-L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L148-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/315.js#L148-L150) · [Before (L126-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/315.js#L126-L129)

```diff
-       removeDomTail(pp, op) {
-         this.write(["domTail"], (gp => {
-           gp.objectStore("domTail").delete(ap(pp, op))
-         }))
+       applyIncrement(DD, JD, FD, kD) {
+         const sD = this.addToSum(DD, JD, FD);
+         return sD ? this.unlockReachedTargets(sD, JD, kD) : []
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L131-L134` → after: `L152-L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L152-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/315.js#L152-L154) · [Before (L131-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/315.js#L131-L134)

```diff
-       removeDom(pp, op) {
-         this.write(["dom"], (gp => {
-           gp.objectStore("dom").delete([pp, op])
-         }))
+       unlockCounterTargets(DD, JD, FD) {
+         const kD = this.getStoredCounterSet(DD, JD, "sum");
+         return kD ? this.unlockReachedTargets(kD, JD, FD) : []
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L136-L139` → after: `L156-L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L156-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/315.js#L156-L157) · [Before (L136-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/315.js#L136-L139)

```diff
-       putTimeline(pp) {
-         this.write(["timeline"], (op => {
-           op.objectStore("timeline").put(pp)
-         }))
+       applyMax(DD, JD, FD, kD) {
+         return this.raiseCounter(this.getStoredCounterSet(DD, JD, "max"), DD, JD, FD, kD)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L141-L145` → after: `L159-L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L159-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/315.js#L159-L161) · [Before (L141-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/315.js#L141-L145)

```diff
-       removeTimeline(pp, op) {
-         0 !== op.length && this.write(["timeline"], (gp => {
-           const Zp = gp.objectStore("timeline");
-           for (const Tp of op) Zp.delete([pp, Tp])
-         }))
+       seedCounter(DD, JD, FD, kD) {
+         var sD;
+         return this.raiseCounter(null !== (sD = this.getStoredCounterSet(DD, JD, "sum")) && void 0 !== sD ? sD : this.getStoredCounterSet(DD, JD, "max"), DD, JD, FD, kD)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L147-L149` → after: `L163-L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L163-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/315.js#L163-L167) · [Before (L147-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/315.js#L147-L149)

```diff
-       async listRecordings() {
-         const pp = await this.open();
-         return await zp(pp.transaction("recordings", "readonly").objectStore("recordings").getAll())
+       raiseCounter(DD, JD, FD, sD, UD) {
+         var xD;
+         if (!DD || !(Number.isSafeInteger(sD) && sD >= 0)) return console.warn(`Ignored achievement counter ${JD}/${FD} raised to ${sD}`), [];
+         const dD = (0, kD.f)(JD, FD);
+         return sD <= (null !== (xD = this.record.counters[dD]) && void 0 !== xD ? xD : 0) ? [] : (this.record.counters[dD] = sD, this.unlockReachedTargets(DD, FD, UD))
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L151-L171` → after: `L169-L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L169-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/315.js#L169-L170) · [Before (L151-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/315.js#L151-L171)

```diff
-       async read(pp) {
-         const op = (await this.open()).transaction(["videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail", "timeline"], "readonly"),
-           gp = Dp(pp.recordingId),
-           Zp = pp => zp(op.objectStore(pp).getAll(gp)),
-           [Tp, Op, ap, Bp, Ip, lp, bp, jp] = await Promise.all([Zp("videoHeaders"), Zp("videoChunks"), Zp("videoSequences"), Zp("videoProgress"), Zp("telemetry"), Zp("dom"), Zp("domTail"), Zp("timeline")]);
-         return {
-           recording: pp,
-           telemetry: Ip,
-           dom: lp,
-           domTails: bp,
-           timeline: jp,
-           video: Tp.map((pp => {
-             var op, gp, Zp;
-             return {
-               header: pp,
-               sequence: null !== (op = null === (gp = ap.find((op => op.segmentId === pp.segmentId))) || void 0 === gp ? void 0 : gp.sequence) && void 0 !== op ? op : null,
- ... (5 more removed lines; see GitHub link above)
+       unlock(DD, JD, FD) {
+         return this.unlockWithoutMeta(DD, JD, FD) ? [(0, kD.f)(DD, JD), ...this.evaluateDerivedUnlocks(FD)] : []
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L173-L177` → after: `L172-L175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L172-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/315.js#L172-L175) · [Before (L173-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/315.js#L173-L177)

```diff
-       async deleteRecording(pp) {
-         const op = (await this.open()).transaction([...Tp], "readwrite");
-         op.objectStore("recordings").delete(pp);
-         for (const gp of Tp.slice(1)) op.objectStore(gp).delete(Dp(pp));
-         await Op(op)
+       unlockWithoutMeta(DD, JD, FD) {
+         const UD = (0, kD.f)(DD, JD),
+           xD = this.Sj.getDefinition(UD);
+         return !xD || xD.progress || (0, sD.Z)(xD, 1e3 * FD) ? (console.warn(`Ignored direct unlock of achievement ${UD}`), !1) : !(this.isUnlocked(UD) || !this.isScopeUnlockable(DD)) && (this.record.unlocks[UD] = FD, !0)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L179-L208` → after: `L177-L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L177-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/315.js#L177-L181) · [Before (L179-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/315.js#L179-L208)

```diff
-       async forgetSent(pp, op) {
-         const gp = (await this.open()).transaction([...Tp], "readwrite"),
-           {
-             recordingId: Zp
-           } = pp;
-         gp.objectStore("recordings").put(pp);
-         for (const Tp of op.videoSegmentIds) gp.objectStore("videoHeaders").delete([Zp, Tp]), gp.objectStore("videoChunks").delete(ap(Zp, Tp)), gp.objectStore("videoSequences").delete([Zp, Tp]), gp.objectStore("videoProgress").delete([Zp, Tp]);
-         for (const Tp of op.telemetrySequences) gp.objectStore("telemetry").delete([Zp, Tp]);
-         for (const Tp of op.domSequences) gp.objectStore("dom").delete([Zp, Tp]);
-         for (const Tp of op.domTailChunks) gp.objectStore("domTail").delete(ap(Zp, Tp));
-         for (const Tp of op.timelineUuids) gp.objectStore("timeline").delete([Zp, Tp]);
-         await Op(gp)
-       }
-       write(pp, op) {
-         let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : pp => {
-           this.fail(pp)
- ... (14 more removed lines; see GitHub link above)
+       takeUnannouncedOutOfGame() {
+         const {
+           announcedOutOfGame: DD
+         } = this.record, JD = jD.g.filter((JD => this.isUnlocked(JD) && !DD.includes(JD)));
+         return this.record.announcedOutOfGame = (0, xD.o)([...DD, ...JD]), JD
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L210-L211` → after: `L183-L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L183-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/315.js#L183-L185) · [Before (L210-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/315.js#L210-L211)

```diff
-       fail(pp) {
-         this.failed || (this.failed = !0, console.warn("Session replay can't keep its upload journal; what a closing tab leaves unsent will be lost.", pp), this.dropTails())
+       markModePlayed(DD, JD) {
+         const FD = this.Sj.getModeKey(DD);
+         return !this.record.modesPlayed.includes(FD) && this.record.modesPlayed.length < xD.d && this.record.modesPlayed.push(FD), this.evaluateDerivedUnlocks(JD)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L213-L224` → after: `L187-L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L187-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/315.js#L187-L196) · [Before (L213-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/315.js#L213-L224)

```diff
-       dropTails() {
-         if (null === this.db || 0 === this.tailRecordings.size) return;
-         const pp = pp => {
-           console.warn("Session replay couldn't drop its page recording tails from its upload journal.", pp)
-         };
-         try {
-           const op = this.db.transaction(["domTail"], "readwrite");
-           for (const pp of this.tailRecordings) op.objectStore("domTail").delete(Dp(pp));
-           Op(op).catch(pp)
-         } catch (op) {
-           pp(op)
-         }
+       evaluateDerivedUnlocks(DD) {
+         const JD = this.release.shown.globalSet,
+           FD = [];
+         let kD;
+         do {
+           kD = FD.length;
+           const UD = this.getDerivedCounters();
+           for (const kD of sD.A) Object.hasOwn(JD.counters, kD) && FD.push(...this.unlockTargetsAt(JD, kD, UD[kD], DD))
+         } while (FD.length > kD);
+         return FD
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L226-L260` → after: `L198-L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L198-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/315.js#L198-L204) · [Before (L226-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/315.js#L226-L260)

```diff
-       open() {
-         return this.opening ??= new Promise(((pp, op) => {
-           const gp = indexedDB.open(Zp.g, 5);
-           gp.onupgradeneeded = pp => {
-             const op = gp.result;
-             pp.oldVersion < 1 && (op.createObjectStore("recordings", {
-               keyPath: "recordingId"
-             }), op.createObjectStore("videoHeaders", {
-               keyPath: ["recordingId", "segmentId"]
-             }), op.createObjectStore("videoChunks", {
-               keyPath: ["recordingId", "segmentId", "index"]
-             }), op.createObjectStore("videoSequences", {
-               keyPath: ["recordingId", "segmentId"]
-             }), op.createObjectStore("telemetry", {
-               keyPath: ["recordingId", "sequence"]
-             })), pp.oldVersion < 2 && op.createObjectStore("videoProgress", {
- ... (19 more removed lines; see GitHub link above)
+       getUnlockSteps(DD) {
+         return DD.map((DD => {
+           const JD = this.Sj.getDefinition(DD);
+           return {
+             key: DD,
+             unlockedAt: this.record.unlocks[DD],
+             xp: JD ? (0, sD.Q)(JD) : 0
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L262` → after: `L206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/315.js#L206) · [Before (L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/315.js#L262)

```diff
-         })), this.opening
+         }))
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L264-L309` → after: `L208-L229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L208-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/315.js#L208-L229) · [Before (L264-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/315.js#L264-L309)

```diff
-     }
-   },
-   41859: (pp, op, gp) => {
-     gp.d(op, {
-       e: () => ap,
-       f: () => zp,
-       i: () => Dp
-     });
-     var Zp = gp(41849);
-     const Tp = new TextEncoder;
- 
-     function zp(pp, op) {
-       return new Blob([Tp.encode(`${JSON.stringify(pp)}\n`), op], {
-         type: "text/plain"
-       })
-     }
- ... (30 more removed lines; see GitHub link above)
+       claimWithoutMeta(DD, JD) {
+         const FD = (0, kD.j)(DD);
+         return !!(FD && this.isClaimable(DD) && this.isScopeUnlockable(FD.scope)) && (this.record.claims[DD] = JD, !0)
+       }
+       getClaimSteps(DD) {
+         const JD = DD.map((DD => {
+           const JD = this.Sj.getDefinition(DD);
+           return JD ? (0, sD.Q)(JD) : 0
+         }));
+         let FD = this.getXp();
+         for (const sD of JD) FD -= sD;
+         let kD = (0, pD.j)(FD).level;
+         return DD.map(((DD, sD) => {
+           FD += JD[sD];
+           const UD = (0, pD.j)(FD).level,
+             xD = {
+ ... (6 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L311-L318` → after: `L231-L234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L231-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/315.js#L231-L234) · [Before (L311-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/315.js#L311-L318)

```diff
-       beacon(pp, op, gp, Zp) {
-         if (this.goesDirect(op, gp)) return null;
-         const Tp = zp({
-           token: this.token,
-           contentType: gp,
-           target: pp
-         }, op);
-         return Zp.sendUploadBeacon(this.relay.url, Tp, Tp.size)
+       setShowcase(DD) {
+         let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
+         const FD = DD.length <= xD.h && new Set(DD).size === DD.length && DD.every((DD => this.isUnlocked(DD) && null !== this.Sj.getDefinition(DD) && this.release.isKeyShown(DD)));
+         return FD && (this.record.showcase = [...DD], this.record.showcaseChosenAt = Math.max(JD, this.record.showcaseChosenAt + 1)), FD
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L320-L321` → after: `L236-L263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L236-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/315.js#L236-L263) · [Before (L320-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/315.js#L320-L321)

```diff
-       goesDirect(pp, op) {
-         return this.refused || this.nowMs() < this.skipUntilMs || pp.byteLength > this.relay.maxBytes || "video/mp4" === op
+       unlockStoredTargets(DD, JD) {
+         const FD = this.Sj.getAchievementSet(DD);
+         return FD ? Object.keys(FD.counters).flatMap((DD => "derived" === (0, sD.E)(FD, DD) ? [] : this.unlockReachedTargets(FD, DD, JD))) : []
+       }
+       getStoredCounterSet(DD, JD, FD) {
+         const kD = this.Sj.getAchievementSet(DD);
+         return kD && Object.hasOwn(kD.counters, JD) && (0, sD.E)(kD, JD) === FD ? kD : null
+       }
+       addToSum(DD, JD, FD) {
+         var sD;
+         const UD = this.getStoredCounterSet(DD, JD, "sum");
+         if (!UD || !(Number.isSafeInteger(FD) && FD > 0)) return console.warn(`Ignored achievement increment of ${DD}/${JD} by ${FD}`), null;
+         const xD = (0, kD.f)(DD, JD);
+         return this.record.counters[xD] = (null !== (sD = this.record.counters[xD]) && void 0 !== sD ? sD : 0) + FD, UD
+       }
+       unlockReachedTargets(DD, JD, FD) {
+ ... (12 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L326` → after: `L269-L309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L269-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/315.js#L269-L309) · [Before (L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/315.js#L326)

```diff
-       return void 0 === (null === pp || void 0 === pp ? void 0 : pp.relay) ? null : new Op(pp.token, pp.relay)
+       let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : UD.f;
+       const FD = {
+           ...(0, xD.i)(),
+           unlocks: {
+             ...DD.unlocks
+           },
+           claims: {
+             ...DD.claims
+           },
+           counters: {
+             ...DD.counters
+           }
+         },
+         kD = (0, dD.d)(JD, DD.releasedScopes),
+         sD = new tD(FD, JD, void 0, kD),
+         uD = {
+ ... (25 more added lines; see GitHub link above)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L330` → after: `L332-L341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L332-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/315.js#L332-L341) · [Before (L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/315.js#L330)

```diff
-         this.relays = new Map
+         this.listeners = new Set, this.held = []
+       }
+       subscribe(DD) {
+         return this.listeners.add(DD), this.held.length > 0 && queueMicrotask((() => {
+           const DD = this.held;
+           this.held = [];
+           for (const JD of DD) this.tell(JD)
+         })), () => {
+           this.listeners.delete(DD)
+         }
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L332-L334` → after: `L343-L344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L343-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/315.js#L343-L344) · [Before (L332-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/315.js#L332-L334)

```diff
-       for (pp) {
-         let op = this.relays.get(pp.recordingId);
-         return void 0 === op && (op = Dp(pp.partJoiner), this.relays.set(pp.recordingId, op)), op
+       emit(DD) {
+         0 === this.listeners.size ? this.held.push(DD) : this.tell(DD)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L336-L361` → after: `L346-L347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L346-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/315.js#L346-L347) · [Before (L336-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/315.js#L336-L361)

```diff
-     }
-   },
-   41867: (pp, op, gp) => {
-     gp.d(op, {
-       e: () => qp,
-       i: () => jp,
-       j: () => ap
-     });
-     var Zp = gp(41849),
-       Tp = gp(1549),
-       zp = gp(41861);
-     const Op = 1024;
- 
-     function Dp(pp) {
-       return 6e4 + Math.ceil(pp / 16384 * 1e3)
-     }
- ... (10 more removed lines; see GitHub link above)
+       dropHeld() {
+         this.held = []
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L363-L383` → after: `L349-L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L349-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/315.js#L349-L350) · [Before (L363-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/315.js#L363-L383)

```diff
-     }
- 
-     function Bp(pp, op, gp) {
-       return new zp.d(`Segment ${pp} failed with ${op}${null===gp?"":` (${gp})`}`, op, gp)
-     }
- 
-     function Ip(pp) {
-       if (pp < 200 || pp > 299) throw Bp("POST", pp, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null)
-     }
- 
-     function lp(pp, op) {
-       if ((pp < 200 || pp > 299) && (!op || 412 !== pp)) throw Bp("PUT", pp, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
-     }
-     async function bp(pp) {
-       var op, gp;
-       if (pp.ok) return null;
- ... (5 more removed lines; see GitHub link above)
+       tell(DD) {
+         for (const JD of this.listeners) JD(DD)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L389-L391` → after: `L355-L356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L355-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/315.js#L355-L356) · [Before (L389-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/315.js#L389-L391)

```diff
-         var op;
-         let gp = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-         this.segmentUploadUrl = pp, this.deadline = void 0, this.relay = void 0, this.deadline = gp.deadline, this.relay = null !== (op = gp.relay) && void 0 !== op ? op : null
+         let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : UD.f;
+         this.sender = DD, this.Sj = JD, this.snapshot = void 0, this.listeners = new Set, this.unlocks = new rD, this.backfills = new rD, this.claimed = new rD, this.announced = new Set, this.snapshot = this.buildSnapshot(BD())
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L393-L394` → after: `L358-L359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L358-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/315.js#L358-L359) · [Before (L393-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/315.js#L393-L394)

```diff
-       requestPutUrl(pp) {
-         return this.presign(pp)
+       getSnapshot() {
+         return this.snapshot
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L396-L397` → after: `L361-L364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L361-L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/315.js#L361-L364) · [Before (L396-L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/315.js#L396-L397)

```diff
-       requestPostTargets(pp) {
-         return this.presign(pp)
+       subscribe(DD) {
+         return this.listeners.add(DD), () => {
+           this.listeners.delete(DD)
+         }
```
