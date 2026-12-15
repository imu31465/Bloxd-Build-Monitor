# Changed — Bundle Modifications Report (Part 141 / 143)

- **Updated at**: `2026-12-15T20:42 JST`
- **Part**: `141 / 143` (**429** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 140](part-140.md) · [Part 142 →](part-142.md)

## `bloxd.io` · `bundles/bloxd.io/main.js` (v5qzeo.0542a4bb → bgtm8b.a4ed267c · continued)

- **File**: `bundles/bloxd.io/main.js` (2250 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6)

#### 1346. `bundles/bloxd.io/main.js` (Changed code · before: `L24084-L24087` → after: `L24084-L24087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24084-L24087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L24084-L24087) · [Before (L24084-L24087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L24084-L24087)

```diff
-               deviceMemory: null !== (YY = navigator.deviceMemory) && void 0 !== YY ? YY : null,
-               cores: null !== (QY = navigator.hardwareConcurrency) && void 0 !== QY ? QY : null,
-               jsHeapMiB: bY ? KQ(bY.NK) : null,
-               jsHeapLimitMiB: bY ? KQ(bY.sK) : null
+               deviceMemory: null !== (OO = navigator.deviceMemory) && void 0 !== OO ? OO : null,
+               cores: null !== (yO = navigator.hardwareConcurrency) && void 0 !== yO ? yO : null,
+               jsHeapMiB: EO ? Dy(EO.gR) : null,
+               jsHeapLimitMiB: EO ? Dy(EO.wR) : null
```

#### 1347. `bundles/bloxd.io/main.js` (Changed code · before: `L24108` → after: `L24108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L24108) · [Before (L24108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L24108)

```diff
-         }, , , , , , , , , (YY, QY, bY) => {
+         }, , , (OO, yO, EO) => {
```

#### 1348. `bundles/bloxd.io/main.js` (Changed code · before: `L24120-L24122` → after: `L24120-L24122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24120-L24122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L24120-L24122) · [Before (L24120-L24122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L24120-L24122)

```diff
-           var lY = bY(1171),
-             HY = bY(1271),
-             vY = bY(29);
+           var kO = EO(1048),
+             LO = EO(1140),
+             zO = EO(32);
```

#### 1349. `bundles/bloxd.io/main.js` (Changed code · before: `L24143-L24147` → after: `L24143-L24147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24143-L24147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L24143-L24147) · [Before (L24143-L24147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L24143-L24147)

```diff
-             let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : vY.m;
-             const QY = (0, HY.d)(YY, yY),
-               bY = null !== QY && (0, HY.g)(YY, yY),
-               qY = bY ? QY : (0, lY.f)();
-             (0, HY.k)(YY, yY, qY);
+             let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : zO.k;
+             const yO = (0, LO.c)(OO, HO),
+               EO = null !== yO && (0, LO.d)(OO, HO),
+               nO = EO ? yO : (0, kO.g)();
+             (0, LO.i)(OO, HO, nO);
```

#### 1350. `bundles/bloxd.io/main.js` (Changed code · before: `L24159-L24161` → after: `L24159-L24161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24159-L24161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L24159-L24161) · [Before (L24159-L24161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L24159-L24161)

```diff
-             let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : vY.m;
-             const QY = (0, HY.d)(YY, yY);
-             return null !== QY && (0, HY.g)(YY, yY) ? QY : null
+             let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : zO.k;
+             const yO = (0, LO.c)(OO, HO);
+             return null !== yO && (0, LO.d)(OO, HO) ? yO : null
```

#### 1351. `bundles/bloxd.io/main.js` (Changed code · before: `L24165-L24166` → after: `L24165-L24166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24165-L24166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L24165-L24166) · [Before (L24165-L24166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L24165-L24166)

```diff
-             let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : vY.m;
-             DY(), (0, HY.i)(QY, yY);
+             let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : zO.k;
+             RO(), (0, LO.f)(yO, HO);
```

#### 1352. `bundles/bloxd.io/main.js` (Changed code · before: `L24168` → after: `L24168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L24168) · [Before (L24168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L24168)

```diff
-               YY() ? (0, HY.g)(QY, yY) ? (0, HY.i)(QY, yY) : FY(QY) : pY === bY && DY()
+               OO() ? (0, LO.d)(yO, HO) ? (0, LO.f)(yO, HO) : wO(yO) : QO === EO && RO()
```

#### 1353. `bundles/bloxd.io/main.js` (Changed code · before: `L24210` → after: `L24210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L24210) · [Before (L24210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L24210)

```diff
-         }, , , , , , , , (YY, QY, bY) => {
+         }, , , , (OO, yO, EO) => {
```

#### 1354. `bundles/bloxd.io/main.js` (Changed code · before: `L24213-L24215` → after: `L24214-L24215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24214-L24215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L24214-L24215) · [Before (L24213-L24215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L24213-L24215)

```diff
-             g: () => vY,
-             i: () => qY,
-             k: () => BY
+             f: () => nO,
+             i: () => dO
```

#### 1355. `bundles/bloxd.io/main.js` (Changed code · before: `L24217` → after: `L24217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L24217) · [Before (L24217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L24217)

```diff
-           var lY = bY(446);
+           var kO = EO(404);
```

#### 1356. `bundles/bloxd.io/main.js` (Changed code · before: `L24221` → after: `L24221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L24221) · [Before (L24221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L24221)

```diff
-             return "string" === typeof bY && (0, lY.Mc)(bY) ? bY : null
+             return "string" === typeof EO && (0, kO.tc)(EO) ? EO : null
```

#### 1357. `bundles/bloxd.io/main.js` (Changed code · before: `L24236` → after: `L24236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L24236) · [Before (L24236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L24236)

```diff
-         }, , (YY, QY, bY) => {
+         }, , , , (OO, yO, EO) => {
```

#### 1358. `bundles/bloxd.io/main.js` (Changed code · before: `L24239` → after: `L24239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L24239) · [Before (L24239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L24239)

```diff
-             return null !== (YY = "v5qzeo") ? YY : ""
+             return null !== (OO = "bgtm8b") ? OO : ""
```

#### 1359. `bundles/bloxd.io/main.js` (Changed code · before: `L24249-L24250` → after: `L24249-L24250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24249-L24250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L24249-L24250) · [Before (L24249-L24250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L24249-L24250)

```diff
-             b: () => HY,
-             c: () => lY
+             e: () => LO,
+             i: () => kO
```

#### 1360. `bundles/bloxd.io/main.js` (Changed code · before: `L24252` → after: `L24252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L24252) · [Before (L24252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L24252)

```diff
-         }, , , (YY, QY, bY) => {
+         }, , , , , , , (OO, yO, EO) => {
```

#### 1361. `bundles/bloxd.io/main.js` (Changed code · before: `L24254-L24257` → after: `L24254-L24256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24254-L24256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L24254-L24256) · [Before (L24254-L24257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L24254-L24257)

```diff
-             d: () => DY,
-             g: () => OY,
-             h: () => tY,
-             i: () => WY,
+             e: () => RO,
+             f: () => TO,
+             j: () => qO,
```

#### 1362. `bundles/bloxd.io/main.js` (Changed code · before: `L24259` → after: `L24258-L24259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24258-L24259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L24258-L24259) · [Before (L24259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L24259)

```diff
-             q: () => dY,
+             n: () => lO,
+             o: () => jO,
```

#### 1363. `bundles/bloxd.io/main.js` (Changed code · before: `L24261-L24262` → after: `L24261-L24262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24261-L24262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L24261-L24262) · [Before (L24261-L24262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L24261-L24262)

```diff
-             u: () => zY,
-             x: () => EY
+             s: () => oO,
+             t: () => xO
```

#### 1364. `bundles/bloxd.io/main.js` (Changed code · before: `L24264-L24279` → after: `L24264-L24279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24264-L24279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L24264-L24279) · [Before (L24264-L24279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L24264-L24279)

```diff
-           var lY = bY(1379),
-             HY = bY(131),
-             vY = bY(1323),
-             qY = bY(1326),
-             BY = bY(1333),
-             VY = bY(1335),
-             yY = bY(1341),
-             pY = bY(1345),
-             ZY = bY(1370),
-             fY = bY(802),
-             CY = bY(410),
-             oY = bY(739),
-             FY = bY(438),
-             xY = bY(753),
-             KY = bY(1281),
-             eY = bY(1305);
+           var kO = EO(1226),
+             LO = EO(111),
+             zO = EO(1183),
+             nO = EO(1192),
+             dO = EO(1194),
+             BO = EO(1203),
+             HO = EO(1208),
+             QO = EO(1210),
+             hO = EO(1221),
+             VO = EO(741),
+             tO = EO(373),
+             gO = EO(692),
+             wO = EO(399),
+             bO = EO(699),
+             DO = EO(1154),
+             UO = EO(1168);
```

#### 1365. `bundles/bloxd.io/main.js` (Changed code · before: `L24304` → after: `L24304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L24304) · [Before (L24304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L24304)

```diff
-             (0, CY.o)() || (0, fY.isDiscordClient)() && ((0, CY.h)() ? (console.log("Discord: in discord preprod, loading preprod"), YY = "preprod") : (console.log("Discord: in discord prod, loading bloxd.io"), YY = "bloxd.io"));
+             (0, tO.j)() || (0, VO.isDiscordClient)() && ((0, tO.f)() ? (console.log("Discord: in discord preprod, loading preprod"), OO = "preprod") : (console.log("Discord: in discord prod, loading bloxd.io"), OO = "bloxd.io"));
```

#### 1366. `bundles/bloxd.io/main.js` (Changed code · before: `L24306` → after: `L24306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L24306) · [Before (L24306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L24306)

```diff
-               crazyGamesNinetyNineNightsBundle: vY.b,
+               crazyGamesNinetyNineNightsBundle: zO.c,
```

#### 1367. `bundles/bloxd.io/main.js` (Changed code · before: `L24309-L24310` → after: `L24309-L24310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24309-L24310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L24309-L24310) · [Before (L24309-L24310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L24309-L24310)

```diff
-               staging: VY.b,
-               "bloxd.io": yY.d
+               staging: BO.e,
+               "bloxd.io": HO.e
```

#### 1368. `bundles/bloxd.io/main.js` (Changed code · before: `L24316` → after: `L24316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L24316) · [Before (L24316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L24316)

```diff
-               } if (console.log(`Aggregator is ${YY}`), "bloxd.io" === YY && eY.i) return hY = !0,
+               } if (console.log(`Aggregator is ${OO}`), "bloxd.io" === OO && UO.l) return pO = !0,
```

#### 1369. `bundles/bloxd.io/main.js` (Changed code · before: `L24323` → after: `L24323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L24323) · [Before (L24323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L24323)

```diff
-                   vY = YY => !lY.has(YY) && !(0, oY.E)(HY.d[YY]) && (lY.add(YY), !0),
+                   zO = OO => !kO.has(OO) && !(0, gO.C)(LO.b[OO]) && (kO.add(OO), !0),
```

#### 1370. `bundles/bloxd.io/main.js` (Changed code · before: `L24341-L24342` → after: `L24341-L24342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24341-L24342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L24341-L24342) · [Before (L24341-L24342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L24341-L24342)

```diff
-               }(yY.d);
-             if ("bloxd.io" === YY && KY.c) {
+               }(HO.e);
+             if ("bloxd.io" === OO && DO.b) {
```

#### 1371. `bundles/bloxd.io/main.js` (Changed code · before: `L24351` → after: `L24351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L24351) · [Before (L24351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L24351)

```diff
-                   return 0 !== QY ? HY : 0 === bY ? [...HY, GY] : [...HY, ...null !== (lY = AY[bY]) && void 0 !== lY ? lY : []]
+                   return 0 !== yO ? LO : 0 === EO ? [...LO, KO] : [...LO, ...null !== (kO = cO[EO]) && void 0 !== kO ? kO : []]
```

#### 1372. `bundles/bloxd.io/main.js` (Changed code · before: `L24360-L24361` → after: `L24360-L24361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24360-L24361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L24360-L24361) · [Before (L24360-L24361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L24360-L24361)

```diff
-               }(yY.d);
-               return bY = yY.d, cY = bY.homeRowSize + DY, YY
+               }(HO.e);
+               return EO = HO.e, JO = EO.homeRowSize + RO, OO
```

#### 1373. `bundles/bloxd.io/main.js` (Changed code · before: `L24368` → after: `L24368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L24368) · [Before (L24368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L24368)

```diff
-             return hY ? PY : FY.Vb
+             return pO ? GO : wO.xb
```

#### 1374. `bundles/bloxd.io/main.js` (Changed code · before: `L24381` → after: `L24381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L24381) · [Before (L24381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L24381)

```diff
-               const YY = HY.d[UY];
+               const OO = LO.b[NO];
```

#### 1375. `bundles/bloxd.io/main.js` (Changed code · before: `L24391-L24392` → after: `L24391-L24392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24391-L24392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L24391-L24392) · [Before (L24391-L24392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L24391-L24392)

```diff
-             const QY = null !== (YY = uY().availableGameNamesWithVariation.categoryGroup) && void 0 !== YY ? YY : [];
-             return (0, pY.f)(QY)
+             const yO = null !== (OO = lO().availableGameNamesWithVariation.categoryGroup) && void 0 !== OO ? OO : [];
+             return (0, QO.g)(yO)
```

#### 1376. `bundles/bloxd.io/main.js` (Changed code · before: `L24404` → after: `L24404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L24404) · [Before (L24404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L24404)

```diff
-             return lY.h.filter((QY => YY.includes(QY)))
+             return kO.d.filter((yO => OO.includes(yO)))
```

#### 1377. `bundles/bloxd.io/main.js` (Changed code · before: `L24410` → after: `L24410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L24410) · [Before (L24410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L24410)

```diff
-             const vY = new Set((0, FY.ic)(bY)),
+             const zO = new Set((0, wO.Mb)(EO)),
```

#### 1378. `bundles/bloxd.io/main.js` (Changed code · before: `L24413-L24415` → after: `L24413-L24415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24413-L24415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L24413-L24415) · [Before (L24413-L24415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L24413-L24415)

```diff
-               if ((0, xY.m)(YY)) return !1;
-               const lY = HY.d[YY];
-               return !(0, oY.E)(lY) && (QY(lY.title).toLowerCase().includes(bY) || QY(lY.description).toLowerCase().includes(bY) || vY.has(lY.type))
+               if ((0, bO.k)(OO)) return !1;
+               const kO = LO.b[OO];
+               return !(0, gO.C)(kO) && (yO(kO.title).toLowerCase().includes(EO) || yO(kO.description).toLowerCase().includes(EO) || zO.has(kO.type))
```

#### 1379. `bundles/bloxd.io/main.js` (Changed code · before: `L24418` → after: `L24418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L24418) · [Before (L24418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L24418)

```diff
-         }, , , , , (YY, QY, bY) => {
+         }, , , (OO, yO, EO) => {
```

#### 1380. `bundles/bloxd.io/main.js` (Changed code · before: `L24420-L24423` → after: `L24420-L24423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24420-L24423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L24420-L24423) · [Before (L24420-L24423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L24420-L24423)

```diff
-             c: () => CY,
-             g: () => KY,
-             k: () => ZY,
-             n: () => xY
+             b: () => tO,
+             e: () => DO,
+             i: () => hO,
+             k: () => bO
```

#### 1381. `bundles/bloxd.io/main.js` (Changed code · before: `L24425-L24428` → after: `L24425-L24428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24425-L24428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L24425-L24428) · [Before (L24425-L24428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L24425-L24428)

```diff
-           var lY = bY(1288),
-             HY = bY(978),
-             vY = bY(802),
-             qY = bY(29);
+           var kO = EO(1157),
+             LO = EO(860),
+             zO = EO(741),
+             nO = EO(32);
```

#### 1382. `bundles/bloxd.io/main.js` (Changed code · before: `L24441` → after: `L24441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L24441) · [Before (L24441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L24441)

```diff
-             pY = (0, lY.c)("cg_first_screen_v1", (() => (0, lY.d)("cg_first_screen_v1"))),
+             QO = (0, kO.b)("cg_first_screen_v1", (() => (0, kO.f)("cg_first_screen_v1"))),
```

#### 1383. `bundles/bloxd.io/main.js` (Changed code · before: `L24443` → after: `L24443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L24443) · [Before (L24443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L24443)

```diff
-             fY = pY.inCohort ? HY.b.cg_first_screen_v1 : null,
+             VO = QO.inCohort ? LO.c.cg_first_screen_v1 : null,
```

#### 1384. `bundles/bloxd.io/main.js` (Changed code · before: `L24447` → after: `L24447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L24447) · [Before (L24447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L24447)

```diff
-             return null !== fY && fY in VY ? fY : null
+             return null !== VO && VO in BO ? VO : null
```

#### 1385. `bundles/bloxd.io/main.js` (Changed code · before: `L24451-L24452` → after: `L24451-L24452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24451-L24452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L24451-L24452) · [Before (L24451-L24452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L24451-L24452)

```diff
-             const YY = qY.k.getItem(BY);
-             return "number" === typeof YY && Number.isFinite(YY) ? YY : 0
+             const OO = nO.i.getItem(dO);
+             return "number" === typeof OO && Number.isFinite(OO) ? OO : 0
```

#### 1386. `bundles/bloxd.io/main.js` (Changed code · before: `L24456` → after: `L24456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L24456) · [Before (L24456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L24456)

```diff
-             null !== oY() && qY.k.setItem(BY, FY() + 1)
+             null !== gO() && nO.i.setItem(dO, wO() + 1)
```

#### 1387. `bundles/bloxd.io/main.js` (Changed code · before: `L24463` → after: `L24463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L24463) · [Before (L24463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L24463)

```diff
-         }, , , , , , , (YY, QY, bY) => {
+         }, , , (OO, yO, EO) => {
```

#### 1388. `bundles/bloxd.io/main.js` (Changed code · before: `L24465-L24466` → after: `L24465-L24466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24465-L24466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L24465-L24466) · [Before (L24465-L24466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L24465-L24466)

```diff
-             c: () => fY,
-             d: () => CY
+             b: () => VO,
+             f: () => tO
```

#### 1389. `bundles/bloxd.io/main.js` (Changed code · before: `L24468-L24473` → after: `L24468-L24473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24468-L24473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L24468-L24473) · [Before (L24468-L24473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L24468-L24473)

```diff
-           var lY = bY(1294),
-             HY = bY(978),
-             vY = bY(802),
-             qY = bY(118),
-             BY = bY(1296),
-             VY = bY(29);
+           var kO = EO(1161),
+             LO = EO(860),
+             zO = EO(741),
+             nO = EO(104),
+             dO = EO(1163),
+             BO = EO(32);
```

#### 1390. `bundles/bloxd.io/main.js` (Changed code · before: `L24482` → after: `L24482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L24482) · [Before (L24482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L24482)

```diff
-             if ("undefined" === typeof window || !(0, HY.n)(YY)) return {
+             if ("undefined" === typeof window || !(0, LO.m)(OO)) return {
```

#### 1391. `bundles/bloxd.io/main.js` (Changed code · before: `L24486` → after: `L24486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L24486) · [Before (L24486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L24486)

```diff
-             const bY = VY.k.getItem(yY[YY]);
+             const EO = BO.i.getItem(HO[OO]);
```

#### 1392. `bundles/bloxd.io/main.js` (Changed code · before: `L24492` → after: `L24492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L24492) · [Before (L24492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L24492)

```diff
-               vY = VY.k.setItem(yY[YY], lY ? "in" : "out"),
+               zO = BO.i.setItem(HO[OO], kO ? "in" : "out"),
```

#### 1393. `bundles/bloxd.io/main.js` (Changed code · before: `L24502-L24504` → after: `L24502-L24504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24502-L24504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L24502-L24504) · [Before (L24502-L24504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L24502-L24504)

```diff
-             if ("crazygames" !== vY.siteUsed || "true" !== qY.currentUrl.getSearchParam("isFirstSession") || !BY.l || (0, lY.h)()) return !1;
-             if ((0, vY.is99NightsCrazyGamesBundle)()) return "cg_first_screen_v1" === YY && "in" !== VY.k.getItem(yY.classic_home_v1);
-             const bY = null !== (QY = ZY) && void 0 !== QY ? QY : VY.k.getItem(pY);
+             if ("crazygames" !== zO.siteUsed || "true" !== nO.currentUrl.getSearchParam("isFirstSession") || !dO.f || (0, kO.m)()) return !1;
+             if ((0, zO.is99NightsCrazyGamesBundle)()) return "cg_first_screen_v1" === OO && "in" !== BO.i.getItem(HO.classic_home_v1);
+             const EO = null !== (yO = hO) && void 0 !== yO ? yO : BO.i.getItem(QO);
```

#### 1394. `bundles/bloxd.io/main.js` (Changed code · before: `L24509` → after: `L24509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L24509) · [Before (L24509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L24509)

```diff
-               const QY = VY.k.getItem(yY[YY]);
+               const yO = BO.i.getItem(HO[OO]);
```

#### 1395. `bundles/bloxd.io/main.js` (Changed code · before: `L24511` → after: `L24511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L24511) · [Before (L24511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L24511)

```diff
-             }(CY) && (!(0, HY.n)(CY) || (ZY = Math.random() < .5 ? YY : CY, VY.k.setItem(pY, ZY), ZY === YY))
+             }(tO) && (!(0, LO.m)(tO) || (hO = Math.random() < .5 ? OO : tO, BO.i.setItem(QO, hO), hO === OO))
```

#### 1396. `bundles/bloxd.io/main.js` (Changed code · before: `L24513` → after: `L24513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L24513) · [Before (L24513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L24513)

```diff
-         }, , , , , , (YY, QY, bY) => {
+         }, , , , (OO, yO, EO) => {
```

#### 1397. `bundles/bloxd.io/main.js` (Changed code · before: `L24517-L24518` → after: `L24516-L24518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24516-L24518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L24516-L24518) · [Before (L24517-L24518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L24517-L24518)

```diff
-             h: () => BY,
-             i: () => pY
+             i: () => hO,
+             m: () => dO,
+             p: () => QO
```

#### 1398. `bundles/bloxd.io/main.js` (Changed code · before: `L24520-L24523` → after: `L24520-L24523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24520-L24523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L24520-L24523) · [Before (L24520-L24523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L24520-L24523)

```diff
-           var lY = bY(18),
-             HY = bY(802),
-             vY = bY(118),
-             qY = bY(1296);
+           var kO = EO(24),
+             LO = EO(741),
+             zO = EO(104),
+             nO = EO(1163);
```

#### 1399. `bundles/bloxd.io/main.js` (Changed code · before: `L24526` → after: `L24526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L24526) · [Before (L24526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L24526)

```diff
-             return (0, qY.q)() || vY.currentUrl.hasSearchParam("g") || (0, HY.is99NightsCrazyGamesBundle)()
+             return (0, nO.l)() || zO.currentUrl.hasSearchParam("g") || (0, LO.is99NightsCrazyGamesBundle)()
```

