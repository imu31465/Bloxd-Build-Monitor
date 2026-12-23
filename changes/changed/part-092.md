# Changed — Bundle Modifications Report (Part 092 / 094)

- **Updated at**: `2026-12-24T01:25 JST`
- **Part**: `92 / 94` (**429** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 091](part-091.md) · [Part 093 →](part-093.md)

## `bloxd.io` · `bundles/bloxd.io/main.js` (72s1ex.6adffc56 → teh2lt.de3f7299 · continued)

- **File**: `bundles/bloxd.io/main.js` (2265 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6)

#### 1337. `bundles/bloxd.io/main.js` (Changed code · before: `L24549-L24552` → after: `L24571-L24574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24571-L24574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L24571-L24574) · [Before (L24549-L24552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L24549-L24552)

```diff
-           var AI = eI(1091),
-             XI = eI(1194),
-             aI = eI(42),
-             KI = eI(1200);
+           var kV = FV(1164),
+             iV = FV(1263),
+             lV = FV(36),
+             fV = FV(1266);
```

#### 1338. `bundles/bloxd.io/main.js` (Changed code · before: `L24573-L24577` → after: `L24595-L24599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24595-L24599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L24595-L24599) · [Before (L24573-L24577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L24573-L24577)

```diff
-             let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : aI.j;
-             const LI = (0, XI.e)(II, uI),
-               eI = null !== LI && (0, XI.i)(II, uI),
-               KI = eI ? LI : (0, AI.e)();
-             (0, XI.m)(II, uI, KI);
+             let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : lV.m;
+             const GV = (0, iV.c)(VV, dV),
+               FV = null !== GV && (0, iV.g)(VV, dV),
+               fV = FV ? GV : (0, kV.e)();
+             (0, iV.n)(VV, dV, fV);
```

#### 1339. `bundles/bloxd.io/main.js` (Changed code · before: `L24589-L24591` → after: `L24611-L24613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24611-L24613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L24611-L24613) · [Before (L24589-L24591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L24589-L24591)

```diff
-             let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : aI.j;
-             const LI = (0, XI.e)(II, uI);
-             return null !== LI && (0, XI.i)(II, uI) ? LI : null
+             let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : lV.m;
+             const GV = (0, iV.c)(VV, dV);
+             return null !== GV && (0, iV.g)(VV, dV) ? GV : null
```

#### 1340. `bundles/bloxd.io/main.js` (Changed code · before: `L24595-L24596` → after: `L24617-L24618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24617-L24618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L24617-L24618) · [Before (L24595-L24596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L24595-L24596)

```diff
-             let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : aI.j;
-             zI(), (0, XI.l)(LI, uI);
+             let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : lV.m;
+             oV(), (0, iV.j)(GV, dV);
```

#### 1341. `bundles/bloxd.io/main.js` (Changed code · before: `L24598` → after: `L24620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L24620) · [Before (L24598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L24598)

```diff
-               II() ? (0, XI.i)(LI, uI) ? (0, XI.l)(LI, uI) : JI(LI) : yI === eI && zI()
+               VV() ? (0, iV.g)(GV, dV) ? (0, iV.j)(GV, dV) : eV(GV) : XV === FV && oV()
```

#### 1342. `bundles/bloxd.io/main.js` (Changed code · before: `L24636` → after: `L24658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L24658) · [Before (L24636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L24636)

```diff
-         }, , , , , , , (II, LI, eI) => {
+         }, , , , , , (VV, GV, FV) => {
```

#### 1343. `bundles/bloxd.io/main.js` (Changed code · before: `L24638-L24641` → after: `L24660-L24663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24660-L24663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L24660-L24663) · [Before (L24638-L24641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L24638-L24641)

```diff
-             e: () => XI,
-             i: () => aI,
-             l: () => KI,
-             m: () => SI
+             c: () => iV,
+             g: () => lV,
+             j: () => fV,
+             n: () => KV
```

#### 1344. `bundles/bloxd.io/main.js` (Changed code · before: `L24643` → after: `L24665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L24665) · [Before (L24643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L24643)

```diff
-           var AI = eI(441);
+           var kV = FV(169);
```

#### 1345. `bundles/bloxd.io/main.js` (Changed code · before: `L24647` → after: `L24669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L24669) · [Before (L24647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L24647)

```diff
-             return "string" === typeof eI && (0, AI.yc)(eI) ? eI : null
+             return "string" === typeof FV && (0, kV.mc)(FV) ? FV : null
```

#### 1346. `bundles/bloxd.io/main.js` (Changed code · before: `L24662` → after: `L24684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L24684) · [Before (L24662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L24662)

```diff
-         }, , , , , , (II, LI, eI) => {
+         }, , , (VV, GV, FV) => {
```

#### 1347. `bundles/bloxd.io/main.js` (Changed code · before: `L24679` → after: `L24701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L24701) · [Before (L24679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L24679)

```diff
-             for (const AI of null !== (LI = XI.get(II.type)) && void 0 !== LI ? LI : []) {
+             for (const kV of null !== (GV = iV.get(VV.type)) && void 0 !== GV ? GV : []) {
```

#### 1348. `bundles/bloxd.io/main.js` (Changed code · before: `L24696` → after: `L24718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L24718) · [Before (L24696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L24696)

```diff
-               fI = null !== (aI = XI.get(II)) && void 0 !== aI ? aI : [];
+               yV = null !== (lV = iV.get(VV)) && void 0 !== lV ? lV : [];
```

#### 1349. `bundles/bloxd.io/main.js` (Changed code · before: `L24702` → after: `L24724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L24724) · [Before (L24702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L24702)

```diff
-               const aI = (null !== (LI = XI.get(II)) && void 0 !== LI ? LI : []).filter((II => II !== SI));
+               const lV = (null !== (GV = iV.get(VV)) && void 0 !== GV ? GV : []).filter((VV => VV !== KV));
```

#### 1350. `bundles/bloxd.io/main.js` (Changed code · before: `L24707` → after: `L24729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L24729) · [Before (L24707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L24707)

```diff
-         }, , , , (II, LI, eI) => {
+         }, , , , , , , , (VV, GV, FV) => {
```

#### 1351. `bundles/bloxd.io/main.js` (Changed code · before: `L24710` → after: `L24732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L24732) · [Before (L24710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L24710)

```diff
-             return null !== (II = "72s1ex") ? II : ""
+             return null !== (VV = "teh2lt") ? VV : ""
```

#### 1352. `bundles/bloxd.io/main.js` (Changed code · before: `L24720-L24721` → after: `L24742-L24743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24742-L24743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L24742-L24743) · [Before (L24720-L24721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L24720-L24721)

```diff
-             e: () => XI,
-             f: () => AI
+             c: () => iV,
+             g: () => kV
```

#### 1353. `bundles/bloxd.io/main.js` (Changed code · before: `L24725-L24727` → after: `L24747-L24748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24747-L24748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L24747-L24748) · [Before (L24725-L24727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L24725-L24727)

```diff
-             A: () => iI,
-             c: () => pI,
-             f: () => ZI,
+             d: () => wV,
+             g: () => EV,
```

#### 1354. `bundles/bloxd.io/main.js` (Changed code · before: `L24730-L24733` → after: `L24751-L24755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24751-L24755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L24751-L24755) · [Before (L24730-L24733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L24730-L24733)

```diff
-             o: () => NI,
-             q: () => nI,
-             u: () => DI,
-             x: () => OI
+             l: () => JV,
+             m: () => mV,
+             p: () => DV,
+             t: () => CV,
+             v: () => ZV
```

#### 1355. `bundles/bloxd.io/main.js` (Changed code · before: `L24735` → after: `L24757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L24757) · [Before (L24735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L24735)

```diff
-           var AI = eI(1297),
+           var kV = FV(1406),
```

#### 1356. `bundles/bloxd.io/main.js` (Changed code · before: `L24737-L24750` → after: `L24759-L24772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24759-L24772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L24759-L24772) · [Before (L24737-L24750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L24737-L24750)

```diff
-             aI = eI(1253),
-             KI = eI(1261),
-             SI = eI(1264),
-             fI = eI(1270),
-             GI = eI(1274),
-             uI = eI(1276),
-             yI = eI(1295),
-             TI = eI(813),
-             HI = eI(151),
-             vI = eI(725),
-             cI = eI(435),
-             JI = eI(733),
-             BI = eI(1219),
-             hI = eI(1241);
+             lV = FV(1336),
+             fV = FV(1344),
+             KV = FV(1351),
+             yV = FV(1365),
+             IV = FV(1370),
+             dV = FV(1378),
+             XV = FV(1399),
+             MV = FV(862),
+             LV = FV(153),
+             jV = FV(472),
+             RV = FV(481),
+             eV = FV(167),
+             gV = FV(1288),
+             YV = FV(1315);
```

#### 1357. `bundles/bloxd.io/main.js` (Changed code · before: `L24775` → after: `L24797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L24797) · [Before (L24775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L24775)

```diff
-             (0, HI.h)() || (0, TI.isDiscordClient)() && ((0, HI.c)() ? (console.log("Discord: in discord preprod, loading preprod"), II = "preprod") : (console.log("Discord: in discord prod, loading bloxd.io"), II = "bloxd.io"));
+             (0, LV.n)() || (0, MV.isDiscordClient)() && ((0, LV.i)() ? (console.log("Discord: in discord preprod, loading preprod"), VV = "preprod") : (console.log("Discord: in discord prod, loading bloxd.io"), VV = "bloxd.io"));
```

#### 1358. `bundles/bloxd.io/main.js` (Changed code · before: `L24778-L24781` → after: `L24800-L24803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24800-L24803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L24800-L24803) · [Before (L24778-L24781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L24778-L24781)

```diff
-               coolmathgames: KI.b,
-               preprod: SI.c,
-               staging: fI.d,
-               "bloxd.io": GI.b
+               coolmathgames: fV.e,
+               preprod: KV.e,
+               staging: yV.e,
+               "bloxd.io": IV.d
```

#### 1359. `bundles/bloxd.io/main.js` (Changed code · before: `L24787` → after: `L24809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L24809) · [Before (L24787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L24787)

```diff
-               } if (console.log(`Aggregator is ${II}`), "bloxd.io" === II && hI.k) return FI = !0,
+               } if (console.log(`Aggregator is ${VV}`), "bloxd.io" === VV && YV.k) return aV = !0,
```

#### 1360. `bundles/bloxd.io/main.js` (Changed code · before: `L24794` → after: `L24816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L24816) · [Before (L24794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L24794)

```diff
-                   aI = II => !AI.has(II) && !(0, vI.G)(XI.d[II]) && (AI.add(II), !0),
+                   lV = VV => !kV.has(VV) && !(0, jV.E)(iV.d[VV]) && (kV.add(VV), !0),
```

#### 1361. `bundles/bloxd.io/main.js` (Changed code · before: `L24812-L24813` → after: `L24834-L24835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24834-L24835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L24834-L24835) · [Before (L24812-L24813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L24812-L24813)

```diff
-               }(GI.b);
-             if ("bloxd.io" === II && BI.c) {
+               }(IV.d);
+             if ("bloxd.io" === VV && gV.e) {
```

#### 1362. `bundles/bloxd.io/main.js` (Changed code · before: `L24822` → after: `L24844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L24844) · [Before (L24822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L24822)

```diff
-                   return 0 !== LI ? XI : 0 === eI ? [...XI, zI] : [...XI, ...null !== (AI = dI[eI]) && void 0 !== AI ? AI : []]
+                   return 0 !== GV ? iV : 0 === FV ? [...iV, oV] : [...iV, ...null !== (kV = OV[FV]) && void 0 !== kV ? kV : []]
```

#### 1363. `bundles/bloxd.io/main.js` (Changed code · before: `L24831-L24832` → after: `L24853-L24854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24853-L24854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L24853-L24854) · [Before (L24831-L24832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L24831-L24832)

```diff
-               }(GI.b);
-               return eI = GI.b, WI = eI.homeRowSize + pI, II
+               }(IV.d);
+               return FV = IV.d, pV = FV.homeRowSize + wV, VV
```

#### 1364. `bundles/bloxd.io/main.js` (Changed code · before: `L24839` → after: `L24861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L24861) · [Before (L24839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L24839)

```diff
-             return FI ? mI : cI.qc
+             return aV ? AV : RV.tc
```

#### 1365. `bundles/bloxd.io/main.js` (Changed code · before: `L24862-L24863` → after: `L24884-L24885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24884-L24885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L24884-L24885) · [Before (L24862-L24863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L24862-L24863)

```diff
-             const LI = null !== (II = NI().availableGameNamesWithVariation.categoryGroup) && void 0 !== II ? II : [];
-             return (0, uI.i)(LI)
+             const GV = null !== (VV = JV().availableGameNamesWithVariation.categoryGroup) && void 0 !== VV ? VV : [];
+             return (0, dV.g)(GV)
```

#### 1366. `bundles/bloxd.io/main.js` (Changed code · before: `L24875` → after: `L24897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L24897) · [Before (L24875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L24875)

```diff
-             return AI.d.filter((LI => II.includes(LI)))
+             return kV.f.filter((GV => VV.includes(GV)))
```

#### 1367. `bundles/bloxd.io/main.js` (Changed code · before: `L24881-L24882` → after: `L24903-L24904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24903-L24904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L24903-L24904) · [Before (L24881-L24882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L24881-L24882)

```diff
-             const aI = new Set((0, cI.Kc)(eI)),
-               KI = [...(0, yI.d)(NI()), ...(0, AI.h)(QI())];
+             const lV = new Set((0, RV.Rc)(FV)),
+               fV = [...(0, XV.d)(JV()), ...(0, kV.l)(rV())];
```

#### 1368. `bundles/bloxd.io/main.js` (Changed code · before: `L24884` → after: `L24906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L24906) · [Before (L24884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L24884)

```diff
-               if ((0, JI.l)(II)) return !1;
+               if ((0, eV.j)(VV)) return !1;
```

#### 1369. `bundles/bloxd.io/main.js` (Changed code · before: `L24886` → after: `L24908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L24908) · [Before (L24886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L24886)

```diff
-               return !(0, vI.G)(AI) && (LI(AI.title).toLowerCase().includes(eI) || LI(AI.description).toLowerCase().includes(eI) || aI.has(AI.type))
+               return !(0, jV.E)(kV) && (GV(kV.title).toLowerCase().includes(FV) || GV(kV.description).toLowerCase().includes(FV) || lV.has(kV.type))
```

#### 1370. `bundles/bloxd.io/main.js` (Changed code · before: `L24889` → after: `L24911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L24911) · [Before (L24889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L24889)

```diff
-         }, , , , , , , , (II, LI, eI) => {
+         }, , , , , , , (VV, GV, FV) => {
```

#### 1371. `bundles/bloxd.io/main.js` (Changed code · before: `L24891` → after: `L24913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L24913) · [Before (L24891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L24891)

```diff
-             c: () => HI,
+             e: () => LV,
```

#### 1372. `bundles/bloxd.io/main.js` (Changed code · before: `L24894` → after: `L24916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L24916) · [Before (L24894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L24894)

```diff
-             h: () => JI
+             k: () => eV
```

#### 1373. `bundles/bloxd.io/main.js` (Changed code · before: `L24896-L24899` → after: `L24918-L24921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24918-L24921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L24918-L24921) · [Before (L24896-L24899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L24896-L24899)

```diff
-           var AI = eI(1226),
-             XI = eI(791),
-             aI = eI(813),
-             KI = eI(42);
+           var kV = FV(1297),
+             iV = FV(838),
+             lV = FV(862),
+             fV = FV(36);
```

#### 1374. `bundles/bloxd.io/main.js` (Changed code · before: `L24912` → after: `L24934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L24934) · [Before (L24912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L24912)

```diff
-             uI = (0, AI.c)("cg_first_screen_v1", (() => (0, AI.e)("cg_first_screen_v1"))),
+             dV = (0, kV.b)("cg_first_screen_v1", (() => (0, kV.d)("cg_first_screen_v1"))),
```

#### 1375. `bundles/bloxd.io/main.js` (Changed code · before: `L24914` → after: `L24936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L24936) · [Before (L24914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L24914)

```diff
-             TI = uI.inCohort ? XI.b.cg_first_screen_v1 : null,
+             MV = dV.inCohort ? iV.e.cg_first_screen_v1 : null,
```

#### 1376. `bundles/bloxd.io/main.js` (Changed code · before: `L24918` → after: `L24940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L24940) · [Before (L24918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L24918)

```diff
-             return null !== TI && TI in fI ? TI : null
+             return null !== MV && MV in yV ? MV : null
```

#### 1377. `bundles/bloxd.io/main.js` (Changed code · before: `L24922-L24923` → after: `L24944-L24945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24944-L24945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L24944-L24945) · [Before (L24922-L24923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L24922-L24923)

```diff
-             const II = KI.g.getItem(SI);
-             return "number" === typeof II && Number.isFinite(II) ? II : 0
+             const VV = fV.j.getItem(KV);
+             return "number" === typeof VV && Number.isFinite(VV) ? VV : 0
```

#### 1378. `bundles/bloxd.io/main.js` (Changed code · before: `L24927` → after: `L24949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L24949) · [Before (L24927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L24927)

```diff
-             null !== vI() && KI.g.setItem(SI, cI() + 1)
+             null !== jV() && fV.j.setItem(KV, RV() + 1)
```

#### 1379. `bundles/bloxd.io/main.js` (Changed code · before: `L24934` → after: `L24956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L24956) · [Before (L24934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L24934)

```diff
-         }, , , , , , , (II, LI, eI) => {
+         }, , , , , , , , , (VV, GV, FV) => {
```

#### 1380. `bundles/bloxd.io/main.js` (Changed code · before: `L24936-L24937` → after: `L24958-L24959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24958-L24959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L24958-L24959) · [Before (L24936-L24937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L24936-L24937)

```diff
-             c: () => TI,
-             e: () => HI
+             b: () => MV,
+             d: () => LV
```

#### 1381. `bundles/bloxd.io/main.js` (Changed code · before: `L24939-L24944` → after: `L24961-L24966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24961-L24966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L24961-L24966) · [Before (L24939-L24944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L24939-L24944)

```diff
-           var AI = eI(1228),
-             XI = eI(791),
-             aI = eI(813),
-             KI = eI(131),
-             SI = eI(1234),
-             fI = eI(42);
+           var kV = FV(1305),
+             iV = FV(838),
+             lV = FV(862),
+             fV = FV(130),
+             KV = FV(1311),
+             yV = FV(36);
```

#### 1382. `bundles/bloxd.io/main.js` (Changed code · before: `L24953` → after: `L24975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L24975) · [Before (L24953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L24953)

```diff
-             if ("undefined" === typeof window || !(0, XI.j)(II)) return {
+             if ("undefined" === typeof window || !(0, iV.k)(VV)) return {
```

#### 1383. `bundles/bloxd.io/main.js` (Changed code · before: `L24957` → after: `L24979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L24979) · [Before (L24957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L24957)

```diff
-             const eI = fI.g.getItem(GI[II]);
+             const FV = yV.j.getItem(IV[VV]);
```

#### 1384. `bundles/bloxd.io/main.js` (Changed code · before: `L24963` → after: `L24985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L24985) · [Before (L24963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L24963)

```diff
-               aI = fI.g.setItem(GI[II], AI ? "in" : "out"),
+               lV = yV.j.setItem(IV[VV], kV ? "in" : "out"),
```

#### 1385. `bundles/bloxd.io/main.js` (Changed code · before: `L24973-L24975` → after: `L24995-L24997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24995-L24997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L24995-L24997) · [Before (L24973-L24975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L24973-L24975)

```diff
-             if ("crazygames" !== aI.siteUsed || "true" !== KI.currentUrl.getSearchParam("isFirstSession") || !SI.j || (0, AI.k)()) return !1;
-             if ((0, aI.is99NightsCrazyGamesBundle)()) return "cg_first_screen_v1" === II && "in" !== fI.g.getItem(GI.classic_home_v1);
-             const eI = null !== (LI = yI) && void 0 !== LI ? LI : fI.g.getItem(uI);
+             if ("crazygames" !== lV.siteUsed || "true" !== fV.currentUrl.getSearchParam("isFirstSession") || !KV.k || (0, kV.i)()) return !1;
+             if ((0, lV.is99NightsCrazyGamesBundle)()) return "cg_first_screen_v1" === VV && "in" !== yV.j.getItem(IV.classic_home_v1);
+             const FV = null !== (GV = XV) && void 0 !== GV ? GV : yV.j.getItem(dV);
```

#### 1386. `bundles/bloxd.io/main.js` (Changed code · before: `L24980` → after: `L25002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L25002) · [Before (L24980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L24980)

```diff
-               const LI = fI.g.getItem(GI[II]);
+               const GV = yV.j.getItem(IV[VV]);
```

#### 1387. `bundles/bloxd.io/main.js` (Changed code · before: `L24982` → after: `L25004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L25004) · [Before (L24982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L24982)

```diff
-             }(HI) && (!(0, XI.j)(HI) || (yI = Math.random() < .5 ? II : HI, fI.g.setItem(uI, yI), yI === II))
+             }(LV) && (!(0, iV.k)(LV) || (XV = Math.random() < .5 ? VV : LV, yV.j.setItem(dV, XV), XV === VV))
```

#### 1388. `bundles/bloxd.io/main.js` (Changed code · before: `L24984` → after: `L25006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L25006) · [Before (L24984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L24984)

```diff
-         }, , (II, LI, eI) => {
+         }, , , , , , , , (VV, GV, FV) => {
```

#### 1389. `bundles/bloxd.io/main.js` (Changed code · before: `L24986-L24989` → after: `L25008-L25011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25008-L25011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L25008-L25011) · [Before (L24986-L24989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L24986-L24989)

```diff
-             d: () => TI,
-             h: () => yI,
-             k: () => SI,
-             m: () => uI
+             e: () => MV,
+             f: () => XV,
+             i: () => KV,
+             j: () => dV
```

#### 1390. `bundles/bloxd.io/main.js` (Changed code · before: `L24991-L24994` → after: `L25013-L25016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25013-L25016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L25013-L25016) · [Before (L24991-L24994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L24991-L24994)

```diff
-           var AI = eI(29),
-             XI = eI(813),
-             aI = eI(131),
-             KI = eI(1234);
+           var kV = FV(27),
+             iV = FV(862),
+             lV = FV(130),
+             fV = FV(1311);
```

#### 1391. `bundles/bloxd.io/main.js` (Changed code · before: `L24997` → after: `L25019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L25019) · [Before (L24997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L24997)

```diff
-             return (0, KI.o)() || aI.currentUrl.hasSearchParam("g") || (0, XI.is99NightsCrazyGamesBundle)()
+             return (0, fV.p)() || lV.currentUrl.hasSearchParam("g") || (0, iV.is99NightsCrazyGamesBundle)()
```

#### 1392. `bundles/bloxd.io/main.js` (Changed code · before: `L25007` → after: `L25029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L25029) · [Before (L25007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L25007)

```diff
-             let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : KI.o;
+             let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : fV.p;
```

#### 1393. `bundles/bloxd.io/main.js` (Changed code · before: `L25012` → after: `L25034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L25034) · [Before (L25012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L25012)

```diff
-             let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : KI.o;
+             let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : fV.p;
```

#### 1394. `bundles/bloxd.io/main.js` (Changed code · before: `L25032` → after: `L25054-L25055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25054-L25055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L25054-L25055) · [Before (L25032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L25032)

```diff
-             c: () => XI,
+             d: () => iV,
+             f: () => kV,
```

#### 1395. `bundles/bloxd.io/main.js` (Changed code · before: `L25037-L25038` → after: `L25058-L25060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25058-L25060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L25058-L25060) · [Before (L25037-L25038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L25037-L25038)

```diff
-             o: () => SI,
-             p: () => KI
+             l: () => yV,
+             p: () => KV,
+             t: () => fV
```

#### 1396. `bundles/bloxd.io/main.js` (Changed code · before: `L25055` → after: `L25077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L25077) · [Before (L25055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L25055)

```diff
-         }, , , , , , , (II, LI, eI) => {
+         }, , , , (VV, GV, FV) => {
```

#### 1397. `bundles/bloxd.io/main.js` (Changed code · before: `L25057-L25058` → after: `L25079-L25080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25079-L25080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L25079-L25080) · [Before (L25057-L25058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L25057-L25058)

```diff
-             e: () => yI,
-             f: () => fI,
+             d: () => XV,
+             g: () => yV,
```

#### 1398. `bundles/bloxd.io/main.js` (Changed code · before: `L25062-L25066` → after: `L25084-L25088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25084-L25088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L25084-L25088) · [Before (L25062-L25066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L25062-L25066)

```diff
-           var AI = eI(791),
-             XI = eI(1226),
-             aI = eI(813),
-             KI = eI(1248),
-             SI = eI(42);
+           var kV = FV(838),
+             iV = FV(1297),
+             lV = FV(862),
+             fV = FV(1322),
+             KV = FV(36);
```

#### 1399. `bundles/bloxd.io/main.js` (Changed code · before: `L25068-L25069` → after: `L25090-L25091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25090-L25091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L25090-L25091) · [Before (L25068-L25069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L25068-L25069)

```diff
-           const GI = (0, XI.c)("classic_home_v1", (function() {
-               return "crazygames" === aI.siteUsed ? (0, XI.e)("classic_home_v1") : KI.g
+           const IV = (0, iV.b)("classic_home_v1", (function() {
+               return "crazygames" === lV.siteUsed ? (0, iV.d)("classic_home_v1") : fV.e
```

#### 1400. `bundles/bloxd.io/main.js` (Changed code · before: `L25072-L25073` → after: `L25094-L25095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25094-L25095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L25094-L25095) · [Before (L25072-L25073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L25072-L25073)

```diff
-             yI = GI.inCohort ? AI.b.classic_home_v1 : null,
-             TI = "classic" === yI && !0 !== SI.g.getItem(fI) && !(0, aI.is99NightsCrazyGamesBundle)()
+             XV = IV.inCohort ? kV.e.classic_home_v1 : null,
+             MV = "classic" === XV && !0 !== KV.j.getItem(yV) && !(0, lV.is99NightsCrazyGamesBundle)()
```

#### 1401. `bundles/bloxd.io/main.js` (Changed code · before: `L25077` → after: `L25099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L25099) · [Before (L25077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L25077)

```diff
-             g: () => TI
+             e: () => MV
```

#### 1402. `bundles/bloxd.io/main.js` (Changed code · before: `L25079-L25084` → after: `L25101-L25106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25101-L25106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L25101-L25106) · [Before (L25079-L25084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L25079-L25084)

```diff
-           var AI = eI(1251),
-             XI = eI(1228),
-             aI = eI(121),
-             KI = eI(1234),
-             SI = eI(42),
-             fI = eI(1088);
+           var kV = FV(1329),
+             iV = FV(1305),
+             lV = FV(116),
+             fV = FV(1311),
+             KV = FV(36),
+             yV = FV(1156);
```

#### 1403. `bundles/bloxd.io/main.js` (Changed code · before: `L25088` → after: `L25110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L25110) · [Before (L25088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L25088)

```diff
-             return aI.featureFlags.tellsNewPlayers && KI.j && !(0, XI.k)() && !AI.b
+             return lV.featureFlags.tellsNewPlayers && fV.k && !(0, iV.i)() && !kV.b
```

#### 1404. `bundles/bloxd.io/main.js` (Changed code · before: `L25092` → after: `L25114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L25114) · [Before (L25092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L25092)

```diff
-             const II = SI.g.getItem(GI);
+             const VV = KV.j.getItem(IV);
```

#### 1405. `bundles/bloxd.io/main.js` (Changed code · before: `L25099` → after: `L25121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L25121) · [Before (L25099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L25099)

```diff
-               return SI.g.setItem(GI, II ? "in" : "out"), II
+               return KV.j.setItem(IV, VV ? "in" : "out"), VV
```

#### 1406. `bundles/bloxd.io/main.js` (Changed code · before: `L25101` → after: `L25123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L25123) · [Before (L25101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L25101)

```diff
-         }, , , (II, LI, eI) => {
+         }, , , , , , , (VV, GV, FV) => {
```

#### 1407. `bundles/bloxd.io/main.js` (Changed code · before: `L25104` → after: `L25126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L25126) · [Before (L25104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L25104)

```diff
-             f: () => XI
+             c: () => iV
```

#### 1408. `bundles/bloxd.io/main.js` (Changed code · before: `L25110` → after: `L25132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L25132) · [Before (L25110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L25110)

```diff
-             const LI = null !== (II = window.bloxdRecoveryLink) && void 0 !== II ? II : null;
+             const GV = null !== (VV = window.bloxdRecoveryLink) && void 0 !== VV ? VV : null;
```

#### 1409. `bundles/bloxd.io/main.js` (Changed code · before: `L25113` → after: `L25135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L25135) · [Before (L25113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L25113)

```diff
-         }, , (II, LI, eI) => {
+         }, , , , , , , (VV, GV, FV) => {
```

#### 1410. `bundles/bloxd.io/main.js` (Changed code · before: `L25136` → after: `L25158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L25158) · [Before (L25136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L25136)

```diff
-             b: () => AI
+             e: () => kV
```

#### 1411. `bundles/bloxd.io/main.js` (Changed code · before: `L25167` → after: `L25189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L25189) · [Before (L25167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L25167)

```diff
-         }, , , (II, LI, eI) => {
+         }, , , , , , , (VV, GV, FV) => {
```

#### 1412. `bundles/bloxd.io/main.js` (Changed code · before: `L25169` → after: `L25191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L25191) · [Before (L25169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L25169)

```diff
-             c: () => AI
+             e: () => kV
```

#### 1413. `bundles/bloxd.io/main.js` (Changed code · before: `L25176` → after: `L25198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L25198) · [Before (L25176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L25176)

```diff
-                   [...eI(1267).b]
+                   [...FV(1356).d]
```

#### 1414. `bundles/bloxd.io/main.js` (Changed code · before: `L25182` → after: `L25204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L25204) · [Before (L25182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L25182)

```diff
-         }, , , (II, LI, eI) => {
+         }, , , , , (VV, GV, FV) => {
```

#### 1415. `bundles/bloxd.io/main.js` (Changed code · before: `L25184-L25185` → after: `L25206-L25207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25206-L25207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L25206-L25207) · [Before (L25184-L25185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L25184-L25185)

```diff
-             b: () => AI,
-             c: () => aI
+             d: () => kV,
+             g: () => lV
```

#### 1416. `bundles/bloxd.io/main.js` (Changed code · before: `L25191` → after: `L25213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L25213) · [Before (L25191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L25191)

```diff
-         }, , , (II, LI, eI) => {
+         }, , , , , , , , , (VV, GV, FV) => {
```

#### 1417. `bundles/bloxd.io/main.js` (Changed code · before: `L25193` → after: `L25215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L25215) · [Before (L25193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L25193)

```diff
-             d: () => AI
+             e: () => kV
```

#### 1418. `bundles/bloxd.io/main.js` (Changed code · before: `L25200` → after: `L25222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L25222) · [Before (L25200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L25200)

```diff
-                   ["classic_survival", "classic_smp2", "snowballForts", "luckyBedwars", "oneBlock", "bedwars"],
+                   ["classic_survival", "classic_smp2", "classic_playerSchematic|5o9zUlMHRTPjGY1IoRdPI", "luckyBedwars", "oneBlock", "bedwars"],
```

#### 1419. `bundles/bloxd.io/main.js` (Changed code · before: `L25209` → after: `L25231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L25231) · [Before (L25209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L25209)

```diff
-         }, , , , (II, LI, eI) => {
+         }, , , , , (VV, GV, FV) => {
```

#### 1420. `bundles/bloxd.io/main.js` (Changed code · before: `L25211` → after: `L25233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L25233) · [Before (L25211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L25211)

```diff
-             b: () => AI
+             d: () => kV
```

#### 1421. `bundles/bloxd.io/main.js` (Changed code · before: `L25218` → after: `L25240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L25240) · [Before (L25218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L25218)

```diff
-                   ["classic_survival", "classic_smp2", "snowballForts", "luckyBedwars", "oneBlock", "bedwars"],
+                   ["classic_survival", "classic_smp2", "classic_playerSchematic|5o9zUlMHRTPjGY1IoRdPI", "luckyBedwars", "oneBlock", "bedwars"],
```

#### 1422. `bundles/bloxd.io/main.js` (Changed code · before: `L25228` → after: `L25250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L25250) · [Before (L25228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L25228)

```diff
-         }, , (II, LI, eI) => {
+         }, , , , , , , , (VV, GV, FV) => {
```

#### 1423. `bundles/bloxd.io/main.js` (Changed code · before: `L25230-L25232` → after: `L25252-L25254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25252-L25254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L25252-L25254) · [Before (L25230-L25232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L25230-L25232)

```diff
-             e: () => uI,
-             h: () => yI,
-             i: () => TI
+             c: () => dV,
+             d: () => XV,
+             g: () => MV
```

#### 1424. `bundles/bloxd.io/main.js` (Changed code · before: `L25234-L25238` → after: `L25256-L25260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25256-L25260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L25256-L25260) · [Before (L25234-L25238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L25234-L25238)

```diff
-           var AI = eI(733),
-             XI = eI(1267),
-             aI = eI(1285),
-             KI = eI(1293),
-             SI = eI(742),
+           var kV = FV(167),
+             iV = FV(1356),
+             lV = FV(1387),
+             fV = FV(1391),
+             KV = FV(491),
```

#### 1425. `bundles/bloxd.io/main.js` (Changed code · before: `L25240` → after: `L25262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L25262) · [Before (L25240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L25240)

```diff
-           const GI = new Set([...KI.f, SI.k]);
+           const IV = new Set([...fV.d, KV.m]);
```

#### 1426. `bundles/bloxd.io/main.js` (Changed code · before: `L25246` → after: `L25268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L25268) · [Before (L25246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L25246)

```diff
-               if (!GI.has(eI) || (0, AI.l)(KI) || XI.c.has(KI)) continue;
+               if (!IV.has(FV) || (0, kV.j)(fV) || iV.g.has(fV)) continue;
```

#### 1427. `bundles/bloxd.io/main.js` (Changed code · before: `L25260` → after: `L25282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L25282) · [Before (L25260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L25260)

```diff
-             return null !== (LI = uI.find((LI => LI === II))) && void 0 !== LI ? LI : null
+             return null !== (GV = dV.find((GV => GV === VV))) && void 0 !== GV ? GV : null
```

#### 1428. `bundles/bloxd.io/main.js` (Changed code · before: `L25273` → after: `L25295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L25295) · [Before (L25273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L25273)

```diff
-             e: () => fI,
+             c: () => yV,
```

#### 1429. `bundles/bloxd.io/main.js` (Changed code · before: `L25275` → after: `L25297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L25297) · [Before (L25275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L25275)

```diff
-             j: () => GI
+             g: () => IV
```

#### 1430. `bundles/bloxd.io/main.js` (Changed code · before: `L25277-L25279` → after: `L25299-L25301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25299-L25301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L25299-L25301) · [Before (L25277-L25279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L25277-L25279)

```diff
-           var AI = eI(733),
-             XI = eI(441),
-             aI = eI(742);
+           var kV = FV(167),
+             iV = FV(169),
+             lV = FV(491);
```

#### 1431. `bundles/bloxd.io/main.js` (Changed code · before: `L25283` → after: `L25305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L25305) · [Before (L25283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L25283)

```diff
-             return (0, AI.l)(II) ? fI((0, AI.y)(II)) : II !== aI.h || LI ? KI.includes(II) ? "classic_survivalFactory" : "classic" === (0, XI.Ib)(II) ? II : (0, XI.Ib)(II) : "classic_worlds"
+             return (0, kV.j)(VV) ? yV((0, kV.v)(VV)) : VV !== lV.i || GV ? fV.includes(VV) ? "classic_survivalFactory" : "classic" === (0, iV.Ab)(VV) ? VV : (0, iV.Ab)(VV) : "classic_worlds"
```

#### 1432. `bundles/bloxd.io/main.js` (Changed code · before: `L25287` → after: `L25309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L25309) · [Before (L25287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L25287)

```diff
-             return (0, AI.D)(II)
+             return (0, kV.C)(VV)
```

#### 1433. `bundles/bloxd.io/main.js` (Changed code · before: `L25291-L25292` → after: `L25313-L25314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25313-L25314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L25313-L25314) · [Before (L25291-L25292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L25291-L25292)

```diff
-             const LI = (0, AI.y)(II);
-             return LI && (0, XI.yc)(LI) ? LI : null
+             const GV = (0, kV.v)(VV);
+             return GV && (0, iV.mc)(GV) ? GV : null
```

#### 1434. `bundles/bloxd.io/main.js` (Changed code · before: `L25294` → after: `L25316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L25316) · [Before (L25294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L25294)

```diff
-         }, , , , , , , , (II, LI, eI) => {
+         }, , , , (VV, GV, FV) => {
```

#### 1435. `bundles/bloxd.io/main.js` (Changed code · before: `L25296-L25297` → after: `L25318-L25319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25318-L25319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L25318-L25319) · [Before (L25296-L25297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L25296-L25297)

```diff
-             e: () => XI,
-             f: () => AI
+             b: () => iV,
+             d: () => kV
```

#### 1436. `bundles/bloxd.io/main.js` (Changed code · before: `L25301` → after: `L25323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L25323) · [Before (L25301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L25301)

```diff
-         }, , (II, LI, eI) => {
+         }, , , , , , , , (VV, GV, FV) => {
```

#### 1437. `bundles/bloxd.io/main.js` (Changed code · before: `L25315` → after: `L25337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L25337) · [Before (L25315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L25315)

```diff
-         }, , (II, LI, eI) => {
+         }, , , , , , , (VV, GV, FV) => {
```

#### 1438. `bundles/bloxd.io/main.js` (Changed code · before: `L25318-L25320` → after: `L25340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L25340) · [Before (L25318-L25320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L25318-L25320)

```diff
-             d: () => XI,
-             e: () => yI,
-             h: () => TI,
+             f: () => iV,
```

#### 1439. `bundles/bloxd.io/main.js` (Changed code · before: `L25323` → after: `L25343-L25345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25343-L25345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L25343-L25345) · [Before (L25323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L25323)

```diff
-             n: () => aI
+             p: () => LV,
+             q: () => dV,
+             r: () => lV
```

#### 1440. `bundles/bloxd.io/main.js` (Changed code · before: `L25325` → after: `L25347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L25347) · [Before (L25325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L25325)

```diff
-           var AI = eI(1304);
+           var kV = FV(1410);
```

#### 1441. `bundles/bloxd.io/main.js` (Changed code · before: `L25403` → after: `L25425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L25425) · [Before (L25403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L25403)

```diff
-             return void 0 !== eI && (0, AI.i)(AI.f[eI], LI) ? eI : null
+             return void 0 !== FV && (0, kV.g)(kV.f[FV], GV) ? FV : null
```

#### 1442. `bundles/bloxd.io/main.js` (Changed code · before: `L25410` → after: `L25432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L25432) · [Before (L25410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L25410)

```diff
-             return XI > 0 ? XI : null
+             return iV > 0 ? iV : null
```

#### 1443. `bundles/bloxd.io/main.js` (Changed code · before: `L25420` → after: `L25442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L25442) · [Before (L25420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L25420)

```diff
-         }, , , , , , , (II, LI, eI) => {
+         }, , , , (VV, GV, FV) => {
```

#### 1444. `bundles/bloxd.io/main.js` (Changed code · before: `L25424` → after: `L25446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L25446) · [Before (L25424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L25424)

```diff
-             i: () => KI
+             g: () => fV
```

#### 1445. `bundles/bloxd.io/main.js` (Changed code · before: `L25511` → after: `L25533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L25533) · [Before (L25511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L25511)

```diff
-         }, , , , , (II, LI) => {
+         }, , , , (VV, GV) => {
```

#### 1446. `bundles/bloxd.io/main.js` (Changed code · before: `L25539` → after: `L25561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L25561) · [Before (L25539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L25539)

```diff
-         }, , , , , , (II, LI, eI) => {
+         }, , , , , , , , (VV, GV, FV) => {
```

#### 1447. `bundles/bloxd.io/main.js` (Changed code · before: `L25541` → after: `L25563-L25564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25563-L25564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L25563-L25564) · [Before (L25541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L25541)

```diff
-             e: () => uI,
+             d: () => dV,
+             f: () => IV,
```

#### 1448. `bundles/bloxd.io/main.js` (Changed code · before: `L25544-L25546` → after: `L25567-L25568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25567-L25568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L25567-L25568) · [Before (L25544-L25546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L25544-L25546)

```diff
-             l: () => yI,
-             n: () => vI,
-             o: () => HI
+             m: () => jV,
+             q: () => LV
```

#### 1449. `bundles/bloxd.io/main.js` (Changed code · before: `L25548-L25553` → after: `L25570-L25575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25570-L25575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L25570-L25575) · [Before (L25548-L25553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L25548-L25553)

```diff
-           var AI = eI(435),
-             XI = eI(26),
-             aI = eI(1320),
-             KI = eI(29),
-             SI = eI(1326),
-             fI = eI(1332);
+           var kV = FV(481),
+             iV = FV(21),
+             lV = FV(1425),
+             fV = FV(27),
+             KV = FV(1428),
+             yV = FV(1434);
```

#### 1450. `bundles/bloxd.io/main.js` (Changed code · before: `L25562` → after: `L25584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L25584) · [Before (L25562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L25562)

```diff
-               return (0, SI.D)(this.stack())
+               return (0, KV.Q)(this.stack())
```

#### 1451. `bundles/bloxd.io/main.js` (Changed code · before: `L25571` → after: `L25593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L25593) · [Before (L25571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L25571)

```diff
-               })) || this.write(fI.t(this.stack(), II), LI)
+               })) || this.write(yV.s(this.stack(), VV), GV)
```

#### 1452. `bundles/bloxd.io/main.js` (Changed code · before: `L25580` → after: `L25602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L25602) · [Before (L25580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L25580)

```diff
-               this.openPageOver(AI.r.SETTINGS, {
+               this.openPageOver(kV.j.SETTINGS, {
```

#### 1453. `bundles/bloxd.io/main.js` (Changed code · before: `L25585` → after: `L25607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L25607) · [Before (L25585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L25585)

```diff
-               this.write(fI.m(this.stack()))
+               this.write(yV.o(this.stack()))
```

#### 1454. `bundles/bloxd.io/main.js` (Changed code · before: `L25593-L25594` → after: `L25615-L25616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25615-L25616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L25615-L25616) · [Before (L25593-L25594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L25593-L25594)

```diff
-               const eI = fI.B(this.stack(), II, LI);
-               null === this.dialogGate || (0, SI.t)(eI) === II && !this.dialogGate(II) || this.write(eI)
+               const FV = yV.E(this.stack(), VV, GV);
+               null === this.dialogGate || (0, KV.x)(FV) === VV && !this.dialogGate(VV) || this.write(FV)
```

#### 1455. `bundles/bloxd.io/main.js` (Changed code · before: `L25603` → after: `L25625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L25625) · [Before (L25603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L25603)

```diff
-               return (0, SI.C)(this.stack())
+               return (0, KV.N)(this.stack())
```

#### 1456. `bundles/bloxd.io/main.js` (Changed code · before: `L25613` → after: `L25635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L25635) · [Before (L25613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L25613)

```diff
-                 (0, SI.i)(this.stack(), II) && (0, SI.u)(this.stack()) !== II;) {
+                 (0, KV.l)(this.stack(), VV) && (0, KV.B)(this.stack()) !== VV;) {
```

#### 1457. `bundles/bloxd.io/main.js` (Changed code · before: `L25617` → after: `L25639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L25639) · [Before (L25617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L25617)

```diff
-               return (0, SI.u)(this.stack()) === II
+               return (0, KV.B)(this.stack()) === VV
```

#### 1458. `bundles/bloxd.io/main.js` (Changed code · before: `L25624` → after: `L25646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L25646) · [Before (L25624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L25624)

```diff
-               this.write(fI.E(this.stack(), II))
+               this.write(yV.G(this.stack(), VV))
```

#### 1459. `bundles/bloxd.io/main.js` (Changed code · before: `L25627` → after: `L25649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L25649) · [Before (L25627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L25627)

```diff
-               this.inGame() || this.write(fI.v(this.stack()))
+               this.inGame() || this.write(yV.w(this.stack()))
```

#### 1460. `bundles/bloxd.io/main.js` (Changed code · before: `L25664` → after: `L25686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L25686) · [Before (L25664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L25664)

```diff
-               this.write(fI.A(this.stack()))
+               this.write(yV.B(this.stack()))
```

#### 1461. `bundles/bloxd.io/main.js` (Changed code · before: `L25668` → after: `L25690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L25690) · [Before (L25668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L25668)

```diff
-               return (0, SI.i)(eI, II) && (0, SI.u)(fI.d(eI)) !== II && this.askHolds(LI)
+               return (0, KV.l)(FV, VV) && (0, KV.B)(yV.d(FV)) !== VV && this.askHolds(GV)
```

#### 1462. `bundles/bloxd.io/main.js` (Changed code · before: `L25697` → after: `L25719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L25719) · [Before (L25697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L25697)