#### 1400. `bundles/bloxd.io/main.js` (Changed code · before: `L24536` → after: `L24536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L24536) · [Before (L24536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L24536)

```diff
-             let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : qY.q;
+             let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : nO.l;
```

#### 1401. `bundles/bloxd.io/main.js` (Changed code · before: `L24541` → after: `L24541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L24541) · [Before (L24541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L24541)

```diff
-             let bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : qY.q;
+             let EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : nO.l;
```

#### 1402. `bundles/bloxd.io/main.js` (Changed code · before: `L24545` → after: `L24545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L24545) · [Before (L24545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L24545)

```diff
-                 lY.n.unsubscribe(pY), yY.delete(BY), QY()
+                 kO.l.unsubscribe(QO), HO.delete(dO), yO()
```

#### 1403. `bundles/bloxd.io/main.js` (Changed code · before: `L24550` → after: `L24550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L24550) · [Before (L24550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L24550)

```diff
-               pY = lY.n.subscribe("appManagerUpdated|gameState", (YY => {
+               QO = kO.l.subscribe("appManagerUpdated|gameState", (OO => {
```

#### 1404. `bundles/bloxd.io/main.js` (Changed code · before: `L24562-L24563` → after: `L24563-L24565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24563-L24565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L24563-L24565) · [Before (L24562-L24563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L24562-L24563)

```diff
-             g: () => lY,
-             i: () => vY,
+             e: () => zO,
+             f: () => HO,
+             h: () => BO,
```

#### 1405. `bundles/bloxd.io/main.js` (Changed code · before: `L24565-L24567` → after: `L24567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L24567) · [Before (L24565-L24567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L24565-L24567)

```diff
-             m: () => VY,
-             q: () => BY,
-             r: () => qY
+             p: () => nO
```

#### 1406. `bundles/bloxd.io/main.js` (Changed code · before: `L24584` → after: `L24584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L24584) · [Before (L24584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L24584)

```diff
-         }, , , , , , , , , (YY, QY, bY) => {
+         }, , , , , (OO, yO, EO) => {
```

#### 1407. `bundles/bloxd.io/main.js` (Changed code · before: `L24586-L24587` → after: `L24586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L24586) · [Before (L24586-L24587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L24586-L24587)

```diff
-             e: () => ZY,
-             f: () => VY,
+             d: () => hO,
```

#### 1408. `bundles/bloxd.io/main.js` (Changed code · before: `L24589` → after: `L24588-L24589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24588-L24589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L24588-L24589) · [Before (L24589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L24589)

```diff
-             i: () => fY
+             h: () => QO,
+             l: () => VO
```

#### 1409. `bundles/bloxd.io/main.js` (Changed code · before: `L24591-L24595` → after: `L24591-L24595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24591-L24595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L24591-L24595) · [Before (L24591-L24595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L24591-L24595)

```diff
-           var lY = bY(978),
-             HY = bY(1288),
-             vY = bY(802),
-             qY = bY(1313),
-             BY = bY(29);
+           var kO = EO(860),
+             LO = EO(1157),
+             zO = EO(741),
+             nO = EO(1173),
+             dO = EO(32);
```

#### 1410. `bundles/bloxd.io/main.js` (Changed code · before: `L24597-L24598` → after: `L24597-L24598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24597-L24598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L24597-L24598) · [Before (L24597-L24598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L24597-L24598)

```diff
-           const yY = (0, HY.c)("classic_home_v1", (function() {
-               return "crazygames" === vY.siteUsed ? (0, HY.d)("classic_home_v1") : qY.h
+           const HO = (0, LO.b)("classic_home_v1", (function() {
+               return "crazygames" === zO.siteUsed ? (0, LO.f)("classic_home_v1") : nO.g
```

#### 1411. `bundles/bloxd.io/main.js` (Changed code · before: `L24601-L24603` → after: `L24601-L24603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24601-L24603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L24601-L24603) · [Before (L24601-L24603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L24601-L24603)

```diff
-             ZY = yY.inCohort ? lY.b.classic_home_v1 : null,
-             fY = "classic" === ZY && !0 !== BY.k.getItem(VY) && !(0, vY.is99NightsCrazyGamesBundle)()
-         }, , , , , , , , (YY, QY, bY) => {
+             hO = HO.inCohort ? kO.c.classic_home_v1 : null,
+             VO = "classic" === hO && !0 !== dO.i.getItem(BO) && !(0, zO.is99NightsCrazyGamesBundle)()
+         }, , , , , (OO, yO, EO) => {
```

#### 1412. `bundles/bloxd.io/main.js` (Changed code · before: `L24606` → after: `L24606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L24606) · [Before (L24606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L24606)

```diff
-             h: () => fY
+             g: () => VO
```

#### 1413. `bundles/bloxd.io/main.js` (Changed code · before: `L24608-L24613` → after: `L24608-L24613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24608-L24613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L24608-L24613) · [Before (L24608-L24613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L24608-L24613)

```diff
-           var lY = bY(1319),
-             HY = bY(1294),
-             vY = bY(105),
-             qY = bY(1296),
-             BY = bY(29),
-             VY = bY(1163);
+           var kO = EO(1179),
+             LO = EO(1161),
+             zO = EO(92),
+             nO = EO(1163),
+             dO = EO(32),
+             BO = EO(1042);
```

#### 1414. `bundles/bloxd.io/main.js` (Changed code · before: `L24617` → after: `L24617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L24617) · [Before (L24617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L24617)

```diff
-             return vY.featureFlags.tellsNewPlayers && qY.l && !(0, HY.h)() && !lY.d
+             return zO.featureFlags.tellsNewPlayers && nO.f && !(0, LO.m)() && !kO.d
```

#### 1415. `bundles/bloxd.io/main.js` (Changed code · before: `L24621` → after: `L24621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L24621) · [Before (L24621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L24621)

```diff
-             const YY = BY.k.getItem(yY);
+             const OO = dO.i.getItem(HO);
```

#### 1416. `bundles/bloxd.io/main.js` (Changed code · before: `L24624` → after: `L24624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L24624) · [Before (L24624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L24624)

```diff
-           const fY = "undefined" !== typeof window && VY.w && pY() && !ZY(),
+           const VO = "undefined" !== typeof window && BO.t && QO() && !hO(),
```

#### 1417. `bundles/bloxd.io/main.js` (Changed code · before: `L24627-L24628` → after: `L24627-L24628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24627-L24628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L24627-L24628) · [Before (L24627-L24628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L24627-L24628)

```diff
-               const YY = pY() && await VY.p;
-               return BY.k.setItem(yY, YY ? "in" : "out"), YY
+               const OO = QO() && await BO.j;
+               return dO.i.setItem(HO, OO ? "in" : "out"), OO
```

#### 1418. `bundles/bloxd.io/main.js` (Changed code · before: `L24639` → after: `L24639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L24639) · [Before (L24639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L24639)

```diff
-             const QY = null !== (YY = window.bloxdRecoveryLink) && void 0 !== YY ? YY : null;
+             const yO = null !== (OO = window.bloxdRecoveryLink) && void 0 !== OO ? OO : null;
```

#### 1419. `bundles/bloxd.io/main.js` (Changed code · before: `L24644` → after: `L24644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L24644) · [Before (L24644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L24644)

```diff
-             b: () => lY
+             c: () => kO
```

#### 1420. `bundles/bloxd.io/main.js` (Changed code · before: `L24663` → after: `L24663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L24663) · [Before (L24663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L24663)

```diff
-         }, , , (YY, QY, bY) => {
+         }, , , , , , , , , (OO, yO, EO) => {
```

#### 1421. `bundles/bloxd.io/main.js` (Changed code · before: `L24696` → after: `L24696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L24696) · [Before (L24696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L24696)

```diff
-         }, , , , , , , (YY, QY, bY) => {
+         }, , (OO, yO, EO) => {
```

#### 1422. `bundles/bloxd.io/main.js` (Changed code · before: `L24712` → after: `L24712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L24712) · [Before (L24712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L24712)

```diff
-         }, , (YY, QY, bY) => {
+         }, , , , , , , , , (OO, yO, EO) => {
```

#### 1423. `bundles/bloxd.io/main.js` (Changed code · before: `L24714` → after: `L24714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L24714) · [Before (L24714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L24714)

```diff
-             b: () => lY
+             e: () => kO
```

#### 1424. `bundles/bloxd.io/main.js` (Changed code · before: `L24730` → after: `L24730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L24730) · [Before (L24730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L24730)

```diff
-         }, , , , , , (YY, QY, bY) => {
+         }, , , , , (OO, yO, EO) => {
```

#### 1425. `bundles/bloxd.io/main.js` (Changed code · before: `L24732` → after: `L24732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L24732) · [Before (L24732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L24732)

```diff
-             d: () => lY
+             e: () => kO
```

#### 1426. `bundles/bloxd.io/main.js` (Changed code · before: `L24749` → after: `L24749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L24749) · [Before (L24749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L24749)

```diff
-         }, , , , (YY, QY, bY) => {
+         }, , (OO, yO, EO) => {
```

#### 1427. `bundles/bloxd.io/main.js` (Changed code · before: `L24751-L24753` → after: `L24751-L24753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24751-L24753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L24751-L24753) · [Before (L24751-L24753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L24751-L24753)

```diff
-             b: () => yY,
-             d: () => pY,
-             f: () => ZY
+             c: () => HO,
+             e: () => QO,
+             g: () => hO
```

#### 1428. `bundles/bloxd.io/main.js` (Changed code · before: `L24755-L24760` → after: `L24755-L24760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24755-L24760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L24755-L24760) · [Before (L24755-L24760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L24755-L24760)

```diff
-           var lY = bY(753),
-             HY = bY(1354),
-             vY = bY(1363),
-             qY = bY(760),
-             BY = bY(131);
-           const VY = new Set([...vY.f, qY.p]);
+           var kO = EO(699),
+             LO = EO(1213),
+             zO = EO(1215),
+             nO = EO(701),
+             dO = EO(111);
+           const BO = new Set([...zO.d, nO.p]);
```

#### 1429. `bundles/bloxd.io/main.js` (Changed code · before: `L24764` → after: `L24764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L24764) · [Before (L24764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L24764)

```diff
-             for (const bY of Object.keys(BY.d)) {
+             for (const EO of Object.keys(dO.b)) {
```

#### 1430. `bundles/bloxd.io/main.js` (Changed code · before: `L24766-L24767` → after: `L24766-L24767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24766-L24767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L24766-L24767) · [Before (L24766-L24767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L24766-L24767)

```diff
-               if (!VY.has(bY) || (0, lY.m)(vY)) continue;
-               const qY = (0, HY.i)(vY, !0);
+               if (!BO.has(EO) || (0, kO.k)(zO)) continue;
+               const nO = (0, LO.f)(zO, !0);
```

#### 1431. `bundles/bloxd.io/main.js` (Changed code · before: `L24780` → after: `L24780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L24780) · [Before (L24780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L24780)

```diff
-             return null !== (QY = yY.find((QY => QY === YY))) && void 0 !== QY ? QY : null
+             return null !== (yO = HO.find((yO => yO === OO))) && void 0 !== yO ? yO : null
```

#### 1432. `bundles/bloxd.io/main.js` (Changed code · before: `L24791` → after: `L24791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L24791) · [Before (L24791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L24791)

```diff
-         }, , , , , , , , , (YY, QY, bY) => {
+         }, , , (OO, yO, EO) => {
```

#### 1433. `bundles/bloxd.io/main.js` (Changed code · before: `L24793-L24795` → after: `L24793-L24795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24793-L24795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L24793-L24795) · [Before (L24793-L24795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L24793-L24795)

```diff
-             e: () => VY,
-             i: () => BY,
-             j: () => yY
+             d: () => BO,
+             f: () => dO,
+             h: () => HO
```

#### 1434. `bundles/bloxd.io/main.js` (Changed code · before: `L24797-L24799` → after: `L24797-L24799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24797-L24799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L24797-L24799) · [Before (L24797-L24799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L24797-L24799)

```diff
-           var lY = bY(753),
-             HY = bY(446),
-             vY = bY(760);
+           var kO = EO(699),
+             LO = EO(404),
+             zO = EO(701);
```

#### 1435. `bundles/bloxd.io/main.js` (Changed code · before: `L24803` → after: `L24803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L24803) · [Before (L24803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L24803)

```diff
-             return (0, lY.m)(YY) ? VY((0, lY.x)(YY)) : YY !== vY.l || QY ? qY.includes(YY) ? "classic_survivalFactory" : "classic" === (0, HY.Wb)(YY) ? YY : (0, HY.Wb)(YY) : "classic_worlds"
+             return (0, kO.k)(OO) ? BO((0, kO.r)(OO)) : OO !== zO.m || yO ? nO.includes(OO) ? "classic_survivalFactory" : "classic" === (0, LO.Cb)(OO) ? OO : (0, LO.Cb)(OO) : "classic_worlds"
```

#### 1436. `bundles/bloxd.io/main.js` (Changed code · before: `L24807` → after: `L24807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L24807) · [Before (L24807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L24807)

```diff
-             return (0, lY.F)(YY)
+             return (0, kO.t)(OO)
```

#### 1437. `bundles/bloxd.io/main.js` (Changed code · before: `L24811-L24812` → after: `L24811-L24812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24811-L24812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L24811-L24812) · [Before (L24811-L24812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L24811-L24812)

```diff
-             const QY = (0, lY.x)(YY);
-             return QY && (0, HY.Mc)(QY) ? QY : null
+             const yO = (0, kO.r)(OO);
+             return yO && (0, LO.tc)(yO) ? yO : null
```

#### 1438. `bundles/bloxd.io/main.js` (Changed code · before: `L24814` → after: `L24814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L24814) · [Before (L24814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L24814)

```diff
-         }, , , , , , , , , (YY, QY, bY) => {
+         }, , (OO, yO, EO) => {
```

#### 1439. `bundles/bloxd.io/main.js` (Changed code · before: `L24817` → after: `L24817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L24817) · [Before (L24817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L24817)

```diff
-             f: () => lY
+             d: () => kO
```

#### 1440. `bundles/bloxd.io/main.js` (Changed code · before: `L24821` → after: `L24821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L24821) · [Before (L24821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L24821)

```diff
-         }, , , , , , , (YY, QY, bY) => {
+         }, , , , , , (OO, yO, EO) => {
```

#### 1441. `bundles/bloxd.io/main.js` (Changed code · before: `L24835` → after: `L24835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L24835) · [Before (L24835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L24835)

```diff
-         }, , , , , , , , , (YY, QY, bY) => {
+         }, , , , , (OO, yO, EO) => {
```

#### 1442. `bundles/bloxd.io/main.js` (Changed code · before: `L24838-L24839` → after: `L24839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L24839) · [Before (L24838-L24839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L24838-L24839)

```diff
-             h: () => HY,
-             j: () => ZY,
+             g: () => hO,
```

#### 1443. `bundles/bloxd.io/main.js` (Changed code · before: `L24841-L24843` → after: `L24841-L24843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24841-L24843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L24841-L24843) · [Before (L24841-L24843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L24841-L24843)

```diff
-             n: () => CY,
-             o: () => pY,
-             p: () => vY
+             l: () => tO,
+             p: () => QO,
+             t: () => zO
```

#### 1444. `bundles/bloxd.io/main.js` (Changed code · before: `L24845` → after: `L24845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L24845) · [Before (L24845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L24845)

```diff
-           var lY = bY(1388);
+           var kO = EO(1228);
```

#### 1445. `bundles/bloxd.io/main.js` (Changed code · before: `L24923` → after: `L24923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L24923) · [Before (L24923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L24923)

```diff
-             return void 0 !== bY && (0, lY.f)(lY.e[bY], QY) ? bY : null
+             return void 0 !== EO && (0, kO.i)(kO.g[EO], yO) ? EO : null
```

#### 1446. `bundles/bloxd.io/main.js` (Changed code · before: `L24929-L24930` → after: `L24929-L24930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24929-L24930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L24929-L24930) · [Before (L24929-L24930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L24929-L24930)

```diff
-               HY = void 0 === bY ? 0 : lY.e[bY].startsAt.getTime() - QY;
-             return HY > 0 ? HY : null
+               LO = void 0 === EO ? 0 : kO.g[EO].startsAt.getTime() - yO;
+             return LO > 0 ? LO : null
```

#### 1447. `bundles/bloxd.io/main.js` (Changed code · before: `L24940` → after: `L24940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L24940) · [Before (L24940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L24940)

```diff
-         }, , , , , , , , , (YY, QY, bY) => {
+         }, , (OO, yO, EO) => {
```

#### 1448. `bundles/bloxd.io/main.js` (Changed code · before: `L24943-L24944` → after: `L24943-L24944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24943-L24944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L24943-L24944) · [Before (L24943-L24944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L24943-L24944)

```diff
-             e: () => vY,
-             f: () => qY
+             g: () => zO,
+             i: () => nO
```

#### 1449. `bundles/bloxd.io/main.js` (Changed code · before: `L25031` → after: `L25031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L25031) · [Before (L25031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L25031)

```diff
-         }, , , (YY, QY) => {
+         }, , (OO, yO) => {
```

#### 1450. `bundles/bloxd.io/main.js` (Changed code · before: `L25059` → after: `L25059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L25059) · [Before (L25059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L25059)

```diff
-         }, , (YY, QY, bY) => {
+         }, , , , , (OO, yO, EO) => {
```

#### 1451. `bundles/bloxd.io/main.js` (Changed code · before: `L25064` → after: `L25064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L25064) · [Before (L25064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L25064)

```diff
-             j: () => CY,
+             l: () => tO,
```

#### 1452. `bundles/bloxd.io/main.js` (Changed code · before: `L25067-L25072` → after: `L25067-L25072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25067-L25072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L25067-L25072) · [Before (L25067-L25072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L25067-L25072)

```diff
-           var lY = bY(438),
-             HY = bY(16),
-             vY = bY(18),
-             qY = bY(1400),
-             BY = bY(1406),
-             VY = bY(1408);
+           var kO = EO(399),
+             LO = EO(21),
+             zO = EO(24),
+             nO = EO(1238),
+             dO = EO(1245),
+             BO = EO(1247);
```

#### 1453. `bundles/bloxd.io/main.js` (Changed code · before: `L25081` → after: `L25081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L25081) · [Before (L25081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L25081)

```diff
-               return (0, BY.D)(this.stack())
+               return (0, dO.E)(this.stack())
```

#### 1454. `bundles/bloxd.io/main.js` (Changed code · before: `L25088` → after: `L25088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L25088) · [Before (L25088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L25088)

```diff
-               this.write(VY.j(this.stack(), YY), QY)
+               this.write(BO.m(this.stack(), OO), yO)
```

#### 1455. `bundles/bloxd.io/main.js` (Changed code · before: `L25091` → after: `L25091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L25091) · [Before (L25091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L25091)

```diff
-               this.openPage(lY.n.SETTINGS, {
+               this.openPage(kO.m.SETTINGS, {
```

#### 1456. `bundles/bloxd.io/main.js` (Changed code · before: `L25096` → after: `L25096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L25096) · [Before (L25096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L25096)

```diff
-               this.write(VY.i(this.stack(), this.hasPauseMenu))
+               this.write(BO.j(this.stack(), this.hasPauseMenu))
```

#### 1457. `bundles/bloxd.io/main.js` (Changed code · before: `L25100` → after: `L25100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L25100) · [Before (L25100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L25100)

```diff
-               this.write(VY.h(this.stack(), YY, QY, this.hasPauseMenu))
+               this.write(BO.i(this.stack(), OO, yO, this.hasPauseMenu))
```

#### 1458. `bundles/bloxd.io/main.js` (Changed code · before: `L25105` → after: `L25105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L25105) · [Before (L25105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L25105)

```diff
-               null === this.dialogGate || (0, BY.s)(bY) === YY && !this.dialogGate(YY) || this.write(bY)
+               null === this.dialogGate || (0, dO.r)(EO) === OO && !this.dialogGate(OO) || this.write(EO)
```

#### 1459. `bundles/bloxd.io/main.js` (Changed code · before: `L25108` → after: `L25108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L25108) · [Before (L25108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L25108)

```diff
-               this.write(VY.c(this.stack()))
+               this.write(BO.b(this.stack()))
```

#### 1460. `bundles/bloxd.io/main.js` (Changed code · before: `L25111` → after: `L25111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L25111) · [Before (L25111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L25111)

```diff
-               this.write(VY.d(this.stack(), YY))
+               this.write(BO.f(this.stack(), OO))
```

#### 1461. `bundles/bloxd.io/main.js` (Changed code · before: `L25114` → after: `L25114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L25114) · [Before (L25114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L25114)

```diff
-               return (0, BY.C)(this.stack())
+               return (0, dO.D)(this.stack())
```

#### 1462. `bundles/bloxd.io/main.js` (Changed code · before: `L25129` → after: `L25129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L25129) · [Before (L25129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L25129)

```diff
-               this.write(VY.x(this.stack(), YY, this.hasPauseMenu))
+               this.write(BO.w(this.stack(), OO, this.hasPauseMenu))
```

#### 1463. `bundles/bloxd.io/main.js` (Changed code · before: `L25157` → after: `L25157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L25157) · [Before (L25157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L25157)

```diff
-           }(HY.d, qY.b);
+           }(LO.e, nO.b);
```

#### 1464. `bundles/bloxd.io/main.js` (Changed code · before: `L25160` → after: `L25160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L25160) · [Before (L25160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L25160)

```diff
-             return (0, HY.o)(["menuStack"]).menuStack
+             return (0, LO.r)(["menuStack"]).menuStack
```

#### 1465. `bundles/bloxd.io/main.js` (Changed code · before: `L25164` → after: `L25164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L25164) · [Before (L25164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L25164)

```diff
-             return (0, BY.j)(pY())
+             return (0, dO.h)(QO())
```

#### 1466. `bundles/bloxd.io/main.js` (Changed code · before: `L25168` → after: `L25168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L25168) · [Before (L25168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L25168)

```diff
-             return (0, BY.C)(pY())
+             return (0, dO.D)(QO())
```

#### 1467. `bundles/bloxd.io/main.js` (Changed code · before: `L25172` → after: `L25172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L25172) · [Before (L25172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L25172)

```diff
-             return (0, BY.s)(pY())
+             return (0, dO.r)(QO())
```

#### 1468. `bundles/bloxd.io/main.js` (Changed code · before: `L25174` → after: `L25174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L25174) · [Before (L25174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L25174)

```diff
-           vY.n.subscribe("appManagerUpdated|gameState", (() => {
+           zO.l.subscribe("appManagerUpdated|gameState", (() => {
```

#### 1469. `bundles/bloxd.io/main.js` (Changed code · before: `L25177` → after: `L25177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L25177) · [Before (L25177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L25177)

```diff
-         }, , , , , , , (YY, QY, bY) => {
+         }, , , (OO, yO, EO) => {
```