```diff
-             return (0, XI.n)(["menuStack"]).menuStack
+             return (0, iV.l)(["menuStack"]).menuStack
```

#### 1463. `bundles/bloxd.io/main.js` (Changed code · before: `L25701` → after: `L25723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L25723) · [Before (L25701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L25701)

```diff
-             return (0, SI.f)(yI())
+             return (0, KV.i)(XV())
```

#### 1464. `bundles/bloxd.io/main.js` (Changed code · before: `L25705` → after: `L25727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L25727) · [Before (L25705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L25705)

```diff
-             return (0, SI.C)(yI())
+             return (0, KV.N)(XV())
```

#### 1465. `bundles/bloxd.io/main.js` (Changed code · before: `L25709` → after: `L25731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L25731) · [Before (L25709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L25709)

```diff
-             return (0, SI.t)(yI())
+             return (0, KV.x)(XV())
```

#### 1466. `bundles/bloxd.io/main.js` (Changed code · before: `L25714` → after: `L25736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L25736) · [Before (L25714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L25714)

```diff
-         }, , , , , (II, LI, eI) => {
+         }, , , (VV, GV, FV) => {
```

#### 1467. `bundles/bloxd.io/main.js` (Changed code · before: `L25721` → after: `L25743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L25743) · [Before (L25721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L25721)

```diff
-         }, , , , , , (II, LI, eI) => {
+         }, , , (VV, GV, FV) => {
```

#### 1468. `bundles/bloxd.io/main.js` (Changed code · before: `L25724-L25727` → after: `L25746-L25751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25746-L25751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L25746-L25751) · [Before (L25724-L25727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L25724-L25727)

```diff
-             C: () => vI,
-             D: () => SI,
-             b: () => KI,
-             f: () => HI,
+             F: () => lV,
+             H: () => IV,
+             L: () => iV,
+             N: () => jV,
+             Q: () => KV,
+             e: () => fV,
```

#### 1469. `bundles/bloxd.io/main.js` (Changed code · before: `L25729-L25730` → after: `L25753-L25755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25753-L25755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L25753-L25755) · [Before (L25729-L25730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L25729-L25730)

```diff
-             k: () => TI,
-             m: () => yI,
+             l: () => dV,
+             n: () => MV,
+             o: () => XV,
```

#### 1470. `bundles/bloxd.io/main.js` (Changed code · before: `L25734-L25736` → after: `L25758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L25758) · [Before (L25734-L25736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L25734-L25736)

```diff
-             u: () => fI,
-             x: () => aI,
-             y: () => GI
+             x: () => gV
```

#### 1471. `bundles/bloxd.io/main.js` (Changed code · before: `L25738` → after: `L25760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L25760) · [Before (L25738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L25738)

```diff
-           var AI = eI(435);
+           var kV = FV(481);
```

#### 1472. `bundles/bloxd.io/main.js` (Changed code · before: `L25760` → after: `L25782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L25782) · [Before (L25760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L25760)

```diff
-             return null !== (LI = II.at(-1)) && void 0 !== LI ? LI : null
+             return null !== (GV = VV.at(-1)) && void 0 !== GV ? GV : null
```

#### 1473. `bundles/bloxd.io/main.js` (Changed code · before: `L25793` → after: `L25815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L25815) · [Before (L25793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L25793)

```diff
-             return "dialog" === (null === LI || void 0 === LI ? void 0 : LI.kind) ? LI : null
+             return "dialog" === (null === GV || void 0 === GV ? void 0 : GV.kind) ? GV : null
```

#### 1474. `bundles/bloxd.io/main.js` (Changed code · before: `L25802` → after: `L25824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L25824) · [Before (L25802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L25802)

```diff
-                 return "number" === typeof II.page ? null !== (LI = AI.r[II.page]) && void 0 !== LI ? LI : String(II.page) : II.page;
+                 return "number" === typeof VV.page ? null !== (GV = kV.j[VV.page]) && void 0 !== GV ? GV : String(VV.page) : VV.page;
```

#### 1475. `bundles/bloxd.io/main.js` (Changed code · before: `L25814` → after: `L25836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L25836) · [Before (L25814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L25814)

```diff
-             return null !== (LI = null === (eI = vI(II)) || void 0 === eI ? void 0 : eI.menu) && void 0 !== LI ? LI : null
+             return null !== (GV = null === (FV = jV(VV)) || void 0 === FV ? void 0 : FV.menu) && void 0 !== GV ? GV : null
```

#### 1476. `bundles/bloxd.io/main.js` (Changed code · before: `L25824` → after: `L25846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L25846) · [Before (L25824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L25824)

```diff
-             m: () => GI,
+             o: () => IV,
```

#### 1477. `bundles/bloxd.io/main.js` (Changed code · before: `L25826-L25828` → after: `L25848-L25850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25848-L25850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L25848-L25850) · [Before (L25826-L25828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L25826-L25828)

```diff
-             t: () => KI,
-             v: () => vI,
-             z: () => JI
+             s: () => fV,
+             w: () => jV,
+             y: () => eV
```

#### 1478. `bundles/bloxd.io/main.js` (Changed code · before: `L25830-L25831` → after: `L25852-L25853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25852-L25853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L25852-L25853) · [Before (L25830-L25831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L25830-L25831)

```diff
-           var AI = eI(435),
-             XI = eI(1326);
+           var kV = FV(481),
+             iV = FV(1428);
```

#### 1479. `bundles/bloxd.io/main.js` (Changed code · before: `L25845` → after: `L25867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L25867) · [Before (L25845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L25845)

```diff
-             return "page" !== (null === (AI = (0, XI.D)(KI)) || void 0 === AI ? void 0 : AI.kind) ? [...KI, (0, XI.x)(LI)] : (0, XI.u)(KI) === LI ? KI.length === II.length ? II : KI : eI ? [...TI(KI, LI), (0, XI.x)(LI)] : null !== (aI = function(II, LI, eI) {
+             return "page" !== (null === (kV = (0, iV.Q)(fV)) || void 0 === kV ? void 0 : kV.kind) ? [...fV, (0, iV.F)(GV)] : (0, iV.B)(fV) === GV ? fV.length === VV.length ? VV : fV : FV ? [...MV(fV, GV), (0, iV.F)(GV)] : null !== (lV = function(VV, GV, FV) {
```

#### 1480. `bundles/bloxd.io/main.js` (Changed code · before: `L25849-L25850` → after: `L25871-L25872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25871-L25872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L25871-L25872) · [Before (L25849-L25850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L25849-L25850)

```diff
-               return XI.length === II.length ? II : XI
-             }(II, KI, LI)) && void 0 !== aI ? aI : [...KI.slice(0, -1), (0, XI.x)(LI)]
+               return iV.length === VV.length ? VV : iV
+             }(VV, fV, GV)) && void 0 !== lV ? lV : [...fV.slice(0, -1), (0, iV.F)(GV)]
```

#### 1481. `bundles/bloxd.io/main.js` (Changed code · before: `L25854` → after: `L25876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L25876) · [Before (L25854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L25854)

```diff
-             return II.length > 0 ? II : [XI.B]
+             return VV.length > 0 ? VV : [iV.L]
```

#### 1482. `bundles/bloxd.io/main.js` (Changed code · before: `L25858-L25859` → after: `L25880-L25881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25880-L25881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L25880-L25881) · [Before (L25858-L25859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L25858-L25859)

```diff
-             const AI = (0, XI.C)(II);
-             return null !== AI && AI.menu === LI && AI.opt === eI ? II : aI.has(LI) ? [...HI(II), (0, XI.b)(LI, eI)] : [(0, XI.b)(LI, eI)]
+             const kV = (0, iV.N)(VV);
+             return null !== kV && kV.menu === GV && kV.opt === FV ? VV : lV.has(GV) ? [...LV(VV), (0, iV.e)(GV, FV)] : [(0, iV.e)(GV, FV)]
```

#### 1483. `bundles/bloxd.io/main.js` (Changed code · before: `L25863` → after: `L25885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L25885) · [Before (L25863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L25863)

```diff
-             return (0, XI.t)(II) === LI ? cI(II) : uI(II, LI, eI)
+             return (0, iV.x)(VV) === GV ? RV(VV) : dV(VV, GV, FV)
```

#### 1484. `bundles/bloxd.io/main.js` (Changed code · before: `L25868` → after: `L25890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L25890) · [Before (L25868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L25868)

```diff
-             return -1 === eI ? II : [...II.slice(0, eI), ...II.slice(eI + 1)]
+             return -1 === FV ? VV : [...VV.slice(0, FV), ...VV.slice(FV + 1)]
```

#### 1485. `bundles/bloxd.io/main.js` (Changed code · before: `L25872` → after: `L25894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L25894) · [Before (L25872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L25872)

```diff
-             return null === (0, XI.C)(II) ? II : cI(II)
+             return null === (0, iV.N)(VV) ? VV : RV(VV)
```

#### 1486. `bundles/bloxd.io/main.js` (Changed code · before: `L25876-L25877` → after: `L25898-L25899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25898-L25899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L25898-L25899) · [Before (L25876-L25877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L25876-L25877)

```diff
-             const LI = II.filter((II => "page" === II.kind && II.page !== AI.r.WORLD_CODE));
-             return LI.length === II.length ? II : LI
+             const GV = VV.filter((VV => "page" === VV.kind && VV.page !== kV.j.WORLD_CODE));
+             return GV.length === VV.length ? VV : GV
```

#### 1487. `bundles/bloxd.io/main.js` (Changed code · before: `L25881` → after: `L25903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L25903) · [Before (L25881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L25881)

```diff
-             return 0 === II.length ? II : II.slice(0, -1)
+             return 0 === VV.length ? VV : VV.slice(0, -1)
```

#### 1488. `bundles/bloxd.io/main.js` (Changed code · before: `L25885` → after: `L25907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L25907) · [Before (L25885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L25885)

```diff
-             return 0 === II.length || (0, XI.m)(II)
+             return 0 === VV.length || (0, iV.o)(VV)
```

#### 1489. `bundles/bloxd.io/main.js` (Changed code · before: `L25891` → after: `L25913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L25913) · [Before (L25891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L25891)

```diff
-         }, , (II, LI, eI) => {
+         }, , , , , (VV, GV, FV) => {
```

#### 1490. `bundles/bloxd.io/main.js` (Changed code · before: `L25893` → after: `L25915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L25915) · [Before (L25893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L25893)

```diff
-             b: () => KI
+             e: () => fV
```

#### 1491. `bundles/bloxd.io/main.js` (Changed code · before: `L25895` → after: `L25917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L25917) · [Before (L25895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L25895)

```diff
-           var AI = eI(1309),
+           var kV = FV(1414),
```

#### 1492. `bundles/bloxd.io/main.js` (Changed code · before: `L25897` → after: `L25919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L25919) · [Before (L25897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L25897)

```diff
-             aI = eI(1336);
+             lV = FV(1444);
```

#### 1493. `bundles/bloxd.io/main.js` (Changed code · before: `L25909-L25912` → after: `L25933-L25934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25933-L25934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L25933-L25934) · [Before (L25909-L25912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L25909-L25912)

```diff
-           II.exports = eI(1340)
-         }, , , , (II, LI, eI) => {
-           eI(89);
-           var AI = eI(73),
+           FV(86);
+           var kV = FV(76),
```

#### 1494. `bundles/bloxd.io/main.js` (Changed code · before: `L25944` → after: `L25966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L25966) · [Before (L25944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L25944)

```diff
-         }, , , , , , , , , (II, LI, eI) => {
+         }, , (VV, GV, FV) => {
```

#### 1495. `bundles/bloxd.io/main.js` (Changed code · before: `L25946` → after: `L25968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L25968) · [Before (L25946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L25946)

```diff
-             b: () => XI
+             e: () => iV
```

#### 1496. `bundles/bloxd.io/main.js` (Changed code · before: `L25948` → after: `L25970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L25970) · [Before (L25948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L25948)

```diff
-           var AI = eI(121);
+           var kV = FV(116);
```

#### 1497. `bundles/bloxd.io/main.js` (Changed code · before: `L25957` → after: `L25979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L25979) · [Before (L25957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L25957)

```diff
-         }, , , (II, LI, eI) => {
+         }, , , , , , , (VV, GV, FV) => {
```

#### 1498. `bundles/bloxd.io/main.js` (Changed code · before: `L25959` → after: `L25981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L25981) · [Before (L25959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L25959)

```diff
-             e: () => bI
+             d: () => bV
```

#### 1499. `bundles/bloxd.io/main.js` (Changed code · before: `L25961-L25967` → after: `L25983-L25989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25983-L25989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L25983-L25989) · [Before (L25961-L25967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L25961-L25967)

```diff
-           var AI = eI(73),
-             XI = eI(1360),
-             aI = eI(1367),
-             KI = eI(2492),
-             SI = eI(1438),
-             fI = eI(121),
-             GI = eI(1309),
+           var kV = FV(76),
+             iV = FV(1463),
+             lV = FV(1472),
+             fV = FV(2605),
+             KV = FV(1565),
+             yV = FV(116),
+             IV = FV(1414),
```

#### 1500. `bundles/bloxd.io/main.js` (Changed code · before: `L25969-L26006` → after: `L25991-L26028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25991-L26028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L25991-L26028) · [Before (L25969-L26006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L25969-L26006)

```diff
-             yI = eI(2767),
-             TI = eI(1864),
-             HI = eI(1771),
-             vI = eI(813),
-             cI = eI(2789),
-             JI = eI(26),
-             BI = eI(1315),
-             hI = eI(435),
-             pI = eI(4288),
-             zI = eI(4345),
-             dI = eI(2102),
-             CI = eI(1745),
-             wI = eI(1736),
-             mI = eI(4032),
-             UI = eI(4358),
-             sI = eI(4367),
- ... (22 more removed lines; see GitHub link above)
+             XV = FV(2866),
+             MV = FV(1988),
+             LV = FV(1897),
+             jV = FV(862),
+             RV = FV(2894),
+             eV = FV(21),
+             gV = FV(1422),
+             YV = FV(481),
+             wV = FV(4459),
+             oV = FV(4509),
+             OV = FV(2223),
+             tV = FV(1878),
+             qV = FV(1863),
+             AV = FV(4181),
+             TV = FV(4528),
+             cV = FV(4535),
+ ... (22 more added lines; see GitHub link above)
```

#### 1501. `bundles/bloxd.io/main.js` (Changed code · before: `L26017` → after: `L26039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L26039) · [Before (L26017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L26017)

```diff
-             } = (0, SI.C)(), {
+             } = (0, KV.D)(), {
```

#### 1502. `bundles/bloxd.io/main.js` (Changed code · before: `L26020-L26022` → after: `L26042-L26044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26042-L26044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L26042-L26044) · [Before (L26020-L26022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L26020-L26022)

```diff
-             } = (0, aI.d)();
-             (0, JI.n)(["menuStack", "initSdkSelectorFinished", "appBilling"]);
-             const AL = (0, XI.u)(),
+             } = (0, lV.e)();
+             (0, eV.l)(["menuStack", "initSdkSelectorFinished", "appBilling"]);
+             const kG = (0, iV.y)(),
```

#### 1503. `bundles/bloxd.io/main.js` (Changed code · before: `L26026-L26029` → after: `L26048-L26051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26048-L26051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L26048-L26051) · [Before (L26026-L26029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L26026-L26029)

```diff
-               } = (0, dI.i)(),
-               KL = (0, dI.f)(XL).length,
-               SL = `${IL("socialBar:onlineFriendCount",{count:KL})}. ${IL("socialBar:friendRequestCount",{count:aL.length})}`,
-               fL = (0, iI.L)(),
+               } = (0, OV.j)(),
+               fG = (0, OV.g)(iG).length,
+               KG = `${VG("socialBar:onlineFriendCount",{count:fG})}. ${VG("socialBar:friendRequestCount",{count:lG.length})}`,
+               yG = (0, ZV.K)(),
```

#### 1504. `bundles/bloxd.io/main.js` (Changed code · before: `L26033-L26034` → after: `L26055-L26056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26055-L26056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L26055-L26056) · [Before (L26033-L26034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L26033-L26034)

```diff
-               } = (0, EI.k)(),
-               yL = (0, YI.Q)(),
+               } = (0, vV.g)(),
+               XG = (0, PV.T)(),
```

#### 1505. `bundles/bloxd.io/main.js` (Changed code · before: `L26037-L26039` → after: `L26059-L26061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26059-L26061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L26059-L26061) · [Before (L26037-L26039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L26037-L26039)

```diff
-               cL = null !== (LI = null === HL || void 0 === HL ? void 0 : HL.querySelector(".TitleContainer")) && void 0 !== LI ? LI : null,
-               JL = null !== (eI = null === HL || void 0 === HL ? void 0 : HL.querySelector(".HomeHeaderRightContainer")) && void 0 !== eI ? eI : null,
-               BL = (0, yI.d)({
+               RG = null !== (GV = null === LG || void 0 === LG ? void 0 : LG.querySelector(".TitleContainer")) && void 0 !== GV ? GV : null,
+               eG = null !== (FV = null === LG || void 0 === LG ? void 0 : LG.querySelector(".HomeHeaderRightContainer")) && void 0 !== FV ? FV : null,
+               gG = (0, XV.e)({
```

#### 1506. `bundles/bloxd.io/main.js` (Changed code · before: `L26045` → after: `L26067`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L26067) · [Before (L26045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L26045)

```diff
-               zL = (0, gI.i)(),
+               oG = (0, NV.f)(),
```

#### 1507. `bundles/bloxd.io/main.js` (Changed code · before: `L26054` → after: `L26076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L26076) · [Before (L26054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L26054)

```diff
-                   return LI && ((0, lI.jb)(), (0, mI.e)().then((II => {
+                   return GV && ((0, BV.mb)(), (0, AV.g)().then((VV => {
```

#### 1508. `bundles/bloxd.io/main.js` (Changed code · before: `L26056` → after: `L26078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L26078) · [Before (L26056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L26056)

```diff
-                     const LI = () => "popup" === (0, UI.b)((0, sI.f)(II[0]), {
+                     const GV = () => "popup" === (0, TV.d)((0, cV.g)(VV[0]), {
```

#### 1509. `bundles/bloxd.io/main.js` (Changed code · before: `L26058-L26059` → after: `L26080-L26081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26080-L26081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L26080-L26081) · [Before (L26058-L26059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L26058-L26059)

```diff
-                       isMenuOpen: (0, WI.x)(),
-                       isHomepagePopupPlace: (0, FI.k)()
+                       isMenuOpen: (0, pV.n)(),
+                       isHomepagePopupPlace: (0, aV.i)()
```

#### 1510. `bundles/bloxd.io/main.js` (Changed code · before: `L26062-L26063` → after: `L26084-L26085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26084-L26085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L26084-L26085) · [Before (L26062-L26063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L26062-L26063)

```diff
-                     const KI = !(0, nI.j)();
-                     XI = (0, nI.f)((() => {
+                     const fV = !(0, mV.k)();
+                     iV = (0, mV.d)((() => {
```

#### 1511. `bundles/bloxd.io/main.js` (Changed code · before: `L26065` → after: `L26087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L26087) · [Before (L26065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L26065)

```diff
-                         KI && !LI() || ((0, nI.m)("popup"), eI = wI.NotificationProvider.showCustomPopup({
+                         fV && !GV() || ((0, mV.n)("popup"), FV = qV.NotificationProvider.showCustomPopup({
```

#### 1512. `bundles/bloxd.io/main.js` (Changed code · before: `L26077` → after: `L26099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L26099) · [Before (L26077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L26077)

```diff
-                     aI = !0, XI(), clearTimeout(AI), eI && eI.tearDownNotification(), LI && (0, lI.lb)()
+                     lV = !0, iV(), clearTimeout(kV), FV && FV.tearDownNotification(), GV && (0, BV.qb)()
```

#### 1513. `bundles/bloxd.io/main.js` (Changed code · before: `L26083` → after: `L26105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L26105) · [Before (L26083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L26083)

```diff
-               mL = wL && (0, OI.jsx)(CI.c, {
+               AG = qG && (0, CV.jsx)(tV.i, {
```

#### 1514. `bundles/bloxd.io/main.js` (Changed code · before: `L26094-L26096` → after: `L26116-L26118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26116-L26118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L26116-L26118) · [Before (L26094-L26096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L26094-L26096)

```diff
-                   ...QI.f,
-                   onPointerEnter: iI.u,
-                   onPointerDown: iI.u,
+                   ...rV.h,
+                   onPointerEnter: ZV.r,
+                   onPointerDown: ZV.r,
```

#### 1515. `bundles/bloxd.io/main.js` (Changed code · before: `L26098` → after: `L26120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L26120) · [Before (L26098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L26098)

```diff
-                     uL && (0, EI.g)("homeHeader", II.target), (0, iI.r)({
+                     dG && (0, vV.e)("homeHeader", VV.target), (0, ZV.p)({
```

#### 1516. `bundles/bloxd.io/main.js` (Changed code · before: `L26100` → after: `L26122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L26122) · [Before (L26100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L26100)

```diff
-                       source: (0, YI.l)(uL, TL, "homeHeader")
+                       source: (0, PV.n)(dG, MG, "homeHeader")
```

#### 1517. `bundles/bloxd.io/main.js` (Changed code · before: `L26103` → after: `L26125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L26125) · [Before (L26103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L26103)

```diff
-                   children: [(0, OI.jsx)(VI.J, {}), (0, OI.jsx)(HI.d, {
+                   children: [(0, CV.jsx)(WV.I, {}), (0, CV.jsx)(LV.e, {
```

#### 1518. `bundles/bloxd.io/main.js` (Changed code · before: `L26109` → after: `L26131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L26131) · [Before (L26109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L26109)

```diff
-                   }), TL && (0, OI.jsx)(rI.d, {
+                   }), MG && (0, CV.jsx)(HV.b, {
```

#### 1519. `bundles/bloxd.io/main.js` (Changed code · before: `L26113` → after: `L26135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L26135) · [Before (L26113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L26113)

```diff
-                   }), uL && (0, OI.jsx)(EI.c, {
+                   }), dG && (0, CV.jsx)(vV.d, {
```

#### 1520. `bundles/bloxd.io/main.js` (Changed code · before: `L26147-L26149` → after: `L26169-L26171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26169-L26171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L26169-L26171) · [Before (L26147-L26149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L26147-L26149)

```diff
-                       ...eL ? null : QI.f,
-                       ...(0, NI.e)(LL),
-                       children: [kI ? (0, OI.jsx)(HI.d, {
+                       ...FG ? null : rV.h,
+                       ...(0, JV.h)(GG),
+                       children: [hV ? (0, CV.jsx)(LV.e, {
```