#### 1470. `bundles/bloxd.io/main.js` (Changed code · before: `L25181-L25182` → after: `L25181-L25182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25181-L25182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L25181-L25182) · [Before (L25181-L25182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L25181-L25182)

```diff
-           const lY = "pause_menu" === bY(978).b.pause_menu_v1
-         }, , , , , , (YY, QY, bY) => {
+           const kO = "pause_menu" === EO(860).c.pause_menu_v1
+         }, , , , , , , (OO, yO, EO) => {
```

#### 1471. `bundles/bloxd.io/main.js` (Changed code · before: `L25187` → after: `L25185-L25187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25185-L25187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L25185-L25187) · [Before (L25187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L25187)

```diff
-             e: () => qY,
+             E: () => dO,
+             c: () => nO,
+             d: () => VO,
```

#### 1472. `bundles/bloxd.io/main.js` (Changed code · before: `L25193-L25194` → after: `L25192-L25194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25192-L25194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L25192-L25194) · [Before (L25193-L25194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L25193-L25194)

```diff
-             s: () => FY,
-             w: () => VY,
+             r: () => wO,
+             u: () => BO,
+             y: () => zO,
```

#### 1473. `bundles/bloxd.io/main.js` (Changed code · before: `L25197` → after: `L25197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L25197) · [Before (L25197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L25197)

```diff
-           var lY = bY(438);
+           var kO = EO(399);
```

#### 1474. `bundles/bloxd.io/main.js` (Changed code · before: `L25219` → after: `L25219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L25219) · [Before (L25219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L25219)

```diff
-             return null !== (QY = YY.at(-1)) && void 0 !== QY ? QY : null
+             return null !== (yO = OO.at(-1)) && void 0 !== yO ? yO : null
```

#### 1475. `bundles/bloxd.io/main.js` (Changed code · before: `L25241` → after: `L25241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L25241) · [Before (L25241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L25241)

```diff
-             return YY === lY.n.SHOP
+             return OO === kO.m.SHOP
```

#### 1476. `bundles/bloxd.io/main.js` (Changed code · before: `L25246` → after: `L25246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L25246) · [Before (L25246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L25246)

```diff
-             return "dialog" === (null === QY || void 0 === QY ? void 0 : QY.kind) ? QY : null
+             return "dialog" === (null === yO || void 0 === yO ? void 0 : yO.kind) ? yO : null
```

#### 1477. `bundles/bloxd.io/main.js` (Changed code · before: `L25255` → after: `L25255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L25255) · [Before (L25255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L25255)

```diff
-                 return "number" === typeof YY.page ? null !== (QY = lY.n[YY.page]) && void 0 !== QY ? QY : String(YY.page) : YY.page;
+                 return "number" === typeof OO.page ? null !== (yO = kO.m[OO.page]) && void 0 !== yO ? yO : String(OO.page) : OO.page;
```

#### 1478. `bundles/bloxd.io/main.js` (Changed code · before: `L25263` → after: `L25263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L25263) · [Before (L25263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L25263)

```diff
-             return null !== (QY = null === (bY = CY(YY)) || void 0 === bY ? void 0 : bY.menu) && void 0 !== QY ? QY : null
+             return null !== (yO = null === (EO = tO(OO)) || void 0 === EO ? void 0 : EO.menu) && void 0 !== yO ? yO : null
```

#### 1479. `bundles/bloxd.io/main.js` (Changed code · before: `L25267-L25269` → after: `L25267-L25268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25267-L25268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L25267-L25268) · [Before (L25267-L25269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L25267-L25269)

```diff
-             c: () => fY,
-             d: () => ZY,
-             h: () => yY,
+             b: () => VO,
+             f: () => hO,
```

#### 1480. `bundles/bloxd.io/main.js` (Changed code · before: `L25276` → after: `L25276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L25276) · [Before (L25276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L25276)

```diff
-             x: () => xY
+             w: () => bO
```

#### 1481. `bundles/bloxd.io/main.js` (Changed code · before: `L25278-L25279` → after: `L25278-L25279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25278-L25279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L25278-L25279) · [Before (L25278-L25279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L25278-L25279)

```diff
-           var lY = bY(438),
-             HY = bY(1406);
+           var kO = EO(399),
+             LO = EO(1245);
```

#### 1482. `bundles/bloxd.io/main.js` (Changed code · before: `L25283` → after: `L25283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L25283) · [Before (L25283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L25283)

```diff
-             return null !== YY && !(0, HY.h)(YY) && YY !== lY.n.WORLD_CODE
+             return null !== OO && !(0, LO.d)(OO) && OO !== kO.m.WORLD_CODE
```

#### 1483. `bundles/bloxd.io/main.js` (Changed code · before: `L25288-L25289` → after: `L25288-L25289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25288-L25289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L25288-L25289) · [Before (L25288-L25289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L25288-L25289)

```diff
-               lY = (0, HY.D)(bY);
-             return "page" !== (null === lY || void 0 === lY ? void 0 : lY.kind) ? [...bY, (0, HY.z)(QY)] : lY.page === QY && bY === YY ? YY : [...bY.slice(0, -1), (0, HY.z)(QY)]
+               kO = (0, LO.E)(EO);
+             return "page" !== (null === kO || void 0 === kO ? void 0 : kO.kind) ? [...EO, (0, LO.y)(yO)] : kO.page === yO && EO === OO ? OO : [...EO.slice(0, -1), (0, LO.y)(yO)]
```

#### 1484. `bundles/bloxd.io/main.js` (Changed code · before: `L25293` → after: `L25293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L25293) · [Before (L25293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L25293)

```diff
-             return YY.length > 0 ? YY : [QY ? HY.B : (0, HY.z)(lY.n.SETTINGS)]
+             return OO.length > 0 ? OO : [yO ? LO.z : (0, LO.y)(kO.m.SETTINGS)]
```

#### 1485. `bundles/bloxd.io/main.js` (Changed code · before: `L25297-L25298` → after: `L25297-L25298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25297-L25298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L25297-L25298) · [Before (L25297-L25298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L25297-L25298)

```diff
-             const qY = (0, HY.C)(YY);
-             return null !== qY && qY.menu === QY && qY.opt === bY ? YY : function(YY, QY) {
+             const nO = (0, LO.D)(OO);
+             return null !== nO && nO.menu === yO && nO.opt === EO ? OO : function(OO, yO) {
```

#### 1486. `bundles/bloxd.io/main.js` (Changed code · before: `L25300` → after: `L25300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L25300) · [Before (L25300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L25300)

```diff
-             }(QY, lY) ? [...fY(YY), (0, HY.e)(QY, bY)] : [(0, HY.e)(QY, bY)]
+             }(yO, kO) ? [...VO(OO), (0, LO.c)(yO, EO)] : [(0, LO.c)(yO, EO)]
```

#### 1487. `bundles/bloxd.io/main.js` (Changed code · before: `L25304` → after: `L25304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L25304) · [Before (L25304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L25304)

```diff
-             return (0, HY.s)(YY) === QY ? oY(YY) : yY(YY, QY, bY, lY)
+             return (0, LO.r)(OO) === yO ? gO(OO) : HO(OO, yO, EO, kO)
```

#### 1488. `bundles/bloxd.io/main.js` (Changed code · before: `L25309` → after: `L25309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L25309) · [Before (L25309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L25309)

```diff
-             return -1 === bY ? YY : [...YY.slice(0, bY), ...YY.slice(bY + 1)]
+             return -1 === EO ? OO : [...OO.slice(0, EO), ...OO.slice(EO + 1)]
```

#### 1489. `bundles/bloxd.io/main.js` (Changed code · before: `L25313` → after: `L25313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L25313) · [Before (L25313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L25313)

```diff
-             return null === (0, HY.C)(YY) ? YY : oY(YY)
+             return null === (0, LO.D)(OO) ? OO : gO(OO)
```

#### 1490. `bundles/bloxd.io/main.js` (Changed code · before: `L25317-L25318` → after: `L25317-L25318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25317-L25318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L25317-L25318) · [Before (L25317-L25318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L25317-L25318)

```diff
-             const QY = YY.filter((YY => "page" === YY.kind && YY.page !== lY.n.WORLD_CODE));
-             return QY.length === YY.length ? YY : QY
+             const yO = OO.filter((OO => "page" === OO.kind && OO.page !== kO.m.WORLD_CODE));
+             return yO.length === OO.length ? OO : yO
```

#### 1491. `bundles/bloxd.io/main.js` (Changed code · before: `L25322` → after: `L25322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L25322) · [Before (L25322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L25322)

```diff
-             return 0 === YY.length ? YY : YY.slice(0, -1)
+             return 0 === OO.length ? OO : OO.slice(0, -1)
```

#### 1492. `bundles/bloxd.io/main.js` (Changed code · before: `L25326-L25327` → after: `L25326-L25327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25326-L25327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L25326-L25327) · [Before (L25326-L25327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L25326-L25327)

```diff
-             if (bY) return (0, HY.l)(YY);
-             const lY = (0, HY.w)(YY);
+             if (EO) return (0, LO.m)(OO);
+             const kO = (0, LO.u)(OO);
```

#### 1493. `bundles/bloxd.io/main.js` (Changed code · before: `L25332` → after: `L25332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L25332) · [Before (L25332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L25332)

```diff
-             return "pause" !== QY.kind || bY ? 0 === YY.length ? [QY] : "page" === QY.kind && FY(YY, QY.page, bY) ? BY(YY, QY.page) : [] : (0, HY.w)(YY) === lY.n.SETTINGS ? [] : BY(YY, lY.n.SETTINGS)
+             return "pause" !== yO.kind || EO ? 0 === OO.length ? [yO] : "page" === yO.kind && wO(OO, yO.page, EO) ? dO(OO, yO.page) : [] : (0, LO.u)(OO) === kO.m.SETTINGS ? [] : dO(OO, kO.m.SETTINGS)
```

#### 1494. `bundles/bloxd.io/main.js` (Changed code · before: `L25334` → after: `L25334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L25334) · [Before (L25334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L25334)

```diff
-         }, , , , , (YY, QY, bY) => {
+         }, , , , , , , , , (OO, yO, EO) => {
```

#### 1495. `bundles/bloxd.io/main.js` (Changed code · before: `L25336` → after: `L25336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L25336) · [Before (L25336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L25336)

```diff
-             d: () => qY
+             e: () => nO
```

#### 1496. `bundles/bloxd.io/main.js` (Changed code · before: `L25338` → after: `L25338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L25338) · [Before (L25338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L25338)

```diff
-           var lY = bY(1391),
+           var kO = EO(1230),
```

#### 1497. `bundles/bloxd.io/main.js` (Changed code · before: `L25340` → after: `L25340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L25340) · [Before (L25340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L25340)

```diff
-             vY = bY(1418);
+             zO = EO(1265);
```

#### 1498. `bundles/bloxd.io/main.js` (Changed code · before: `L25351-L25355` → after: `L25351-L25355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25351-L25355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L25351-L25355) · [Before (L25351-L25355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L25351-L25355)

```diff
-         }, , , , , (YY, QY, bY) => {
-           YY.exports = bY(1420)
-         }, , (YY, QY, bY) => {
-           bY(75);
-           var lY = bY(64),
+         }, , , , , , , , , (OO, yO, EO) => {
+           OO.exports = EO(1271)
+         }, , , , , , (OO, yO, EO) => {
+           EO(65);
+           var kO = EO(58),
```

#### 1499. `bundles/bloxd.io/main.js` (Changed code · before: `L25387` → after: `L25387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L25387) · [Before (L25387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L25387)

```diff
-         }, , , , , (YY, QY, bY) => {
+         }, , (OO, yO, EO) => {
```

#### 1500. `bundles/bloxd.io/main.js` (Changed code · before: `L25389` → after: `L25389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L25389) · [Before (L25389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L25389)

```diff
-             b: () => HY
+             e: () => LO
```

#### 1501. `bundles/bloxd.io/main.js` (Changed code · before: `L25391` → after: `L25391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L25391) · [Before (L25391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L25391)

```diff
-           var lY = bY(105);
+           var kO = EO(92);
```

#### 1502. `bundles/bloxd.io/main.js` (Changed code · before: `L25400` → after: `L25400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L25400) · [Before (L25400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L25400)

```diff
-         }, , , , , , (YY, QY, bY) => {
+         }, , (OO, yO, EO) => {
```

#### 1503. `bundles/bloxd.io/main.js` (Changed code · before: `L25402` → after: `L25402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L25402) · [Before (L25402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L25402)

```diff
-             c: () => RY
+             d: () => AO
```

#### 1504. `bundles/bloxd.io/main.js` (Changed code · before: `L25404-L25410` → after: `L25404-L25410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25404-L25410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L25404-L25410) · [Before (L25404-L25410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L25404-L25410)

```diff
-           var lY = bY(64),
-             HY = bY(1436),
-             vY = bY(1440),
-             qY = bY(2503),
-             BY = bY(1517),
-             VY = bY(105),
-             yY = bY(1391),
+           var kO = EO(58),
+             LO = EO(1280),
+             zO = EO(1284),
+             nO = EO(2391),
+             dO = EO(1358),
+             BO = EO(92),
+             HO = EO(1230),
```

#### 1505. `bundles/bloxd.io/main.js` (Changed code · before: `L25412-L25448` → after: `L25412-L25448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25412-L25448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L25412-L25448) · [Before (L25412-L25448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L25412-L25448)

```diff
-             ZY = bY(2700),
-             fY = bY(1914),
-             CY = bY(1813),
-             oY = bY(802),
-             FY = bY(2734),
-             xY = bY(16),
-             KY = bY(1393),
-             eY = bY(438),
-             DY = bY(4300),
-             GY = bY(4361),
-             AY = bY(2107),
-             LY = bY(1792),
-             mY = bY(1776),
-             PY = bY(4072),
-             rY = bY(4377),
-             jY = bY(4386),
- ... (21 more removed lines; see GitHub link above)
+             hO = EO(2601),
+             VO = EO(1772),
+             tO = EO(1674),
+             gO = EO(741),
+             wO = EO(2633),
+             bO = EO(21),
+             DO = EO(1235),
+             UO = EO(399),
+             RO = EO(4191),
+             KO = EO(4242),
+             cO = EO(1973),
+             FO = EO(1643),
+             fO = EO(1631),
+             GO = EO(3981),
+             ZO = EO(4257),
+             vO = EO(4265),
+ ... (21 more added lines; see GitHub link above)
```

#### 1506. `bundles/bloxd.io/main.js` (Changed code · before: `L25462-L25464` → after: `L25462-L25464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25462-L25464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L25462-L25464) · [Before (L25462-L25464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L25462-L25464)

```diff
-             } = (0, vY.c)();
-             (0, xY.o)(["menuStack", "initSdkSelectorFinished", "appBilling"]);
-             const bQ = (0, HY.t)(),
+             } = (0, zO.d)();
+             (0, bO.r)(["menuStack", "initSdkSelectorFinished", "appBilling"]);
+             const Ey = (0, LO.m)(),
```

#### 1507. `bundles/bloxd.io/main.js` (Changed code · before: `L25468-L25471` → after: `L25468-L25471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25468-L25471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L25468-L25471) · [Before (L25468-L25471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L25468-L25471)

```diff
-               } = (0, AY.k)(),
-               vQ = (0, AY.e)(lQ).length,
-               qQ = `${kY("socialBar:onlineFriendCount",{count:vQ})}. ${kY("socialBar:friendRequestCount",{count:HQ.length})}`,
-               BQ = (0, WY.E)(),
+               } = (0, cO.l)(),
+               zy = (0, cO.g)(ky).length,
+               ny = `${MO("socialBar:onlineFriendCount",{count:zy})}. ${MO("socialBar:friendRequestCount",{count:Ly.length})}`,
+               dy = (0, uO.K)(),
```

#### 1508. `bundles/bloxd.io/main.js` (Changed code · before: `L25475` → after: `L25475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L25475) · [Before (L25475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L25475)

```diff
-               } = (0, EY.g)(),
+               } = (0, xO.j)(),
```

#### 1509. `bundles/bloxd.io/main.js` (Changed code · before: `L25479-L25481` → after: `L25479-L25481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25479-L25481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L25479-L25481) · [Before (L25479-L25481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L25479-L25481)

```diff
-               oQ = null !== (QY = null === fQ || void 0 === fQ ? void 0 : fQ.querySelector(".TitleContainer")) && void 0 !== QY ? QY : null,
-               FQ = null !== (bY = null === fQ || void 0 === fQ ? void 0 : fQ.querySelector(".HomeHeaderRightContainer")) && void 0 !== bY ? bY : null,
-               xQ = (0, ZY.c)({
+               gy = null !== (yO = null === Vy || void 0 === Vy ? void 0 : Vy.querySelector(".TitleContainer")) && void 0 !== yO ? yO : null,
+               wy = null !== (EO = null === Vy || void 0 === Vy ? void 0 : Vy.querySelector(".HomeHeaderRightContainer")) && void 0 !== EO ? EO : null,
+               by = (0, hO.d)({
```

#### 1510. `bundles/bloxd.io/main.js` (Changed code · before: `L25487` → after: `L25487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L25487) · [Before (L25487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L25487)

```diff
-               DQ = (0, aY.j)(),
+               Ry = (0, PO.h)(),
```

#### 1511. `bundles/bloxd.io/main.js` (Changed code · before: `L25496` → after: `L25496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L25496) · [Before (L25496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L25496)

```diff
-                   return QY && ((0, hY.eb)(), (0, PY.g)().then((YY => {
+                   return yO && ((0, pO._)(), (0, GO.e)().then((OO => {
```

#### 1512. `bundles/bloxd.io/main.js` (Changed code · before: `L25498-L25500` → after: `L25498-L25500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25498-L25500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L25498-L25500) · [Before (L25498-L25500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L25498-L25500)

```diff
-                     const QY = () => "popup" === (0, rY.c)((0, jY.d)(YY[0]), {
-                       gameState: xY.d.get("gameState"),
-                       isMenuOpen: (0, cY.w)()
+                     const yO = () => "popup" === (0, ZO.b)((0, vO.e)(OO[0]), {
+                       gameState: bO.e.get("gameState"),
+                       isMenuOpen: (0, JO.o)()
```

#### 1513. `bundles/bloxd.io/main.js` (Changed code · before: `L25503-L25504` → after: `L25503-L25504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25503-L25504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L25503-L25504) · [Before (L25503-L25504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L25503-L25504)

```diff
-                     const qY = !(0, wY.o)();
-                     HY = (0, wY.g)((() => {
+                     const nO = !(0, mO.l)();
+                     LO = (0, mO.f)((() => {
```

#### 1514. `bundles/bloxd.io/main.js` (Changed code · before: `L25506-L25507` → after: `L25506-L25507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25506-L25507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L25506-L25507) · [Before (L25506-L25507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L25506-L25507)

```diff
-                         qY && !QY() || ((0, wY.r)("popup"), bY = mY.NotificationProvider.showCustomPopup({
-                           body: YY => (0, gY.jsx)(dY.e, {
+                         nO && !yO() || ((0, mO.o)("popup"), EO = fO.NotificationProvider.showCustomPopup({
+                           body: OO => (0, sO.jsx)(jO.h, {
```

#### 1515. `bundles/bloxd.io/main.js` (Changed code · before: `L25518` → after: `L25518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L25518) · [Before (L25518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L25518)

```diff
-                     vY = !0, HY(), clearTimeout(lY), bY && bY.tearDownNotification(), QY && (0, hY.gb)()
+                     zO = !0, LO(), clearTimeout(kO), EO && EO.tearDownNotification(), yO && (0, pO.cb)()
```

#### 1516. `bundles/bloxd.io/main.js` (Changed code · before: `L25522` → after: `L25522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L25522) · [Before (L25522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L25522)

```diff
-             const AQ = kY((0, UY.n)("store:title")),
+             const cy = MO((0, NO.l)("store:title")),
```

#### 1517. `bundles/bloxd.io/main.js` (Changed code · before: `L25535-L25537` → after: `L25535-L25537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25535-L25537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L25535-L25537) · [Before (L25535-L25537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L25535-L25537)

```diff
-                   ...OY.h,
-                   onPointerEnter: WY.r,
-                   onPointerDown: WY.r,
+                   ...TO.d,
+                   onPointerEnter: uO.s,
+                   onPointerDown: uO.s,
```

#### 1518. `bundles/bloxd.io/main.js` (Changed code · before: `L25539` → after: `L25539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L25539) · [Before (L25539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L25539)

```diff
-                     yQ && (0, EY.e)("homeHeader", YY.target), (0, WY.o)({
+                     Hy && (0, xO.h)("homeHeader", OO.target), (0, uO.r)({
```

#### 1519. `bundles/bloxd.io/main.js` (Changed code · before: `L25541` → after: `L25541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L25541) · [Before (L25541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L25541)

```diff
-                       source: (0, NY.m)(yQ, ZQ, "homeHeader")
+                       source: (0, IO.o)(Hy, hy, "homeHeader")
```

#### 1520. `bundles/bloxd.io/main.js` (Changed code · before: `L25544` → after: `L25544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L25544) · [Before (L25544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L25544)

```diff
-                   children: [(0, gY.jsx)(tY.M, {}), (0, gY.jsx)(CY.e, {
+                   children: [(0, sO.jsx)(qO.I, {}), (0, sO.jsx)(tO.c, {
```

#### 1521. `bundles/bloxd.io/main.js` (Changed code · before: `L25550` → after: `L25550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L25550) · [Before (L25550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L25550)

```diff
-                   }), ZQ && (0, gY.jsx)(IY.b, {
+                   }), hy && (0, sO.jsx)(YO.e, {
```

#### 1522. `bundles/bloxd.io/main.js` (Changed code · before: `L25554` → after: `L25554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L25554) · [Before (L25554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L25554)

```diff
-                   }), yQ && (0, gY.jsx)(EY.c, {
+                   }), Hy && (0, sO.jsx)(xO.e, {
```

#### 1523. `bundles/bloxd.io/main.js` (Changed code · before: `L25567` → after: `L25567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L25567) · [Before (L25567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L25567)

```diff
-               jQ = TY.b || !KQ ? rQ : kY("auth:login");
+               vy = WO.b || !Dy ? Zy : MO("auth:login");
```

#### 1524. `bundles/bloxd.io/main.js` (Changed code · before: `L25592` → after: `L25592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L25592) · [Before (L25592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L25592)

```diff
-                       ...OY.h,
+                       ...TO.d,
```

#### 1525. `bundles/bloxd.io/main.js` (Changed code · before: `L25594` → after: `L25594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L25594) · [Before (L25594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L25594)

```diff
-                         TY.b ? PQ() : KY.c.openPage(eY.n.SETTINGS, {
+                         WO.b ? Gy() : DO.c.openPage(UO.m.SETTINGS, {
```

#### 1526. `bundles/bloxd.io/main.js` (Changed code · before: `L25598` → after: `L25598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L25598) · [Before (L25598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L25598)

```diff
-                       children: [SY ? (0, gY.jsx)(CY.e, {
+                       children: [eO ? (0, sO.jsx)(tO.c, {
```

#### 1527. `bundles/bloxd.io/main.js` (Changed code · before: `L25602` → after: `L25602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L25602) · [Before (L25602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L25602)

```diff
-                       }) : (0, gY.jsx)(zY.e, {
+                       }) : (0, sO.jsx)(oO.d, {
```

#### 1528. `bundles/bloxd.io/main.js` (Changed code · before: `L25608` → after: `L25608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L25608) · [Before (L25608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L25608)

```diff
-                         children: (0, gY.jsx)(CY.e, {
+                         children: (0, sO.jsx)(tO.c, {
```

#### 1529. `bundles/bloxd.io/main.js` (Changed code · before: `L25618` → after: `L25618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L25618) · [Before (L25618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L25618)

```diff
-                         children: [(0, gY.jsx)(CY.e, {
+                         children: [(0, sO.jsx)(tO.c, {
```

#### 1530. `bundles/bloxd.io/main.js` (Changed code · before: `L25625` → after: `L25625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L25625) · [Before (L25625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L25625)

```diff
-                         ...OY.h,
+                         ...TO.d,
```

#### 1531. `bundles/bloxd.io/main.js` (Changed code · before: `L25639` → after: `L25639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L25639) · [Before (L25639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L25639)

```diff
-                         ...OY.h,
+                         ...TO.d,
```

#### 1532. `bundles/bloxd.io/main.js` (Changed code · before: `L25647-L25649` → after: `L25647-L25649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25647-L25649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L25647-L25649) · [Before (L25647-L25649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L25647-L25649)

```diff
-                       onPointerEnter: WY.r,
-                       onPointerDown: WY.r,
-                       children: [(0, gY.jsx)(nY.e, {
+                       onPointerEnter: uO.s,
+                       onPointerDown: uO.s,
+                       children: [(0, sO.jsx)(aO.d, {
```

#### 1533. `bundles/bloxd.io/main.js` (Changed code · before: `L25653` → after: `L25653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L25653) · [Before (L25653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L25653)

```diff
-                         labelKeys: (0, MY.u)(Date.now()).socialBarKeys,
+                         labelKeys: (0, CO.s)(Date.now()).socialBarKeys,
```

#### 1534. `bundles/bloxd.io/main.js` (Changed code · before: `L25679` → after: `L25679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L25679) · [Before (L25679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L25679)

```diff
-                         ...OY.h,
+                         ...TO.d,
```

#### 1535. `bundles/bloxd.io/main.js` (Changed code · before: `L25681` → after: `L25681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L25681) · [Before (L25681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L25681)

```diff
-                           KY.c.openPage(eY.n.SOCIAL)
+                           DO.c.openPage(UO.m.SOCIAL)
```

#### 1536. `bundles/bloxd.io/main.js` (Changed code · before: `L25683` → after: `L25683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L25683) · [Before (L25683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L25683)

```diff
-                         children: [(0, gY.jsx)(CY.e, {
+                         children: [(0, sO.jsx)(tO.c, {
```

#### 1537. `bundles/bloxd.io/main.js` (Changed code · before: `L25688` → after: `L25688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L25688) · [Before (L25688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L25688)

```diff
-                   }), (0, gY.jsx)(GY.e, {
+                   }), (0, sO.jsx)(KO.d, {
```

#### 1538. `bundles/bloxd.io/main.js` (Changed code · before: `L25699` → after: `L25699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L25699) · [Before (L25699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L25699)

```diff
-                       children: (0, gY.jsx)(FY.c, {
+                       children: (0, sO.jsx)(wO.d, {
```

#### 1539. `bundles/bloxd.io/main.js` (Changed code · before: `L25714-L25716` → after: `L25715-L25716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25715-L25716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L25715-L25716) · [Before (L25714-L25716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L25714-L25716)

```diff
-             m: () => BY,
-             p: () => vY,
-             t: () => pY
+             j: () => zO,
+             m: () => QO
```

#### 1540. `bundles/bloxd.io/main.js` (Changed code · before: `L25718` → after: `L25718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L25718) · [Before (L25718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L25718)

```diff
-           var lY = bY(1197);
+           var kO = EO(1077);
```

#### 1541. `bundles/bloxd.io/main.js` (Changed code · before: `L25732` → after: `L25732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L25732) · [Before (L25732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L25732)

```diff
-           const VY = `(orientation: landscape) and (max-height: ${qY}px)`;
+           const BO = `(orientation: landscape) and (max-height: ${nO}px)`;
```

#### 1542. `bundles/bloxd.io/main.js` (Changed code · before: `L25739` → after: `L25739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L25739) · [Before (L25739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L25739)

```diff
-             return (0, lY.n)(lY.i)
+             return (0, kO.p)(kO.j)
```

#### 1543. `bundles/bloxd.io/main.js` (Changed code · before: `L25743` → after: `L25743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L25743) · [Before (L25743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L25743)

```diff
-             c: () => CY
+             d: () => tO
```

#### 1544. `bundles/bloxd.io/main.js` (Changed code · before: `L25745-L25748` → after: `L25745-L25748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25745-L25748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L25745-L25748) · [Before (L25745-L25748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L25745-L25748)

```diff
-           var lY = bY(64),
-             HY = bY(84),
-             vY = bY(18),
-             qY = bY(1447);
+           var kO = EO(58),
+             LO = EO(74),
+             zO = EO(24),
+             nO = EO(1286);
```

#### 1545. `bundles/bloxd.io/main.js` (Changed code · before: `L25766` → after: `L25766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L25766) · [Before (L25766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L25766)

```diff
-             return (0, lY.useEffect)((() => (yY || (yY = !0, vY.n.subscribe("userContextUpdated", (YY => {
+             return (0, kO.useEffect)((() => (HO || (HO = !0, zO.l.subscribe("userContextUpdated", (OO => {
```

#### 1546. `bundles/bloxd.io/main.js` (Changed code · before: `L25771` → after: `L25771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L25771) · [Before (L25771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L25771)

```diff
-             })), vY.n.subscribe("userContextIsUpdating", (() => {
+             })), zO.l.subscribe("userContextIsUpdating", (() => {
```

#### 1547. `bundles/bloxd.io/main.js` (Changed code · before: `L25792` → after: `L25792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L25792) · [Before (L25792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L25792)

```diff
-         }, , , , , , , (YY, QY, bY) => {
+         }, , (OO, yO, EO) => {
```

#### 1548. `bundles/bloxd.io/main.js` (Changed code · before: `L25816-L25817` → after: `L25816-L25817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25816-L25817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L25816-L25817) · [Before (L25816-L25817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L25816-L25817)

```diff
-           var lY = bY(1188),
-             HY = bY(1449),
+           var kO = EO(1064),
+             LO = EO(1295),
```

#### 1549. `bundles/bloxd.io/main.js` (Changed code · before: `L25819-L25825` → after: `L25819-L25825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25819-L25825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L25819-L25825) · [Before (L25819-L25825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L25819-L25825)

```diff
-             qY = bY(720),
-             BY = bY(745),
-             VY = bY(1233),
-             yY = bY(2472),
-             pY = bY(717),
-             ZY = bY(419),
-             fY = bY(760);
+             nO = EO(685),
+             dO = EO(696),
+             BO = EO(1118),
+             HO = EO(2357),
+             QO = EO(681),
+             hO = EO(385),
+             VO = EO(701);
```

#### 1550. `bundles/bloxd.io/main.js` (Changed code · before: `L25830-L25832` → after: `L25830-L25832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25830-L25832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L25830-L25832) · [Before (L25830-L25832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L25830-L25832)

```diff
-           var oY = bY(131),
-             FY = bY(753),
-             xY = bY(425);
+           var gO = EO(111),
+             wO = EO(699),
+             bO = EO(393);
```

#### 1551. `bundles/bloxd.io/main.js` (Changed code · before: `L25836` → after: `L25836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L25836) · [Before (L25836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L25836)

```diff
-             const HY = null === (lY = oY.d[QY]) || void 0 === lY ? void 0 : lY.recentlyPlayedAs;
+             const LO = null === (kO = gO.b[yO]) || void 0 === kO ? void 0 : kO.recentlyPlayedAs;
```

#### 1552. `bundles/bloxd.io/main.js` (Changed code · before: `L25838` → after: `L25838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L25838) · [Before (L25838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L25838)

```diff
-             vY = (0, FY.m)(QY) ? {
+             zO = (0, wO.k)(yO) ? {
```

#### 1553. `bundles/bloxd.io/main.js` (Changed code · before: `L25841` → after: `L25841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L25841) · [Before (L25841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L25841)

```diff
-               schematicId: (0, FY.x)(QY),
+               schematicId: (0, wO.r)(yO),
```

#### 1554. `bundles/bloxd.io/main.js` (Changed code · before: `L25843` → after: `L25843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L25843) · [Before (L25843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L25843)

```diff
-             } : "classic" === QY && bY && !(0, xY.B)(bY) ? {
+             } : "classic" === yO && EO && !(0, bO.E)(EO) ? {
```

#### 1555. `bundles/bloxd.io/main.js` (Changed code · before: `L25849` → after: `L25849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L25849) · [Before (L25849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L25849)

```diff
-               gameNameWithVariation: null !== HY && void 0 !== HY ? HY : QY,
+               gameNameWithVariation: null !== LO && void 0 !== LO ? LO : yO,
```

#### 1556. `bundles/bloxd.io/main.js` (Changed code · before: `L25875` → after: `L25875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L25875) · [Before (L25875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L25875)

```diff
-             }(YY, vY, !!bY && (0, xY.m)(bY) === fY.d.STANDARD && !HY ? bY : void 0)
+             }(OO, zO, !!EO && (0, bO.n)(EO) === VO.e.STANDARD && !LO ? EO : void 0)
```

#### 1557. `bundles/bloxd.io/main.js` (Changed code · before: `L25877-L25878` → after: `L25877-L25878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25877-L25878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L25877-L25878) · [Before (L25877-L25878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L25877-L25878)

```diff
-           var eY = bY(18),
-             DY = bY(1454);
+           var UO = EO(24),
+             RO = EO(1303);
```

#### 1558. `bundles/bloxd.io/main.js` (Changed code · before: `L25892` → after: `L25892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L25892) · [Before (L25892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L25892)

```diff
-               return QY instanceof Error ? QY : LY(QY)
+               return yO instanceof Error ? yO : FO(yO)
```

#### 1559. `bundles/bloxd.io/main.js` (Changed code · before: `L25953-L25954` → after: `L25953-L25954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25953-L25954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L25953-L25954) · [Before (L25953-L25954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L25953-L25954)