#### 1521. `bundles/bloxd.io/main.js` (Changed code · before: `L26151` → after: `L26173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L26173) · [Before (L26151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L26151)

```diff
-                       }) : eL ? (0, OI.jsx)(TI.e, {
+                       }) : FG ? (0, CV.jsx)(MV.c, {
```

#### 1522. `bundles/bloxd.io/main.js` (Changed code · before: `L26153` → after: `L26175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L26175) · [Before (L26153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L26153)

```diff
-                       }) : (0, OI.jsx)(MI.c, {
+                       }) : (0, CV.jsx)(UV.d, {
```

#### 1523. `bundles/bloxd.io/main.js` (Changed code · before: `L26159` → after: `L26181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L26181) · [Before (L26159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L26159)

```diff
-                         children: (0, OI.jsx)(HI.d, {
+                         children: (0, CV.jsx)(LV.e, {
```

#### 1524. `bundles/bloxd.io/main.js` (Changed code · before: `L26167` → after: `L26189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L26189) · [Before (L26167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L26167)

```diff
-                       children: [(0, OI.jsx)(yI.b, {}), kI && !eL && !LL.isLoggedIn() && (0, OI.jsxs)("div", {
+                       children: [(0, CV.jsx)(XV.d, {}), hV && !FG && !GG.isLoggedIn() && (0, CV.jsxs)("div", {
```

#### 1525. `bundles/bloxd.io/main.js` (Changed code · before: `L26169` → after: `L26191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L26191) · [Before (L26169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L26169)

```diff
-                         children: [(0, OI.jsx)(HI.d, {
+                         children: [(0, CV.jsx)(LV.e, {
```

#### 1526. `bundles/bloxd.io/main.js` (Changed code · before: `L26174` → after: `L26196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L26196) · [Before (L26174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L26174)

```diff
-                         children: (0, OI.jsx)(TI.e, {
+                         children: (0, CV.jsx)(MV.c, {
```

#### 1527. `bundles/bloxd.io/main.js` (Changed code · before: `L26189-L26191` → after: `L26211-L26213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26211-L26213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L26211-L26213) · [Before (L26189-L26191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L26189-L26191)

```diff
-                           ...QI.f,
-                           ...(0, NI.e)(LL),
-                           children: !eL && (0, OI.jsx)(KI.b, {
+                           ...rV.h,
+                           ...(0, JV.h)(GG),
+                           children: !FG && (0, CV.jsx)(fV.c, {
```

#### 1528. `bundles/bloxd.io/main.js` (Changed code · before: `L26199` → after: `L26221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L26221) · [Before (L26199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L26199)

```diff
-                           ...QI.f,
+                           ...rV.h,
```

#### 1529. `bundles/bloxd.io/main.js` (Changed code · before: `L26201` → after: `L26223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L26223) · [Before (L26201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L26201)

```diff
-                           children: (0, OI.jsx)(HI.d, {
+                           children: (0, CV.jsx)(LV.e, {
```

#### 1530. `bundles/bloxd.io/main.js` (Changed code · before: `L26208-L26210` → after: `L26230-L26232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26230-L26232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L26230-L26232) · [Before (L26208-L26210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L26208-L26210)

```diff
-                       onPointerEnter: iI.u,
-                       onPointerDown: iI.u,
-                       children: [(0, OI.jsx)(qI.c, {
+                       onPointerEnter: ZV.r,
+                       onPointerDown: ZV.r,
+                       children: [(0, CV.jsx)(xV.d, {
```

#### 1531. `bundles/bloxd.io/main.js` (Changed code · before: `L26212` → after: `L26234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L26234) · [Before (L26212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L26212)

```diff
-                       }), null !== zL && (0, OI.jsx)(PI.d, {
+                       }), null !== oG && (0, CV.jsx)(zV.c, {
```

#### 1532. `bundles/bloxd.io/main.js` (Changed code · before: `L26214` → after: `L26236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L26236) · [Before (L26214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L26214)

```diff
-                         labelKeys: (0, tI.n)(Date.now()).socialBarKeys,
+                         labelKeys: (0, sV.q)(Date.now()).socialBarKeys,
```

#### 1533. `bundles/bloxd.io/main.js` (Changed code · before: `L26218` → after: `L26240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L26240) · [Before (L26218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L26218)

```diff
-                     }), fI.featureFlags.useSocialFeatures && !kI && (0, OI.jsx)(CI.c, {
+                     }), yV.featureFlags.useSocialFeatures && !hV && (0, CV.jsx)(tV.i, {
```

#### 1534. `bundles/bloxd.io/main.js` (Changed code · before: `L26240` → after: `L26262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L26262) · [Before (L26240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L26240)

```diff
-                         ...QI.f,
+                         ...rV.h,
```

#### 1535. `bundles/bloxd.io/main.js` (Changed code · before: `L26242` → after: `L26264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L26264) · [Before (L26242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L26242)

```diff
-                           BI.h.openPage(hI.r.SOCIAL)
+                           gV.f.openPage(YV.j.SOCIAL)
```

#### 1536. `bundles/bloxd.io/main.js` (Changed code · before: `L26244` → after: `L26266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L26266) · [Before (L26244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L26244)

```diff
-                         children: [(0, OI.jsx)(HI.d, {
+                         children: [(0, CV.jsx)(LV.e, {
```

#### 1537. `bundles/bloxd.io/main.js` (Changed code · before: `L26246` → after: `L26268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L26268) · [Before (L26246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L26246)

```diff
-                         }), (0, OI.jsx)(ZI.c, {})]
+                         }), (0, CV.jsx)(EV.d, {})]
```

#### 1538. `bundles/bloxd.io/main.js` (Changed code · before: `L26255` → after: `L26277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L26277) · [Before (L26255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L26255)

```diff
-                     children: [!AL && (0, OI.jsx)(pI.b, {
+                     children: [!kG && (0, CV.jsx)(wV.e, {
```

#### 1539. `bundles/bloxd.io/main.js` (Changed code · before: `L26260` → after: `L26282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L26282) · [Before (L26260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L26260)

```diff
-                       children: (0, OI.jsx)(cI.b, {
+                       children: (0, CV.jsx)(RV.d, {
```

#### 1540. `bundles/bloxd.io/main.js` (Changed code · before: `L26271-L26272` → after: `L26293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L26293) · [Before (L26271-L26272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L26271-L26272)

```diff
-             d: () => uI,
-             f: () => SI,
+             e: () => dV,
```

#### 1541. `bundles/bloxd.io/main.js` (Changed code · before: `L26277-L26278` → after: `L26297-L26300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26297-L26300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L26297-L26300) · [Before (L26277-L26278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L26277-L26278)

```diff
-             q: () => KI,
-             u: () => HI
+             o: () => IV,
+             s: () => MV,
+             v: () => fV,
+             y: () => LV
```

#### 1542. `bundles/bloxd.io/main.js` (Changed code · before: `L26280` → after: `L26302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L26302) · [Before (L26280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L26280)

```diff
-           var AI = eI(1114);
+           var kV = FV(1186);
```

#### 1543. `bundles/bloxd.io/main.js` (Changed code · before: `L26290` → after: `L26312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L26312) · [Before (L26290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L26290)

```diff
-           const SI = `(orientation: portrait) and (max-width: ${aI}px)`,
+           const KV = `(orientation: portrait) and (max-width: ${lV}px)`,
```

#### 1544. `bundles/bloxd.io/main.js` (Changed code · before: `L26296` → after: `L26318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L26318) · [Before (L26296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L26296)

```diff
-           const uI = `(orientation: landscape) and (max-height: ${fI}px)`;
+           const dV = `(orientation: landscape) and (max-height: ${yV}px)`;
```

#### 1545. `bundles/bloxd.io/main.js` (Changed code · before: `L26307` → after: `L26329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L26329) · [Before (L26307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L26307)

```diff
-             return (0, AI.m)(AI.f)
+             return (0, kV.g)(kV.e)
```

#### 1546. `bundles/bloxd.io/main.js` (Changed code · before: `L26309` → after: `L26331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L26331) · [Before (L26309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L26309)

```diff
-         }, , , , , , , (II, LI, eI) => {
+         }, , , , , , , , , (VV, GV, FV) => {
```

#### 1547. `bundles/bloxd.io/main.js` (Changed code · before: `L26311` → after: `L26333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L26333) · [Before (L26311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L26311)

```diff
-             d: () => HI
+             e: () => LV
```

#### 1548. `bundles/bloxd.io/main.js` (Changed code · before: `L26313-L26316` → after: `L26335-L26338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26335-L26338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L26335-L26338) · [Before (L26313-L26316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L26313-L26316)

```diff
-           var AI = eI(73),
-             XI = eI(97),
-             aI = eI(29),
-             KI = eI(1374);
+           var kV = FV(76),
+             iV = FV(89),
+             lV = FV(27),
+             fV = FV(1475);
```

#### 1549. `bundles/bloxd.io/main.js` (Changed code · before: `L26360` → after: `L26382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L26382) · [Before (L26360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L26360)

```diff
-         }, , , , , , , (II, LI, eI) => {
+         }, , , (VV, GV, FV) => {
```

#### 1550. `bundles/bloxd.io/main.js` (Changed code · before: `L26385-L26386` → after: `L26407-L26408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26407-L26408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L26407-L26408) · [Before (L26385-L26386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L26385-L26386)

```diff
-           var AI = eI(1103),
-             XI = eI(1380),
+           var kV = FV(1180),
+             iV = FV(1484),
```

#### 1551. `bundles/bloxd.io/main.js` (Changed code · before: `L26388-L26394` → after: `L26410-L26416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26410-L26416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L26410-L26416) · [Before (L26388-L26394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L26388-L26394)

```diff
-             KI = eI(707),
-             SI = eI(728),
-             fI = eI(1160),
-             GI = eI(2463),
-             uI = eI(703),
-             yI = eI(418),
-             TI = eI(742);
+             fV = FV(453),
+             KV = FV(479),
+             yV = FV(1227),
+             IV = FV(2575),
+             dV = FV(448),
+             XV = FV(776),
+             MV = FV(491);
```

#### 1552. `bundles/bloxd.io/main.js` (Changed code · before: `L26400-L26401` → after: `L26422-L26423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26422-L26423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L26422-L26423) · [Before (L26400-L26401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L26400-L26401)

```diff
-             cI = eI(733),
-             JI = eI(424);
+             RV = FV(167),
+             eV = FV(786);
```

#### 1553. `bundles/bloxd.io/main.js` (Changed code · before: `L26408` → after: `L26430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L26430) · [Before (L26408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L26408)

```diff
-                 if ((0, cI.l)(II)) return {
+                 if ((0, RV.j)(VV)) return {
```

#### 1554. `bundles/bloxd.io/main.js` (Changed code · before: `L26411` → after: `L26433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L26433) · [Before (L26411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L26411)

```diff
-                   schematicId: (0, cI.y)(II),
+                   schematicId: (0, RV.v)(VV),
```

#### 1555. `bundles/bloxd.io/main.js` (Changed code · before: `L26414` → after: `L26436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L26436) · [Before (L26414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L26414)

```diff
-                 if ("classic" === II && LI && !(0, JI.v)(LI)) return {
+                 if ("classic" === VV && GV && !(0, eV.B)(GV)) return {
```

#### 1556. `bundles/bloxd.io/main.js` (Changed code · before: `L26422` → after: `L26444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L26444) · [Before (L26422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L26422)

```diff
-                   gameNameWithVariation: null !== AI && void 0 !== AI ? AI : II,
+                   gameNameWithVariation: null !== kV && void 0 !== kV ? kV : VV,
```

#### 1557. `bundles/bloxd.io/main.js` (Changed code · before: `L26449` → after: `L26471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L26471) · [Before (L26449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L26449)

```diff
-             }(II, aI, !!eI && (0, JI.k)(eI) === TI.c.STANDARD && !XI ? eI : void 0)
+             }(VV, lV, !!FV && (0, eV.o)(FV) === MV.c.STANDARD && !iV ? FV : void 0)
```

#### 1558. `bundles/bloxd.io/main.js` (Changed code · before: `L26451-L26452` → after: `L26473-L26474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26473-L26474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L26473-L26474) · [Before (L26451-L26452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L26451-L26452)

```diff
-           var hI = eI(29),
-             pI = eI(1383);
+           var YV = FV(27),
+             wV = FV(1488);
```

#### 1559. `bundles/bloxd.io/main.js` (Changed code · before: `L26466` → after: `L26488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L26488) · [Before (L26466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L26466)

```diff
-               return LI instanceof Error ? LI : CI(LI)
+               return GV instanceof Error ? GV : tV(GV)
```

#### 1560. `bundles/bloxd.io/main.js` (Changed code · before: `L26527-L26528` → after: `L26549-L26550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26549-L26550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L26549-L26550) · [Before (L26527-L26528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L26527-L26528)

```diff
-                 }).intervalCap && II.intervalCap >= 1)) throw new TypeError(`Expected \`intervalCap\` to be a number from 1 and up, got \`${II.intervalCap?.toString()??""}\` (${typeof II.intervalCap})`);
-               if (void 0 === II.interval || !(Number.isFinite(II.interval) && II.interval >= 0)) throw new TypeError(`Expected \`interval\` to be a finite number >= 0, got \`${II.interval?.toString()??""}\` (${typeof II.interval})`);
+                 }).intervalCap && VV.intervalCap >= 1)) throw new TypeError(`Expected \`intervalCap\` to be a number from 1 and up, got \`${VV.intervalCap?.toString()??""}\` (${typeof VV.intervalCap})`);
+               if (void 0 === VV.interval || !(Number.isFinite(VV.interval) && VV.interval >= 0)) throw new TypeError(`Expected \`interval\` to be a finite number >= 0, got \`${VV.interval?.toString()??""}\` (${typeof VV.interval})`);
```

#### 1561. `bundles/bloxd.io/main.js` (Changed code · before: `L26550` → after: `L26572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L26572) · [Before (L26550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L26550)

```diff
-                 this.#AI = this.#LI ? this.#uI : 0
+                 this.#kV = this.#GV ? this.#dV : 0
```

#### 1562. `bundles/bloxd.io/main.js` (Changed code · before: `L26571` → after: `L26593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L26593) · [Before (L26571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L26571)

```diff
-               0 === this.#AI && 0 === this.#uI && this.#SI && (clearInterval(this.#SI), this.#SI = void 0), this.#AI = this.#LI ? this.#uI : 0, this.#CI()
+               0 === this.#kV && 0 === this.#dV && this.#KV && (clearInterval(this.#KV), this.#KV = void 0), this.#kV = this.#GV ? this.#dV : 0, this.#tV()
```

#### 1563. `bundles/bloxd.io/main.js` (Changed code · before: `L26580` → after: `L26602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L26602) · [Before (L26580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L26580)

```diff
-               if (!("number" === typeof II && II >= 1)) throw new TypeError(`Expected \`concurrency\` to be a number from 1 and up, got \`${II}\` (${typeof II})`);
+               if (!("number" === typeof VV && VV >= 1)) throw new TypeError(`Expected \`concurrency\` to be a number from 1 and up, got \`${VV}\` (${typeof VV})`);
```

#### 1564. `bundles/bloxd.io/main.js` (Changed code · before: `L26618` → after: `L26640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L26640) · [Before (L26618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L26618)

```diff
-                         if ("number" !== typeof eI || 1 !== Math.sign(eI)) throw new TypeError(`Expected \`milliseconds\` to be a positive number, got \`${eI}\``);
+                         if ("number" !== typeof FV || 1 !== Math.sign(FV)) throw new TypeError(`Expected \`milliseconds\` to be a positive number, got \`${FV}\``);
```

#### 1565. `bundles/bloxd.io/main.js` (Changed code · before: `L26634` → after: `L26656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L26656) · [Before (L26634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L26634)

```diff
-                           } else "function" === typeof II.cancel && II.cancel(), !1 === XI ? SI() : XI instanceof Error ? fI(XI) : (GI.message = XI ?? `Promise timed out after ${eI} milliseconds`, fI(GI))
+                           } else "function" === typeof VV.cancel && VV.cancel(), !1 === iV ? KV() : iV instanceof Error ? yV(iV) : (IV.message = iV ?? `Promise timed out after ${FV} milliseconds`, yV(IV))
```

#### 1566. `bundles/bloxd.io/main.js` (Changed code · before: `L26704` → after: `L26726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L26726) · [Before (L26704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L26704)

```diff
-           var sI = eI(1386),
+           var cV = FV(1493),
```

#### 1567. `bundles/bloxd.io/main.js` (Changed code · before: `L26706-L26726` → after: `L26728-L26748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26728-L26748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L26728-L26748) · [Before (L26706-L26726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L26706-L26726)

```diff
-             FI = eI(42),
-             lI = (eI(1407), eI(1411)),
-             nI = eI(1425),
-             DI = eI(1422),
-             OI = eI(1431),
-             MI = eI(1433),
-             NI = eI(1659),
-             ZI = eI(1679),
-             jI = eI(1702);
-           var QI = eI(2487),
-             iI = eI(1736),
-             VI = eI(1451),
-             EI = eI(725),
-             xI = eI(1493),
-             YI = eI(2290),
-             rI = eI(1438),
- ... (5 more removed lines; see GitHub link above)
+             aV = FV(36),
+             BV = (FV(1512), FV(1517)),
+             mV = FV(1540),
+             DV = FV(1533),
+             CV = FV(1549),
+             UV = FV(1558),
+             JV = FV(1789),
+             EV = FV(1799),
+             uV = FV(1832);
+           var rV = FV(2603),
+             ZV = FV(1863),
+             WV = FV(1572),
+             vV = FV(472),
+             SV = FV(1623),
+             PV = FV(2421),
+             HV = FV(1565),
+ ... (5 more added lines; see GitHub link above)
```

#### 1568. `bundles/bloxd.io/main.js` (Changed code · before: `L26741` → after: `L26763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L26763) · [Before (L26741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L26741)

```diff
-               return AI = !0 === eI.deleted ? this.deletedReplacement(II) : null, null === AI ? eI : await LI(AI, (() => {}))
+               return kV = !0 === FV.deleted ? this.deletedReplacement(VV) : null, null === kV ? FV : await GV(kV, (() => {}))
```

#### 1569. `bundles/bloxd.io/main.js` (Changed code · before: `L26744-L26745` → after: `L26766-L26767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26766-L26767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L26766-L26767) · [Before (L26744-L26745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L26744-L26745)

```diff
-               if (!(II instanceof KI.d && 401 === II.httpCode)) return null;
-               const eI = (0, gI.e)();
+               if (!(VV instanceof fV.e && 401 === VV.httpCode)) return null;
+               const FV = (0, NV.d)();
```

#### 1570. `bundles/bloxd.io/main.js` (Changed code · before: `L26749` → after: `L26771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L26771) · [Before (L26749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L26749)

```diff
-               return null !== XI && (console.error(`guest_token_fallback: the index refused recovered guest ${AI}'s token, so the page plays as a fresh guest`), (0, PI.e)((0, gI.h)(XI))), XI
+               return null !== iV && (console.error(`guest_token_fallback: the index refused recovered guest ${kV}'s token, so the page plays as a fresh guest`), (0, zV.g)((0, NV.f)(iV))), iV
```

#### 1571. `bundles/bloxd.io/main.js` (Changed code · before: `L26752` → after: `L26774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L26774) · [Before (L26752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L26752)

```diff
-               const LI = (0, gI.e)();
+               const GV = (0, NV.d)();
```

#### 1572. `bundles/bloxd.io/main.js` (Changed code · before: `L26754-L26755` → after: `L26776-L26777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26776-L26777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L26776-L26777) · [Before (L26754-L26755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L26754-L26755)

```diff
-               const eI = "none" === gI.d.state() ? null : this.freshGuest("deleted");
-               return null !== eI && console.warn(`guest_token_fallback: the page's guest ${(0,gI.h)(II)} was deleted, which the app's backup keeps, so the page plays as a fresh guest`), eI
+               const FV = "none" === NV.c.state() ? null : this.freshGuest("deleted");
+               return null !== FV && console.warn(`guest_token_fallback: the page's guest ${(0,NV.f)(VV)} was deleted, which the app's backup keeps, so the page plays as a fresh guest`), FV
```

#### 1573. `bundles/bloxd.io/main.js` (Changed code · before: `L26758` → after: `L26780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L26780) · [Before (L26758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L26758)

```diff
-               return this.fellBack.has(II) ? null : (this.fellBack.add(II), (0, gI.z)())
+               return this.fellBack.has(VV) ? null : (this.fellBack.add(VV), (0, NV.x)())
```

#### 1574. `bundles/bloxd.io/main.js` (Changed code · before: `L26761-L26762` → after: `L26783-L26784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26783-L26784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L26783-L26784) · [Before (L26761-L26762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L26761-L26762)

```diff
-           var kI = eI(2326),
-             oI = eI(1641);
+           var hV = FV(2457),
+             QV = FV(1773);
```

#### 1575. `bundles/bloxd.io/main.js` (Changed code · before: `L26764-L26767` → after: `L26786-L26789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26786-L26789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L26786-L26789) · [Before (L26764-L26767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L26764-L26767)

```diff
-           var LL = eI(1518),
-             eL = eI(2179),
-             AL = eI(2331),
-             XL = eI(2156);
+           var GG = FV(1634),
+             FG = FV(2307),
+             kG = FV(2459),
+             iG = FV(2284);
```

#### 1576. `bundles/bloxd.io/main.js` (Changed code · before: `L26771` → after: `L26793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L26793) · [Before (L26771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L26771)

```diff
-             return II instanceof KI.d && 435 === II.httpCode ? II.responseBody : null
+             return VV instanceof fV.e && 435 === VV.httpCode ? VV.responseBody : null
```

#### 1577. `bundles/bloxd.io/main.js` (Changed code · before: `L26836` → after: `L26858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L26858) · [Before (L26836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L26836)

```diff
-                   typedConfirm: (0, rI.y)(xI.i.get().getCurrentLanguageCode(), "accountDeletion:deleteNowTypedConfirm", {
+                   typedConfirm: (0, HV.A)(SV.f.get().getCurrentLanguageCode(), "accountDeletion:deleteNowTypedConfirm", {
```

#### 1578. `bundles/bloxd.io/main.js` (Changed code · before: `L26848` → after: `L26870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L26870) · [Before (L26848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L26848)

```diff
-                 const eI = await (0, eL.g)(`${VI.clientSideServerUrls.indexUrl}${II}`, {
+                 const FV = await (0, FG.h)(`${WV.clientSideServerUrls.indexUrl}${VV}`, {
```

#### 1579. `bundles/bloxd.io/main.js` (Changed code · before: `L26851` → after: `L26873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L26873) · [Before (L26851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L26851)

```diff
-                 if (eI.status >= 500) throw new KI.d(eI.status, `${eI.status} ${II}`, null, null, null, (0, XL.g)(eI));
+                 if (FV.status >= 500) throw new fV.e(FV.status, `${FV.status} ${VV}`, null, null, null, (0, iG.h)(FV));
```

#### 1580. `bundles/bloxd.io/main.js` (Changed code · before: `L26857` → after: `L26879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L26879) · [Before (L26857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L26857)

```diff
-               console.error(`Failed to post ${II}:`, AI), eI = "accountDeletion:failed"
+               console.error(`Failed to post ${VV}:`, kV), FV = "accountDeletion:failed"
```

#### 1581. `bundles/bloxd.io/main.js` (Changed code · before: `L26864-L26875` → after: `L26886-L26897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26886-L26897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L26886-L26897) · [Before (L26864-L26875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L26864-L26875)

```diff
-           var yL = eI(2225),
-             TL = eI(26),
-             HL = eI(862),
-             vL = eI(2237),
-             cL = eI(2260),
-             JL = eI(2337),
-             BL = eI(2360),
-             hL = eI(2375),
-             pL = eI(2383),
-             zL = eI(1464),
-             dL = eI(1665);
-           const CL = vL.e.requests["appCheck.getToken"].timeoutMs;
+           var XG = FV(2366),
+             MG = FV(21),
+             LG = FV(906),
+             jG = FV(2371),
+             RG = FV(2394),
+             eG = FV(2461),
+             gG = FV(2490),
+             YG = FV(2512),
+             wG = FV(2517),
+             oG = FV(1591),
+             OG = FV(1795);
+           const tG = jG.b.requests["appCheck.getToken"].timeoutMs;
```

#### 1582. `bundles/bloxd.io/main.js` (Changed code · before: `L26880-L26881` → after: `L26902-L26903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26902-L26903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L26902-L26903) · [Before (L26880-L26881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L26880-L26881)

```diff
-               if (II instanceof KI.d) return String(II.httpCode);
-               if (II instanceof cL.e && "timeout" === II.code) return;
+               if (VV instanceof fV.e) return String(VV.httpCode);
+               if (VV instanceof RG.b && "timeout" === VV.code) return;
```

#### 1583. `bundles/bloxd.io/main.js` (Changed code · before: `L26884` → after: `L26906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L26906) · [Before (L26884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L26884)

```diff
-             (0, JL.reportClientError)("app_check", LI, void 0 === eI ? II : `${II}_${eI}`)
+             (0, eG.reportClientError)("app_check", GV, void 0 === FV ? VV : `${VV}_${FV}`)
```

#### 1584. `bundles/bloxd.io/main.js` (Changed code · before: `L26897` → after: `L26919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L26919) · [Before (L26897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L26897)

```diff
-                 return II instanceof cL.e && "failed" === II.code ? "failed" : II instanceof cL.e && "timeout" === II.code ? "timeout" : "error"
+                 return VV instanceof RG.b && "failed" === VV.code ? "failed" : VV instanceof RG.b && "timeout" === VV.code ? "timeout" : "error"
```

#### 1585. `bundles/bloxd.io/main.js` (Changed code · before: `L26925` → after: `L26947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L26947) · [Before (L26925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L26925)

```diff
-             return II >= 0 && II < 18e4 ? UL : null
+             return VV >= 0 && VV < 18e4 ? TG : null
```

#### 1586. `bundles/bloxd.io/main.js` (Changed code · before: `L26929` → after: `L26951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L26951) · [Before (L26929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L26929)

```diff
-             const AI = () => (null === eI && ((0, oI.i)("appCheck_b"), eI = async function() {
+             const kV = () => (null === FV && ((0, QV.e)("appCheck_b"), FV = async function() {
```

#### 1587. `bundles/bloxd.io/main.js` (Changed code · before: `L26933` → after: `L26955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L26955) · [Before (L26933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L26933)

```diff
-                   token: await lI.b.getRecaptchaToken()
+                   token: await BV.c.getRecaptchaToken()
```

#### 1588. `bundles/bloxd.io/main.js` (Changed code · before: `L26943` → after: `L26965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L26965) · [Before (L26943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L26943)

```diff
-                 const II = await (0, dL.i)("app_check_ask_reuse_v1", {
+                 const VV = await (0, OG.j)("app_check_ask_reuse_v1", {
```

#### 1589. `bundles/bloxd.io/main.js` (Changed code · before: `L26954` → after: `L26976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L26976) · [Before (L26954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L26954)

```diff
-               if (null === LI.ask) LI.ask = null !== (SI = XI ? FL() : null) && void 0 !== SI ? SI : function() {
+               if (null === GV.ask) GV.ask = null !== (KV = iV ? aG() : null) && void 0 !== KV ? KV : function() {
```

#### 1590. `bundles/bloxd.io/main.js` (Changed code · before: `L26961` → after: `L26983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L26983) · [Before (L26961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L26961)

```diff
-             const GI = KI.posted ? null : await Promise.race([KI.token, (0, EI.L)(2500).then((() => "tooSlow"))]),
+             const IV = fV.posted ? null : await Promise.race([fV.token, (0, vV.J)(2500).then((() => "tooSlow"))]),
```

#### 1591. `bundles/bloxd.io/main.js` (Changed code · before: `L26976` → after: `L26998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L26998) · [Before (L26976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L26976)

```diff
-                   } = await JA(`${VI.clientSideServerUrls.indexUrl}/index/app-traffic-code`, {
+                   } = await ek(`${WV.clientSideServerUrls.indexUrl}/index/app-traffic-code`, {
```

#### 1592. `bundles/bloxd.io/main.js` (Changed code · before: `L26986` → after: `L27008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L27008) · [Before (L26986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L26986)

```diff
-               if (null !== eI) return (0, BL.m)("appCheck"), eI;
+               if (null !== FV) return (0, gG.v)("appCheck"), FV;
```

#### 1593. `bundles/bloxd.io/main.js` (Changed code · before: `L26989` → after: `L27011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L27011) · [Before (L26989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L26989)

```diff
-             const HI = "b" === (null === uI || void 0 === uI ? void 0 : uI.method) ? uI : await AI();
+             const LV = "b" === (null === dV || void 0 === dV ? void 0 : dV.method) ? dV : await kV();
```

#### 1594. `bundles/bloxd.io/main.js` (Changed code · before: `L26994` → after: `L27016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L27016) · [Before (L26994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L26994)

```diff
-             return (0, BL.m)(`appCheck_b_${(aI?LI.refused:fI)?"refused":null!==TI&&void 0!==TI?TI:"late"}`), vI
+             return (0, gG.v)(`appCheck_b_${(lV?GV.refused:yV)?"refused":null!==MV&&void 0!==MV?MV:"late"}`), jV
```

#### 1595. `bundles/bloxd.io/main.js` (Changed code · before: `L26999` → after: `L27021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L27021) · [Before (L26999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L26999)

```diff
-             } = await JA(`${VI.clientSideServerUrls.indexUrl}/index/traffic-code`, {
+             } = await ek(`${WV.clientSideServerUrls.indexUrl}/index/traffic-code`, {
```

#### 1596. `bundles/bloxd.io/main.js` (Changed code · before: `L27004` → after: `L27026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L27026) · [Before (L27004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L27004)

```diff
-               [KI._]: pL.p.client
+               [fV.Q]: wG.p.client
```

#### 1597. `bundles/bloxd.io/main.js` (Changed code · before: `L27008-L27017` → after: `L27030-L27039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27030-L27039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L27030-L27039) · [Before (L27008-L27017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L27008-L27017)

```diff
-           var DL = eI(2408),
-             OL = eI(2111),
-             ML = eI(441),
-             NL = eI(2410),
-             ZL = eI(1584),
-             jL = eI(894),
-             QL = eI(1893),
-             iL = eI(1897),
-             VL = eI(1895),
-             EL = eI(1687);
+           var DG = FV(2524),
+             CG = FV(2228),
+             UG = FV(169),
+             JG = FV(2526),
+             EG = FV(1699),
+             uG = FV(940),
+             rG = FV(2005),
+             ZG = FV(2013),
+             WG = FV(2008),
+             vG = FV(1812);
```

#### 1598. `bundles/bloxd.io/main.js` (Changed code · before: `L27019` → after: `L27041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L27041) · [Before (L27019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L27019)

```diff
-             YL = EL.e;
+             PG = vG.d;
```

#### 1599. `bundles/bloxd.io/main.js` (Changed code · before: `L27025` → after: `L27047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L27047) · [Before (L27025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L27025)

```diff
-               durationMs: (0, VL.c)(LI, jL.hb),
+               durationMs: (0, WG.e)(GV, uG.fb),
```

#### 1600. `bundles/bloxd.io/main.js` (Changed code · before: `L27027` → after: `L27049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L27049) · [Before (L27027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L27027)

```diff
-               ...(0, QL.c)()
+               ...(0, rG.e)()
```

#### 1601. `bundles/bloxd.io/main.js` (Changed code · before: `L27029` → after: `L27051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L27051) · [Before (L27029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L27029)

```diff
-           }(0, oI.F)((II => {
+           }(0, QV.B)((VV => {
```

#### 1602. `bundles/bloxd.io/main.js` (Changed code · before: `L27037` → after: `L27059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L27059) · [Before (L27037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L27037)

```diff
-             if (!EL.e || xL >= 3) return;
+             if (!vG.d || SG >= 3) return;
```

#### 1603. `bundles/bloxd.io/main.js` (Changed code · before: `L27040` → after: `L27062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L27062) · [Before (L27040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L27040)

```diff
-             rL(`${jL.Tb}:${LI}:${eI}:${KI}`, XI), null !== aI && (rL(`widget_blocked:${KI}`, aI.blockedMs), rL(`widget_longest:${KI}`, aI.longestMs), null !== aI.crossOriginTaskMs && rL(`widget_xorigin:${KI}`, aI.crossOriginTaskMs))
+             HG(`${uG.Tb}:${GV}:${FV}:${fV}`, iV), null !== lV && (HG(`widget_blocked:${fV}`, lV.blockedMs), HG(`widget_longest:${fV}`, lV.longestMs), null !== lV.crossOriginTaskMs && HG(`widget_xorigin:${fV}`, lV.crossOriginTaskMs))
```

#### 1604. `bundles/bloxd.io/main.js` (Changed code · before: `L27042-L27047` → after: `L27064-L27069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27064-L27069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L27064-L27069) · [Before (L27042-L27047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L27042-L27047)

```diff
-           var RL = eI(2413),
-             qL = eI(2420),
-             tL = eI(2425),
-             gL = eI(2432),
-             PL = eI(1454),
-             bL = eI(2437);
+           var nG = FV(2531),
+             xG = FV(2542),
+             sG = FV(2546),
+             NG = FV(2551),
+             zG = FV(1578),
+             bG = FV(2560);
```

#### 1605. `bundles/bloxd.io/main.js` (Changed code · before: `L27054` → after: `L27076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L27076) · [Before (L27054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L27054)

```diff
-               durationMs: (0, VL.c)(LI, jL.hb),
+               durationMs: (0, WG.e)(GV, uG.fb),
```

#### 1606. `bundles/bloxd.io/main.js` (Changed code · before: `L27056` → after: `L27078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L27078) · [Before (L27056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L27056)

```diff
-               ...(0, QL.c)()
+               ...(0, rG.e)()
```

#### 1607. `bundles/bloxd.io/main.js` (Changed code · before: `L27065` → after: `L27087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L27087) · [Before (L27065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L27065)

```diff
-                 switch ((0, bL.v)(II)) {
+                 switch ((0, bG.w)(VV)) {
```

#### 1608. `bundles/bloxd.io/main.js` (Changed code · before: `L27092` → after: `L27114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L27114) · [Before (L27092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L27092)

```diff
-                     oL("discord_authorise", II instanceof gL.b && null !== (LI = II.code) && void 0 !== LI ? LI : 0, (0, gL.i)(II) ? "authorise_cancelled" : "authorise_error"), (0, JL.reportClientError)("login_failed", II, "discord_authorise")
+                     QG("discord_authorise", VV instanceof NG.e && null !== (GV = VV.code) && void 0 !== GV ? GV : 0, (0, NG.n)(VV) ? "authorise_cancelled" : "authorise_error"), (0, eG.reportClientError)("login_failed", VV, "discord_authorise")
```

#### 1609. `bundles/bloxd.io/main.js` (Changed code · before: `L27094-L27095` → after: `L27116-L27117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27116-L27117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L27116-L27117) · [Before (L27094-L27095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L27094-L27095)

```diff
-                   const eI = (0, gL.i)(II);
-                   throw new(WI().AbortError)(new IA(fI.b.DISCORD, II instanceof Error ? II.message : String(II), {
+                   const FV = (0, NG.n)(VV);
+                   throw new(pV().AbortError)(new Vk(yV.d.DISCORD, VV instanceof Error ? VV.message : String(VV), {
```

#### 1610. `bundles/bloxd.io/main.js` (Changed code · before: `L27104` → after: `L27126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L27126) · [Before (L27104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L27104)

```diff
-               return await JA(`${VI.clientSideServerUrls.indexUrl}/index/discord/log-event`, {
+               return await ek(`${WV.clientSideServerUrls.indexUrl}/index/discord/log-event`, {
```

#### 1611. `bundles/bloxd.io/main.js` (Changed code · before: `L27106` → after: `L27128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L27128) · [Before (L27106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L27106)

```diff
-                 bloxdClientEnvironment: PL.b.clientEnvironment,
+                 bloxdClientEnvironment: zG.d.clientEnvironment,
```

#### 1612. `bundles/bloxd.io/main.js` (Changed code · before: `L27110` → after: `L27132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L27132) · [Before (L27110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L27110)

```diff
-               }, aI.getMetricsCookies()).catch(tL.i)
+               }, lV.getMetricsCookies()).catch(sG.e)
```

#### 1613. `bundles/bloxd.io/main.js` (Changed code · before: `L27115` → after: `L27137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L27137) · [Before (L27115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L27115)

```diff
-               throw new IA(fI.b.DISCORD, (0, tL.e)(II) ? fI.e : II.message, {
+               throw new Vk(yV.d.DISCORD, (0, sG.c)(VV) ? yV.f : VV.message, {
```

#### 1614. `bundles/bloxd.io/main.js` (Changed code · before: `L27124` → after: `L27146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L27146) · [Before (L27124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L27124)

```diff
-                 confirmText: (0, LL.r)(aI),
+                 confirmText: (0, GG.u)(lV),
```

#### 1615. `bundles/bloxd.io/main.js` (Changed code · before: `L27140` → after: `L27162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L27162) · [Before (L27140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L27140)

```diff
-               if (!(0, gL.h)(LI) || !eI.isAuthenticatedWith(II)) throw function(II) {
+               if (!(0, NG.j)(GV) || !FV.isAuthenticatedWith(VV)) throw function(VV) {
```

#### 1616. `bundles/bloxd.io/main.js` (Changed code · before: `L27142` → after: `L27164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L27164) · [Before (L27142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L27142)

```diff
-               }(LI), new IA(fI.b.DISCORD, "auth:discordLoginFailedRetry", {
+               }(GV), new Vk(yV.d.DISCORD, "auth:discordLoginFailedRetry", {
```

#### 1617. `bundles/bloxd.io/main.js` (Changed code · before: `L27147-L27156` → after: `L27169-L27178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27169-L27178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L27169-L27178) · [Before (L27147-L27156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L27147-L27156)

```diff
-             null !== AI && xI.i.get().setCurrentLanguage(AI)
-           }
-           var Ae = eI(1042),
-             Xe = eI(2232),
-             ae = eI(2443),
-             Ke = eI(2452),
-             Se = eI(2457),
-             fe = eI(2465),
-             Ge = eI(2476),
-             ue = eI(2467);
+             null !== kV && SV.f.get().setCurrentLanguage(kV)
+           }
+           var kF = FV(1098),
+             iF = FV(2369),
+             lF = FV(2563),
+             fF = FV(2567),
+             KF = FV(2573),
+             yF = FV(2583),
+             IF = FV(2592),
+             dF = FV(2589);
```

#### 1618. `bundles/bloxd.io/main.js` (Changed code · before: `L27160` → after: `L27182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L27182) · [Before (L27160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L27160)

```diff
-                 (0, ue.j)("gameCenter", LI), this.logInOnHomepage(new Ke.b(II, LI))
+                 (0, dF.m)("gameCenter", GV), this.logInOnHomepage(new fF.d(VV, GV))
```

#### 1619. `bundles/bloxd.io/main.js` (Changed code · before: `L27164` → after: `L27186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L27186) · [Before (L27164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L27164)

```diff
-               if (await this.appVersionPolicySettled, (0, Se.i)()) return void await this.logIn(II);
+               if (await this.appVersionPolicySettled, (0, KF.g)()) return void await this.logIn(VV);
```

#### 1620. `bundles/bloxd.io/main.js` (Changed code · before: `L27169` → after: `L27191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L27191) · [Before (L27169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L27169)

```diff
-               this.held = LI, (0, Se.m)((() => {
+               this.held = GV, (0, KF.i)((() => {
```

#### 1621. `bundles/bloxd.io/main.js` (Changed code · before: `L27182` → after: `L27204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L27204) · [Before (L27182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L27182)

```diff
-               } else console.log(`Dropping a late Game Center sign-in: ${LI}`)
+               } else console.log(`Dropping a late Game Center sign-in: ${GV}`)
```

#### 1622. `bundles/bloxd.io/main.js` (Changed code · before: `L27185` → after: `L27207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L27207) · [Before (L27185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L27185)

```diff
-               return (0, ae.o)(this.bridge, fI.b.GAME_CENTER) ? null !== TL.e.get("appUpdateStoreUrl") ? "the app must update first" : (0, Ge.i)(II) ? "the player kept playing as a guest" : null !== TL.e.get("gameAccountSwitchPrompt") ? "the player is already asked to switch acco … [truncated]
+               return (0, lF.x)(this.bridge, yV.d.GAME_CENTER) ? null !== MG.e.get("appUpdateStoreUrl") ? "the app must update first" : (0, IF.h)(VV) ? "the player kept playing as a guest" : null !== MG.e.get("gameAccountSwitchPrompt") ? "the player is already asked to switch acco … [truncated]
```

#### 1623. `bundles/bloxd.io/main.js` (Changed code · before: `L27194` → after: `L27216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L27216) · [Before (L27194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L27194)

```diff
-             return II.currentType() === fI.b.ANONYMOUS && (0, Se.i)()
+             return VV.currentType() === yV.d.ANONYMOUS && (0, KF.g)()
```

#### 1624. `bundles/bloxd.io/main.js` (Changed code · before: `L27211` → after: `L27233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L27233) · [Before (L27211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L27211)

```diff
-               }), this.silentLink = new fe.c(LI, {
+               }), this.silentLink = new yF.b(GV, {
```

#### 1625. `bundles/bloxd.io/main.js` (Changed code · before: `L27214` → after: `L27236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L27236) · [Before (L27214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L27214)

```diff
-               }), new ye(LI, eI, (II => this.logInLate(fI.b.GAME_CENTER, II)))
+               }), new XF(GV, FV, (VV => this.logInLate(yV.d.GAME_CENTER, VV)))
```

#### 1626. `bundles/bloxd.io/main.js` (Changed code · before: `L27220-L27221` → after: `L27242-L27243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27242-L27243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L27242-L27243) · [Before (L27220-L27221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L27220-L27221)

```diff
-                 const eI = (0, ae.f)(this.bridge);
-                 if (null === eI || (0, ae.j)()) return !1;
+                 const FV = (0, lF.k)(this.bridge);
+                 if (null === FV || (0, lF.r)()) return !1;
```

#### 1627. `bundles/bloxd.io/main.js` (Changed code · before: `L27225` → after: `L27247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L27247) · [Before (L27225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L27225)

```diff
-                 const AI = this.signInSilently(eI, (() => !LI || (0, Se.i)())).then((II => {
+                 const kV = this.signInSilently(FV, (() => !GV || (0, KF.g)())).then((VV => {
```

#### 1628. `bundles/bloxd.io/main.js` (Changed code · before: `L27229` → after: `L27251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L27251) · [Before (L27229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L27229)

```diff
-                     return null !== LI && (0, Ge.i)(LI.accountId) ? (console.log(`Not logging in with ${eI}: the player kept playing as a guest`), null) : LI
+                     return null !== GV && (0, IF.h)(GV.accountId) ? (console.log(`Not logging in with ${FV}: the player kept playing as a guest`), null) : GV
```

#### 1629. `bundles/bloxd.io/main.js` (Changed code · before: `L27236` → after: `L27258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L27258) · [Before (L27236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L27236)

```diff
-                 return "timedOut" === XI ? (console.warn(`No ${eI} sign-in within 6000ms, so starting as a guest`), AI.then((II => null !== II && this.logInLate(eI, II))), !1) : null !== XI && await this.logInSilently(eI, XI, {
+                 return "timedOut" === iV ? (console.warn(`No ${FV} sign-in within 6000ms, so starting as a guest`), kV.then((VV => null !== VV && this.logInLate(FV, VV))), !1) : null !== iV && await this.logInSilently(FV, iV, {
```

#### 1630. `bundles/bloxd.io/main.js` (Changed code · before: `L27246-L27247` → after: `L27268-L27269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27268-L27269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L27268-L27269) · [Before (L27246-L27247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L27246-L27247)

```diff
-               const eI = ae.d[II];
-               if (await this.appVersionPolicySettled, !(0, ae.o)(this.bridge, II)) throw new qL.e("unavailable");
+               const FV = lF.g[VV];
+               if (await this.appVersionPolicySettled, !(0, lF.x)(this.bridge, VV)) throw new xG.f("unavailable");
```

#### 1631. `bundles/bloxd.io/main.js` (Changed code · before: `L27249-L27251` → after: `L27271-L27273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27271-L27273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L27271-L27273) · [Before (L27249-L27251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L27249-L27251)

```diff
-                 const XI = await this.bridge.request(`${eI}.signIn`, {});
-                 if ((0, ue.j)(eI, XI), "reason" in XI) throw new qL.e(XI.reason);
-                 const aI = (0, Ke.c)(this.bridge, XI);
+                 const iV = await this.bridge.request(`${FV}.signIn`, {});
+                 if ((0, dF.m)(FV, iV), "reason" in iV) throw new xG.f(iV.reason);
+                 const lV = (0, fF.h)(this.bridge, iV);
```

#### 1632. `bundles/bloxd.io/main.js` (Changed code · before: `L27255` → after: `L27277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L27277) · [Before (L27255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L27255)

```diff
-                   throw "linkedElsewhere" === (0, bL.v)(SI) && (0, Ge.l)(aI.accountId, !1), SI
+                   throw "linkedElsewhere" === (0, bG.w)(KV) && (0, IF.i)(lV.accountId, !1), KV
```

#### 1633. `bundles/bloxd.io/main.js` (Changed code · before: `L27260` → after: `L27282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L27282) · [Before (L27260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L27260)

```diff
-                 return (0, Ge.l)(aI.accountId, !0), KI
+                 return (0, IF.i)(lV.accountId, !0), fV
```

#### 1634. `bundles/bloxd.io/main.js` (Changed code · before: `L27266-L27267` → after: `L27288-L27289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27288-L27289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L27288-L27289) · [Before (L27266-L27267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L27266-L27267)

```diff
-               (0, ae.f)(this.bridge) === II && ((0, ae.n)(), this.bridge.request(`${ae.d[II]}.signOut`, {}).catch((LI => {
-                 console.warn(`Failed to sign the app's ${II} sign-in out:`, LI)
+               (0, lF.k)(this.bridge) === VV && ((0, lF.v)(), this.bridge.request(`${lF.g[VV]}.signOut`, {}).catch((GV => {
+                 console.warn(`Failed to sign the app's ${VV} sign-in out:`, GV)
```

#### 1635. `bundles/bloxd.io/main.js` (Changed code · before: `L27271` → after: `L27293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L27293) · [Before (L27271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L27271)

```diff
-               const eI = ae.d[II];
+               const FV = lF.g[VV];
```

#### 1636. `bundles/bloxd.io/main.js` (Changed code · before: `L27273-L27278` → after: `L27295-L27300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27295-L27300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L27295-L27300) · [Before (L27273-L27278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L27273-L27278)

```diff
-                 if (await this.appVersionPolicySettled, !(0, ae.o)(this.bridge, II)) return console.log(`Not signing in with ${II}: the app version policy switches ${eI} off`), Te;
-                 if (II === fI.b.GAME_CENTER && (AI = this.bridge.appHello, XI = this.appIosMajor, "ios" === (null === AI || void 0 === AI ? void 0 : AI.platform) && (0, Xe.g)(AI.appVersion, "1.6.0") >= 0 && (null === XI || XI < 26) && !(0, ue.c)())) return console.log(`Not signin … [truncated]
-                 if (null !== TL.e.get("appUpdateStoreUrl")) return console.log(`Not signing in with ${II}: the app must update first`), Te;
-                 if (!LI()) return console.log(`Not signing in with ${II}: the player left the homepage or signed out while the app version policy loaded`), Te;
-                 const aI = await this.bridge.request(`${eI}.signInSilently`, {});
-                 return (0, ue.j)(eI, aI), "reason" in aI ? (console.log(`No silent ${II} sign-in: ${aI.reason}`), "dismissed" === aI.reason && (0, ae.n)(), {
+                 if (await this.appVersionPolicySettled, !(0, lF.x)(this.bridge, VV)) return console.log(`Not signing in with ${VV}: the app version policy switches ${FV} off`), MF;
+                 if (VV === yV.d.GAME_CENTER && (kV = this.bridge.appHello, iV = this.appIosMajor, "ios" === (null === kV || void 0 === kV ? void 0 : kV.platform) && (0, iF.i)(kV.appVersion, "1.6.0") >= 0 && (null === iV || iV < 26) && !(0, dF.e)())) return console.log(`Not signin … [truncated]
+                 if (null !== MG.e.get("appUpdateStoreUrl")) return console.log(`Not signing in with ${VV}: the app must update first`), MF;
+                 if (!GV()) return console.log(`Not signing in with ${VV}: the player left the homepage or signed out while the app version policy loaded`), MF;
+                 const lV = await this.bridge.request(`${FV}.signInSilently`, {});
+                 return (0, dF.m)(FV, lV), "reason" in lV ? (console.log(`No silent ${VV} sign-in: ${lV.reason}`), "dismissed" === lV.reason && (0, lF.v)(), {
```

#### 1637. `bundles/bloxd.io/main.js` (Changed code · before: `L27280` → after: `L27302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L27302) · [Before (L27280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L27280)

```diff
-                   asked: (0, ue.g)(aI)
+                   asked: (0, dF.i)(lV)
```

#### 1638. `bundles/bloxd.io/main.js` (Changed code · before: `L27282` → after: `L27304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L27304) · [Before (L27282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L27282)

```diff
-                   credential: (0, Ke.c)(this.bridge, aI),
+                   credential: (0, fF.h)(this.bridge, lV),
```

#### 1639. `bundles/bloxd.io/main.js` (Changed code · before: `L27286` → after: `L27308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L27308) · [Before (L27286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L27286)

```diff
-                 return console.warn(`The app's silent ${II} sign-in failed:`, aI), Te
+                 return console.warn(`The app's silent ${VV} sign-in failed:`, lV), MF
```

#### 1640. `bundles/bloxd.io/main.js` (Changed code · before: `L27311` → after: `L27333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L27333) · [Before (L27311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L27311)

```diff
-                 if (void 0 !== XI && fI.whamm !== XI) throw new qL.b(`The ${fI.type} login now goes to another account`);
+                 if (void 0 !== iV && yV.whamm !== iV) throw new xG.b(`The ${yV.type} login now goes to another account`);
```

#### 1641. `bundles/bloxd.io/main.js` (Changed code · before: `L27317` → after: `L27339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L27339) · [Before (L27317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L27317)

```diff
-                 return (0, Ge.h)(II.accountId) ? {
+                 return (0, IF.f)(VV.accountId) ? {
```

#### 1642. `bundles/bloxd.io/main.js` (Changed code · before: `L27324-L27325` → after: `L27346-L27347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27346-L27347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L27346-L27347) · [Before (L27324-L27325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L27324-L27325)

```diff
-                 const eI = (0, qL.r)(XI);
-                 return "switchNeedsConfirm" === (null === eI || void 0 === eI ? void 0 : eI.errorCode) ? this.offerSwitch(II, LI, eI.name) : null !== eI ? console.log(`The index server refused the silent ${II} login: ${eI.errorCode}`) : console.warn(`Failed to log in with ${II} a … [truncated]
+                 const FV = (0, xG.s)(iV);
+                 return "switchNeedsConfirm" === (null === FV || void 0 === FV ? void 0 : FV.errorCode) ? this.offerSwitch(VV, GV, FV.name) : null !== FV ? console.log(`The index server refused the silent ${VV} login: ${FV.errorCode}`) : console.warn(`Failed to log in with ${VV} a … [truncated]
```

#### 1643. `bundles/bloxd.io/main.js` (Changed code · before: `L27332-L27333` → after: `L27354-L27355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27354-L27355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L27354-L27355) · [Before (L27332-L27333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L27332-L27333)

```diff
-                   const eI = !(0, ae.j)() && He(LI);
-                   return eI || console.log(`Dropping a late ${II} sign-in`), eI
+                   const FV = !(0, lF.r)() && LF(GV);
+                   return FV || console.log(`Dropping a late ${VV} sign-in`), FV
```

#### 1644. `bundles/bloxd.io/main.js` (Changed code · before: `L27345` → after: `L27367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L27367) · [Before (L27345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L27345)

```diff
-                     }), (0, Ge.l)(LI.accountId, !0);
+                     }), (0, IF.i)(GV.accountId, !0);
```

#### 1645. `bundles/bloxd.io/main.js` (Changed code · before: `L27351` → after: `L27373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L27373) · [Before (L27351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L27351)

```diff
-                     }) || console.log(`Didn't switch to the ${II} account: the player is no longer a guest on the homepage`)
+                     }) || console.log(`Didn't switch to the ${VV} account: the player is no longer a guest on the homepage`)
```

#### 1646. `bundles/bloxd.io/main.js` (Changed code · before: `L27356` → after: `L27378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L27378) · [Before (L27356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L27356)

```diff
-                     }), (0, Ge.l)(LI.accountId, !1)
+                     }), (0, IF.i)(GV.accountId, !1)
```

#### 1647. `bundles/bloxd.io/main.js` (Changed code · before: `L27362-L27365` → after: `L27384-L27387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27384-L27387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L27384-L27387) · [Before (L27362-L27365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L27362-L27365)

```diff
-           var ce = eI(2478),
-             Je = eI(2455),
-             Be = eI(1887);
-           const he = `${fI.b.CRAZY_GAMES}:login:cg_page`;
+           var RF = FV(2600),
+             eF = FV(2571),
+             gF = FV(1996);
+           const YF = `${yV.d.CRAZY_GAMES}:login:cg_page`;
```

#### 1648. `bundles/bloxd.io/main.js` (Changed code · before: `L27385-L27386` → after: `L27407-L27408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27407-L27408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L27407-L27408) · [Before (L27385-L27386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L27385-L27386)

```diff
-               isOnHomepage: Se.i,
-               whenOnHomepage: Se.m,
+               isOnHomepage: KF.g,
+               whenOnHomepage: KF.i,
```

#### 1649. `bundles/bloxd.io/main.js` (Changed code · before: `L27402` → after: `L27424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L27424) · [Before (L27402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L27402)

```diff
-             await Promise.race([LI, (0, dL.c)("recaptcha_at_join_v1", {
+             await Promise.race([GV, (0, OG.d)("recaptcha_at_join_v1", {
```

#### 1650. `bundles/bloxd.io/main.js` (Changed code · before: `L27404` → after: `L27426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L27426) · [Before (L27404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L27404)

```diff
-             }).then((II => II ? null !== eI && void 0 !== eI ? eI : void 0 : LI))])
+             }).then((VV => VV ? null !== FV && void 0 !== FV ? FV : void 0 : GV))])
```

#### 1651. `bundles/bloxd.io/main.js` (Changed code · before: `L27407` → after: `L27429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L27429) · [Before (L27407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L27407)

```diff
-             return lI.b.getRecaptchaToken().catch((II => (console.error("Failed to get token via method B:", II), null)))
+             return BV.c.getRecaptchaToken().catch((VV => (console.error("Failed to get token via method B:", VV), null)))
```

#### 1652. `bundles/bloxd.io/main.js` (Changed code · before: `L27411` → after: `L27433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L27433) · [Before (L27411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L27411)

```diff
-             if ((0, oI.i)("pending"), await yL.appBridge.ready, xe && II.usesAppCheck() && await (de ??= new Promise((II => {
+             if ((0, QV.e)("pending"), await XG.appBridge.ready, SF && VV.usesAppCheck() && await (OF ??= new Promise((VV => {
```

#### 1653. `bundles/bloxd.io/main.js` (Changed code · before: `L27416` → after: `L27438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L27438) · [Before (L27416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L27416)

```diff
-               })), de), II.usesAppCheck()) return (0, oI.i)("appCheck"), lL(AI, eI);
+               })), OF), VV.usesAppCheck()) return (0, QV.e)("appCheck"), BG(kV, FV);
```

#### 1654. `bundles/bloxd.io/main.js` (Changed code · before: `L27424-L27425` → after: `L27446-L27447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27446-L27447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L27446-L27447) · [Before (L27424-L27425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L27424-L27425)

```diff
-               aI = (0, OI.l)();
-             aI && (0, nI.e)() || lI.b.preload();
+               lV = (0, CV.k)();
+             lV && (0, mV.b)() || BV.c.preload();
```

#### 1655. `bundles/bloxd.io/main.js` (Changed code · before: `L27428` → after: `L27450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L27450) · [Before (L27428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L27428)

```diff
-               (0, oI.i)("a");
+               (0, QV.e)("a");
```

#### 1656. `bundles/bloxd.io/main.js` (Changed code · before: `L27440-L27446` → after: `L27462-L27468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27462-L27468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L27462-L27468) · [Before (L27440-L27446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L27440-L27446)

```diff
-                 AI = (0, OI.v)(),
-                 aI = () => MI.k.whenTurnstileLoaded().then((() => AI ? MI.k.getTurnstileToken(II.whamm, LI, void 0, NI.b) : MI.k.getTurnstileToken(II.whamm, LI)));
-               XI.x.a = await (null !== eI && void 0 !== eI ? eI : aI()).catch((eI => {
-                 if (lI.b.preload(), !(0, NI.f)(eI)) throw eI;
-                 if ((0, OI.o)(), AI) throw eI;
-                 return console.error("Turnstile errored, checking with a new widget:", eI), SI = !0, MI.k.getTurnstileToken(II.whamm, LI, void 0, NI.b)
-               })).catch((II => (console.error("Failed to get token via method A:", II), (0, MI.g)(II) || (0, OI.p)(), null)))
+                 kV = (0, CV.t)(),
+                 lV = () => UV.h.whenTurnstileLoaded().then((() => kV ? UV.h.getTurnstileToken(VV.whamm, GV, void 0, JV.b) : UV.h.getTurnstileToken(VV.whamm, GV)));
+               iV.x.a = await (null !== FV && void 0 !== FV ? FV : lV()).catch((FV => {
+                 if (BV.c.preload(), !(0, JV.f)(FV)) throw FV;
+                 if ((0, CV.m)(), kV) throw FV;
+                 return console.error("Turnstile errored, checking with a new widget:", FV), KV = !0, UV.h.getTurnstileToken(VV.whamm, GV, void 0, JV.b)
+               })).catch((VV => (console.error("Failed to get token via method A:", VV), (0, UV.e)(VV) || (0, CV.p)(), null)))
```

#### 1657. `bundles/bloxd.io/main.js` (Changed code · before: `L27449` → after: `L27471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L27471) · [Before (L27449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L27449)

```diff
-             null !== XI.x.a ? XI.x.w = null !== (fI = null === (GI = (0, ZI.e)()) || void 0 === GI ? void 0 : GI.id) && void 0 !== fI ? fI : null : ((0, oI.i)(aI ? "a_b" : "b"), await Ce(II), XI.x.b = await we());
+             null !== iV.x.a ? iV.x.w = null !== (yV = null === (IV = (0, EV.e)()) || void 0 === IV ? void 0 : IV.id) && void 0 !== yV ? yV : null : ((0, QV.e)(lV ? "a_b" : "b"), await tF(VV), iV.x.b = await qF());
```

#### 1658. `bundles/bloxd.io/main.js` (Changed code · before: `L27451-L27453` → after: `L27473-L27475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27473-L27475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L27473-L27475) · [Before (L27451-L27453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L27451-L27453)

```diff
-               yI = null !== XI.x.a ? SI ? "a_retry_a" : "a" : aI ? uI : "b";
-             for (const KI in XI.x)(0, EI.G)(XI.x[KI]) && delete XI.x[KI];
-             if (0 === Object.keys(XI.x).length) throw new DL.d("No anti-bot token, as both methods failed");
+               XV = null !== iV.x.a ? KV ? "a_retry_a" : "a" : lV ? dV : "b";
+             for (const fV in iV.x)(0, vV.E)(iV.x[fV]) && delete iV.x[fV];
+             if (0 === Object.keys(iV.x).length) throw new DG.c("No anti-bot token, as both methods failed");
```

#### 1659. `bundles/bloxd.io/main.js` (Changed code · before: `L27458-L27459` → after: `L27480-L27481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27480-L27481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L27480-L27481) · [Before (L27458-L27459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L27458-L27459)

```diff
-               if ((0, EI.G)(XI.x.w) || !(HI instanceof KI.d) || 400 !== HI.httpCode) throw HI;
-               console.error("The index refused a code for the page's extra Turnstile widget's token:", HI), (0, oI.i)("a_b"), await Ce(II);
+               if ((0, vV.E)(iV.x.w) || !(LV instanceof fV.e) || 400 !== LV.httpCode) throw LV;
+               console.error("The index refused a code for the page's extra Turnstile widget's token:", LV), (0, QV.e)("a_b"), await tF(VV);
```

#### 1660. `bundles/bloxd.io/main.js` (Changed code · before: `L27461` → after: `L27483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L27483) · [Before (L27461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L27461)

```diff
-               if (null === LI) throw new DL.d("No anti-bot token, as the index refused the Turnstile widget and method B failed");
+               if (null === GV) throw new DG.c("No anti-bot token, as the index refused the Turnstile widget and method B failed");
```

#### 1661. `bundles/bloxd.io/main.js` (Changed code · before: `L27464` → after: `L27486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L27486) · [Before (L27464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L27464)

```diff
-               }, AI), (0, BL.m)(uI), TI
+               }, kV), (0, gG.v)(dV), MV
```

#### 1662. `bundles/bloxd.io/main.js` (Changed code · before: `L27466` → after: `L27488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L27488) · [Before (L27466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L27466)

```diff
-             return (0, BL.m)(yI), TI
+             return (0, gG.v)(XV), MV
```

#### 1663. `bundles/bloxd.io/main.js` (Changed code · before: `L27495` → after: `L27517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L27517) · [Before (L27495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L27495)

```diff
-               return this.prom.then((II => (this.isStored && (0, BL.m)("cached"), II.trafficCode)))
+               return this.prom.then((VV => (this.isStored && (0, gG.v)("cached"), VV.trafficCode)))
```

#### 1664. `bundles/bloxd.io/main.js` (Changed code · before: `L27505` → after: `L27527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L27527) · [Before (L27505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L27505)

```diff
-               return !!(0, OI.j)(LI, Date.now()) && (II(), this.hasDoneOneTimeCleanup = !0, !0)
+               return !!(0, CV.h)(GV, Date.now()) && (VV(), this.hasDoneOneTimeCleanup = !0, !0)
```

#### 1665. `bundles/bloxd.io/main.js` (Changed code · before: `L27514` → after: `L27536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L27536) · [Before (L27514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L27514)

```diff
-                 const eI = JSON.parse(null !== (LI = FI.g.getItem(this.storageKey)) && void 0 !== LI ? LI : "{}");
+                 const FV = JSON.parse(null !== (GV = aV.j.getItem(this.storageKey)) && void 0 !== GV ? GV : "{}");
```

#### 1666. `bundles/bloxd.io/main.js` (Changed code · before: `L27525` → after: `L27547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L27547) · [Before (L27525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L27525)

```diff
-               this.hadFreshCodeAtBoot = !(0, OI.g)(II, Date.now()), this.hadAccountCodeAtBoot = (0, OI.e)(II), HL.c || (0, OI.l)() && (this.hadFreshCodeAtBoot || (0, DI.e)()) || lI.b.preload()
+               this.hadFreshCodeAtBoot = !(0, CV.e)(VV, Date.now()), this.hadAccountCodeAtBoot = (0, CV.b)(VV), LG.d || (0, CV.k)() && (this.hadFreshCodeAtBoot || (0, DV.e)()) || BV.c.preload()
```

#### 1667. `bundles/bloxd.io/main.js` (Changed code · before: `L27530` → after: `L27552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L27552) · [Before (L27530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L27530)

```diff
-               let XI = null !== (eI = this.cache[AI]) && void 0 !== eI ? eI : null;
+               let iV = null !== (FV = this.cache[kV]) && void 0 !== FV ? FV : null;
```

#### 1668. `bundles/bloxd.io/main.js` (Changed code · before: `L27569` → after: `L27591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L27591) · [Before (L27569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L27569)

```diff
-               return null === II.whamm ? null : (0, OI.t)(II.whamm, II.type)
+               return null === VV.whamm ? null : (0, CV.s)(VV.whamm, VV.type)
```

#### 1669. `bundles/bloxd.io/main.js` (Changed code · before: `L27577` → after: `L27599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L27599) · [Before (L27577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L27577)

```diff
-               FI.g.setItem(this.storageKey, JSON.stringify(II))
+               aV.j.setItem(this.storageKey, JSON.stringify(VV))
```

#### 1670. `bundles/bloxd.io/main.js` (Changed code · before: `L27582` → after: `L27604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L27604) · [Before (L27582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L27582)

```diff
-               null !== (null !== (LI = this.cache[eI]) && void 0 !== LI ? LI : null) && (delete this.cache[eI], this.onCacheUpdated())
+               null !== (null !== (GV = this.cache[FV]) && void 0 !== GV ? GV : null) && (delete this.cache[FV], this.onCacheUpdated())
```

#### 1671. `bundles/bloxd.io/main.js` (Changed code · before: `L27589` → after: `L27611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L27611) · [Before (L27589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L27589)

```diff
-             return null !== (II = null === (LI = We) || void 0 === LI ? void 0 : LI[1]) && void 0 !== II ? II : null
+             return null !== (VV = null === (GV = pF) || void 0 === GV ? void 0 : GV[1]) && void 0 !== VV ? VV : null
```

#### 1672. `bundles/bloxd.io/main.js` (Changed code · before: `L27594` → after: `L27616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L27616) · [Before (L27594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L27594)

```diff
-             const LI = FI.g.getItem("pendingRecentlyPlayedJoin");
+             const GV = aV.j.getItem("pendingRecentlyPlayedJoin");
```

#### 1673. `bundles/bloxd.io/main.js` (Changed code · before: `L27597-L27598` → after: `L27619-L27620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27619-L27620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L27619-L27620) · [Before (L27597-L27598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L27597-L27598)

```diff
-               AI = [LI[0], LI[1], LI[2], II ? eI : null, eI];
-             FI.g.setItem("pendingRecentlyPlayedJoin", AI)
+               kV = [GV[0], GV[1], GV[2], VV ? FV : null, FV];
+             aV.j.setItem("pendingRecentlyPlayedJoin", kV)
```

#### 1674. `bundles/bloxd.io/main.js` (Changed code · before: `L27612` → after: `L27634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L27634) · [Before (L27612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L27612)

```diff
-                 }, this._newPlayerDeal = pI, this._gifting = dI, this.whamm = null !== SI && void 0 !== SI ? SI : function(II) {
+                 }, this._newPlayerDeal = wV, this._gifting = OV, this.whamm = null !== KV && void 0 !== KV ? KV : function(VV) {
```

#### 1675. `bundles/bloxd.io/main.js` (Changed code · before: `L27614` → after: `L27636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L27636) · [Before (L27614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L27614)

```diff
-                   return II["3PSIDMC"] ? null === (LI = (0, AI.b)(II["3PSIDMC"])) || void 0 === LI ? void 0 : LI.x : null
+                   return VV["3PSIDMC"] ? null === (GV = (0, kV.e)(VV["3PSIDMC"])) || void 0 === GV ? void 0 : GV.x : null
```

#### 1676. `bundles/bloxd.io/main.js` (Changed code · before: `L27644` → after: `L27666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L27666) · [Before (L27644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L27644)

```diff
-               this.recentlyPlayedGames = II, FI.g.setItem("recentlyPlayedGames", II), this.publishUpdateIfCurrent()
+               this.recentlyPlayedGames = VV, aV.j.setItem("recentlyPlayedGames", VV), this.publishUpdateIfCurrent()
```

#### 1677. `bundles/bloxd.io/main.js` (Changed code · before: `L27647` → after: `L27669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L27669) · [Before (L27647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L27647)

```diff
-               We = [this.playerName, II, LI, null, Date.now()], FI.g.setItem("pendingRecentlyPlayedJoin", We), this.setRecentlyPlayedGames(BI(this.recentlyPlayedGames, II, LI))
+               pF = [this.playerName, VV, GV, null, Date.now()], aV.j.setItem("pendingRecentlyPlayedJoin", pF), this.setRecentlyPlayedGames(gV(this.recentlyPlayedGames, VV, GV))
```

#### 1678. `bundles/bloxd.io/main.js` (Changed code · before: `L27650` → after: `L27672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L27672) · [Before (L27650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L27650)

```diff
-               const II = FI.g.getItem("pendingRecentlyPlayedJoin");
+               const VV = aV.j.getItem("pendingRecentlyPlayedJoin");
```

#### 1679. `bundles/bloxd.io/main.js` (Changed code · before: `L27653` → after: `L27675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L27675) · [Before (L27653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L27653)

```diff
-               Date.now() - (null !== AI && void 0 !== AI ? AI : XI) >= 3e5 || aI()(KI, this.recentlyPlayedGames) ? FI.g.removeItem("pendingRecentlyPlayedJoin") : this.recentlyPlayedGames = KI
+               Date.now() - (null !== kV && void 0 !== kV ? kV : iV) >= 3e5 || lV()(fV, this.recentlyPlayedGames) ? aV.j.removeItem("pendingRecentlyPlayedJoin") : this.recentlyPlayedGames = fV
```

#### 1680. `bundles/bloxd.io/main.js` (Changed code · before: `L27657` → after: `L27679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L27679) · [Before (L27657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L27657)

```diff
-                 II === this && hI.i.zy("userContextUpdated", II)
+                 VV === this && YV.i.wX("userContextUpdated", VV)
```

#### 1681. `bundles/bloxd.io/main.js` (Changed code · before: `L27666` → after: `L27688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L27688) · [Before (L27666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L27666)

```diff
-               return this.isLoggedIn() && (0, OL.d)(II), II
+               return this.isLoggedIn() && (0, CG.c)(VV), VV
```

#### 1682. `bundles/bloxd.io/main.js` (Changed code · before: `L27669` → after: `L27691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L27691) · [Before (L27669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L27669)

```diff
-               return HL.c && this.appTrafficCodeOn && yL.appBridge.supports("appCheck")
+               return LG.d && this.appTrafficCodeOn && XG.appBridge.supports("appCheck")
```

#### 1683. `bundles/bloxd.io/main.js` (Changed code · before: `L27691` → after: `L27713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L27713) · [Before (L27691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L27691)

```diff
-               return this.availableUserContextTypes.some((LI => LI !== fI.b.ANONYMOUS && LI !== II))
+               return this.availableUserContextTypes.some((GV => GV !== yV.d.ANONYMOUS && GV !== VV))
```

#### 1684. `bundles/bloxd.io/main.js` (Changed code · before: `L27694` → after: `L27716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L27716) · [Before (L27694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L27694)

```diff
-               return null === this.type || this.type === fI.b.ANONYMOUS ? null : this.whamm
+               return null === this.type || this.type === yV.d.ANONYMOUS ? null : this.whamm
```

#### 1685. `bundles/bloxd.io/main.js` (Changed code · before: `L27743` → after: `L27765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L27765) · [Before (L27743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L27743)

```diff
-               return (0, JI.l)(this.ranks, this.getPlayerName(), uI.c)
+               return (0, eV.r)(this.ranks, this.getPlayerName(), dV.e)
```

#### 1686. `bundles/bloxd.io/main.js` (Changed code · before: `L27755` → after: `L27777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L27777) · [Before (L27755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L27755)

```diff
-               return MI.k.showWidgetPopupWhile(II), (0, BL.l)(II),
+               return UV.h.showWidgetPopupWhile(VV), (0, gG.u)(VV),
```

#### 1687. `bundles/bloxd.io/main.js` (Changed code · before: `L27761` → after: `L27783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L27783) · [Before (L27761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L27761)

```diff
-                     rL(`${jL.Lb}:${(0,oI.M)()}`, performance.now() - LI)
+                     HG(`${uG.Mb}:${(0,QV.J)()}`, performance.now() - GV)
```

#### 1688. `bundles/bloxd.io/main.js` (Changed code · before: `L27768` → after: `L27790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L27790) · [Before (L27768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L27768)

```diff
-                 (0, AL.c)(II) && se.getTrafficCode(this, "refetch").catch((() => {}))
+                 (0, kG.f)(VV) && cF.getTrafficCode(this, "refetch").catch((() => {}))
```

#### 1689. `bundles/bloxd.io/main.js` (Changed code · before: `L27792` → after: `L27814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L27814) · [Before (L27792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L27792)

```diff
-           }, null, [], !1, null, [], null, null, [], 0, yI.d, !1, !1, null, !1);
+           }, null, [], !1, null, [], null, null, [], 0, XV.f, !1, !1, null, !1);
```

#### 1690. `bundles/bloxd.io/main.js` (Changed code · before: `L27805` → after: `L27827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L27827) · [Before (L27805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L27805)

```diff
-               console.error("Failed to sign out of Firebase:", II), (0, ZL.Qp)(new Error("Failed to sign out of Firebase"), {
+               console.error("Failed to sign out of Firebase:", VV), (0, EG.Mw)(new Error("Failed to sign out of Firebase"), {
```

#### 1691. `bundles/bloxd.io/main.js` (Changed code · before: `L27811-L27812` → after: `L27833-L27834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27833-L27834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L27833-L27834) · [Before (L27811-L27812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L27811-L27812)

```diff
-               [fI.b.GOOGLE]: () => {
-                 Ze(fI.b.GOOGLE)
+               [yV.d.GOOGLE]: () => {
+                 EF(yV.d.GOOGLE)
```

#### 1692. `bundles/bloxd.io/main.js` (Changed code · before: `L27814` → after: `L27836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L27836) · [Before (L27814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L27814)

```diff
-               [fI.b.DISCORD]: () => {
+               [yV.d.DISCORD]: () => {
```

#### 1693. `bundles/bloxd.io/main.js` (Changed code · before: `L27819-L27821` → after: `L27841-L27843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27841-L27843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L27841-L27843) · [Before (L27819-L27821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L27819-L27821)

```diff
-               [fI.b.CRAZY_GAMES]: () => {},
-               [fI.b.APPLE]: () => {
-                 Ze(fI.b.APPLE)
+               [yV.d.CRAZY_GAMES]: () => {},
+               [yV.d.APPLE]: () => {
+                 EF(yV.d.APPLE)
```

#### 1694. `bundles/bloxd.io/main.js` (Changed code · before: `L27823-L27824` → after: `L27845-L27846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27845-L27846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L27845-L27846) · [Before (L27823-L27824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L27823-L27824)

```diff
-               [fI.b.MICROSOFT]: () => {
-                 Ze(fI.b.MICROSOFT)
+               [yV.d.MICROSOFT]: () => {
+                 EF(yV.d.MICROSOFT)
```

#### 1695. `bundles/bloxd.io/main.js` (Changed code · before: `L27826-L27828` → after: `L27848-L27850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27848-L27850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L27848-L27850) · [Before (L27826-L27828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L27826-L27828)

```diff
-               [fI.b.MSN]: () => {},
-               [fI.b.PLAY_GAMES]: () => {
-                 Ee().signOut(fI.b.PLAY_GAMES)
+               [yV.d.MSN]: () => {},
+               [yV.d.PLAY_GAMES]: () => {
+                 vF().signOut(yV.d.PLAY_GAMES)
```

#### 1696. `bundles/bloxd.io/main.js` (Changed code · before: `L27830-L27831` → after: `L27852-L27853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27852-L27853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L27852-L27853) · [Before (L27830-L27831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L27830-L27831)

```diff
-               [fI.b.GAME_CENTER]: () => {
-                 Ee().signOut(fI.b.GAME_CENTER)
+               [yV.d.GAME_CENTER]: () => {
+                 vF().signOut(yV.d.GAME_CENTER)
```

#### 1697. `bundles/bloxd.io/main.js` (Changed code · before: `L27835-L27839` → after: `L27857-L27861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27857-L27861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L27857-L27861) · [Before (L27835-L27839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L27835-L27839)

```diff
-               [fI.b.GOOGLE]: "/index/google/login",
-               [fI.b.APPLE]: "/index/apple/login",
-               [fI.b.MICROSOFT]: "/index/microsoft/login",
-               [fI.b.GAME_CENTER]: "/index/game-center/login",
-               [fI.b.PLAY_GAMES]: "/index/play-games/login"
+               [yV.d.GOOGLE]: "/index/google/login",
+               [yV.d.APPLE]: "/index/apple/login",
+               [yV.d.MICROSOFT]: "/index/microsoft/login",
+               [yV.d.GAME_CENTER]: "/index/game-center/login",
+               [yV.d.PLAY_GAMES]: "/index/play-games/login"
```

#### 1698. `bundles/bloxd.io/main.js` (Changed code · before: `L27854-L27855` → after: `L27876-L27877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27876-L27877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L27876-L27877) · [Before (L27854-L27855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L27854-L27855)

```diff
-                   const eI = null !== (II = this.userContexts.get(this.currentUserContextType)) && void 0 !== II ? II : De;
-                   se.markPagePlayer(eI), eI.prefetchDeferredTrafficCode(), (0, iL.setClientAnalyticsUserContext)(null !== (LI = this.userContexts.get(this.currentUserContextType)) && void 0 !== LI ? LI : null), hI.i.zy("userContextUpdated", eI), this.isCurrentUserContextUpdating  … [truncated]
+                   const FV = null !== (VV = this.userContexts.get(this.currentUserContextType)) && void 0 !== VV ? VV : DF;
+                   cF.markPagePlayer(FV), FV.prefetchDeferredTrafficCode(), (0, ZG.setClientAnalyticsUserContext)(null !== (GV = this.userContexts.get(this.currentUserContextType)) && void 0 !== GV ? GV : null), YV.i.wX("userContextUpdated", FV), this.isCurrentUserContextUpdating  … [truncated]
```

#### 1699. `bundles/bloxd.io/main.js` (Changed code · before: `L27865` → after: `L27887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L27887) · [Before (L27865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L27865)

```diff
-                   return null !== (II = this.userContexts.get(this.currentUserContextType)) && void 0 !== II ? II : null
+                   return null !== (VV = this.userContexts.get(this.currentUserContextType)) && void 0 !== VV ? VV : null
```

#### 1700. `bundles/bloxd.io/main.js` (Changed code · before: `L27867` → after: `L27889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L27889) · [Before (L27867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L27867)

```diff
-                 loadGuest: () => this.getOrCreateUserContext(fI.b.ANONYMOUS, ze.LOGIN),
+                 loadGuest: () => this.getOrCreateUserContext(yV.d.ANONYMOUS, oF.LOGIN),
```

#### 1701. `bundles/bloxd.io/main.js` (Changed code · before: `L27872` → after: `L27894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L27894) · [Before (L27872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L27872)

```diff
-                   const AI = await this.getOrCreateUserContext(fI.b.ANONYMOUS, ze.LOGIN);
+                   const kV = await this.getOrCreateUserContext(yV.d.ANONYMOUS, oF.LOGIN);
```

#### 1702. `bundles/bloxd.io/main.js` (Changed code · before: `L27886` → after: `L27908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L27908) · [Before (L27886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L27886)

```diff
-                   this.userContexts.set(II.type, II), this.onFirstUserContext(II), FI.g.setItem("recentlyPlayedGames", II.getRecentlyPlayedGames()), this.updateCurrentUserContext(II.type)
+                   this.userContexts.set(VV.type, VV), this.onFirstUserContext(VV), aV.j.setItem("recentlyPlayedGames", VV.getRecentlyPlayedGames()), this.updateCurrentUserContext(VV.type)
```

#### 1703. `bundles/bloxd.io/main.js` (Changed code · before: `L27900` → after: `L27922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L27922) · [Before (L27900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L27900)

```diff
-               this.isCurrentUserContextUpdating || (this.isCurrentUserContextUpdating = !0, hI.i.zy("userContextIsUpdating"))
+               this.isCurrentUserContextUpdating || (this.isCurrentUserContextUpdating = !0, YV.i.wX("userContextIsUpdating"))
```

#### 1704. `bundles/bloxd.io/main.js` (Changed code · before: `L27919` → after: `L27941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L27941) · [Before (L27919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L27919)

```diff
-               return await this.synchronize((async () => this.currentUserContextType !== fI.b.ANONYMOUS ? (console.log("CrazyGames login on CrazyGames ignored: the player is", this.currentUserContextType), "ignored") : this.hadCrazyGamesUser ? (console.log("CrazyGames login on Cr … [truncated]
+               return await this.synchronize((async () => this.currentUserContextType !== yV.d.ANONYMOUS ? (console.log("CrazyGames login on CrazyGames ignored: the player is", this.currentUserContextType), "ignored") : this.hadCrazyGamesUser ? (console.log("CrazyGames login on Cr … [truncated]
```

#### 1705. `bundles/bloxd.io/main.js` (Changed code · before: `L27925` → after: `L27947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L27947) · [Before (L27925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L27925)

```diff
-                 throw console.error(`Failed to set current user context to ${II}:`, LI.message), eI !== ze.LINK && YI.e.reloadIfScheduled(), this.currentUserContextType === II ? this.updateCurrentUserContext(null) : this.updateCurrentUserContext(this.currentUserContextType), LI
+                 throw console.error(`Failed to set current user context to ${VV}:`, GV.message), FV !== oF.LINK && PV.i.reloadIfScheduled(), this.currentUserContextType === VV ? this.updateCurrentUserContext(null) : this.updateCurrentUserContext(this.currentUserContextType), GV
```

#### 1706. `bundles/bloxd.io/main.js` (Changed code · before: `L27935` → after: `L27957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L27957) · [Before (L27935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L27935)

```diff
-                 null === this.tryGetUserContext(fI.b.ANONYMOUS) && await this.createUserContext(fI.b.ANONYMOUS, ze.LOGIN, !1, !1, !0)
+                 null === this.tryGetUserContext(yV.d.ANONYMOUS) && await this.createUserContext(yV.d.ANONYMOUS, oF.LOGIN, !1, !1, !0)
```

#### 1707. `bundles/bloxd.io/main.js` (Changed code · before: `L27944-L27945` → after: `L27966-L27967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27966-L27967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L27966-L27967) · [Before (L27944-L27945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L27944-L27945)

```diff
-                 if (AI && this.onCurrentUserContextIsUpdating(), LI || (0, qI.e)() !== II || await (0, gI.o)(), !AI) return console.log("Sign Out pressed on an account the page has since left: keeping the page where it is"), void((null === (XI = this.userContexts.get(fI.b.ANONYMO … [truncated]
-                 await this.setCurrentUserContextNow(fI.b.ANONYMOUS, !0, ze.LOGIN, !1), this.userContexts.get(fI.b.ANONYMOUS).hasLogin() && (await (0, gI.o)(), await this.setCurrentUserContextNow(fI.b.ANONYMOUS, !0, ze.LOGIN, !1))
+                 if (kV && this.onCurrentUserContextIsUpdating(), GV || (0, xV.b)() !== VV || await (0, NV.o)(), !kV) return console.log("Sign Out pressed on an account the page has since left: keeping the page where it is"), void((null === (iV = this.userContexts.get(yV.d.ANONYMO … [truncated]
+                 await this.setCurrentUserContextNow(yV.d.ANONYMOUS, !0, oF.LOGIN, !1), this.userContexts.get(yV.d.ANONYMOUS).hasLogin() && (await (0, NV.o)(), await this.setCurrentUserContextNow(yV.d.ANONYMOUS, !0, oF.LOGIN, !1))
```

#### 1708. `bundles/bloxd.io/main.js` (Changed code · before: `L27949-L27950` → after: `L27971-L27972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27971-L27972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L27971-L27972) · [Before (L27949-L27950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L27949-L27950)

```diff
-               const II = this.userContexts.get(fI.b.ANONYMOUS);
-               return (null === II || void 0 === II ? void 0 : II.whamm) === (0, qI.e)() && II.whamm !== this.currentAccountId() && !II.hasLogin()
+               const VV = this.userContexts.get(yV.d.ANONYMOUS);
+               return (null === VV || void 0 === VV ? void 0 : VV.whamm) === (0, xV.b)() && VV.whamm !== this.currentAccountId() && !VV.hasLogin()
```

#### 1709. `bundles/bloxd.io/main.js` (Changed code · before: `L27954` → after: `L27976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L27976) · [Before (L27954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L27954)

```diff
-               return null !== (II = null === (LI = this.userContexts.get(this.currentUserContextType)) || void 0 === LI ? void 0 : LI.whamm) && void 0 !== II ? II : null
+               return null !== (VV = null === (GV = this.userContexts.get(this.currentUserContextType)) || void 0 === GV ? void 0 : GV.whamm) && void 0 !== VV ? VV : null
```

#### 1710. `bundles/bloxd.io/main.js` (Changed code · before: `L27960` → after: `L27982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L27982) · [Before (L27960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L27960)

```diff
-               null !== LI && (0, GI.e)(LI) && await Ee().refresh.refreshIfDue(LI, this.userContexts.get(LI));
+               null !== GV && (0, IV.d)(GV) && await vF().refresh.refreshIfDue(GV, this.userContexts.get(GV));
```

#### 1711. `bundles/bloxd.io/main.js` (Changed code · before: `L27963` → after: `L27985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L27985) · [Before (L27963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L27963)

```diff
-                 if ((0, GI.e)(this.currentUserContextType)) return this.userContexts.get(this.currentUserContextType);
+                 if ((0, IV.d)(this.currentUserContextType)) return this.userContexts.get(this.currentUserContextType);
```

#### 1712. `bundles/bloxd.io/main.js` (Changed code · before: `L27969` → after: `L27991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L27991) · [Before (L27969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L27969)

```diff
-                   throw console.error("Failed to get current user context:", II.message), YI.e.reloadIfScheduled(), this.updateCurrentUserContext(null), II
+                   throw console.error("Failed to get current user context:", VV.message), PV.i.reloadIfScheduled(), this.updateCurrentUserContext(null), VV
```

#### 1713. `bundles/bloxd.io/main.js` (Changed code · before: `L27990` → after: `L28012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L28012) · [Before (L27990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L27990)

```diff
-               return null !== (II = this.peekCurrentUserContext()) && void 0 !== II ? II : eI
+               return null !== (VV = this.peekCurrentUserContext()) && void 0 !== VV ? VV : FV
```

#### 1714. `bundles/bloxd.io/main.js` (Changed code · before: `L27997` → after: `L28019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L28019) · [Before (L27997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L27997)

```diff
-               return this.isCurrentUserContextUpdating || null === this.currentUserContextType ? null : null !== (II = this.userContexts.get(this.currentUserContextType)) && void 0 !== II ? II : null
+               return this.isCurrentUserContextUpdating || null === this.currentUserContextType ? null : null !== (VV = this.userContexts.get(this.currentUserContextType)) && void 0 !== VV ? VV : null
```

#### 1715. `bundles/bloxd.io/main.js` (Changed code · before: `L28009` → after: `L28031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L28031) · [Before (L28009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L28009)

```diff
-               return null !== (eI = this.tryGetUserContext(II)) && void 0 !== eI ? eI : await this.createUserContext(II, LI, AI)
+               return null !== (FV = this.tryGetUserContext(VV)) && void 0 !== FV ? FV : await this.createUserContext(VV, GV, kV)
```

#### 1716. `bundles/bloxd.io/main.js` (Changed code · before: `L28013` → after: `L28035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L28035) · [Before (L28013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L28013)

```diff
-               return LI && !((0, GI.e)(II) ? LI.isPastHardExpiry() : LI.hasExpired()) ? LI : null
+               return GV && !((0, IV.d)(VV) ? GV.isPastHardExpiry() : GV.hasExpired()) ? GV : null
```

#### 1717. `bundles/bloxd.io/main.js` (Changed code · before: `L28019-L28020` → after: `L28041-L28042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28041-L28042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L28041-L28042) · [Before (L28019-L28020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L28019-L28020)

```diff
-               if (LI === ze.LINK && II === this.currentUserContextType) throw new Error(`Cannot link to the same user context type: ${II}`);
-               if ((0, GI.e)(II)) throw new Error(`${II} logs in only through GameAccountLogin`);
+               if (GV === oF.LINK && VV === this.currentUserContextType) throw new Error(`Cannot link to the same user context type: ${VV}`);
+               if ((0, IV.d)(VV)) throw new Error(`${VV} logs in only through GameAccountLogin`);
```

#### 1718. `bundles/bloxd.io/main.js` (Changed code · before: `L28024` → after: `L28046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L28046) · [Before (L28024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L28024)

```diff
-                       return this.getOrCreateUserContext(fI.b.ANONYMOUS, LI);
+                       return this.getOrCreateUserContext(yV.d.ANONYMOUS, GV);
```

#### 1719. `bundles/bloxd.io/main.js` (Changed code · before: `L28029` → after: `L28051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L28051) · [Before (L28029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L28029)

```diff
-                 KI = II === fI.b.CRAZY_GAMES;
+                 fV = VV === yV.d.CRAZY_GAMES;
```

#### 1720. `bundles/bloxd.io/main.js` (Changed code · before: `L28032` → after: `L28054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L28054) · [Before (L28032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L28032)

```diff
-                   case fI.b.ANONYMOUS:
+                   case yV.d.ANONYMOUS:
```

#### 1721. `bundles/bloxd.io/main.js` (Changed code · before: `L28037-L28039` → after: `L28059-L28061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28059-L28061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L28059-L28061) · [Before (L28037-L28039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L28037-L28039)

```diff
-                   case fI.b.GOOGLE:
-                   case fI.b.APPLE:
-                   case fI.b.MICROSOFT: {
+                   case yV.d.GOOGLE:
+                   case yV.d.APPLE:
+                   case yV.d.MICROSOFT: {
```

#### 1722. `bundles/bloxd.io/main.js` (Changed code · before: `L28075` → after: `L28097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L28097) · [Before (L28075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L28075)

```diff
-                     return await aA(II, new Je.c(SI), KI, LI)
+                     return await lk(VV, new eF.b(KV), fV, GV)
```

#### 1723. `bundles/bloxd.io/main.js` (Changed code · before: `L28077` → after: `L28099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L28099) · [Before (L28077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L28077)

```diff
-                   case fI.b.DISCORD: {
+                   case yV.d.DISCORD: {
```

#### 1724. `bundles/bloxd.io/main.js` (Changed code · before: `L28096` → after: `L28118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L28118) · [Before (L28096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L28096)

```diff
-                           if ((0, tL.e)(II)) throw new IA(fI.b.DISCORD, fI.e, {
+                           if ((0, sG.c)(VV)) throw new Vk(yV.d.DISCORD, yV.f, {
```

#### 1725. `bundles/bloxd.io/main.js` (Changed code · before: `L28113-L28114` → after: `L28135-L28136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28135-L28136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L28135-L28136) · [Before (L28113-L28114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L28113-L28114)

```diff
-                           LI = (0, tL.e)(KI);
-                         throw new IA(fI.b.DISCORD, LI ? fI.e : null !== (aI = null === KI || void 0 === KI ? void 0 : KI.error) && void 0 !== aI ? aI : null === KI || void 0 === KI ? void 0 : KI.message, {
+                           GV = (0, sG.c)(fV);
+                         throw new Vk(yV.d.DISCORD, GV ? yV.f : null !== (lV = null === fV || void 0 === fV ? void 0 : fV.error) && void 0 !== lV ? lV : null === fV || void 0 === fV ? void 0 : fV.message, {
```

#### 1726. `bundles/bloxd.io/main.js` (Changed code · before: `L28127` → after: `L28149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L28149) · [Before (L28127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L28127)

```diff
-                   case fI.b.CRAZY_GAMES: {
+                   case yV.d.CRAZY_GAMES: {
```

#### 1727. `bundles/bloxd.io/main.js` (Changed code · before: `L28131` → after: `L28153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L28153) · [Before (L28131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L28131)

```diff
-                     if (null === eI) throw (0, bL.l)(null !== (KI = jI.bloxdSdkManager.crazyGamesUnavailableReason()) && void 0 !== KI ? KI : "unknown", !II);
+                     if (null === FV) throw (0, bG.m)(null !== (fV = uV.bloxdSdkManager.crazyGamesUnavailableReason()) && void 0 !== fV ? fV : "unknown", !VV);
```

#### 1728. `bundles/bloxd.io/main.js` (Changed code · before: `L28135-L28136` → after: `L28157-L28158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28157-L28158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L28157-L28158) · [Before (L28135-L28136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L28135-L28136)

```diff
-                       if (!II) throw new IA(fI.b.CRAZY_GAMES, "No CrazyGames token");
-                       return await GA(fI.b.CRAZY_GAMES, "/index/crazy-games/context", {
+                       if (!VV) throw new Vk(yV.d.CRAZY_GAMES, "No CrazyGames token");
+                       return await Ik(yV.d.CRAZY_GAMES, "/index/crazy-games/context", {
```

#### 1729. `bundles/bloxd.io/main.js` (Changed code · before: `L28139` → after: `L28161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L28161) · [Before (L28139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L28139)

```diff
-                     }(XI, SI), uI = GI.includes(fI.b.ANONYMOUS), yI = SI.availableUserContextTypes.includes(fI.b.CRAZY_GAMES), TI = AI ? null === (0, gI.e)() : await gI.j;
+                     }(iV, KV), dV = IV.includes(yV.d.ANONYMOUS), XV = KV.availableUserContextTypes.includes(yV.d.CRAZY_GAMES), MV = kV ? null === (0, NV.d)() : await NV.j;
```

#### 1730. `bundles/bloxd.io/main.js` (Changed code · before: `L28141` → after: `L28163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L28163) · [Before (L28141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L28141)

```diff
-                     if (TI ? (console.log("CrazyGames user type: first time"), HI = !0) : uI || yI ? (console.log("CrazyGames user type: automatic tie required"), HI = !0) : (console.log("CrazyGames user type: account not yet tied and requires prompt"), HI = await eI.doesUserWant … [truncated]
+                     if (MV ? (console.log("CrazyGames user type: first time"), LV = !0) : dV || XV ? (console.log("CrazyGames user type: automatic tie required"), LV = !0) : (console.log("CrazyGames user type: account not yet tied and requires prompt"), LV = await FV.doesUserWant … [truncated]
```

#### 1731. `bundles/bloxd.io/main.js` (Changed code · before: `L28146-L28147` → after: `L28168-L28169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28168-L28169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L28168-L28169) · [Before (L28146-L28147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L28146-L28147)

```diff
-                       if (!II) throw new IA(fI.b.CRAZY_GAMES, "No CrazyGames token");
-                       return await uA(fI.b.CRAZY_GAMES, "/index/crazy-games/login", {
+                       if (!VV) throw new Vk(yV.d.CRAZY_GAMES, "No CrazyGames token");
+                       return await dk(yV.d.CRAZY_GAMES, "/index/crazy-games/login", {
```

#### 1732. `bundles/bloxd.io/main.js` (Changed code · before: `L28154` → after: `L28176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L28176) · [Before (L28154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L28154)

```diff
-                   case fI.b.MSN: {
+                   case yV.d.MSN: {
```

#### 1733. `bundles/bloxd.io/main.js` (Changed code · before: `L28158-L28159` → after: `L28180-L28181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28180-L28181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L28180-L28181) · [Before (L28158-L28159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L28158-L28159)

```diff
-                     }, KI = (await GA(fI.b.MSN, "/index/msn/context", XI, AI)).includes(fI.b.ANONYMOUS);
-                     return await uA(fI.b.MSN, "/index/msn/login", {
+                     }, fV = (await Ik(yV.d.MSN, "/index/msn/context", iV, kV)).includes(yV.d.ANONYMOUS);
+                     return await dk(yV.d.MSN, "/index/msn/login", {
```

#### 1734. `bundles/bloxd.io/main.js` (Changed code · before: `L28166` → after: `L28188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L28188) · [Before (L28166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L28166)

```diff
-                     throw new Error(`Unknown user context type: ${II}`)
+                     throw new Error(`Unknown user context type: ${VV}`)
```

#### 1735. `bundles/bloxd.io/main.js` (Changed code · before: `L28170-L28171` → after: `L28192-L28193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28192-L28193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L28192-L28193) · [Before (L28170-L28171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L28170-L28171)

```diff
-               })).then((LI => (this.userContexts.set(II, LI), FI.g.setItem("recentlyPlayedGames", LI.getRecentlyPlayedGames()), this.onFirstUserContext(LI), LI))).catch((LI => {
-                 throw this.userContexts.delete(II), new Error(`Failed to create ${II} user context: ${LI.message}`, {
+               })).then((GV => (this.userContexts.set(VV, GV), aV.j.setItem("recentlyPlayedGames", GV.getRecentlyPlayedGames()), this.onFirstUserContext(GV), GV))).catch((GV => {
+                 throw this.userContexts.delete(VV), new Error(`Failed to create ${VV} user context: ${GV.message}`, {
```

#### 1736. `bundles/bloxd.io/main.js` (Changed code · before: `L28179` → after: `L28201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L28201) · [Before (L28179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L28179)

```diff
-             return ie ??= new ve((II => Ve.runLoginJob(II)), yL.appBridge, RL.d, (0, Ae.d)(Ae.n)), ie
+             return ZF ??= new jF((VV => WF.runLoginJob(VV)), XG.appBridge, nG.d, (0, kF.c)(kF.k)), ZF
```

#### 1737. `bundles/bloxd.io/main.js` (Changed code · before: `L28185` → after: `L28207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L28207) · [Before (L28185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L28185)

```diff
-               null !== LI.type && (hI.i.unsubscribe(II), console.log(`Boot login: ${LI.type}, set ${Math.round(performance.now())} ms after page start`))
+               null !== GV.type && (YV.i.unsubscribe(VV), console.log(`Boot login: ${GV.type}, set ${Math.round(performance.now())} ms after page start`))
```

#### 1738. `bundles/bloxd.io/main.js` (Changed code · before: `L28190-L28191` → after: `L28212-L28213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28212-L28213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L28212-L28213) · [Before (L28190-L28191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L28190-L28191)

```diff
-               if (null !== IL || II || (0, tI.isMobileApp)() || (0, RI.isDiscordClient)() || !(0, OI.l)()) return;
-               const LI = (0, gI.h)((0, gI.k)());
+               if (null !== VG || VV || (0, sV.isMobileApp)() || (0, nV.isDiscordClient)() || !(0, CV.k)()) return;
+               const GV = (0, NV.f)((0, NV.l)());
```

#### 1739. `bundles/bloxd.io/main.js` (Changed code · before: `L28197` → after: `L28219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L28219) · [Before (L28197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L28197)

```diff
-                   token: MI.k.whenTurnstileLoaded().then((() => (0, OI.v)() ? MI.k.getTurnstileToken(LI, "boot", eI.signal, NI.b) : MI.k.getTurnstileToken(LI, "boot", eI.signal))).then((II => (AI.issuedAt = Date.now(), II))),
+                   token: UV.h.whenTurnstileLoaded().then((() => (0, CV.t)() ? UV.h.getTurnstileToken(GV, "boot", FV.signal, JV.b) : UV.h.getTurnstileToken(GV, "boot", FV.signal))).then((VV => (kV.issuedAt = Date.now(), VV))),
```

#### 1740. `bundles/bloxd.io/main.js` (Changed code · before: `L28202-L28203` → after: `L28224-L28225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28224-L28225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L28224-L28225) · [Before (L28202-L28203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L28202-L28203)

```diff
-                 AI.timedOut = (0, MI.g)(II)
-               })), (0, oI.i)("a"), IL = AI
+                 kV.timedOut = (0, UV.e)(VV)
+               })), (0, QV.e)("a"), VG = kV
```

#### 1741. `bundles/bloxd.io/main.js` (Changed code · before: `L28211-L28213` → after: `L28233-L28235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28233-L28235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L28233-L28235) · [Before (L28211-L28213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L28211-L28213)

```diff
-             null !== (null !== (II = await (null === KI || void 0 === KI ? void 0 : KI.getCurrentUser(fI.b.GOOGLE))) && void 0 !== II ? II : null) && aI.push(fI.b.GOOGLE);
-             null !== (null !== (LI = await (null === KI || void 0 === KI ? void 0 : KI.getCurrentUser(fI.b.APPLE))) && void 0 !== LI ? LI : null) && aI.push(fI.b.APPLE);
-             null !== (null !== (eI = await (null === KI || void 0 === KI ? void 0 : KI.getCurrentUser(fI.b.MICROSOFT))) && void 0 !== eI ? eI : null) && aI.push(fI.b.MICROSOFT);
+             null !== (null !== (VV = await (null === fV || void 0 === fV ? void 0 : fV.getCurrentUser(yV.d.GOOGLE))) && void 0 !== VV ? VV : null) && lV.push(yV.d.GOOGLE);
+             null !== (null !== (GV = await (null === fV || void 0 === fV ? void 0 : fV.getCurrentUser(yV.d.APPLE))) && void 0 !== GV ? GV : null) && lV.push(yV.d.APPLE);
+             null !== (null !== (FV = await (null === fV || void 0 === fV ? void 0 : fV.getCurrentUser(yV.d.MICROSOFT))) && void 0 !== FV ? FV : null) && lV.push(yV.d.MICROSOFT);
```

#### 1742. `bundles/bloxd.io/main.js` (Changed code · before: `L28216` → after: `L28238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L28238) · [Before (L28216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L28216)

```diff
-             null !== (null !== (AI = await (null === SI || void 0 === SI ? void 0 : SI.getCurrentUser().catch((II => (console.error("Failed to get the current CrazyGames user:", II), null))))) && void 0 !== AI ? AI : null) && aI.push(fI.b.CRAZY_GAMES);
+             null !== (null !== (kV = await (null === KV || void 0 === KV ? void 0 : KV.getCurrentUser().catch((VV => (console.error("Failed to get the current CrazyGames user:", VV), null))))) && void 0 !== kV ? kV : null) && lV.push(yV.d.CRAZY_GAMES);
```

#### 1743. `bundles/bloxd.io/main.js` (Changed code · before: `L28220` → after: `L28242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L28242) · [Before (L28220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L28220)

```diff
-               }(GI), aI.push(fI.b.DISCORD),
+               }(IV), lV.push(yV.d.DISCORD),
```

#### 1744. `bundles/bloxd.io/main.js` (Changed code · before: `L28225` → after: `L28247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L28247) · [Before (L28225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L28225)

```diff
-                     null !== II && hI.i.zy("discordContextUpdated", II)
+                     null !== VV && YV.i.wX("discordContextUpdated", VV)
```

#### 1745. `bundles/bloxd.io/main.js` (Changed code · before: `L28232` → after: `L28254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L28254) · [Before (L28232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L28232)

```diff
-               (await jI.bloxdSdkManager.discord()).hasCurrentUser() && aI.push(fI.b.DISCORD)
+               (await uV.bloxdSdkManager.discord()).hasCurrentUser() && lV.push(yV.d.DISCORD)
```

#### 1746. `bundles/bloxd.io/main.js` (Changed code · before: `L28235-L28236` → after: `L28257-L28258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28257-L28258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L28257-L28258) · [Before (L28235-L28236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L28235-L28236)

```diff
-             null !== (null !== (XI = await (null === uI || void 0 === uI ? void 0 : uI.getSignedInUser())) && void 0 !== XI ? XI : null) && aI.push(fI.b.MSN);
-             xe && (0 === aI.length && await yL.appBridge.ready, NL.b.markHomepageLoadEnd());
+             null !== (null !== (iV = await (null === dV || void 0 === dV ? void 0 : dV.getSignedInUser())) && void 0 !== iV ? iV : null) && lV.push(yV.d.MSN);
+             SF && (0 === lV.length && await XG.appBridge.ready, JG.c.markHomepageLoadEnd());
```

#### 1747. `bundles/bloxd.io/main.js` (Changed code · before: `L28242` → after: `L28264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L28264) · [Before (L28242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L28242)

```diff
-               console.error(`Failed to set initial user context to ${fI}:`, yI)
+               console.error(`Failed to set initial user context to ${yV}:`, XV)
```

#### 1748. `bundles/bloxd.io/main.js` (Changed code · before: `L28248` → after: `L28270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L28270) · [Before (L28248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L28248)

```diff
-           const re = hI.i.HJ("bloxdRequiresUpdate", (() => {
+           const HF = YV.i.jR("bloxdRequiresUpdate", (() => {
```

#### 1749. `bundles/bloxd.io/main.js` (Changed code · before: `L28256` → after: `L28278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L28278) · [Before (L28256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L28256)

```diff
-               hI.i.HJ("updateBloxd", (() => {
+               YV.i.jR("updateBloxd", (() => {
```

#### 1750. `bundles/bloxd.io/main.js` (Changed code · before: `L28264` → after: `L28286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L28286) · [Before (L28264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L28264)

```diff
-               [KI.U]: RI.subsiteUsed
+               [fV.O]: nV.subsiteUsed
```

#### 1751. `bundles/bloxd.io/main.js` (Changed code · before: `L28276-L28277` → after: `L28298-L28299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28298-L28299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L28298-L28299) · [Before (L28276-L28277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L28276-L28277)

```diff
-                 const LI = FI.b.getItem(II);
-                 return (0, FI.o)(LI) ? LI : KI[II.replaceAll("_", "").replace("Secure-", "")]
+                 const GV = aV.e.getItem(VV);
+                 return (0, aV.v)(GV) ? GV : fV[VV.replaceAll("_", "").replace("Secure-", "")]
```

#### 1752. `bundles/bloxd.io/main.js` (Changed code · before: `L28288` → after: `L28310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L28310) · [Before (L28288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L28288)

```diff
-             uI["3PSIDMCSP"] === KI["3PSIDMCSP"] && (uI["3PSIDMCSP"] = (0, AI.d)((0, QI.e)(SI.b))), (0, gI.v)(uI["3PSIDMC"], {
+             dV["3PSIDMCSP"] === fV["3PSIDMCSP"] && (dV["3PSIDMCSP"] = (0, kV.h)((0, rV.h)(KV.e))), (0, NV.u)(dV["3PSIDMC"], {
```

#### 1753. `bundles/bloxd.io/main.js` (Changed code · before: `L28290-L28291` → after: `L28312-L28313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28312-L28313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L28312-L28313) · [Before (L28290-L28291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L28290-L28291)

```diff
-             }), LI || NL.b.markHomepageLoadEnd(), Ye && (await qe, Ye = !1), hI.i.unsubscribe(re);
-             const TI = await SL((() => bI.post(uI["3PSIDMC"], ((II, eI) => (uI["3PSIDMC"] = II, JA(`${VI.clientSideServerUrls.indexUrl}/index/metrics/cookies`, null === te ? {} : {
+             }), GV || JG.c.markHomepageLoadEnd(), PF && (await xF, PF = !1), YV.i.unsubscribe(HF);
+             const MV = await KG((() => bV.post(dV["3PSIDMC"], ((VV, FV) => (dV["3PSIDMC"] = VV, ek(`${WV.clientSideServerUrls.indexUrl}/index/metrics/cookies`, null === sF ? {} : {
```

#### 1754. `bundles/bloxd.io/main.js` (Changed code · before: `L28297` → after: `L28319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L28319) · [Before (L28297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L28297)

```diff
-                 uI["3PSIDMC"] = (0, gI.z)()
+                 dV["3PSIDMC"] = (0, NV.x)()
```

#### 1755. `bundles/bloxd.io/main.js` (Changed code · before: `L28321` → after: `L28343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L28343) · [Before (L28321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L28321)

```diff
-             return uI["3PSIDMCPP"] = BI, (0, kI.g)(!0 === DI), new ne(fI.b.ANONYMOUS, null, HI, vI, cI, uI, null, JI, II, pI, null !== dI && void 0 !== dI ? dI : [], null !== CI && void 0 !== CI ? CI : null, null !== UI && void 0 !== UI ? UI : null, null !== sI && void 0 !== sI ? … [truncated]
+             return dV["3PSIDMCPP"] = gV, (0, hV.f)(!0 === DV), new mF(yV.d.ANONYMOUS, null, LV, jV, RV, dV, null, eV, VV, wV, null !== OV && void 0 !== OV ? OV : [], null !== tV && void 0 !== tV ? tV : null, null !== TV && void 0 !== TV ? TV : null, null !== cV && void 0 !== cV ? … [truncated]
```

#### 1756. `bundles/bloxd.io/main.js` (Changed code · before: `L28332` → after: `L28354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L28354) · [Before (L28332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L28332)

```diff
-           class IA extends bL.e {
+           class Vk extends bG.h {
```

#### 1757. `bundles/bloxd.io/main.js` (Changed code · before: `L28338` → after: `L28360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L28360) · [Before (L28338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L28338)

```diff
-               super(`Failed to log in with ${II}: ${LI}`, null !== (eI = AI.failure) && void 0 !== eI ? eI : "failed", LI, AI.providerCode), this.told = XI
+               super(`Failed to log in with ${VV}: ${GV}`, null !== (FV = kV.failure) && void 0 !== FV ? FV : "failed", GV, kV.providerCode), this.told = iV
```

#### 1758. `bundles/bloxd.io/main.js` (Changed code · before: `L28344-L28345` → after: `L28366-L28367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28366-L28367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L28366-L28367) · [Before (L28344-L28345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L28344-L28345)

```diff
-             if (AI === ze.LINK && eI.type === fI.b.ANONYMOUS && "linkedElsewhere" === (null === (XI = (0, qL.r)(LI)) || void 0 === XI ? void 0 : XI.errorCode)) throw new IA(II, "its login is on another account", {
-               forceSignOut: !(0, GI.e)(II),
+             if (kV === oF.LINK && FV.type === yV.d.ANONYMOUS && "linkedElsewhere" === (null === (iV = (0, xG.s)(GV)) || void 0 === iV ? void 0 : iV.errorCode)) throw new Vk(VV, "its login is on another account", {
+               forceSignOut: !(0, IV.d)(VV),
```

#### 1759. `bundles/bloxd.io/main.js` (Changed code · before: `L28372` → after: `L28394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L28394) · [Before (L28372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L28372)

```diff
-             const aI = (0, GI.e)(II);
+             const lV = (0, IV.d)(VV);
```

#### 1760. `bundles/bloxd.io/main.js` (Changed code · before: `L28374` → after: `L28396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L28396) · [Before (L28374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L28374)

```diff
-             const SI = await SL((() => JA(`${VI.clientSideServerUrls.indexUrl}${Qe[II]}`, (async () => ({
+             const KV = await KG((() => ek(`${WV.clientSideServerUrls.indexUrl}${rF[VV]}`, (async () => ({
```

#### 1761. `bundles/bloxd.io/main.js` (Changed code · before: `L28376` → after: `L28398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L28398) · [Before (L28376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L28376)

```diff
-                 throw KI = new(WI().AbortError)(II instanceof Error ? II : String(II)), KI
+                 throw fV = new(pV().AbortError)(VV instanceof Error ? VV : String(VV)), fV
```

#### 1762. `bundles/bloxd.io/main.js` (Changed code · before: `L28383` → after: `L28405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L28405) · [Before (L28383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L28383)

```diff
-                 if (II === fI.b.GAME_CENTER && (0, qL.j)(LI)) throw LI
+                 if (VV === yV.d.GAME_CENTER && (0, xG.k)(GV)) throw GV
```

#### 1763. `bundles/bloxd.io/main.js` (Changed code · before: `L28386` → after: `L28408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L28408) · [Before (L28386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L28386)

```diff
-               if (II !== fI.b.GAME_CENTER) throw je[II](), new bL.d(II)
+               if (VV !== yV.d.GAME_CENTER) throw uF[VV](), new bG.d(VV)
```

#### 1764. `bundles/bloxd.io/main.js` (Changed code · before: `L28389-L28391` → after: `L28411-L28413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28411-L28413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L28411-L28413) · [Before (L28389-L28391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L28389-L28391)

```diff
-               if (LA(II, LI, eI, AI), aI || LI === (null === (XI = KI) || void 0 === XI ? void 0 : XI.originalError) || LI instanceof bL.e) throw LI;
-               return console.error(`Bad response from the server when trying to login with ${II} Firebase:`, LI), {
-                 error: (0, qL.n)(LI, `An error occurred on ${II} login! Please report on discord what steps you took to get this error message.`)
+               if (Gk(VV, GV, FV, kV), lV || GV === (null === (iV = fV) || void 0 === iV ? void 0 : iV.originalError) || GV instanceof bG.h) throw GV;
+               return console.error(`Bad response from the server when trying to login with ${VV} Firebase:`, GV), {
+                 error: (0, xG.o)(GV, `An error occurred on ${VV} login! Please report on discord what steps you took to get this error message.`)
```

#### 1765. `bundles/bloxd.io/main.js` (Changed code · before: `L28394` → after: `L28416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L28416) · [Before (L28394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/main.js#L28394)

```diff
-             if (SI.error && aI) throw new qL.d(`The index server refused the ${II} credential: ${SI.error}`);
+             if (KV.error && lV) throw new xG.c(`The index server refused the ${VV} credential: ${KV.error}`);
```