```diff
-                 }).intervalCap && YY.intervalCap >= 1)) throw new TypeError(`Expected \`intervalCap\` to be a number from 1 and up, got \`${YY.intervalCap?.toString()??""}\` (${typeof YY.intervalCap})`);
-               if (void 0 === YY.interval || !(Number.isFinite(YY.interval) && YY.interval >= 0)) throw new TypeError(`Expected \`interval\` to be a finite number >= 0, got \`${YY.interval?.toString()??""}\` (${typeof YY.interval})`);
+                 }).intervalCap && OO.intervalCap >= 1)) throw new TypeError(`Expected \`intervalCap\` to be a number from 1 and up, got \`${OO.intervalCap?.toString()??""}\` (${typeof OO.intervalCap})`);
+               if (void 0 === OO.interval || !(Number.isFinite(OO.interval) && OO.interval >= 0)) throw new TypeError(`Expected \`interval\` to be a finite number >= 0, got \`${OO.interval?.toString()??""}\` (${typeof OO.interval})`);
```

#### 1560. `bundles/bloxd.io/main.js` (Changed code · before: `L25976` → after: `L25976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L25976) · [Before (L25976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L25976)

```diff
-                 this.#lY = this.#QY ? this.#pY : 0
+                 this.#kO = this.#yO ? this.#QO : 0
```

#### 1561. `bundles/bloxd.io/main.js` (Changed code · before: `L25997` → after: `L25997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L25997) · [Before (L25997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L25997)

```diff
-               0 === this.#lY && 0 === this.#pY && this.#BY && (clearInterval(this.#BY), this.#BY = void 0), this.#lY = this.#QY ? this.#pY : 0, this.#LY()
+               0 === this.#kO && 0 === this.#QO && this.#dO && (clearInterval(this.#dO), this.#dO = void 0), this.#kO = this.#yO ? this.#QO : 0, this.#FO()
```

#### 1562. `bundles/bloxd.io/main.js` (Changed code · before: `L26006` → after: `L26006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L26006) · [Before (L26006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L26006)

```diff
-               if (!("number" === typeof YY && YY >= 1)) throw new TypeError(`Expected \`concurrency\` to be a number from 1 and up, got \`${YY}\` (${typeof YY})`);
+               if (!("number" === typeof OO && OO >= 1)) throw new TypeError(`Expected \`concurrency\` to be a number from 1 and up, got \`${OO}\` (${typeof OO})`);
```

#### 1563. `bundles/bloxd.io/main.js` (Changed code · before: `L26044` → after: `L26044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L26044) · [Before (L26044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L26044)

```diff
-                         if ("number" !== typeof bY || 1 !== Math.sign(bY)) throw new TypeError(`Expected \`milliseconds\` to be a positive number, got \`${bY}\``);
+                         if ("number" !== typeof EO || 1 !== Math.sign(EO)) throw new TypeError(`Expected \`milliseconds\` to be a positive number, got \`${EO}\``);
```

#### 1564. `bundles/bloxd.io/main.js` (Changed code · before: `L26060` → after: `L26060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L26060) · [Before (L26060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L26060)

```diff
-                           } else "function" === typeof YY.cancel && YY.cancel(), !1 === HY ? BY() : HY instanceof Error ? VY(HY) : (yY.message = HY ?? `Promise timed out after ${bY} milliseconds`, VY(yY))
+                           } else "function" === typeof OO.cancel && OO.cancel(), !1 === LO ? dO() : LO instanceof Error ? BO(LO) : (HO.message = LO ?? `Promise timed out after ${EO} milliseconds`, BO(HO))
```

#### 1565. `bundles/bloxd.io/main.js` (Changed code · before: `L26130` → after: `L26130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L26130) · [Before (L26130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L26130)

```diff
-           var jY = bY(1463),
+           var vO = EO(1308),
```

#### 1566. `bundles/bloxd.io/main.js` (Changed code · before: `L26132-L26150` → after: `L26132-L26150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26132-L26150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L26132-L26150) · [Before (L26132-L26150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L26132-L26150)

```diff
-             hY = bY(29),
-             wY = (bY(1484), bY(1490)),
-             dY = bY(1505),
-             gY = bY(1508),
-             zY = bY(1728),
-             iY = bY(1738),
-             uY = bY(1760);
-           var OY = bY(2494),
-             WY = bY(1776),
-             tY = bY(1521),
-             EY = bY(739),
-             UY = bY(1561),
-             NY = bY(2289),
-             IY = bY(1517),
-             sY = bY(802),
-             nY = bY(2316),
- ... (3 more removed lines; see GitHub link above)
+             pO = EO(32),
+             mO = (EO(1328), EO(1332)),
+             jO = EO(1344),
+             sO = EO(1352),
+             oO = EO(1569),
+             iO = EO(1578),
+             lO = EO(1603);
+           var TO = EO(2382),
+             uO = EO(1631),
+             qO = EO(1363),
+             xO = EO(692),
+             NO = EO(1400),
+             IO = EO(2149),
+             YO = EO(1358),
+             XO = EO(741),
+             aO = EO(2181),
+ ... (3 more added lines; see GitHub link above)
```

#### 1567. `bundles/bloxd.io/main.js` (Changed code · before: `L26165` → after: `L26165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L26165) · [Before (L26165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L26165)

```diff
-               return lY = !0 === bY.deleted ? this.deletedReplacement(YY) : null, null === lY ? bY : await QY(lY, (() => {}))
+               return kO = !0 === EO.deleted ? this.deletedReplacement(OO) : null, null === kO ? EO : await yO(kO, (() => {}))
```

#### 1568. `bundles/bloxd.io/main.js` (Changed code · before: `L26168-L26169` → after: `L26168-L26169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26168-L26169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L26168-L26169) · [Before (L26168-L26169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L26168-L26169)

```diff
-               if (!(YY instanceof qY.d && 401 === YY.httpCode)) return null;
-               const bY = (0, aY.h)();
+               if (!(OO instanceof nO.b && 401 === OO.httpCode)) return null;
+               const EO = (0, PO.e)();
```

#### 1569. `bundles/bloxd.io/main.js` (Changed code · before: `L26171` → after: `L26171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L26171) · [Before (L26171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L26171)

```diff
-               const lY = (0, aY.r)(QY),
+               const kO = (0, PO.n)(yO),
```

#### 1570. `bundles/bloxd.io/main.js` (Changed code · before: `L26173` → after: `L26173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L26173) · [Before (L26173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L26173)

```diff
-               return null !== HY && (console.error(`guest_token_fallback: the index refused recovered guest ${lY}'s token, so the page plays as a fresh guest`), (0, XY.f)((0, aY.l)(HY))), HY
+               return null !== LO && (console.error(`guest_token_fallback: the index refused recovered guest ${kO}'s token, so the page plays as a fresh guest`), (0, rO.c)((0, PO.f)(LO))), LO
```

#### 1571. `bundles/bloxd.io/main.js` (Changed code · before: `L26176` → after: `L26176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L26176) · [Before (L26176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L26176)

```diff
-               const QY = (0, aY.h)();
+               const yO = (0, PO.e)();
```

#### 1572. `bundles/bloxd.io/main.js` (Changed code · before: `L26178-L26179` → after: `L26178-L26179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26178-L26179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L26178-L26179) · [Before (L26178-L26179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L26178-L26179)

```diff
-               const bY = "none" === aY.e.state() ? null : this.freshGuest("deleted");
-               return null !== bY && console.warn(`guest_token_fallback: the page's guest ${(0,aY.l)(YY)} was deleted, which the app's backup keeps, so the page plays as a fresh guest`), bY
+               const EO = "none" === PO.c.state() ? null : this.freshGuest("deleted");
+               return null !== EO && console.warn(`guest_token_fallback: the page's guest ${(0,PO.f)(OO)} was deleted, which the app's backup keeps, so the page plays as a fresh guest`), EO
```

#### 1573. `bundles/bloxd.io/main.js` (Changed code · before: `L26182` → after: `L26182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L26182) · [Before (L26182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L26182)

```diff
-               return this.fellBack.has(YY) ? null : (this.fellBack.add(YY), (0, aY.D)())
+               return this.fellBack.has(OO) ? null : (this.fellBack.add(OO), (0, PO.y)())
```

#### 1574. `bundles/bloxd.io/main.js` (Changed code · before: `L26185-L26186` → after: `L26185-L26186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26185-L26186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L26185-L26186) · [Before (L26185-L26186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L26185-L26186)

```diff
-           var RY = bY(2329),
-             SY = bY(1714);
+           var AO = EO(2186),
+             eO = EO(1551);
```

#### 1575. `bundles/bloxd.io/main.js` (Changed code · before: `L26188-L26191` → after: `L26188-L26191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26188-L26191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L26188-L26191) · [Before (L26188-L26191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L26188-L26191)

```diff
-           var kY = bY(1577),
-             YQ = bY(2180),
-             QQ = bY(2336),
-             bQ = bY(2169);
+           var MO = EO(1418),
+             Oy = EO(2052),
+             yy = EO(2192),
+             Ey = EO(2035);
```

#### 1576. `bundles/bloxd.io/main.js` (Changed code · before: `L26195` → after: `L26195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L26195) · [Before (L26195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L26195)

```diff
-             return YY instanceof qY.d && 435 === YY.httpCode ? YY.responseBody : null
+             return OO instanceof nO.b && 435 === OO.httpCode ? OO.responseBody : null
```

#### 1577. `bundles/bloxd.io/main.js` (Changed code · before: `L26226` → after: `L26226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L26226) · [Before (L26226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L26226)

```diff
-             const QY = (0, kY.b)(YY.name, !MY.featureFlags.canSeeRealPlayerNames),
+             const yO = (0, MO.c)(OO.name, !CO.featureFlags.canSeeRealPlayerNames),
```

#### 1578. `bundles/bloxd.io/main.js` (Changed code · before: `L26260` → after: `L26260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L26260) · [Before (L26260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L26260)

```diff
-                   typedConfirm: (0, IY.w)(UY.g.get().getCurrentLanguageCode(), "accountDeletion:deleteNowTypedConfirm", {
+                   typedConfirm: (0, YO.x)(NO.d.get().getCurrentLanguageCode(), "accountDeletion:deleteNowTypedConfirm", {
```

#### 1579. `bundles/bloxd.io/main.js` (Changed code · before: `L26272` → after: `L26272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L26272) · [Before (L26272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L26272)

```diff
-                 const bY = await (0, YQ.g)(`${tY.clientSideServerUrls.indexUrl}${YY}`, {
+                 const EO = await (0, Oy.c)(`${qO.clientSideServerUrls.indexUrl}${OO}`, {
```

#### 1580. `bundles/bloxd.io/main.js` (Changed code · before: `L26275` → after: `L26275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L26275) · [Before (L26275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L26275)

```diff
-                 if (bY.status >= 500) throw new qY.d(bY.status, `${bY.status} ${YY}`, null, null, null, (0, bQ.g)(bY));
+                 if (EO.status >= 500) throw new nO.b(EO.status, `${EO.status} ${OO}`, null, null, null, (0, Ey.f)(EO));
```

#### 1581. `bundles/bloxd.io/main.js` (Changed code · before: `L26281` → after: `L26281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L26281) · [Before (L26281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L26281)

```diff
-               console.error(`Failed to post ${YY}:`, lY), bY = "accountDeletion:failed"
+               console.error(`Failed to post ${OO}:`, kO), EO = "accountDeletion:failed"
```

#### 1582. `bundles/bloxd.io/main.js` (Changed code · before: `L26288-L26299` → after: `L26288-L26299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26288-L26299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L26288-L26299) · [Before (L26288-L26299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L26288-L26299)

```diff
-           var yQ = bY(2235),
-             pQ = bY(16),
-             ZQ = bY(863),
-             fQ = bY(2249),
-             CQ = bY(2274),
-             oQ = bY(2345),
-             FQ = bY(2371),
-             xQ = bY(2387),
-             KQ = bY(2393),
-             eQ = bY(1538),
-             DQ = bY(1730);
-           const GQ = fQ.e.requests["appCheck.getToken"].timeoutMs;
+           var Hy = EO(2096),
+             Qy = EO(21),
+             hy = EO(780),
+             Vy = EO(2110),
+             ty = EO(2126),
+             gy = EO(2195),
+             wy = EO(2231),
+             by = EO(2256),
+             Dy = EO(2264),
+             Uy = EO(1378),
+             Ry = EO(1571);
+           const Ky = Vy.d.requests["appCheck.getToken"].timeoutMs;
```

#### 1583. `bundles/bloxd.io/main.js` (Changed code · before: `L26304-L26305` → after: `L26304-L26305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26304-L26305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L26304-L26305) · [Before (L26304-L26305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L26304-L26305)

```diff
-               if (YY instanceof qY.d) return String(YY.httpCode);
-               if (YY instanceof CQ.e && "timeout" === YY.code) return;
+               if (OO instanceof nO.b) return String(OO.httpCode);
+               if (OO instanceof ty.d && "timeout" === OO.code) return;
```

#### 1584. `bundles/bloxd.io/main.js` (Changed code · before: `L26308` → after: `L26308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L26308) · [Before (L26308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L26308)

```diff
-             (0, oQ.reportClientError)("app_check", QY, void 0 === bY ? YY : `${YY}_${bY}`)
+             (0, gy.reportClientError)("app_check", yO, void 0 === EO ? OO : `${OO}_${EO}`)
```

#### 1585. `bundles/bloxd.io/main.js` (Changed code · before: `L26321` → after: `L26321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L26321) · [Before (L26321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L26321)

```diff
-                 return YY instanceof CQ.e && "failed" === YY.code ? "failed" : YY instanceof CQ.e && "timeout" === YY.code ? "timeout" : "error"
+                 return OO instanceof ty.d && "failed" === OO.code ? "failed" : OO instanceof ty.d && "timeout" === OO.code ? "timeout" : "error"
```

#### 1586. `bundles/bloxd.io/main.js` (Changed code · before: `L26349` → after: `L26349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L26349) · [Before (L26349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L26349)

```diff
-             return YY >= 0 && YY < 18e4 ? mQ : null
+             return OO >= 0 && OO < 18e4 ? fy : null
```

#### 1587. `bundles/bloxd.io/main.js` (Changed code · before: `L26353` → after: `L26353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L26353) · [Before (L26353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L26353)

```diff
-             const lY = () => (null === bY && ((0, SY.k)("appCheck_b"), bY = async function() {
+             const kO = () => (null === EO && ((0, eO.i)("appCheck_b"), EO = async function() {
```

#### 1588. `bundles/bloxd.io/main.js` (Changed code · before: `L26357` → after: `L26357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L26357) · [Before (L26357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L26357)

```diff
-                   token: await wY.b.getRecaptchaToken()
+                   token: await mO.d.getRecaptchaToken()
```

#### 1589. `bundles/bloxd.io/main.js` (Changed code · before: `L26367` → after: `L26367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L26367) · [Before (L26367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L26367)

```diff
-                 const YY = await (0, DQ.g)("app_check_ask_reuse_v1", {
+                 const OO = await (0, Ry.l)("app_check_ask_reuse_v1", {
```

#### 1590. `bundles/bloxd.io/main.js` (Changed code · before: `L26372` → after: `L26372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L26372) · [Before (L26372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L26372)

```diff
-               rQ || null !== QY.ask || null === jQ() || (HY = null !== await (0, eQ.n)(YY, 1e3))
+               Zy || null !== yO.ask || null === vy() || (LO = null !== await (0, Uy.v)(OO, 1e3))
```

#### 1591. `bundles/bloxd.io/main.js` (Changed code · before: `L26378` → after: `L26378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L26378) · [Before (L26378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L26378)

```diff
-               if (null === QY.ask) QY.ask = null !== (BY = HY ? jQ() : null) && void 0 !== BY ? BY : function() {
+               if (null === yO.ask) yO.ask = null !== (dO = LO ? vy() : null) && void 0 !== dO ? dO : function() {
```

#### 1592. `bundles/bloxd.io/main.js` (Changed code · before: `L26385` → after: `L26385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L26385) · [Before (L26385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L26385)

```diff
-             const yY = qY.posted ? null : await Promise.race([qY.token, (0, EY.M)(2500).then((() => "tooSlow"))]),
+             const HO = nO.posted ? null : await Promise.race([nO.token, (0, xO.I)(2500).then((() => "tooSlow"))]),
```

#### 1593. `bundles/bloxd.io/main.js` (Changed code · before: `L26400` → after: `L26400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L26400) · [Before (L26400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L26400)

```diff
-                   } = await Cl(`${tY.clientSideServerUrls.indexUrl}/index/app-traffic-code`, {
+                   } = await tk(`${qO.clientSideServerUrls.indexUrl}/index/app-traffic-code`, {
```

#### 1594. `bundles/bloxd.io/main.js` (Changed code · before: `L26410` → after: `L26410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L26410) · [Before (L26410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L26410)

```diff
-               if (null !== bY) return (0, FQ.p)("appCheck"), bY;
+               if (null !== EO) return (0, wy.o)("appCheck"), EO;
```

#### 1595. `bundles/bloxd.io/main.js` (Changed code · before: `L26413` → after: `L26413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L26413) · [Before (L26413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L26413)

```diff
-             const CY = "b" === (null === pY || void 0 === pY ? void 0 : pY.method) ? pY : await lY();
+             const tO = "b" === (null === QO || void 0 === QO ? void 0 : QO.method) ? QO : await kO();
```

#### 1596. `bundles/bloxd.io/main.js` (Changed code · before: `L26418` → after: `L26418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L26418) · [Before (L26418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L26418)

```diff
-             return (0, FQ.p)(`appCheck_b_${(vY?QY.refused:VY)?"refused":null!==fY&&void 0!==fY?fY:"late"}`), oY
+             return (0, wy.o)(`appCheck_b_${(zO?yO.refused:BO)?"refused":null!==VO&&void 0!==VO?VO:"late"}`), gO
```

#### 1597. `bundles/bloxd.io/main.js` (Changed code · before: `L26423` → after: `L26423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L26423) · [Before (L26423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L26423)

```diff
-             } = await Cl(`${tY.clientSideServerUrls.indexUrl}/index/traffic-code`, {
+             } = await tk(`${qO.clientSideServerUrls.indexUrl}/index/traffic-code`, {
```

#### 1598. `bundles/bloxd.io/main.js` (Changed code · before: `L26428` → after: `L26428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L26428) · [Before (L26428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L26428)

```diff
-               [qY.Y]: KQ.p.client
+               [nO.Y]: Dy.s.client
```

#### 1599. `bundles/bloxd.io/main.js` (Changed code · before: `L26432-L26441` → after: `L26432-L26441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26432-L26441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L26432-L26441) · [Before (L26432-L26441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L26432-L26441)

```diff
-           var wQ = bY(2408),
-             dQ = bY(2113),
-             gQ = bY(446),
-             zQ = bY(2411),
-             iQ = bY(1644),
-             uQ = bY(898),
-             OQ = bY(1935),
-             WQ = bY(1951),
-             tQ = bY(1943),
-             EQ = bY(1749);
+           var my = EO(2287),
+             jy = EO(1982),
+             sy = EO(404),
+             oy = EO(2295),
+             iy = EO(1484),
+             ly = EO(803),
+             Ty = EO(1796),
+             uy = EO(1807),
+             qy = EO(1801),
+             xy = EO(1586);
```

#### 1600. `bundles/bloxd.io/main.js` (Changed code · before: `L26443` → after: `L26443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L26443) · [Before (L26443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L26443)

```diff
-             NQ = EQ.d;
+             Iy = xy.b;
```

#### 1601. `bundles/bloxd.io/main.js` (Changed code · before: `L26449` → after: `L26449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L26449) · [Before (L26449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L26449)

```diff
-               durationMs: (0, tQ.c)(QY, uQ.$),
+               durationMs: (0, qy.c)(yO, ly.ib),
```

#### 1602. `bundles/bloxd.io/main.js` (Changed code · before: `L26451` → after: `L26451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L26451) · [Before (L26451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L26451)

```diff
-               ...(0, OQ.b)()
+               ...(0, Ty.d)()
```

#### 1603. `bundles/bloxd.io/main.js` (Changed code · before: `L26453` → after: `L26453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L26453) · [Before (L26453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L26453)

```diff
-           }(0, SY.E)((YY => {
+           }(0, eO.G)((OO => {
```

#### 1604. `bundles/bloxd.io/main.js` (Changed code · before: `L26461` → after: `L26461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L26461) · [Before (L26461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L26461)

```diff
-             if (!EQ.d || UQ >= 3) return;
+             if (!xy.b || Ny >= 3) return;
```

#### 1605. `bundles/bloxd.io/main.js` (Changed code · before: `L26464` → after: `L26464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L26464) · [Before (L26464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L26464)

```diff
-             IQ(`${uQ.Pb}:${QY}:${bY}:${qY}`, HY), null !== vY && (IQ(`widget_blocked:${qY}`, vY.blockedMs), IQ(`widget_longest:${qY}`, vY.longestMs), null !== vY.crossOriginTaskMs && IQ(`widget_xorigin:${qY}`, vY.crossOriginTaskMs))
+             Yy(`${ly.Tb}:${yO}:${EO}:${nO}`, LO), null !== zO && (Yy(`widget_blocked:${nO}`, zO.blockedMs), Yy(`widget_longest:${nO}`, zO.longestMs), null !== zO.crossOriginTaskMs && Yy(`widget_xorigin:${nO}`, zO.crossOriginTaskMs))
```

#### 1606. `bundles/bloxd.io/main.js` (Changed code · before: `L26466-L26471` → after: `L26466-L26471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26466-L26471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L26466-L26471) · [Before (L26466-L26471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L26466-L26471)

```diff
-           var sQ = bY(2418),
-             nQ = bY(2427),
-             MQ = bY(2436),
-             aQ = bY(2439),
-             XQ = bY(1529),
-             TQ = bY(2447);
+           var Xy = EO(2300),
+             ay = EO(2312),
+             Cy = EO(2317),
+             Py = EO(2323),
+             ry = EO(1365),
+             Wy = EO(2328);
```

#### 1607. `bundles/bloxd.io/main.js` (Changed code · before: `L26478` → after: `L26478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L26478) · [Before (L26478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L26478)

```diff
-               durationMs: (0, tQ.c)(QY, uQ.$),
+               durationMs: (0, qy.c)(yO, ly.ib),
```

#### 1608. `bundles/bloxd.io/main.js` (Changed code · before: `L26480` → after: `L26480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L26480) · [Before (L26480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L26480)

```diff
-               ...(0, OQ.b)()
+               ...(0, Ty.d)()
```

#### 1609. `bundles/bloxd.io/main.js` (Changed code · before: `L26489` → after: `L26489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L26489) · [Before (L26489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L26489)

```diff
-                 switch ((0, TQ.z)(YY)) {
+                 switch ((0, Wy.B)(OO)) {
```

#### 1610. `bundles/bloxd.io/main.js` (Changed code · before: `L26516` → after: `L26516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L26516) · [Before (L26516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L26516)

```diff
-                     SQ("discord_authorise", YY instanceof aQ.b && null !== (QY = YY.code) && void 0 !== QY ? QY : 0, (0, aQ.l)(YY) ? "authorise_cancelled" : "authorise_error"), (0, oQ.reportClientError)("login_failed", YY, "discord_authorise")
+                     ey("discord_authorise", OO instanceof Py.b && null !== (yO = OO.code) && void 0 !== yO ? yO : 0, (0, Py.j)(OO) ? "authorise_cancelled" : "authorise_error"), (0, gy.reportClientError)("login_failed", OO, "discord_authorise")
```

#### 1611. `bundles/bloxd.io/main.js` (Changed code · before: `L26518-L26519` → after: `L26518-L26519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26518-L26519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L26518-L26519) · [Before (L26518-L26519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L26518-L26519)

```diff
-                   const bY = (0, aQ.l)(YY);
-                   throw new(cY().AbortError)(new Sb(VY.b.DISCORD, YY instanceof Error ? YY.message : String(YY), {
+                   const EO = (0, Py.j)(OO);
+                   throw new(JO().AbortError)(new eE(BO.e.DISCORD, OO instanceof Error ? OO.message : String(OO), {
```

#### 1612. `bundles/bloxd.io/main.js` (Changed code · before: `L26528` → after: `L26528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L26528) · [Before (L26528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L26528)

```diff
-               return await Cl(`${tY.clientSideServerUrls.indexUrl}/index/discord/log-event`, {
+               return await tk(`${qO.clientSideServerUrls.indexUrl}/index/discord/log-event`, {
```

#### 1613. `bundles/bloxd.io/main.js` (Changed code · before: `L26530` → after: `L26530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L26530) · [Before (L26530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L26530)

```diff
-                 bloxdClientEnvironment: XQ.c.clientEnvironment,
+                 bloxdClientEnvironment: ry.e.clientEnvironment,
```

#### 1614. `bundles/bloxd.io/main.js` (Changed code · before: `L26534` → after: `L26534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L26534) · [Before (L26534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L26534)

```diff
-               }, vY.getMetricsCookies()).catch(MQ.e)
+               }, zO.getMetricsCookies()).catch(Cy.h)
```

#### 1615. `bundles/bloxd.io/main.js` (Changed code · before: `L26539` → after: `L26539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L26539) · [Before (L26539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L26539)

```diff
-               throw new Sb(VY.b.DISCORD, (0, MQ.c)(YY) ? VY.d : YY.message, {
+               throw new eE(BO.e.DISCORD, (0, Cy.d)(OO) ? BO.f : OO.message, {
```

#### 1616. `bundles/bloxd.io/main.js` (Changed code · before: `L26548` → after: `L26548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L26548) · [Before (L26548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L26548)

```diff
-                 confirmText: (0, kY.v)(vY),
+                 confirmText: (0, MO.q)(zO),
```

#### 1617. `bundles/bloxd.io/main.js` (Changed code · before: `L26564` → after: `L26564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L26564) · [Before (L26564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L26564)

```diff
-               if (!(0, aQ.i)(QY) || !bY.isAuthenticatedWith(YY)) throw function(YY) {
+               if (!(0, Py.h)(yO) || !EO.isAuthenticatedWith(OO)) throw function(OO) {
```

#### 1618. `bundles/bloxd.io/main.js` (Changed code · before: `L26566` → after: `L26566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L26566) · [Before (L26566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L26566)

```diff
-               }(QY), new Sb(VY.b.DISCORD, "auth:discordLoginFailedRetry", {
+               }(yO), new eE(BO.e.DISCORD, "auth:discordLoginFailedRetry", {
```

#### 1619. `bundles/bloxd.io/main.js` (Changed code · before: `L26571-L26580` → after: `L26571-L26580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26571-L26580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L26571-L26580) · [Before (L26571-L26580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L26571-L26580)

```diff
-             null !== lY && UY.g.get().setCurrentLanguage(lY)
-           }
-           var Qb = bY(1101),
-             bb = bY(2244),
-             lb = bY(2452),
-             Hb = bY(2454),
-             vb = bY(2466),
-             qb = bY(2474),
-             Bb = bY(2483),
-             Vb = bY(2481);
+             null !== kO && NO.d.get().setCurrentLanguage(kO)
+           }
+           var yE = EO(986),
+             EE = EO(2102),
+             kE = EO(2334),
+             LE = EO(2341),
+             zE = EO(2351),
+             nE = EO(2363),
+             dE = EO(2370),
+             BE = EO(2365);
```

#### 1620. `bundles/bloxd.io/main.js` (Changed code · before: `L26584` → after: `L26584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L26584) · [Before (L26584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L26584)

```diff
-                 (0, Vb.i)("gameCenter", QY), this.logInOnHomepage(new Hb.d(YY, QY))
+                 (0, BE.m)("gameCenter", yO), this.logInOnHomepage(new LE.e(OO, yO))
```

#### 1621. `bundles/bloxd.io/main.js` (Changed code · before: `L26588` → after: `L26588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L26588) · [Before (L26588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L26588)

```diff
-               if (await this.appVersionPolicySettled, (0, vb.i)()) return void await this.logIn(YY);
+               if (await this.appVersionPolicySettled, (0, zE.g)()) return void await this.logIn(OO);
```

#### 1622. `bundles/bloxd.io/main.js` (Changed code · before: `L26593` → after: `L26593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L26593) · [Before (L26593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L26593)

```diff
-               this.held = QY, (0, vb.m)((() => {
+               this.held = yO, (0, zE.i)((() => {
```

#### 1623. `bundles/bloxd.io/main.js` (Changed code · before: `L26606` → after: `L26606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L26606) · [Before (L26606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L26606)

```diff
-               } else console.log(`Dropping a late Game Center sign-in: ${QY}`)
+               } else console.log(`Dropping a late Game Center sign-in: ${yO}`)
```

#### 1624. `bundles/bloxd.io/main.js` (Changed code · before: `L26609` → after: `L26609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L26609) · [Before (L26609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L26609)

```diff
-               return (0, lb.x)(this.bridge, VY.b.GAME_CENTER) ? null !== pQ.d.get("appUpdateStoreUrl") ? "the app must update first" : (0, Bb.k)(YY) ? "the player kept playing as a guest" : null !== pQ.d.get("gameAccountSwitchPrompt") ? "the player is already asked to switch acco … [truncated]
+               return (0, kE.s)(this.bridge, BO.e.GAME_CENTER) ? null !== Qy.e.get("appUpdateStoreUrl") ? "the app must update first" : (0, dE.j)(OO) ? "the player kept playing as a guest" : null !== Qy.e.get("gameAccountSwitchPrompt") ? "the player is already asked to switch acco … [truncated]
```

#### 1625. `bundles/bloxd.io/main.js` (Changed code · before: `L26618` → after: `L26618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L26618) · [Before (L26618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L26618)

```diff
-             return YY.currentType() === VY.b.ANONYMOUS && (0, vb.i)()
+             return OO.currentType() === BO.e.ANONYMOUS && (0, zE.g)()
```

#### 1626. `bundles/bloxd.io/main.js` (Changed code · before: `L26623` → after: `L26623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L26623) · [Before (L26623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L26623)

```diff
-               this.runLoginJob = YY, this.bridge = QY, this.appVersionPolicySettled = bY, this.appIosMajor = lY, this.refresh = void 0, this.silentLink = void 0, this.refresh = new vb.e(QY, {
+               this.runLoginJob = OO, this.bridge = yO, this.appVersionPolicySettled = EO, this.appIosMajor = kO, this.refresh = void 0, this.silentLink = void 0, this.refresh = new zE.d(yO, {
```

#### 1627. `bundles/bloxd.io/main.js` (Changed code · before: `L26635` → after: `L26635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L26635) · [Before (L26635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L26635)

```diff
-               }), this.silentLink = new qb.b(QY, {
+               }), this.silentLink = new nE.e(yO, {
```

#### 1628. `bundles/bloxd.io/main.js` (Changed code · before: `L26638` → after: `L26638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L26638) · [Before (L26638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L26638)

```diff
-               }), new yb(QY, bY, (YY => this.logInLate(VY.b.GAME_CENTER, YY)))
+               }), new HE(yO, EO, (OO => this.logInLate(BO.e.GAME_CENTER, OO)))
```

#### 1629. `bundles/bloxd.io/main.js` (Changed code · before: `L26644-L26645` → after: `L26644-L26645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26644-L26645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L26644-L26645) · [Before (L26644-L26645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L26644-L26645)

```diff
-                 const bY = (0, lb.k)(this.bridge);
-                 if (null === bY || (0, lb.r)()) return !1;
+                 const EO = (0, kE.i)(this.bridge);
+                 if (null === EO || (0, kE.o)()) return !1;
```

#### 1630. `bundles/bloxd.io/main.js` (Changed code · before: `L26649` → after: `L26649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L26649) · [Before (L26649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L26649)

```diff
-                 const lY = this.signInSilently(bY, (() => !QY || (0, vb.i)())).then((YY => {
+                 const kO = this.signInSilently(EO, (() => !yO || (0, zE.g)())).then((OO => {
```

#### 1631. `bundles/bloxd.io/main.js` (Changed code · before: `L26653` → after: `L26653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L26653) · [Before (L26653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L26653)

```diff
-                     return null !== QY && (0, Bb.k)(QY.accountId) ? (console.log(`Not logging in with ${bY}: the player kept playing as a guest`), null) : QY
+                     return null !== yO && (0, dE.j)(yO.accountId) ? (console.log(`Not logging in with ${EO}: the player kept playing as a guest`), null) : yO
```

#### 1632. `bundles/bloxd.io/main.js` (Changed code · before: `L26660` → after: `L26660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L26660) · [Before (L26660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L26660)

```diff
-                 return "timedOut" === HY ? (console.warn(`No ${bY} sign-in within 6000ms, so starting as a guest`), lY.then((YY => null !== YY && this.logInLate(bY, YY))), !1) : null !== HY && await this.logInSilently(bY, HY, {
+                 return "timedOut" === LO ? (console.warn(`No ${EO} sign-in within 6000ms, so starting as a guest`), kO.then((OO => null !== OO && this.logInLate(EO, OO))), !1) : null !== LO && await this.logInSilently(EO, LO, {
```

#### 1633. `bundles/bloxd.io/main.js` (Changed code · before: `L26670-L26671` → after: `L26670-L26671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26670-L26671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L26670-L26671) · [Before (L26670-L26671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L26670-L26671)

```diff
-               const bY = lb.g[YY];
-               if (await this.appVersionPolicySettled, !(0, lb.x)(this.bridge, YY)) throw new nQ.h("unavailable");
+               const EO = kE.h[OO];
+               if (await this.appVersionPolicySettled, !(0, kE.s)(this.bridge, OO)) throw new ay.j("unavailable");
```

#### 1634. `bundles/bloxd.io/main.js` (Changed code · before: `L26673-L26675` → after: `L26673-L26675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26673-L26675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L26673-L26675) · [Before (L26673-L26675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L26673-L26675)

```diff
-                 const HY = await this.bridge.request(`${bY}.signIn`, {});
-                 if ((0, Vb.i)(bY, HY), "reason" in HY) throw new nQ.h(HY.reason);
-                 const vY = (0, Hb.e)(this.bridge, HY);
+                 const LO = await this.bridge.request(`${EO}.signIn`, {});
+                 if ((0, BE.m)(EO, LO), "reason" in LO) throw new ay.j(LO.reason);
+                 const zO = (0, LE.f)(this.bridge, LO);
```

#### 1635. `bundles/bloxd.io/main.js` (Changed code · before: `L26679` → after: `L26679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L26679) · [Before (L26679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L26679)

```diff
-                   throw "linkedElsewhere" === (0, TQ.z)(BY) && (0, Bb.o)(vY.accountId, !1), BY
+                   throw "linkedElsewhere" === (0, Wy.B)(dO) && (0, dE.n)(zO.accountId, !1), dO
```

#### 1636. `bundles/bloxd.io/main.js` (Changed code · before: `L26684` → after: `L26684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L26684) · [Before (L26684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L26684)

```diff
-                 return (0, Bb.o)(vY.accountId, !0), qY
+                 return (0, dE.n)(zO.accountId, !0), nO
```

#### 1637. `bundles/bloxd.io/main.js` (Changed code · before: `L26690-L26691` → after: `L26690-L26691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26690-L26691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L26690-L26691) · [Before (L26690-L26691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L26690-L26691)

```diff
-               (0, lb.k)(this.bridge) === YY && ((0, lb.v)(), this.bridge.request(`${lb.g[YY]}.signOut`, {}).catch((QY => {
-                 console.warn(`Failed to sign the app's ${YY} sign-in out:`, QY)
+               (0, kE.i)(this.bridge) === OO && ((0, kE.r)(), this.bridge.request(`${kE.h[OO]}.signOut`, {}).catch((yO => {
+                 console.warn(`Failed to sign the app's ${OO} sign-in out:`, yO)
```

#### 1638. `bundles/bloxd.io/main.js` (Changed code · before: `L26695` → after: `L26695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L26695) · [Before (L26695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L26695)

```diff
-               const bY = lb.g[YY];
+               const EO = kE.h[OO];
```

#### 1639. `bundles/bloxd.io/main.js` (Changed code · before: `L26697-L26702` → after: `L26697-L26702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26697-L26702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L26697-L26702) · [Before (L26697-L26702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L26697-L26702)

```diff
-                 if (await this.appVersionPolicySettled, !(0, lb.x)(this.bridge, YY)) return console.log(`Not signing in with ${YY}: the app version policy switches ${bY} off`), pb;
-                 if (YY === VY.b.GAME_CENTER && (lY = this.bridge.appHello, HY = this.appIosMajor, "ios" === (null === lY || void 0 === lY ? void 0 : lY.platform) && 0 === (0, bb.i)(lY.appVersion, "1.6.0") && (null === HY || HY < 26) && !(0, Vb.c)())) return console.log(`Not signi … [truncated]
-                 if (null !== pQ.d.get("appUpdateStoreUrl")) return console.log(`Not signing in with ${YY}: the app must update first`), pb;
-                 if (!QY()) return console.log(`Not signing in with ${YY}: the player left the homepage or signed out while the app version policy loaded`), pb;
-                 const vY = await this.bridge.request(`${bY}.signInSilently`, {});
-                 return (0, Vb.i)(bY, vY), "reason" in vY ? (console.log(`No silent ${YY} sign-in: ${vY.reason}`), "dismissed" === vY.reason && (0, lb.v)(), {
+                 if (await this.appVersionPolicySettled, !(0, kE.s)(this.bridge, OO)) return console.log(`Not signing in with ${OO}: the app version policy switches ${EO} off`), QE;
+                 if (OO === BO.e.GAME_CENTER && (kO = this.bridge.appHello, LO = this.appIosMajor, "ios" === (null === kO || void 0 === kO ? void 0 : kO.platform) && 0 === (0, EE.f)(kO.appVersion, "1.6.0") && (null === LO || LO < 26) && !(0, BE.d)())) return console.log(`Not signi … [truncated]
+                 if (null !== Qy.e.get("appUpdateStoreUrl")) return console.log(`Not signing in with ${OO}: the app must update first`), QE;
+                 if (!yO()) return console.log(`Not signing in with ${OO}: the player left the homepage or signed out while the app version policy loaded`), QE;
+                 const zO = await this.bridge.request(`${EO}.signInSilently`, {});
+                 return (0, BE.m)(EO, zO), "reason" in zO ? (console.log(`No silent ${OO} sign-in: ${zO.reason}`), "dismissed" === zO.reason && (0, kE.r)(), {
```

#### 1640. `bundles/bloxd.io/main.js` (Changed code · before: `L26704` → after: `L26704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L26704) · [Before (L26704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L26704)

```diff
-                   asked: (0, Vb.h)(vY)
+                   asked: (0, BE.i)(zO)
```

#### 1641. `bundles/bloxd.io/main.js` (Changed code · before: `L26706` → after: `L26706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L26706) · [Before (L26706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L26706)

```diff
-                   credential: (0, Hb.e)(this.bridge, vY),
+                   credential: (0, LE.f)(this.bridge, zO),
```

#### 1642. `bundles/bloxd.io/main.js` (Changed code · before: `L26710` → after: `L26710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L26710) · [Before (L26710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L26710)

```diff
-                 return console.warn(`The app's silent ${YY} sign-in failed:`, vY), pb
+                 return console.warn(`The app's silent ${OO} sign-in failed:`, zO), QE
```

#### 1643. `bundles/bloxd.io/main.js` (Changed code · before: `L26735` → after: `L26735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L26735) · [Before (L26735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L26735)

```diff
-                 if (void 0 !== HY && VY.whamm !== HY) throw new nQ.c(`The ${VY.type} login now goes to another account`);
+                 if (void 0 !== LO && BO.whamm !== LO) throw new ay.e(`The ${BO.type} login now goes to another account`);
```

#### 1644. `bundles/bloxd.io/main.js` (Changed code · before: `L26741` → after: `L26741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L26741) · [Before (L26741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L26741)

```diff
-                 return (0, Bb.g)(YY.accountId) ? {
+                 return (0, dE.i)(OO.accountId) ? {
```

#### 1645. `bundles/bloxd.io/main.js` (Changed code · before: `L26748-L26749` → after: `L26748-L26749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26748-L26749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L26748-L26749) · [Before (L26748-L26749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L26748-L26749)

```diff
-                 const bY = (0, nQ.o)(HY);
-                 return "switchNeedsConfirm" === (null === bY || void 0 === bY ? void 0 : bY.errorCode) ? this.offerSwitch(YY, QY, bY.name) : null !== bY ? console.log(`The index server refused the silent ${YY} login: ${bY.errorCode}`) : console.warn(`Failed to log in with ${YY} a … [truncated]
+                 const EO = (0, ay.t)(LO);
+                 return "switchNeedsConfirm" === (null === EO || void 0 === EO ? void 0 : EO.errorCode) ? this.offerSwitch(OO, yO, EO.name) : null !== EO ? console.log(`The index server refused the silent ${OO} login: ${EO.errorCode}`) : console.warn(`Failed to log in with ${OO} a … [truncated]
```

#### 1646. `bundles/bloxd.io/main.js` (Changed code · before: `L26756-L26757` → after: `L26756-L26757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26756-L26757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L26756-L26757) · [Before (L26756-L26757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L26756-L26757)

```diff
-                   const bY = !(0, lb.r)() && Zb(QY);
-                   return bY || console.log(`Dropping a late ${YY} sign-in`), bY
+                   const EO = !(0, kE.o)() && hE(yO);
+                   return EO || console.log(`Dropping a late ${OO} sign-in`), EO
```

#### 1647. `bundles/bloxd.io/main.js` (Changed code · before: `L26762` → after: `L26762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L26762) · [Before (L26762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L26762)

```diff
-               pQ.d.set({
+               Qy.e.set({
```

#### 1648. `bundles/bloxd.io/main.js` (Changed code · before: `L26767` → after: `L26767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L26767) · [Before (L26767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L26767)

```diff
-                     pQ.d.set({
+                     Qy.e.set({
```

#### 1649. `bundles/bloxd.io/main.js` (Changed code · before: `L26769` → after: `L26769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L26769) · [Before (L26769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L26769)

```diff
-                     }), (0, Bb.o)(QY.accountId, !0);
+                     }), (0, dE.n)(yO.accountId, !0);
```

#### 1650. `bundles/bloxd.io/main.js` (Changed code · before: `L26775` → after: `L26775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L26775) · [Before (L26775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L26775)

```diff
-                     }) || console.log(`Didn't switch to the ${YY} account: the player is no longer a guest on the homepage`)
+                     }) || console.log(`Didn't switch to the ${OO} account: the player is no longer a guest on the homepage`)
```

#### 1651. `bundles/bloxd.io/main.js` (Changed code · before: `L26778` → after: `L26778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L26778) · [Before (L26778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L26778)

```diff
-                     pQ.d.set({
+                     Qy.e.set({
```

#### 1652. `bundles/bloxd.io/main.js` (Changed code · before: `L26780` → after: `L26780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L26780) · [Before (L26780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L26780)

```diff
-                     }), (0, Bb.o)(QY.accountId, !1)
+                     }), (0, dE.n)(yO.accountId, !1)
```

#### 1653. `bundles/bloxd.io/main.js` (Changed code · before: `L26786-L26789` → after: `L26786-L26789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26786-L26789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L26786-L26789) · [Before (L26786-L26789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L26786-L26789)

```diff
-           var Cb = bY(2488),
-             ob = bY(2459),
-             Fb = bY(1932);
-           const xb = `${VY.b.CRAZY_GAMES}:login:cg_page`;
+           var tE = EO(2374),
+             gE = EO(2344),
+             wE = EO(1787);
+           const bE = `${BO.e.CRAZY_GAMES}:login:cg_page`;
```

#### 1654. `bundles/bloxd.io/main.js` (Changed code · before: `L26809-L26810` → after: `L26809-L26810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26809-L26810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L26809-L26810) · [Before (L26809-L26810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L26809-L26810)

```diff
-               isOnHomepage: vb.i,
-               whenOnHomepage: vb.m,
+               isOnHomepage: zE.g,
+               whenOnHomepage: zE.i,
```

#### 1655. `bundles/bloxd.io/main.js` (Changed code · before: `L26825` → after: `L26825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L26825) · [Before (L26825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L26825)

```diff
-             await Promise.race([QY, (0, DQ.b)("recaptcha_at_join_v1", {
+             await Promise.race([yO, (0, Ry.e)("recaptcha_at_join_v1", {
```

#### 1656. `bundles/bloxd.io/main.js` (Changed code · before: `L26830` → after: `L26830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L26830) · [Before (L26830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L26830)

```diff
-             return wY.b.getRecaptchaToken().catch((YY => (console.error("Failed to get token via method B:", YY), null)))
+             return mO.d.getRecaptchaToken().catch((OO => (console.error("Failed to get token via method B:", OO), null)))
```

#### 1657. `bundles/bloxd.io/main.js` (Changed code · before: `L26834` → after: `L26834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L26834) · [Before (L26834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L26834)

```diff
-             if ((0, SY.k)("pending"), await yQ.appBridge.ready, Eb && YY.usesAppCheck() && await (Db ??= new Promise((YY => {
+             if ((0, eO.i)("pending"), await Hy.appBridge.ready, xE && OO.usesAppCheck() && await (RE ??= new Promise((OO => {
```

#### 1658. `bundles/bloxd.io/main.js` (Changed code · before: `L26836` → after: `L26836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L26836) · [Before (L26836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L26836)

```diff
-                 sQ.d.then((() => {
+                 Xy.c.then((() => {
```

#### 1659. `bundles/bloxd.io/main.js` (Changed code · before: `L26839-L26840` → after: `L26839-L26840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26839-L26840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L26839-L26840) · [Before (L26839-L26840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L26839-L26840)

```diff
-               })), Db), YY.usesAppCheck()) return (0, SY.k)("appCheck"), cQ(lY, bY);
-             wY.b.preload();
+               })), RE), OO.usesAppCheck()) return (0, eO.i)("appCheck"), Jy(kO, EO);
+             mO.d.preload();
```

#### 1660. `bundles/bloxd.io/main.js` (Changed code · before: `L26851` → after: `L26851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L26851) · [Before (L26851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L26851)

```diff
-               (0, SY.k)("a");
+               (0, eO.i)("a");
```

#### 1661. `bundles/bloxd.io/main.js` (Changed code · before: `L26863-L26869` → after: `L26863-L26869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26863-L26869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L26863-L26869) · [Before (L26863-L26869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L26863-L26869)

```diff
-                 lY = (0, dY.s)(),
-                 vY = () => gY.f.whenTurnstileLoaded().then((() => lY ? gY.f.getTurnstileToken(YY.whamm, QY, void 0, zY.e) : gY.f.getTurnstileToken(YY.whamm, QY)));
-               HY.x.a = await (null !== bY && void 0 !== bY ? bY : vY()).catch((bY => {
-                 if (!(0, zY.k)(bY)) throw bY;
-                 if ((0, dY.m)(), lY) throw bY;
-                 return console.error("Turnstile errored, checking with a new widget:", bY), BY = !0, gY.f.getTurnstileToken(YY.whamm, QY, void 0, zY.e)
-               })).catch((YY => (console.error("Failed to get token via method A:", YY), (0, gY.d)(YY) || (0, dY.p)(), null)))
+                 kO = (0, jO.u)(),
+                 zO = () => sO.m.whenTurnstileLoaded().then((() => kO ? sO.m.getTurnstileToken(OO.whamm, yO, void 0, oO.c) : sO.m.getTurnstileToken(OO.whamm, yO)));
+               LO.x.a = await (null !== EO && void 0 !== EO ? EO : zO()).catch((EO => {
+                 if (!(0, oO.i)(EO)) throw EO;
+                 if ((0, jO.l)(), kO) throw EO;
+                 return console.error("Turnstile errored, checking with a new widget:", EO), dO = !0, sO.m.getTurnstileToken(OO.whamm, yO, void 0, oO.c)
+               })).catch((OO => (console.error("Failed to get token via method A:", OO), (0, sO.f)(OO) || (0, jO.o)(), null)))
```

#### 1662. `bundles/bloxd.io/main.js` (Changed code · before: `L26872` → after: `L26872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L26872) · [Before (L26872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L26872)

```diff
-             null !== HY.x.a ? HY.x.w = null !== (VY = null === (yY = (0, iY.b)()) || void 0 === yY ? void 0 : yY.id) && void 0 !== VY ? VY : null : ((0, SY.k)(vY ? "a_b" : "b"), await Gb(YY), HY.x.b = await Ab());
+             null !== LO.x.a ? LO.x.w = null !== (BO = null === (HO = (0, iO.e)()) || void 0 === HO ? void 0 : HO.id) && void 0 !== BO ? BO : null : ((0, eO.i)(zO ? "a_b" : "b"), await KE(OO), LO.x.b = await cE());
```

#### 1663. `bundles/bloxd.io/main.js` (Changed code · before: `L26874-L26875` → after: `L26874-L26875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26874-L26875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L26874-L26875) · [Before (L26874-L26875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L26874-L26875)

```diff
-               ZY = null !== HY.x.a ? BY ? "a_retry_a" : "a" : vY ? pY : "b";
-             for (const qY in HY.x)(0, EY.E)(HY.x[qY]) && delete HY.x[qY];
+               hO = null !== LO.x.a ? dO ? "a_retry_a" : "a" : zO ? QO : "b";
+             for (const nO in LO.x)(0, xO.C)(LO.x[nO]) && delete LO.x[nO];
```

#### 1664. `bundles/bloxd.io/main.js` (Changed code · before: `L26881-L26882` → after: `L26881-L26882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26881-L26882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L26881-L26882) · [Before (L26881-L26882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L26881-L26882)

```diff
-               if ((0, EY.E)(HY.x.w) || !(CY instanceof qY.d) || 400 !== CY.httpCode) throw CY;
-               console.error("The index refused a code for the page's extra Turnstile widget's token:", CY), (0, SY.k)("a_b"), await Gb(YY);
+               if ((0, xO.C)(LO.x.w) || !(tO instanceof nO.b) || 400 !== tO.httpCode) throw tO;
+               console.error("The index refused a code for the page's extra Turnstile widget's token:", tO), (0, eO.i)("a_b"), await KE(OO);
```

#### 1665. `bundles/bloxd.io/main.js` (Changed code · before: `L26887` → after: `L26887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L26887) · [Before (L26887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L26887)

```diff
-               }, lY), (0, FQ.p)(pY), fY
+               }, kO), (0, wy.o)(QO), VO
```

#### 1666. `bundles/bloxd.io/main.js` (Changed code · before: `L26889` → after: `L26889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L26889) · [Before (L26889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L26889)

```diff
-             return (0, FQ.p)(ZY), fY
+             return (0, wy.o)(hO), VO
```

#### 1667. `bundles/bloxd.io/main.js` (Changed code · before: `L26918` → after: `L26918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L26918) · [Before (L26918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L26918)

```diff
-               return this.prom.then((YY => (this.isStored && (0, FQ.p)("cached"), YY.trafficCode)))
+               return this.prom.then((OO => (this.isStored && (0, wy.o)("cached"), OO.trafficCode)))
```

#### 1668. `bundles/bloxd.io/main.js` (Changed code · before: `L26928` → after: `L26928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L26928) · [Before (L26928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L26928)

```diff
-               return !!(0, dY.f)(QY, Date.now()) && (YY(), this.hasDoneOneTimeCleanup = !0, !0)
+               return !!(0, jO.i)(yO, Date.now()) && (OO(), this.hasDoneOneTimeCleanup = !0, !0)
```

#### 1669. `bundles/bloxd.io/main.js` (Changed code · before: `L26937` → after: `L26937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L26937) · [Before (L26937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L26937)

```diff
-                 const bY = JSON.parse(null !== (QY = hY.k.getItem(this.storageKey)) && void 0 !== QY ? QY : "{}");
+                 const EO = JSON.parse(null !== (yO = pO.i.getItem(this.storageKey)) && void 0 !== yO ? yO : "{}");
```

#### 1670. `bundles/bloxd.io/main.js` (Changed code · before: `L26948` → after: `L26948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L26948) · [Before (L26948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L26948)

```diff
-               this.hadFreshCodeAtBoot = !(0, dY.e)(YY, Date.now()), this.hadAccountCodeAtBoot = (0, dY.d)(YY), ZQ.c || (0, dY.j)() && this.hadFreshCodeAtBoot || wY.b.preload()
+               this.hadFreshCodeAtBoot = !(0, jO.g)(OO, Date.now()), this.hadAccountCodeAtBoot = (0, jO.d)(OO), hy.d || (0, jO.j)() && this.hadFreshCodeAtBoot || mO.d.preload()
```

#### 1671. `bundles/bloxd.io/main.js` (Changed code · before: `L26953` → after: `L26953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L26953) · [Before (L26953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L26953)

```diff
-               let HY = null !== (bY = this.cache[lY]) && void 0 !== bY ? bY : null;
+               let LO = null !== (EO = this.cache[kO]) && void 0 !== EO ? EO : null;
```

#### 1672. `bundles/bloxd.io/main.js` (Changed code · before: `L26995` → after: `L26995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L26995) · [Before (L26995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L26995)

```diff
-               hY.k.setItem(this.storageKey, JSON.stringify(YY))
+               pO.i.setItem(this.storageKey, JSON.stringify(OO))
```

#### 1673. `bundles/bloxd.io/main.js` (Changed code · before: `L27000` → after: `L27000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L27000) · [Before (L27000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L27000)

```diff
-               null !== (null !== (QY = this.cache[bY]) && void 0 !== QY ? QY : null) && (delete this.cache[bY], this.onCacheUpdated())
+               null !== (null !== (yO = this.cache[EO]) && void 0 !== yO ? yO : null) && (delete this.cache[EO], this.onCacheUpdated())
```

#### 1674. `bundles/bloxd.io/main.js` (Changed code · before: `L27007` → after: `L27007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L27007) · [Before (L27007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L27007)

```diff
-             const QY = hY.k.getItem("pendingRecentlyPlayedJoin");
+             const yO = pO.i.getItem("pendingRecentlyPlayedJoin");
```

#### 1675. `bundles/bloxd.io/main.js` (Changed code · before: `L27010-L27011` → after: `L27010-L27011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27010-L27011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L27010-L27011) · [Before (L27010-L27011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L27010-L27011)

```diff
-               lY = [QY[0], QY[1], QY[2], YY ? bY : null, bY];
-             hY.k.setItem("pendingRecentlyPlayedJoin", lY)
+               kO = [yO[0], yO[1], yO[2], OO ? EO : null, EO];
+             pO.i.setItem("pendingRecentlyPlayedJoin", kO)
```

#### 1676. `bundles/bloxd.io/main.js` (Changed code · before: `L27015` → after: `L27015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L27015) · [Before (L27015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L27015)

```diff
-           }), 6e4), eY.n.subscribe("leaveGame", (() => {
+           }), 6e4), UO.l.subscribe("leaveGame", (() => {
```

#### 1677. `bundles/bloxd.io/main.js` (Changed code · before: `L27024` → after: `L27024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L27024) · [Before (L27024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L27024)

```diff
-                 }, this._newPlayerDeal = DY, this._gifting = AY, this.whamm = null !== BY && void 0 !== BY ? BY : function(YY) {
+                 }, this._newPlayerDeal = RO, this._gifting = cO, this.whamm = null !== dO && void 0 !== dO ? dO : function(OO) {
```

#### 1678. `bundles/bloxd.io/main.js` (Changed code · before: `L27031` → after: `L27031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L27031) · [Before (L27031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L27031)

```diff
-                 yQ.appBridge.ready.then(YY).then((() => sQ.d)).then(YY)
+                 Hy.appBridge.ready.then(OO).then((() => Xy.c)).then(OO)
```

#### 1679. `bundles/bloxd.io/main.js` (Changed code · before: `L27056` → after: `L27056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L27056) · [Before (L27056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L27056)

```diff
-               this.recentlyPlayedGames = YY, hY.k.setItem("recentlyPlayedGames", YY), this.publishUpdateIfCurrent()
+               this.recentlyPlayedGames = OO, pO.i.setItem("recentlyPlayedGames", OO), this.publishUpdateIfCurrent()
```

#### 1680. `bundles/bloxd.io/main.js` (Changed code · before: `L27059` → after: `L27059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L27059) · [Before (L27059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L27059)

```diff
-               rb = [this.playerName, YY, QY, null, Date.now()], hY.k.setItem("pendingRecentlyPlayedJoin", rb), this.setRecentlyPlayedGames(KY(this.recentlyPlayedGames, YY, QY))
+               ZE = [this.playerName, OO, yO, null, Date.now()], pO.i.setItem("pendingRecentlyPlayedJoin", ZE), this.setRecentlyPlayedGames(DO(this.recentlyPlayedGames, OO, yO))
```

#### 1681. `bundles/bloxd.io/main.js` (Changed code · before: `L27062` → after: `L27062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L27062) · [Before (L27062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L27062)

```diff
-               const YY = hY.k.getItem("pendingRecentlyPlayedJoin");
+               const OO = pO.i.getItem("pendingRecentlyPlayedJoin");
```

#### 1682. `bundles/bloxd.io/main.js` (Changed code · before: `L27065` → after: `L27065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L27065) · [Before (L27065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L27065)

```diff
-               Date.now() - (null !== lY && void 0 !== lY ? lY : HY) >= 3e5 || vY()(qY, this.recentlyPlayedGames) ? hY.k.removeItem("pendingRecentlyPlayedJoin") : this.recentlyPlayedGames = qY
+               Date.now() - (null !== kO && void 0 !== kO ? kO : LO) >= 3e5 || zO()(nO, this.recentlyPlayedGames) ? pO.i.removeItem("pendingRecentlyPlayedJoin") : this.recentlyPlayedGames = nO
```

#### 1683. `bundles/bloxd.io/main.js` (Changed code · before: `L27069` → after: `L27069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L27069) · [Before (L27069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L27069)

```diff
-                 YY === this && eY.n.Rp("userContextUpdated", YY)
+                 OO === this && UO.l.Bh("userContextUpdated", OO)
```

#### 1684. `bundles/bloxd.io/main.js` (Changed code · before: `L27078` → after: `L27078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L27078) · [Before (L27078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L27078)

```diff
-               return this.isLoggedIn() && (0, dQ.c)(YY), YY
+               return this.isLoggedIn() && (0, jy.b)(OO), OO
```

#### 1685. `bundles/bloxd.io/main.js` (Changed code · before: `L27081` → after: `L27081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L27081) · [Before (L27081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L27081)

```diff
-               return ZQ.c && this.appTrafficCodeOn && yQ.appBridge.supports("appCheck")
+               return hy.d && this.appTrafficCodeOn && Hy.appBridge.supports("appCheck")
```

#### 1686. `bundles/bloxd.io/main.js` (Changed code · before: `L27103` → after: `L27103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L27103) · [Before (L27103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L27103)

```diff
-               return this.availableUserContextTypes.some((QY => QY !== VY.b.ANONYMOUS && QY !== YY))
+               return this.availableUserContextTypes.some((yO => yO !== BO.e.ANONYMOUS && yO !== OO))
```

#### 1687. `bundles/bloxd.io/main.js` (Changed code · before: `L27106` → after: `L27106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L27106) · [Before (L27106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L27106)

```diff
-               return null === this.type || this.type === VY.b.ANONYMOUS ? null : this.whamm
+               return null === this.type || this.type === BO.e.ANONYMOUS ? null : this.whamm
```

#### 1688. `bundles/bloxd.io/main.js` (Changed code · before: `L27155` → after: `L27155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L27155) · [Before (L27155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L27155)

```diff
-               return (0, xY.o)(this.ranks, this.getPlayerName(), pY.e)
+               return (0, bO.r)(this.ranks, this.getPlayerName(), QO.e)
```

#### 1689. `bundles/bloxd.io/main.js` (Changed code · before: `L27167` → after: `L27167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L27167) · [Before (L27167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L27167)

```diff
-               return gY.f.showWidgetPopupWhile(YY), (0, FQ.n)(YY),
+               return sO.m.showWidgetPopupWhile(OO), (0, wy.n)(OO),
```

#### 1690. `bundles/bloxd.io/main.js` (Changed code · before: `L27173` → after: `L27173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L27173) · [Before (L27173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L27173)

```diff
-                     IQ(`${uQ.Ib}:${(0,SY.G)()}`, performance.now() - QY)
+                     Yy(`${ly.Mb}:${(0,eO.L)()}`, performance.now() - yO)
```

#### 1691. `bundles/bloxd.io/main.js` (Changed code · before: `L27180` → after: `L27180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L27180) · [Before (L27180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L27180)

```diff
-                 (0, QQ.d)(YY) && Pb.getTrafficCode(this, "refetch").catch((() => {}))
+                 (0, yy.h)(OO) && GE.getTrafficCode(this, "refetch").catch((() => {}))
```

#### 1692. `bundles/bloxd.io/main.js` (Changed code · before: `L27201` → after: `L27201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L27201) · [Before (L27201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L27201)

```diff
-           }, null, [], !1, null, [], null, null, [], 0, ZY.f, !1, !1, null, !1);
+           }, null, [], !1, null, [], null, null, [], 0, hO.i, !1, !1, null, !1);
```

#### 1693. `bundles/bloxd.io/main.js` (Changed code · before: `L27214` → after: `L27214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L27214) · [Before (L27214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L27214)

```diff
-               console.error("Failed to sign out of Firebase:", YY), (0, iQ.bD)(new Error("Failed to sign out of Firebase"), {
+               console.error("Failed to sign out of Firebase:", OO), (0, iy.bR)(new Error("Failed to sign out of Firebase"), {
```

#### 1694. `bundles/bloxd.io/main.js` (Changed code · before: `L27220-L27221` → after: `L27220-L27221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27220-L27221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L27220-L27221) · [Before (L27220-L27221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L27220-L27221)

```diff
-               [VY.b.GOOGLE]: () => {
-                 zb(VY.b.GOOGLE)
+               [BO.e.GOOGLE]: () => {
+                 oE(BO.e.GOOGLE)
```

#### 1695. `bundles/bloxd.io/main.js` (Changed code · before: `L27223` → after: `L27223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L27223) · [Before (L27223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L27223)

```diff
-               [VY.b.DISCORD]: () => {
+               [BO.e.DISCORD]: () => {
```

#### 1696. `bundles/bloxd.io/main.js` (Changed code · before: `L27228-L27230` → after: `L27228-L27230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27228-L27230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L27228-L27230) · [Before (L27228-L27230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L27228-L27230)

```diff
-               [VY.b.CRAZY_GAMES]: () => {},
-               [VY.b.APPLE]: () => {
-                 zb(VY.b.APPLE)
+               [BO.e.CRAZY_GAMES]: () => {},
+               [BO.e.APPLE]: () => {
+                 oE(BO.e.APPLE)
```

#### 1697. `bundles/bloxd.io/main.js` (Changed code · before: `L27232-L27233` → after: `L27232-L27233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27232-L27233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L27232-L27233) · [Before (L27232-L27233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L27232-L27233)

```diff
-               [VY.b.MICROSOFT]: () => {
-                 zb(VY.b.MICROSOFT)
+               [BO.e.MICROSOFT]: () => {
+                 oE(BO.e.MICROSOFT)
```

#### 1698. `bundles/bloxd.io/main.js` (Changed code · before: `L27235-L27237` → after: `L27235-L27237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27235-L27237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L27235-L27237) · [Before (L27235-L27237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L27235-L27237)

```diff
-               [VY.b.MSN]: () => {},
-               [VY.b.PLAY_GAMES]: () => {
-                 tb().signOut(VY.b.PLAY_GAMES)
+               [BO.e.MSN]: () => {},
+               [BO.e.PLAY_GAMES]: () => {
+                 qE().signOut(BO.e.PLAY_GAMES)
```

#### 1699. `bundles/bloxd.io/main.js` (Changed code · before: `L27239-L27240` → after: `L27239-L27240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27239-L27240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L27239-L27240) · [Before (L27239-L27240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L27239-L27240)

```diff
-               [VY.b.GAME_CENTER]: () => {
-                 tb().signOut(VY.b.GAME_CENTER)
+               [BO.e.GAME_CENTER]: () => {
+                 qE().signOut(BO.e.GAME_CENTER)
```

#### 1700. `bundles/bloxd.io/main.js` (Changed code · before: `L27244-L27248` → after: `L27244-L27248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27244-L27248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L27244-L27248) · [Before (L27244-L27248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L27244-L27248)

```diff
-               [VY.b.GOOGLE]: "/index/google/login",
-               [VY.b.APPLE]: "/index/apple/login",
-               [VY.b.MICROSOFT]: "/index/microsoft/login",
-               [VY.b.GAME_CENTER]: "/index/game-center/login",
-               [VY.b.PLAY_GAMES]: "/index/play-games/login"
+               [BO.e.GOOGLE]: "/index/google/login",
+               [BO.e.APPLE]: "/index/apple/login",
+               [BO.e.MICROSOFT]: "/index/microsoft/login",
+               [BO.e.GAME_CENTER]: "/index/game-center/login",
+               [BO.e.PLAY_GAMES]: "/index/play-games/login"
```

#### 1701. `bundles/bloxd.io/main.js` (Changed code · before: `L27263-L27264` → after: `L27263-L27264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27263-L27264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L27263-L27264) · [Before (L27263-L27264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L27263-L27264)

```diff
-                   const bY = null !== (YY = this.userContexts.get(this.currentUserContextType)) && void 0 !== YY ? YY : hb;
-                   bY.prefetchDeferredTrafficCode(), (0, WQ.setClientAnalyticsUserContext)(null !== (QY = this.userContexts.get(this.currentUserContextType)) && void 0 !== QY ? QY : null), eY.n.Rp("userContextUpdated", bY), this.isCurrentUserContextUpdating = !1, this.shouldPublis … [truncated]
+                   const EO = null !== (OO = this.userContexts.get(this.currentUserContextType)) && void 0 !== OO ? OO : pE;
+                   EO.prefetchDeferredTrafficCode(), (0, uy.setClientAnalyticsUserContext)(null !== (yO = this.userContexts.get(this.currentUserContextType)) && void 0 !== yO ? yO : null), UO.l.Bh("userContextUpdated", EO), this.isCurrentUserContextUpdating = !1, this.shouldPublis … [truncated]
```

#### 1702. `bundles/bloxd.io/main.js` (Changed code · before: `L27274` → after: `L27274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L27274) · [Before (L27274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L27274)

```diff
-                   return null !== (YY = this.userContexts.get(this.currentUserContextType)) && void 0 !== YY ? YY : null
+                   return null !== (OO = this.userContexts.get(this.currentUserContextType)) && void 0 !== OO ? OO : null
```

#### 1703. `bundles/bloxd.io/main.js` (Changed code · before: `L27276` → after: `L27276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L27276) · [Before (L27276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L27276)

```diff
-                 loadGuest: () => this.getOrCreateUserContext(VY.b.ANONYMOUS, eb.LOGIN),
+                 loadGuest: () => this.getOrCreateUserContext(BO.e.ANONYMOUS, UE.LOGIN),
```

#### 1704. `bundles/bloxd.io/main.js` (Changed code · before: `L27281` → after: `L27281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L27281) · [Before (L27281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L27281)

```diff
-                   const lY = await this.getOrCreateUserContext(VY.b.ANONYMOUS, eb.LOGIN);
+                   const kO = await this.getOrCreateUserContext(BO.e.ANONYMOUS, UE.LOGIN);
```

#### 1705. `bundles/bloxd.io/main.js` (Changed code · before: `L27295` → after: `L27295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L27295) · [Before (L27295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L27295)

```diff
-                   this.userContexts.set(YY.type, YY), this.onFirstUserContext(YY), hY.k.setItem("recentlyPlayedGames", YY.getRecentlyPlayedGames()), this.updateCurrentUserContext(YY.type)
+                   this.userContexts.set(OO.type, OO), this.onFirstUserContext(OO), pO.i.setItem("recentlyPlayedGames", OO.getRecentlyPlayedGames()), this.updateCurrentUserContext(OO.type)
```

#### 1706. `bundles/bloxd.io/main.js` (Changed code · before: `L27309` → after: `L27309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L27309) · [Before (L27309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L27309)

```diff
-               this.isCurrentUserContextUpdating || (this.isCurrentUserContextUpdating = !0, eY.n.Rp("userContextIsUpdating"))
+               this.isCurrentUserContextUpdating || (this.isCurrentUserContextUpdating = !0, UO.l.Bh("userContextIsUpdating"))
```

#### 1707. `bundles/bloxd.io/main.js` (Changed code · before: `L27328` → after: `L27328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L27328) · [Before (L27328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L27328)

```diff
-               return await this.synchronize((async () => this.currentUserContextType !== VY.b.ANONYMOUS ? (console.log("CrazyGames login on CrazyGames ignored: the player is", this.currentUserContextType), "ignored") : this.hadCrazyGamesUser ? (console.log("CrazyGames login on Cr … [truncated]
+               return await this.synchronize((async () => this.currentUserContextType !== BO.e.ANONYMOUS ? (console.log("CrazyGames login on CrazyGames ignored: the player is", this.currentUserContextType), "ignored") : this.hadCrazyGamesUser ? (console.log("CrazyGames login on Cr … [truncated]
```

#### 1708. `bundles/bloxd.io/main.js` (Changed code · before: `L27334` → after: `L27334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L27334) · [Before (L27334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L27334)

```diff
-                 throw console.error(`Failed to set current user context to ${YY}:`, QY.message), bY !== eb.LINK && NY.c.reloadIfScheduled(), this.currentUserContextType === YY ? this.updateCurrentUserContext(null) : this.updateCurrentUserContext(this.currentUserContextType), QY
+                 throw console.error(`Failed to set current user context to ${OO}:`, yO.message), EO !== UE.LINK && IO.e.reloadIfScheduled(), this.currentUserContextType === OO ? this.updateCurrentUserContext(null) : this.updateCurrentUserContext(this.currentUserContextType), yO
```

#### 1709. `bundles/bloxd.io/main.js` (Changed code · before: `L27344` → after: `L27344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L27344) · [Before (L27344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L27344)

```diff
-                 null === this.tryGetUserContext(VY.b.ANONYMOUS) && await this.createUserContext(VY.b.ANONYMOUS, eb.LOGIN, !1, !1, !0)
+                 null === this.tryGetUserContext(BO.e.ANONYMOUS) && await this.createUserContext(BO.e.ANONYMOUS, UE.LOGIN, !1, !1, !0)
```

#### 1710. `bundles/bloxd.io/main.js` (Changed code · before: `L27353-L27354` → after: `L27353-L27354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27353-L27354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L27353-L27354) · [Before (L27353-L27354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L27353-L27354)

```diff
-                 if (lY && this.onCurrentUserContextIsUpdating(), QY || (0, nY.b)() !== YY || await (0, aY.t)(), !lY) return console.log("Sign Out pressed on an account the page has since left: keeping the page where it is"), void((null === (HY = this.userContexts.get(VY.b.ANONYMO … [truncated]
-                 await this.setCurrentUserContextNow(VY.b.ANONYMOUS, !0, eb.LOGIN, !1), this.userContexts.get(VY.b.ANONYMOUS).hasLogin() && (await (0, aY.t)(), await this.setCurrentUserContextNow(VY.b.ANONYMOUS, !0, eb.LOGIN, !1))
+                 if (kO && this.onCurrentUserContextIsUpdating(), yO || (0, aO.b)() !== OO || await (0, PO.p)(), !kO) return console.log("Sign Out pressed on an account the page has since left: keeping the page where it is"), void((null === (LO = this.userContexts.get(BO.e.ANONYMO … [truncated]
+                 await this.setCurrentUserContextNow(BO.e.ANONYMOUS, !0, UE.LOGIN, !1), this.userContexts.get(BO.e.ANONYMOUS).hasLogin() && (await (0, PO.p)(), await this.setCurrentUserContextNow(BO.e.ANONYMOUS, !0, UE.LOGIN, !1))
```

#### 1711. `bundles/bloxd.io/main.js` (Changed code · before: `L27358` → after: `L27358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L27358) · [Before (L27358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L27358)

```diff
-               const YY = this.userContexts.get(VY.b.ANONYMOUS);
+               const OO = this.userContexts.get(BO.e.ANONYMOUS);
```

#### 1712. `bundles/bloxd.io/main.js` (Changed code · before: `L27363` → after: `L27363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L27363) · [Before (L27363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L27363)

```diff
-               return null !== (YY = null === (QY = this.userContexts.get(this.currentUserContextType)) || void 0 === QY ? void 0 : QY.whamm) && void 0 !== YY ? YY : null
+               return null !== (OO = null === (yO = this.userContexts.get(this.currentUserContextType)) || void 0 === yO ? void 0 : yO.whamm) && void 0 !== OO ? OO : null
```

#### 1713. `bundles/bloxd.io/main.js` (Changed code · before: `L27369` → after: `L27369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L27369) · [Before (L27369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L27369)

```diff
-               null !== QY && (0, yY.e)(QY) && await tb().refresh.refreshIfDue(QY, this.userContexts.get(QY));
+               null !== yO && (0, HO.b)(yO) && await qE().refresh.refreshIfDue(yO, this.userContexts.get(yO));
```

#### 1714. `bundles/bloxd.io/main.js` (Changed code · before: `L27372` → after: `L27372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L27372) · [Before (L27372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L27372)

```diff
-                 if ((0, yY.e)(this.currentUserContextType)) return this.userContexts.get(this.currentUserContextType);
+                 if ((0, HO.b)(this.currentUserContextType)) return this.userContexts.get(this.currentUserContextType);
```

#### 1715. `bundles/bloxd.io/main.js` (Changed code · before: `L27378` → after: `L27378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L27378) · [Before (L27378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L27378)

```diff
-                   throw console.error("Failed to get current user context:", YY.message), NY.c.reloadIfScheduled(), this.updateCurrentUserContext(null), YY
+                   throw console.error("Failed to get current user context:", OO.message), IO.e.reloadIfScheduled(), this.updateCurrentUserContext(null), OO
```

#### 1716. `bundles/bloxd.io/main.js` (Changed code · before: `L27399` → after: `L27399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L27399) · [Before (L27399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L27399)

```diff
-               return null !== (YY = this.peekCurrentUserContext()) && void 0 !== YY ? YY : bY
+               return null !== (OO = this.peekCurrentUserContext()) && void 0 !== OO ? OO : EO
```

#### 1717. `bundles/bloxd.io/main.js` (Changed code · before: `L27406` → after: `L27406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L27406) · [Before (L27406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L27406)

```diff
-               return this.isCurrentUserContextUpdating || null === this.currentUserContextType ? null : null !== (YY = this.userContexts.get(this.currentUserContextType)) && void 0 !== YY ? YY : null
+               return this.isCurrentUserContextUpdating || null === this.currentUserContextType ? null : null !== (OO = this.userContexts.get(this.currentUserContextType)) && void 0 !== OO ? OO : null
```

#### 1718. `bundles/bloxd.io/main.js` (Changed code · before: `L27418` → after: `L27418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L27418) · [Before (L27418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L27418)

```diff
-               return null !== (bY = this.tryGetUserContext(YY)) && void 0 !== bY ? bY : await this.createUserContext(YY, QY, lY)
+               return null !== (EO = this.tryGetUserContext(OO)) && void 0 !== EO ? EO : await this.createUserContext(OO, yO, kO)
```

#### 1719. `bundles/bloxd.io/main.js` (Changed code · before: `L27422` → after: `L27422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L27422) · [Before (L27422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L27422)

```diff
-               return QY && !((0, yY.e)(YY) ? QY.isPastHardExpiry() : QY.hasExpired()) ? QY : null
+               return yO && !((0, HO.b)(OO) ? yO.isPastHardExpiry() : yO.hasExpired()) ? yO : null
```

#### 1720. `bundles/bloxd.io/main.js` (Changed code · before: `L27428-L27429` → after: `L27428-L27429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27428-L27429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L27428-L27429) · [Before (L27428-L27429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L27428-L27429)

```diff
-               if (QY === eb.LINK && YY === this.currentUserContextType) throw new Error(`Cannot link to the same user context type: ${YY}`);
-               if ((0, yY.e)(YY)) throw new Error(`${YY} logs in only through GameAccountLogin`);
+               if (yO === UE.LINK && OO === this.currentUserContextType) throw new Error(`Cannot link to the same user context type: ${OO}`);
+               if ((0, HO.b)(OO)) throw new Error(`${OO} logs in only through GameAccountLogin`);
```

#### 1721. `bundles/bloxd.io/main.js` (Changed code · before: `L27433` → after: `L27433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L27433) · [Before (L27433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L27433)

```diff
-                       return this.getOrCreateUserContext(VY.b.ANONYMOUS, QY);
+                       return this.getOrCreateUserContext(BO.e.ANONYMOUS, yO);
```

#### 1722. `bundles/bloxd.io/main.js` (Changed code · before: `L27438` → after: `L27438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L27438) · [Before (L27438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L27438)

```diff
-                 qY = YY === VY.b.CRAZY_GAMES;
+                 nO = OO === BO.e.CRAZY_GAMES;
```

#### 1723. `bundles/bloxd.io/main.js` (Changed code · before: `L27441` → after: `L27441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L27441) · [Before (L27441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L27441)

```diff
-                   case VY.b.ANONYMOUS:
+                   case BO.e.ANONYMOUS:
```

#### 1724. `bundles/bloxd.io/main.js` (Changed code · before: `L27444` → after: `L27444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L27444) · [Before (L27444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L27444)

```diff
-                       trafficCodeWaitsForLogin: ZQ.c && Pb.hadAccountCodeAtBoot
+                       trafficCodeWaitsForLogin: hy.d && GE.hadAccountCodeAtBoot
```

#### 1725. `bundles/bloxd.io/main.js` (Changed code · before: `L27446-L27448` → after: `L27446-L27448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27446-L27448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L27446-L27448) · [Before (L27446-L27448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L27446-L27448)

```diff
-                   case VY.b.GOOGLE:
-                   case VY.b.APPLE:
-                   case VY.b.MICROSOFT: {
+                   case BO.e.GOOGLE:
+                   case BO.e.APPLE:
+                   case BO.e.MICROSOFT: {
```

#### 1726. `bundles/bloxd.io/main.js` (Changed code · before: `L27469` → after: `L27469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L27469) · [Before (L27469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L27469)

```diff
-                           return lY ? "auth/popup-closed-by-user" === bY.code || "auth/cancelled-popup-request" === bY.code ? (qY = !1, HY = bY.code, BY = "sign_in_closed") : (HY = (0, gQ.w)(bY.code.replace("auth/", "").replaceAll("-", " ")), "auth/popup-blocked" === bY.code ? BY … [truncated]
+                           return kO ? "auth/popup-closed-by-user" === EO.code || "auth/cancelled-popup-request" === EO.code ? (nO = !1, LO = EO.code, dO = "sign_in_closed") : (LO = (0, sy.s)(EO.code.replace("auth/", "").replaceAll("-", " ")), "auth/popup-blocked" === EO.code ? dO … [truncated]
```

#### 1727. `bundles/bloxd.io/main.js` (Changed code · before: `L27484` → after: `L27484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L27484) · [Before (L27484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L27484)

```diff
-                     return await bl(YY, new ob.c(BY), qY, QY)
+                     return await Ek(OO, new gE.d(dO), nO, yO)
```

#### 1728. `bundles/bloxd.io/main.js` (Changed code · before: `L27486` → after: `L27486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L27486) · [Before (L27486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L27486)

```diff
-                   case VY.b.DISCORD: {
+                   case BO.e.DISCORD: {
```

#### 1729. `bundles/bloxd.io/main.js` (Changed code · before: `L27505` → after: `L27505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L27505) · [Before (L27505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L27505)

```diff
-                           if ((0, MQ.c)(YY)) throw new Sb(VY.b.DISCORD, VY.d, {
+                           if ((0, Cy.d)(OO)) throw new eE(BO.e.DISCORD, BO.f, {
```

#### 1730. `bundles/bloxd.io/main.js` (Changed code · before: `L27522-L27523` → after: `L27522-L27523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27522-L27523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L27522-L27523) · [Before (L27522-L27523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L27522-L27523)

```diff
-                           QY = (0, MQ.c)(qY);
-                         throw new Sb(VY.b.DISCORD, QY ? VY.d : null !== (vY = null === qY || void 0 === qY ? void 0 : qY.error) && void 0 !== vY ? vY : null === qY || void 0 === qY ? void 0 : qY.message, {
+                           yO = (0, Cy.d)(nO);
+                         throw new eE(BO.e.DISCORD, yO ? BO.f : null !== (zO = null === nO || void 0 === nO ? void 0 : nO.error) && void 0 !== zO ? zO : null === nO || void 0 === nO ? void 0 : nO.message, {
```

#### 1731. `bundles/bloxd.io/main.js` (Changed code · before: `L27536` → after: `L27536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L27536) · [Before (L27536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L27536)

```diff
-                   case VY.b.CRAZY_GAMES: {
+                   case BO.e.CRAZY_GAMES: {
```

#### 1732. `bundles/bloxd.io/main.js` (Changed code · before: `L27540` → after: `L27540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L27540) · [Before (L27540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L27540)

```diff
-                     if (null === bY) throw (0, TQ.o)(null !== (qY = uY.bloxdSdkManager.crazyGamesUnavailableReason()) && void 0 !== qY ? qY : "unknown", !YY);
+                     if (null === EO) throw (0, Wy.o)(null !== (nO = lO.bloxdSdkManager.crazyGamesUnavailableReason()) && void 0 !== nO ? nO : "unknown", !OO);
```

#### 1733. `bundles/bloxd.io/main.js` (Changed code · before: `L27544-L27545` → after: `L27544-L27545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27544-L27545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L27544-L27545) · [Before (L27544-L27545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L27544-L27545)

```diff
-                       if (!YY) throw new Sb(VY.b.CRAZY_GAMES, "No CrazyGames token");
-                       return await ql(VY.b.CRAZY_GAMES, "/index/crazy-games/context", {
+                       if (!OO) throw new eE(BO.e.CRAZY_GAMES, "No CrazyGames token");
+                       return await nk(BO.e.CRAZY_GAMES, "/index/crazy-games/context", {
```

#### 1734. `bundles/bloxd.io/main.js` (Changed code · before: `L27548` → after: `L27548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L27548) · [Before (L27548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L27548)

```diff
-                     }(HY, BY), pY = yY.includes(VY.b.ANONYMOUS), ZY = BY.availableUserContextTypes.includes(VY.b.CRAZY_GAMES), fY = lY ? null === (0, aY.h)() : await aY.p;
+                     }(LO, dO), QO = HO.includes(BO.e.ANONYMOUS), hO = dO.availableUserContextTypes.includes(BO.e.CRAZY_GAMES), VO = kO ? null === (0, PO.e)() : await PO.j;
```

#### 1735. `bundles/bloxd.io/main.js` (Changed code · before: `L27550` → after: `L27550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L27550) · [Before (L27550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L27550)

```diff
-                     if (fY ? (console.log("CrazyGames user type: first time"), CY = !0) : pY || ZY ? (console.log("CrazyGames user type: automatic tie required"), CY = !0) : (console.log("CrazyGames user type: account not yet tied and requires prompt"), CY = await bY.doesUserWant … [truncated]
+                     if (VO ? (console.log("CrazyGames user type: first time"), tO = !0) : QO || hO ? (console.log("CrazyGames user type: automatic tie required"), tO = !0) : (console.log("CrazyGames user type: account not yet tied and requires prompt"), tO = await EO.doesUserWant … [truncated]
```

#### 1736. `bundles/bloxd.io/main.js` (Changed code · before: `L27555-L27556` → after: `L27555-L27556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27555-L27556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L27555-L27556) · [Before (L27555-L27556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L27555-L27556)

```diff
-                       if (!YY) throw new Sb(VY.b.CRAZY_GAMES, "No CrazyGames token");
-                       return await Bl(VY.b.CRAZY_GAMES, "/index/crazy-games/login", {
+                       if (!OO) throw new eE(BO.e.CRAZY_GAMES, "No CrazyGames token");
+                       return await dk(BO.e.CRAZY_GAMES, "/index/crazy-games/login", {
```

#### 1737. `bundles/bloxd.io/main.js` (Changed code · before: `L27563` → after: `L27563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L27563) · [Before (L27563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L27563)

```diff
-                   case VY.b.MSN: {
+                   case BO.e.MSN: {
```

#### 1738. `bundles/bloxd.io/main.js` (Changed code · before: `L27567-L27568` → after: `L27567-L27568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27567-L27568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L27567-L27568) · [Before (L27567-L27568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L27567-L27568)

```diff
-                     }, qY = (await ql(VY.b.MSN, "/index/msn/context", HY, lY)).includes(VY.b.ANONYMOUS);
-                     return await Bl(VY.b.MSN, "/index/msn/login", {
+                     }, nO = (await nk(BO.e.MSN, "/index/msn/context", LO, kO)).includes(BO.e.ANONYMOUS);
+                     return await dk(BO.e.MSN, "/index/msn/login", {
```

#### 1739. `bundles/bloxd.io/main.js` (Changed code · before: `L27570` → after: `L27570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L27570) · [Before (L27570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L27570)

```diff
-                       preferMsnName: await aY.p && !qY,
+                       preferMsnName: await PO.j && !nO,
```

#### 1740. `bundles/bloxd.io/main.js` (Changed code · before: `L27575` → after: `L27575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L27575) · [Before (L27575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L27575)

```diff
-                     throw new Error(`Unknown user context type: ${YY}`)
+                     throw new Error(`Unknown user context type: ${OO}`)
```

#### 1741. `bundles/bloxd.io/main.js` (Changed code · before: `L27579-L27580` → after: `L27579-L27580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27579-L27580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L27579-L27580) · [Before (L27579-L27580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L27579-L27580)

```diff
-               })).then((QY => (this.userContexts.set(YY, QY), hY.k.setItem("recentlyPlayedGames", QY.getRecentlyPlayedGames()), this.onFirstUserContext(QY), QY))).catch((QY => {
-                 throw this.userContexts.delete(YY), new Error(`Failed to create ${YY} user context: ${QY.message}`, {
+               })).then((yO => (this.userContexts.set(OO, yO), pO.i.setItem("recentlyPlayedGames", yO.getRecentlyPlayedGames()), this.onFirstUserContext(yO), yO))).catch((yO => {
+                 throw this.userContexts.delete(OO), new Error(`Failed to create ${OO} user context: ${yO.message}`, {
```

#### 1742. `bundles/bloxd.io/main.js` (Changed code · before: `L27588` → after: `L27588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L27588) · [Before (L27588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L27588)

```diff
-             return Ob ??= new fb((YY => Wb.runLoginJob(YY)), yQ.appBridge, sQ.d, (0, Qb.c)(Qb.g)), Ob
+             return TE ??= new VE((OO => uE.runLoginJob(OO)), Hy.appBridge, Xy.c, (0, yE.d)(yE.h)), TE
```

#### 1743. `bundles/bloxd.io/main.js` (Changed code · before: `L27593-L27594` → after: `L27593-L27594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27593-L27594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L27593-L27594) · [Before (L27593-L27594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L27593-L27594)

```diff
-             const YY = eY.n.subscribe("userContextUpdated", (QY => {
-               null !== QY.type && (eY.n.unsubscribe(YY), console.log(`Boot login: ${QY.type}, set ${Math.round(performance.now())} ms after page start`))
+             const OO = UO.l.subscribe("userContextUpdated", (yO => {
+               null !== yO.type && (UO.l.unsubscribe(OO), console.log(`Boot login: ${yO.type}, set ${Math.round(performance.now())} ms after page start`))
```

#### 1744. `bundles/bloxd.io/main.js` (Changed code · before: `L27600` → after: `L27600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L27600) · [Before (L27600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L27600)

```diff
-               const QY = (0, aY.l)((0, aY.q)());
+               const yO = (0, PO.f)((0, PO.l)());
```

#### 1745. `bundles/bloxd.io/main.js` (Changed code · before: `L27606` → after: `L27606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L27606) · [Before (L27606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L27606)

```diff
-                   token: gY.f.whenTurnstileLoaded().then((() => (0, dY.s)() ? gY.f.getTurnstileToken(QY, "boot", bY.signal, zY.e) : gY.f.getTurnstileToken(QY, "boot", bY.signal))).then((YY => (lY.issuedAt = Date.now(), YY))),
+                   token: sO.m.whenTurnstileLoaded().then((() => (0, jO.u)() ? sO.m.getTurnstileToken(yO, "boot", EO.signal, oO.c) : sO.m.getTurnstileToken(yO, "boot", EO.signal))).then((OO => (kO.issuedAt = Date.now(), OO))),
```

#### 1746. `bundles/bloxd.io/main.js` (Changed code · before: `L27611-L27612` → after: `L27611-L27612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27611-L27612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L27611-L27612) · [Before (L27611-L27612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L27611-L27612)

```diff
-                 lY.timedOut = (0, gY.d)(YY)
-               })), (0, SY.k)("a"), JY = lY
+                 kO.timedOut = (0, sO.f)(OO)
+               })), (0, eO.i)("a"), SO = kO
```

#### 1747. `bundles/bloxd.io/main.js` (Changed code · before: `L27620-L27622` → after: `L27620-L27622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27620-L27622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L27620-L27622) · [Before (L27620-L27622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L27620-L27622)

```diff
-             null !== (null !== (YY = await (null === qY || void 0 === qY ? void 0 : qY.getCurrentUser(VY.b.GOOGLE))) && void 0 !== YY ? YY : null) && vY.push(VY.b.GOOGLE);
-             null !== (null !== (QY = await (null === qY || void 0 === qY ? void 0 : qY.getCurrentUser(VY.b.APPLE))) && void 0 !== QY ? QY : null) && vY.push(VY.b.APPLE);
-             null !== (null !== (bY = await (null === qY || void 0 === qY ? void 0 : qY.getCurrentUser(VY.b.MICROSOFT))) && void 0 !== bY ? bY : null) && vY.push(VY.b.MICROSOFT);
+             null !== (null !== (OO = await (null === nO || void 0 === nO ? void 0 : nO.getCurrentUser(BO.e.GOOGLE))) && void 0 !== OO ? OO : null) && zO.push(BO.e.GOOGLE);
+             null !== (null !== (yO = await (null === nO || void 0 === nO ? void 0 : nO.getCurrentUser(BO.e.APPLE))) && void 0 !== yO ? yO : null) && zO.push(BO.e.APPLE);
+             null !== (null !== (EO = await (null === nO || void 0 === nO ? void 0 : nO.getCurrentUser(BO.e.MICROSOFT))) && void 0 !== EO ? EO : null) && zO.push(BO.e.MICROSOFT);
```

#### 1748. `bundles/bloxd.io/main.js` (Changed code · before: `L27625` → after: `L27625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L27625) · [Before (L27625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L27625)

```diff
-             null !== (null !== (lY = await (null === BY || void 0 === BY ? void 0 : BY.getCurrentUser().catch((YY => (console.error("Failed to get the current CrazyGames user:", YY), null))))) && void 0 !== lY ? lY : null) && vY.push(VY.b.CRAZY_GAMES);
+             null !== (null !== (kO = await (null === dO || void 0 === dO ? void 0 : dO.getCurrentUser().catch((OO => (console.error("Failed to get the current CrazyGames user:", OO), null))))) && void 0 !== kO ? kO : null) && zO.push(BO.e.CRAZY_GAMES);
```

#### 1749. `bundles/bloxd.io/main.js` (Changed code · before: `L27629` → after: `L27629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L27629) · [Before (L27629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L27629)

```diff
-               }(yY), vY.push(VY.b.DISCORD),
+               }(HO), zO.push(BO.e.DISCORD),
```

#### 1750. `bundles/bloxd.io/main.js` (Changed code · before: `L27632` → after: `L27632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L27632) · [Before (L27632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L27632)

```diff
-                 eY.n.subscribe("userContextUpdated", (bY => {
+                 UO.l.subscribe("userContextUpdated", (EO => {
```

#### 1751. `bundles/bloxd.io/main.js` (Changed code · before: `L27634` → after: `L27634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L27634) · [Before (L27634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L27634)

```diff
-                     null !== YY && eY.n.Rp("discordContextUpdated", YY)
+                     null !== OO && UO.l.Bh("discordContextUpdated", OO)
```

#### 1752. `bundles/bloxd.io/main.js` (Changed code · before: `L27641` → after: `L27641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L27641) · [Before (L27641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L27641)

```diff
-               (await uY.bloxdSdkManager.discord()).hasCurrentUser() && vY.push(VY.b.DISCORD)
+               (await lO.bloxdSdkManager.discord()).hasCurrentUser() && zO.push(BO.e.DISCORD)
```

#### 1753. `bundles/bloxd.io/main.js` (Changed code · before: `L27644-L27645` → after: `L27644-L27645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27644-L27645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L27644-L27645) · [Before (L27644-L27645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L27644-L27645)

```diff
-             null !== (null !== (HY = await (null === pY || void 0 === pY ? void 0 : pY.getSignedInUser())) && void 0 !== HY ? HY : null) && vY.push(VY.b.MSN);
-             Eb && (0 === vY.length && await yQ.appBridge.ready, zQ.b.markHomepageLoadEnd());
+             null !== (null !== (LO = await (null === QO || void 0 === QO ? void 0 : QO.getSignedInUser())) && void 0 !== LO ? LO : null) && zO.push(BO.e.MSN);
+             xE && (0 === zO.length && await Hy.appBridge.ready, oy.c.markHomepageLoadEnd());
```

#### 1754. `bundles/bloxd.io/main.js` (Changed code · before: `L27651` → after: `L27651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L27651) · [Before (L27651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L27651)

```diff
-               console.error(`Failed to set initial user context to ${VY}:`, ZY)
+               console.error(`Failed to set initial user context to ${BO}:`, hO)
```

#### 1755. `bundles/bloxd.io/main.js` (Changed code · before: `L27657` → after: `L27657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L27657) · [Before (L27657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L27657)

```diff
-           const Nb = eY.n.Nx("bloxdRequiresUpdate", (() => {
+           const IE = UO.l.PD("bloxdRequiresUpdate", (() => {
```

#### 1756. `bundles/bloxd.io/main.js` (Changed code · before: `L27665` → after: `L27665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L27665) · [Before (L27665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L27665)

```diff
-               eY.n.Nx("updateBloxd", (() => {
+               UO.l.PD("updateBloxd", (() => {
```

#### 1757. `bundles/bloxd.io/main.js` (Changed code · before: `L27673` → after: `L27673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L27673) · [Before (L27673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L27673)

```diff
-               [qY.U]: sY.subsiteUsed
+               [nO.R]: XO.subsiteUsed
```

#### 1758. `bundles/bloxd.io/main.js` (Changed code · before: `L27682` → after: `L27682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L27682) · [Before (L27682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L27682)

```diff
-             const vY = await (0, aY.u)(),
+             const zO = await (0, PO.q)(),
```

#### 1759. `bundles/bloxd.io/main.js` (Changed code · before: `L27685-L27686` → after: `L27685-L27686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27685-L27686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L27685-L27686) · [Before (L27685-L27686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L27685-L27686)

```diff
-                 const QY = hY.d.getItem(YY);
-                 return (0, hY.u)(QY) ? QY : qY[YY.replaceAll("_", "").replace("Secure-", "")]
+                 const yO = pO.c.getItem(OO);
+                 return (0, pO.u)(yO) ? yO : nO[OO.replaceAll("_", "").replace("Secure-", "")]
```

#### 1760. `bundles/bloxd.io/main.js` (Changed code · before: `L27697` → after: `L27697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L27697) · [Before (L27697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L27697)

```diff
-             pY["3PSIDMCSP"] === qY["3PSIDMCSP"] && (pY["3PSIDMCSP"] = (0, lY.d)((0, OY.i)(BY.e))), (0, aY.z)(pY["3PSIDMC"], {
+             QO["3PSIDMCSP"] === nO["3PSIDMCSP"] && (QO["3PSIDMCSP"] = (0, kO.e)((0, TO.g)(dO.b))), (0, PO.v)(QO["3PSIDMC"], {
```

#### 1761. `bundles/bloxd.io/main.js` (Changed code · before: `L27699-L27700` → after: `L27699-L27700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27699-L27700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L27699-L27700) · [Before (L27699-L27700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L27699-L27700)

```diff
-             }), QY || zQ.b.markHomepageLoadEnd(), Ub && (await sb, Ub = !1), eY.n.unsubscribe(Nb);
-             const fY = await vQ((() => TY.post(pY["3PSIDMC"], ((YY, bY) => (pY["3PSIDMC"] = YY, Cl(`${tY.clientSideServerUrls.indexUrl}/index/metrics/cookies`, null === nb ? {} : {
+             }), yO || oy.c.markHomepageLoadEnd(), NE && (await XE, NE = !1), UO.l.unsubscribe(IE);
+             const VO = await zy((() => WO.post(QO["3PSIDMC"], ((OO, EO) => (QO["3PSIDMC"] = OO, tk(`${qO.clientSideServerUrls.indexUrl}/index/metrics/cookies`, null === aE ? {} : {
```

#### 1762. `bundles/bloxd.io/main.js` (Changed code · before: `L27706` → after: `L27706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L27706) · [Before (L27706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L27706)

```diff
-                 pY["3PSIDMC"] = (0, aY.D)()
+                 QO["3PSIDMC"] = (0, PO.y)()
```

#### 1763. `bundles/bloxd.io/main.js` (Changed code · before: `L27730` → after: `L27730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L27730) · [Before (L27730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L27730)

```diff
-             return pY["3PSIDMCPP"] = KY, (0, RY.g)(!0 === gY), new cb(VY.b.ANONYMOUS, null, CY, oY, FY, pY, null, xY, YY, DY, null !== AY && void 0 !== AY ? AY : [], null !== LY && void 0 !== LY ? LY : null, null !== rY && void 0 !== rY ? rY : null, null !== jY && void 0 !== jY ? … [truncated]
+             return QO["3PSIDMCPP"] = DO, (0, AO.h)(!0 === sO), new JE(BO.e.ANONYMOUS, null, tO, gO, wO, QO, null, bO, OO, RO, null !== cO && void 0 !== cO ? cO : [], null !== FO && void 0 !== FO ? FO : null, null !== ZO && void 0 !== ZO ? ZO : null, null !== vO && void 0 !== vO ? … [truncated]
```

#### 1764. `bundles/bloxd.io/main.js` (Changed code · before: `L27741` → after: `L27741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L27741) · [Before (L27741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L27741)

```diff
-           class Sb extends TQ.g {
+           class eE extends Wy.h {
```

#### 1765. `bundles/bloxd.io/main.js` (Changed code · before: `L27747` → after: `L27747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L27747) · [Before (L27747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L27747)

```diff
-               super(`Failed to log in with ${YY}: ${QY}`, null !== (bY = lY.failure) && void 0 !== bY ? bY : "failed", QY, lY.providerCode), this.told = HY
+               super(`Failed to log in with ${OO}: ${yO}`, null !== (EO = kO.failure) && void 0 !== EO ? EO : "failed", yO, kO.providerCode), this.told = LO
```

#### 1766. `bundles/bloxd.io/main.js` (Changed code · before: `L27753-L27754` → after: `L27753-L27754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27753-L27754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L27753-L27754) · [Before (L27753-L27754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L27753-L27754)

```diff
-             if (lY === eb.LINK && bY.type === VY.b.ANONYMOUS && "linkedElsewhere" === (null === (HY = (0, nQ.o)(QY)) || void 0 === HY ? void 0 : HY.errorCode)) throw new Sb(YY, "its login is on another account", {
-               forceSignOut: !(0, yY.e)(YY),
+             if (kO === UE.LINK && EO.type === BO.e.ANONYMOUS && "linkedElsewhere" === (null === (LO = (0, ay.t)(yO)) || void 0 === LO ? void 0 : LO.errorCode)) throw new eE(OO, "its login is on another account", {
+               forceSignOut: !(0, HO.b)(OO),
```

#### 1767. `bundles/bloxd.io/main.js` (Changed code · before: `L27764` → after: `L27764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L27764) · [Before (L27764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L27764)

```diff
-             const bY = VY.e[YY];
+             const EO = BO.h[OO];
```

#### 1768. `bundles/bloxd.io/main.js` (Changed code · before: `L27781` → after: `L27781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L27781) · [Before (L27781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L27781)

```diff
-             const vY = (0, yY.e)(YY);
+             const zO = (0, HO.b)(OO);
```

#### 1769. `bundles/bloxd.io/main.js` (Changed code · before: `L27783` → after: `L27783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L27783) · [Before (L27783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L27783)

```diff
-             const BY = await vQ((() => Cl(`${tY.clientSideServerUrls.indexUrl}${ub[YY]}`, (async () => ({
+             const dO = await zy((() => tk(`${qO.clientSideServerUrls.indexUrl}${lE[OO]}`, (async () => ({
```

#### 1770. `bundles/bloxd.io/main.js` (Changed code · before: `L27785` → after: `L27785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L27785) · [Before (L27785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L27785)

```diff
-                 throw qY = new(cY().AbortError)(YY instanceof Error ? YY : String(YY)), qY
+                 throw nO = new(JO().AbortError)(OO instanceof Error ? OO : String(OO)), nO
```

#### 1771. `bundles/bloxd.io/main.js` (Changed code · before: `L27792` → after: `L27792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L27792) · [Before (L27792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L27792)

```diff
-                 if (YY === VY.b.GAME_CENTER && (0, nQ.k)(QY)) throw QY
+                 if (OO === BO.e.GAME_CENTER && (0, ay.q)(yO)) throw yO
```

#### 1772. `bundles/bloxd.io/main.js` (Changed code · before: `L27795` → after: `L27795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L27795) · [Before (L27795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L27795)

```diff
-               if (YY !== VY.b.GAME_CENTER) throw ib[YY](), new TQ.c(YY)
+               if (OO !== BO.e.GAME_CENTER) throw iE[OO](), new Wy.d(OO)
```

#### 1773. `bundles/bloxd.io/main.js` (Changed code · before: `L27798-L27800` → after: `L27798-L27800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27798-L27800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L27798-L27800) · [Before (L27798-L27800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L27798-L27800)

```diff
-               if (Jb(YY, QY, bY, lY), vY || QY === (null === (HY = qY) || void 0 === HY ? void 0 : HY.originalError) || QY instanceof TQ.g) throw QY;
-               return console.error(`Bad response from the server when trying to login with ${YY} Firebase:`, QY), {
-                 error: (0, nQ.n)(QY, `An error occurred on ${YY} login! Please report on discord what steps you took to get this error message.`)
+               if (SE(OO, yO, EO, kO), zO || yO === (null === (LO = nO) || void 0 === LO ? void 0 : LO.originalError) || yO instanceof Wy.h) throw yO;
+               return console.error(`Bad response from the server when trying to login with ${OO} Firebase:`, yO), {
+                 error: (0, ay.r)(yO, `An error occurred on ${OO} login! Please report on discord what steps you took to get this error message.`)
```

#### 1774. `bundles/bloxd.io/main.js` (Changed code · before: `L27803` → after: `L27803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/main.js#L27803) · [Before (L27803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/main.js#L27803)

```diff
-             if (BY.error && vY) throw new nQ.f(`The index server refused the ${YY} credential: ${BY.error}`);
+             if (dO.error && zO) throw new ay.f(`The index server refused the ${OO} credential: ${dO.error}`);
```
