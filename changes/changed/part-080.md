# Changed — Bundle Modifications Report (Part 080 / 080)

- **Updated at**: `2026-12-17T01:00 JST`
- **Part**: `80 / 80` (**177** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 079](part-079.md)

## `bloxd.io` · `bundles/bloxd.io/main.js` (f5x29.8b65fa83 → kqlyxh.90a31328 · continued)

- **File**: `bundles/bloxd.io/main.js` (2220 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6)

#### 2044. `bundles/bloxd.io/main.js` (Changed code · before: `L30386-L30390` → after: `L31060-L31064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31060-L31064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L31060-L31064) · [Before (L30386-L30390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L30386-L30390)

```diff
-               uD = null === JD ? UD : `${UD}:${JD}`,
-               pD = null === JD ? xD : `${xD}:${JD}`,
-               zD = (0, sD.c)(uD, 0, kD.qd.length),
-               jD = (0, sD.c)(pD, 0, kD.td.length),
-               tD = `${kD.qd[zD]}${kD.td[jD]}`;
+               wI = null === JI ? mI : `${mI}:${JI}`,
+               MI = null === JI ? EI : `${EI}:${JI}`,
+               uI = (0, rI.c)(wI, 0, pI.hd.length),
+               xI = (0, rI.c)(MI, 0, pI.ld.length),
+               kI = `${pI.hd[uI]}${pI.ld[xI]}`;
```

#### 2045. `bundles/bloxd.io/main.js` (Changed code · before: `L30392` → after: `L31066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L31066) · [Before (L30392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L30392)

```diff
-             return `${tD}${(0,sD.c)(`${DD}:${JD}`,0,Math.pow(10,dD))}`
+             return `${kI}${(0,rI.c)(`${II}:${JI}`,0,Math.pow(10,gI))}`
```

#### 2046. `bundles/bloxd.io/main.js` (Changed code · before: `L30408-L30411` → after: `L31082-L31085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31082-L31085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L31082-L31085) · [Before (L30408-L30411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L30408-L30411)

```diff
-           kD.qd.forEach((DD => {
-             if (DD.length > 7) throw new Error(`random name adjective ${DD} is too long`)
-           })), kD.td.forEach((DD => {
-             if (DD.length > 7) throw new Error(`random name noun ${DD} is too long`)
+           pI.hd.forEach((II => {
+             if (II.length > 7) throw new Error(`random name adjective ${II} is too long`)
+           })), pI.ld.forEach((II => {
+             if (II.length > 7) throw new Error(`random name noun ${II} is too long`)
```

#### 2047. `bundles/bloxd.io/main.js` (Changed code · before: `L30413` → after: `L31087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L31087) · [Before (L30413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L30413)

```diff
-         }, , , , , , (DD, JD, FD) => {
+         }, , , , (II, JI, iI) => {
```

#### 2048. `bundles/bloxd.io/main.js` (Changed code · before: `L30417` → after: `L31091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L31091) · [Before (L30417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L30417)

```diff
-           var kD = FD(1530),
+           var pI = iI(1639),
```

#### 2049. `bundles/bloxd.io/main.js` (Changed code · before: `L30419` → after: `L31093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L31093) · [Before (L30419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L30419)

```diff
-             UD = FD(1319),
+             mI = iI(1427),
```

#### 2050. `bundles/bloxd.io/main.js` (Changed code · before: `L30421-L30424` → after: `L31095-L31098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31095-L31098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L31095-L31098) · [Before (L30421-L30424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L30421-L30424)

```diff
-             dD = FD(1536),
-             uD = FD(18),
-             pD = FD(1545),
-             zD = FD(1551);
+             gI = iI(1653),
+             wI = iI(12),
+             MI = iI(1658),
+             uI = iI(1665);
```

#### 2051. `bundles/bloxd.io/main.js` (Changed code · before: `L30441` → after: `L31115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L31115) · [Before (L30441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L30441)

```diff
-           var yD = FD(1349);
+           var PI = iI(1453);
```

#### 2052. `bundles/bloxd.io/main.js` (Changed code · before: `L30458` → after: `L31132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L31132) · [Before (L30458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L30458)

```diff
-             (0, dD.o)("popup", fD, BD ? null : FD),
+             (0, gI.m)("popup", ZI, HI ? null : iI),
```

#### 2053. `bundles/bloxd.io/main.js` (Changed code · before: `L30493` → after: `L31167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L31167) · [Before (L30493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L30493)

```diff
-             } = (0, uD.p)(["isTouchScreen"]), ID = LD && qD;
+             } = (0, wI.o)(["isTouchScreen"]), cI = qI && yI;
```

#### 2054. `bundles/bloxd.io/main.js` (Changed code · before: `L30498` → after: `L31172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L31172) · [Before (L30498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L30498)

```diff
-               const FD = (0, pD.c)((FD => {
+               const iI = (0, MI.e)((iI => {
```

#### 2055. `bundles/bloxd.io/main.js` (Changed code · before: `L30503` → after: `L31177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L31177) · [Before (L30503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L30503)

```diff
-                 if (DD.style.top = `${kD}px`, DD.style.height = `${sD}px`, DD.style.paddingBottom = `max(0px, calc(var(--browserNotchBottom) - (100dvh - ${kD}px - ${sD}px)))`, sD !== JD) {
+                 if (II.style.top = `${pI}px`, II.style.height = `${rI}px`, II.style.paddingBottom = `max(0px, calc(var(--browserNotchBottom) - (100dvh - ${pI}px - ${rI}px)))`, rI !== JI) {
```

#### 2056. `bundles/bloxd.io/main.js` (Changed code · before: `L30527` → after: `L31201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L31201) · [Before (L30527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L30527)

```diff
-                 children: (0, yD.jsx)(kD.e, {
+                 children: (0, PI.jsx)(pI.d, {
```

#### 2057. `bundles/bloxd.io/main.js` (Changed code · before: `L30534` → after: `L31208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L31208) · [Before (L30534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L30534)

```diff
-                   className: `MiddleScreenPopup AnimFadeInScaleUp SmallTextLight ${hD}`,
+                   className: `MiddleScreenPopup AnimFadeInScaleUp SmallTextLight ${DI}`,
```

#### 2058. `bundles/bloxd.io/main.js` (Changed code · before: `L30540` → after: `L31214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L31214) · [Before (L30540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L30540)

```diff
-         }, , , , , , , (DD, JD, FD) => {
+         }, , , , , (II, JI, iI) => {
```

#### 2059. `bundles/bloxd.io/main.js` (Changed code · before: `L30542` → after: `L31216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L31216) · [Before (L30542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L30542)

```diff
-             e: () => zD
+             d: () => uI
```

#### 2060. `bundles/bloxd.io/main.js` (Changed code · before: `L30544` → after: `L31218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L31218) · [Before (L30544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L30544)

```diff
-           var kD = FD(1319),
+           var pI = iI(1427),
```

#### 2061. `bundles/bloxd.io/main.js` (Changed code · before: `L30547-L30548` → after: `L31221-L31222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31221-L31222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L31221-L31222) · [Before (L30547-L30548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L30547-L30548)

```diff
-             xD = FD(1534),
-             dD = FD(1349);
+             EI = iI(1645),
+             gI = iI(1453);
```

#### 2062. `bundles/bloxd.io/main.js` (Changed code · before: `L30552` → after: `L31226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L31226) · [Before (L30552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L30552)

```diff
-             null !== JD && JD !== DD.currentTarget && DD.currentTarget.contains(JD) || null !== DD.currentTarget.querySelector("[data-pressing]") || xD.g.onPointerDown(DD)
+             null !== JI && JI !== II.currentTarget && II.currentTarget.contains(JI) || null !== II.currentTarget.querySelector("[data-pressing]") || EI.i.onPointerDown(II)
```

#### 2063. `bundles/bloxd.io/main.js` (Changed code · before: `L30574-L30578` → after: `L31248-L31252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31248-L31252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L31248-L31252) · [Before (L30574-L30578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L30574-L30578)

```diff
-                 onPointerUp: pD(xD.g.onPointerUp, eD.onPointerUp),
-                 onPointerCancel: pD(xD.g.onPointerCancel, eD.onPointerCancel),
-                 onPointerLeave: pD(xD.g.onPointerLeave, eD.onPointerLeave),
-                 onClickCapture: pD(xD.g.onClickCapture, eD.onClickCapture),
-                 onContextMenu: pD(xD.g.onContextMenu, eD.onContextMenu)
+                 onPointerUp: MI(EI.i.onPointerUp, eI.onPointerUp),
+                 onPointerCancel: MI(EI.i.onPointerCancel, eI.onPointerCancel),
+                 onPointerLeave: MI(EI.i.onPointerLeave, eI.onPointerLeave),
+                 onClickCapture: MI(EI.i.onClickCapture, eI.onClickCapture),
+                 onContextMenu: MI(EI.i.onContextMenu, eI.onContextMenu)
```

#### 2064. `bundles/bloxd.io/main.js` (Changed code · before: `L30581-L30583` → after: `L31255-L31257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31255-L31257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L31255-L31257) · [Before (L30581-L30583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L30581-L30583)

```diff
-               className: sD()("Box", `BoxLevel${kD}`, tD, {
-                 [`Box-${UD}`]: 3 === kD,
-                 [`BoxSurface-${zD}`]: zD,
+               className: rI()("Box", `BoxLevel${pI}`, kI, {
+                 [`Box-${mI}`]: 3 === pI,
+                 [`BoxSurface-${uI}`]: uI,
```

#### 2065. `bundles/bloxd.io/main.js` (Changed code · before: `L30588` → after: `L31262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L31262) · [Before (L30588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L30588)

```diff
-         }, , , , (DD, JD, FD) => {
+         }, , , , , , (II, JI, iI) => {
```

#### 2066. `bundles/bloxd.io/main.js` (Changed code · before: `L30590-L30592` → after: `L31264-L31266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31264-L31266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L31264-L31266) · [Before (L30590-L30592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L30590-L30592)

```diff
-             d: () => zD,
-             g: () => pD,
-             k: () => jD
+             e: () => uI,
+             i: () => MI,
+             m: () => xI
```

#### 2067. `bundles/bloxd.io/main.js` (Changed code · before: `L30642` → after: `L31316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L31316) · [Before (L30642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L30642)

```diff
-         }, , (DD, JD, FD) => {
+         }, , , , , , , , (II, JI, iI) => {
```

#### 2068. `bundles/bloxd.io/main.js` (Changed code · before: `L30649-L30650` → after: `L31324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L31324) · [Before (L30649-L30650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L30649-L30650)

```diff
-             k: () => sD,
-             o: () => hD
+             m: () => DI
```

#### 2069. `bundles/bloxd.io/main.js` (Changed code · before: `L30657` → after: `L31331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L31331) · [Before (L30657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L30657)

```diff
-               return null === JD ? DD.id : "string" === typeof JD ? JD : JD()
+               return null === JI ? II.id : "string" === typeof JI ? JI : JI()
```

#### 2070. `bundles/bloxd.io/main.js` (Changed code · before: `L30688` → after: `L31362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L31362) · [Before (L30688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L30688)

```diff
-             dD.current || (yD++, dD.current = `${DD}-${yD}`);
+             gI.current || (PI++, gI.current = `${II}-${PI}`);
```

#### 2071. `bundles/bloxd.io/main.js` (Changed code · before: `L30709` → after: `L31383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L31383) · [Before (L30709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L30709)

```diff
-                   return "function" === typeof DD ? DD() : null !== DD && void 0 !== DD ? DD : FD
+                   return "function" === typeof II ? II() : null !== II && void 0 !== II ? II : iI
```

#### 2072. `bundles/bloxd.io/main.js` (Changed code · before: `L30715` → after: `L31389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L31389) · [Before (L30715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L30715)

```diff
-         }, , , , , , , , , (DD, JD, FD) => {
+         }, , , , , (II, JI, iI) => {
```

#### 2073. `bundles/bloxd.io/main.js` (Changed code · before: `L30731` → after: `L31405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L31405) · [Before (L30731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L30731)

```diff
-             c: () => kD
+             e: () => pI
```

#### 2074. `bundles/bloxd.io/main.js` (Changed code · before: `L30733` → after: `L31407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L31407) · [Before (L30733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L30733)

```diff
-         }, , , , , , (DD, JD, FD) => {
+         }, , , , , , , (II, JI, iI) => {
```

#### 2075. `bundles/bloxd.io/main.js` (Changed code · before: `L30738` → after: `L31412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L31412) · [Before (L30738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L30738)

```diff
-         }, , , , , , , (DD, JD, FD) => {
+         }, , , , , , , , , (II, JI, iI) => {
```

#### 2076. `bundles/bloxd.io/main.js` (Changed code · before: `L30740` → after: `L31414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L31414) · [Before (L30740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L30740)

```diff
-             c: () => xD
+             b: () => EI
```

#### 2077. `bundles/bloxd.io/main.js` (Changed code · before: `L30742` → after: `L31416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L31416) · [Before (L30742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L30742)

```diff
-           var kD = FD(1319),
+           var pI = iI(1427),
```

#### 2078. `bundles/bloxd.io/main.js` (Changed code · before: `L30744` → after: `L31418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L31418) · [Before (L30744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L30744)

```diff
-             UD = FD(1349);
+             mI = iI(1453);
```

#### 2079. `bundles/bloxd.io/main.js` (Changed code · before: `L30758-L30759` → after: `L31432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L31432) · [Before (L30758-L30759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L30758-L30759)

```diff
-             A: () => zD,
-             B: () => yD,
+             b: () => EI,
```

#### 2080. `bundles/bloxd.io/main.js` (Changed code · before: `L30761-L30763` → after: `L31434-L31437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31434-L31437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L31434-L31437) · [Before (L30761-L30763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L30761-L30763)

```diff
-             g: () => UD,
-             h: () => rD,
-             l: () => hD,
+             i: () => LI,
+             j: () => DI,
+             k: () => eI,
+             o: () => xI,
```

#### 2081. `bundles/bloxd.io/main.js` (Changed code · before: `L30765-L30767` → after: `L31439-L31441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31439-L31441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L31439-L31441) · [Before (L30765-L30767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L30765-L30767)

```diff
-             t: () => jD,
-             w: () => GD,
-             z: () => tD
+             r: () => kI,
+             u: () => uI,
+             y: () => PI
```

#### 2082. `bundles/bloxd.io/main.js` (Changed code · before: `L30769-L30770` → after: `L31443-L31444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31443-L31444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L31443-L31444) · [Before (L30769-L30770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L30769-L30770)

```diff
-           var kD = FD(1573),
-             sD = FD(1578);
+           var pI = iI(1683),
+             rI = iI(1689);
```

#### 2083. `bundles/bloxd.io/main.js` (Changed code · before: `L30774-L30775` → after: `L31448-L31449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31448-L31449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L31448-L31449) · [Before (L30774-L30775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L30774-L30775)

```diff
-             uD = new kD.c,
-             pD = new kD.c;
+             wI = new pI.b,
+             MI = new pI.b;
```

#### 2084. `bundles/bloxd.io/main.js` (Changed code · before: `L30779` → after: `L31453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L31453) · [Before (L30779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L30779)

```diff
-             dD.set(DD, JD), (0, sD.ab)().pointerUnlockRequestsChanged(), uD.callEach(JD, "a pointer unlock request listener")
+             gI.set(II, JI), (0, rI.$)().pointerUnlockRequestsChanged(), wI.callEach(JI, "a pointer unlock request listener")
```

#### 2085. `bundles/bloxd.io/main.js` (Changed code · before: `L30787` → after: `L31461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L31461) · [Before (L30787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L30787)

```diff
-             dD.delete(DD), (0, sD.ab)().pointerUnlockRequestsChanged(), pD.callEach(void 0, "a pointer unlock removal listener")
+             gI.delete(II), (0, rI.$)().pointerUnlockRequestsChanged(), MI.callEach(void 0, "a pointer unlock removal listener")
```

#### 2086. `bundles/bloxd.io/main.js` (Changed code · before: `L30816` → after: `L31490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L31490) · [Before (L30816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L30816)

```diff
-         }, , , , , , , , , (DD, JD, FD) => {
+         }, , , (II, JI, iI) => {
```

#### 2087. `bundles/bloxd.io/main.js` (Changed code · before: `L30818` → after: `L31492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L31492) · [Before (L30818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L30818)

```diff
-             c: () => kD
+             b: () => pI
```

#### 2088. `bundles/bloxd.io/main.js` (Changed code · before: `L30839` → after: `L31513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L31513) · [Before (L30839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L30839)

```diff
-                   console.error(`Error in ${JD}:`, sD)
+                   console.error(`Error in ${JI}:`, rI)
```

#### 2089. `bundles/bloxd.io/main.js` (Changed code · before: `L30853` → after: `L31527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L31527) · [Before (L30853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L30853)

```diff
-         }, , , , , (DD, JD, FD) => {
+         }, , , , , , (II, JI, iI) => {
```

#### 2090. `bundles/bloxd.io/main.js` (Changed code · before: `L30855` → after: `L31529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L31529) · [Before (L30855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L30855)

```diff
-             B: () => VD,
+             $: () => uI,
```

#### 2091. `bundles/bloxd.io/main.js` (Changed code · before: `L30860` → after: `L31535-L31536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31535-L31536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L31535-L31536) · [Before (L30860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L30860)

```diff
-             M: () => LD,
+             N: () => fI,
+             P: () => sI,
```

#### 2092. `bundles/bloxd.io/main.js` (Changed code · before: `L30864-L30866` → after: `L31539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L31539) · [Before (L30864-L30866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L30864-L30866)

```diff
-             V: () => aD,
-             Z: () => yD,
-             ab: () => zD,
+             X: () => PI,
```

#### 2093. `bundles/bloxd.io/main.js` (Changed code · before: `L30871` → after: `L31546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L31546) · [Before (L30871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L30871)

```diff
-             i: () => RD,
+             ib: () => EI,
```

#### 2094. `bundles/bloxd.io/main.js` (Changed code · before: `L30879` → after: `L31552-L31553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31552-L31553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L31552-L31553) · [Before (L30879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L30879)

```diff
-             y: () => fD
+             w: () => ZI,
+             z: () => NI
```

#### 2095. `bundles/bloxd.io/main.js` (Changed code · before: `L30881-L30882` → after: `L31555-L31556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31555-L31556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L31555-L31556) · [Before (L30881-L30882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L30881-L30882)

```diff
-           var kD = FD(22),
-             sD = FD(1573);
+           var pI = iI(19),
+             rI = iI(1683);
```

#### 2096. `bundles/bloxd.io/main.js` (Changed code · before: `L30885` → after: `L31559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L31559) · [Before (L30885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L30885)

```diff
-             DD.left = JD ? `${JD.rect.left}px` : "0px", DD.top = JD ? `${JD.rect.top}px` : "0px", DD.right = JD ? "auto" : "0px", DD.bottom = JD ? "auto" : "0px", DD.width = JD ? `${JD.bufferSize.width}px` : "", DD.height = JD ? `${JD.bufferSize.height}px` : FD
+             II.left = JI ? `${JI.rect.left}px` : "0px", II.top = JI ? `${JI.rect.top}px` : "0px", II.right = JI ? "auto" : "0px", II.bottom = JI ? "auto" : "0px", II.width = JI ? `${JI.bufferSize.width}px` : "", II.height = JI ? `${JI.bufferSize.height}px` : iI
```

#### 2097. `bundles/bloxd.io/main.js` (Changed code · before: `L30891` → after: `L31565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L31565) · [Before (L30891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L30891)

```diff
-             DD.transformOrigin = "0 0", DD.transform = 1 !== FD || 1 !== kD ? `scale(${FD}, ${kD})` : ""
+             II.transformOrigin = "0 0", II.transform = 1 !== iI || 1 !== pI ? `scale(${iI}, ${pI})` : ""
```

#### 2098. `bundles/bloxd.io/main.js` (Changed code · before: `L30900` → after: `L31574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L31574) · [Before (L30900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L30900)

```diff
-               dD = DD ? JD : null
+               gI = II ? JI : null
```

#### 2099. `bundles/bloxd.io/main.js` (Changed code · before: `L30912` → after: `L31586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L31586) · [Before (L30912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L30912)

```diff
-           const jD = new sD.c;
+           const xI = new rI.b;
```

#### 2100. `bundles/bloxd.io/main.js` (Changed code · before: `L30929` → after: `L31603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L31603) · [Before (L30929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L30929)

```diff
-             kD.h.zj("gamePlayable", DD)
+             pI.p.Mx("gamePlayable", II)
```

#### 2101. `bundles/bloxd.io/main.js` (Changed code · before: `L30935` → after: `L31609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L31609) · [Before (L30935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L30935)

```diff
-             kD.h.zj(SD)
+             pI.p.Mx(hI)
```

#### 2102. `bundles/bloxd.io/main.js` (Changed code · before: `L30939` → after: `L31613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L31613) · [Before (L30939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L30939)

```diff
-             kD.h.zj("gameJoined")
+             pI.p.Mx("gameJoined")
```

#### 2103. `bundles/bloxd.io/main.js` (Changed code · before: `L30943` → after: `L31617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L31617) · [Before (L30943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L30943)

```diff
-             kD.h.zj("wasmLoadStep", {
+             pI.p.Mx("wasmLoadStep", {
```

#### 2104. `bundles/bloxd.io/main.js` (Changed code · before: `L30951` → after: `L31625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L31625) · [Before (L30951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L30951)

```diff
-             kD.h.zj("wasmLoadStep", {
+             pI.p.Mx("wasmLoadStep", {
```

#### 2105. `bundles/bloxd.io/main.js` (Changed code · before: `L30959` → after: `L31633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L31633) · [Before (L30959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L30959)

```diff
-             kD.h.zj("gameCodeLoaded", DD)
+             pI.p.Mx("gameCodeLoaded", II)
```

#### 2106. `bundles/bloxd.io/main.js` (Changed code · before: `L30963` → after: `L31637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L31637) · [Before (L30963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L30963)

```diff
-             kD.h.zj("midFramesFallBack", DD)
+             pI.p.Mx("midFramesFallBack", II)
```

#### 2107. `bundles/bloxd.io/main.js` (Changed code · before: `L30967` → after: `L31641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L31641) · [Before (L30967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L30967)

```diff
-             kD.h.zj("viewWait", DD)
+             pI.p.Mx("viewWait", II)
```

#### 2108. `bundles/bloxd.io/main.js` (Changed code · before: `L30971` → after: `L31645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L31645) · [Before (L30971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L30971)

```diff
-             kD.h.zj("joinAdHoldEnded")
+             pI.p.Mx("joinAdHoldEnded")
```

#### 2109. `bundles/bloxd.io/main.js` (Changed code · before: `L30981` → after: `L31655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L31655) · [Before (L30981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L30981)

```diff
-               this.watch = JD, this.listeners = new sD.c, this.stop = null, this.label = void 0, this.fire = DD => {
+               this.watch = JI, this.listeners = new rI.b, this.stop = null, this.label = void 0, this.fire = II => {
```

#### 2110. `bundles/bloxd.io/main.js` (Changed code · before: `L30983` → after: `L31657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L31657) · [Before (L30983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L30983)

```diff
-               }, this.label = `a shell ${DD} listener`
+               }, this.label = `a shell ${II} listener`
```

#### 2111. `bundles/bloxd.io/main.js` (Changed code · before: `L31033` → after: `L31707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L31707) · [Before (L31033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L31033)

```diff
-             zB: () => rJ,
+             Aq: () => AJ,
```

#### 2112. `bundles/bloxd.io/main.js` (Changed code · before: `L31044-L31056` → after: `L31718-L31814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31718-L31814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L31718-L31814) · [Before (L31044-L31056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L31044-L31056)

```diff
-           var kD = FD(383),
-             sD = FD(730),
-             UD = FD(1459),
-             xD = FD(1594),
-             dD = FD(1200),
-             uD = FD(791),
-             pD = FD(1625),
-             zD = FD(1186),
-             jD = FD(1628),
-             tD = FD(1638),
-             eD = FD(1642),
-             yD = FD(1647),
-             hD = FD(1654);
+           var pI = iI(415),
+             rI = iI(789),
+             mI = iI(1576),
+             EI = iI(1702),
+             gI = iI(1270),
+             wI = iI(870),
+             MI = iI(1722),
+             uI = iI(1259),
+             xI = iI(1729);
+           const kI = 100,
+             eI = 100,
+             PI = 8,
+             DI = 1,
+             LI = [];
+           let XI = !1;
+ 
+ ... (81 more added lines; see GitHub link above)
```

#### 2113. `bundles/bloxd.io/main.js` (Changed code · before: `L31079-L31080` → after: `L31837-L31838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31837-L31838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L31837-L31838) · [Before (L31079-L31080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L31079-L31080)

```diff
-             const sD = null !== (FD = kD.pathname.split("/").pop()) && void 0 !== FD ? FD : "";
-             return (kD.host === JD || eD.d.test(kD.hostname) ? sD : `${kD.host}/${sD}`).slice(0, BD)
+             const rI = null !== (iI = pI.pathname.split("/").pop()) && void 0 !== iI ? iI : "";
+             return (pI.host === JI || CI.b.test(pI.hostname) ? rI : `${pI.host}/${rI}`).slice(0, bI)
```

#### 2114. `bundles/bloxd.io/main.js` (Changed code · before: `L31094` → after: `L31852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L31852) · [Before (L31094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L31094)

```diff
-                 JD = (0, hD.e)("long-animation-frame", (FD => {
+                 JI = (0, NI.d)("long-animation-frame", (iI => {
```

#### 2115. `bundles/bloxd.io/main.js` (Changed code · before: `L31105` → after: `L31863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L31863) · [Before (L31105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L31105)

```diff
-                     Gj: (0, yD.h)(JD.sourceFunctionName).slice(0, BD),
+                     Hx: (0, FI.i)(JI.sourceFunctionName).slice(0, bI),
```

#### 2116. `bundles/bloxd.io/main.js` (Changed code · before: `L31112` → after: `L31870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L31870) · [Before (L31112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L31112)

```diff
-               const DD = (0, hD.e)("element", (DD => {
+               const II = (0, NI.d)("element", (II => {
```

#### 2117. `bundles/bloxd.io/main.js` (Changed code · before: `L31114` → after: `L31872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L31872) · [Before (L31114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L31114)

```diff
-                 JD.identifier === jD.b && null === qD && (qD = Math.round(JD.renderTime || JD.loadTime))
+                 JI.identifier === cI.d && null === fI && (fI = Math.round(JI.renderTime || JI.loadTime))
```

#### 2118. `bundles/bloxd.io/main.js` (Changed code · before: `L31129-L31130` → after: `L31887-L31888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31887-L31888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L31887-L31888) · [Before (L31129-L31130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L31129-L31130)

```diff
-               const JD = DD + (0, tD.e)(),
-                 kD = (0, jD.h)(),
+               const JI = II + (0, nI.d)(),
+                 pI = (0, cI.j)(),
```

#### 2119. `bundles/bloxd.io/main.js` (Changed code · before: `L31132-L31134` → after: `L31890-L31892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31890-L31892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L31890-L31892) · [Before (L31132-L31134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L31132-L31134)

```diff
-                   lcp_strip_defer: jD.q,
-                   lcp_home_held: jD.g ? "yes" : "no",
-                   lcp_home_release: null !== (FD = kD.release) && void 0 !== FD ? FD : "pending",
+                   lcp_strip_defer: cI.w,
+                   lcp_home_held: cI.h ? "yes" : "no",
+                   lcp_home_release: null !== (iI = pI.release) && void 0 !== iI ? iI : "pending",
```

#### 2120. `bundles/bloxd.io/main.js` (Changed code · before: `L31139` → after: `L31897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L31897) · [Before (L31139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L31139)

```diff
-               for (const DD of TD) sD[`lcp_${DD}_ms`] = bD(kD.workStartedAtMs[DD]);
+               for (const II of OI) rI[`lcp_${II}_ms`] = aI(pI.workStartedAtMs[II]);
```

#### 2121. `bundles/bloxd.io/main.js` (Changed code · before: `L31153` → after: `L31911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L31911) · [Before (L31153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L31153)

```diff
-                     kD.set(dD.source, (null !== (sD = kD.get(dD.source)) && void 0 !== sD ? sD : 0) + dD.duration)
+                     pI.set(gI.source, (null !== (rI = pI.get(gI.source)) && void 0 !== rI ? rI : 0) + gI.duration)
```

#### 2122. `bundles/bloxd.io/main.js` (Changed code · before: `L31157` → after: `L31915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L31915) · [Before (L31157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L31157)

```diff
-                       return `${JD}=${Math.round(FD)}`
+                       return `${JI}=${Math.round(iI)}`
```

#### 2123. `bundles/bloxd.io/main.js` (Changed code · before: `L31159` → after: `L31917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L31917) · [Before (L31159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L31159)

```diff
-                     xD = [...FD].sort(((DD, JD) => JD.duration - DD.duration)).slice(0, GD).map((DD => `${DD.source}:${DD.Gj}@${DD.invoker}=${Math.round(DD.duration)}`));
+                     EI = [...iI].sort(((II, JI) => JI.duration - II.duration)).slice(0, VI).map((II => `${II.source}:${II.Hx}@${II.invoker}=${Math.round(II.duration)}`));
```

#### 2124. `bundles/bloxd.io/main.js` (Changed code · before: `L31180` → after: `L31938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L31938) · [Before (L31180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L31180)

```diff
-             return !(0, kD.i)()
+             return !(0, pI.k)()
```

#### 2125. `bundles/bloxd.io/main.js` (Changed code · before: `L31185` → after: `L31943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L31943) · [Before (L31185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L31185)

```diff
-             return aD() && ((0, kD.d)() || DD() < KD)
+             return BI() && ((0, pI.g)() || II() < QI)
```

#### 2126. `bundles/bloxd.io/main.js` (Changed code · before: `L31187-L31188` → after: `L31945-L31946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31945-L31946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L31945-L31946) · [Before (L31187-L31188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L31187-L31188)

```diff
-           const HD = RD() || aD() && (0, xD.i)(),
-             oD = null === xD.j ? 10 : 50,
+           const JJ = IJ() || BI() && (0, EI.j)(),
+             iJ = null === EI.m ? 10 : 50,
```

#### 2127. `bundles/bloxd.io/main.js` (Changed code · before: `L31203` → after: `L31961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L31961) · [Before (L31203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L31203)

```diff
-             const FD = null !== (JD = DD.toLowerCase().split("/")[1]) && void 0 !== JD ? JD : "";
+             const iI = null !== (JI = II.toLowerCase().split("/")[1]) && void 0 !== JI ? JI : "";
```

#### 2128. `bundles/bloxd.io/main.js` (Changed code · before: `L31221` → after: `L31979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L31979) · [Before (L31221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L31221)

```diff
-                   filename: `app:///wasm/${kD[1]}`,
+                   filename: `app:///wasm/${pI[1]}`,
```

#### 2129. `bundles/bloxd.io/main.js` (Changed code · before: `L31227` → after: `L31985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L31985) · [Before (L31227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L31227)

```diff
-                   filename: `app:///${DD.filename.slice(JD.length).split(/[?#]/)[0]}`
+                   filename: `app:///${II.filename.slice(JI.length).split(/[?#]/)[0]}`
```

#### 2130. `bundles/bloxd.io/main.js` (Changed code · before: `L31252-L31253` → after: `L32010-L32011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32010-L32011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L32010-L32011) · [Before (L31252-L31253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L31252-L31253)

```diff
-                 const DD = (null !== (JD = null === kD || void 0 === kD ? void 0 : kD.frames) && void 0 !== JD ? JD : []).find((DD => YD.test(DD.filename)));
-                 if (DD && (0, pD.o)(DD.filename)) return null
+                 const II = (null !== (JI = null === pI || void 0 === pI ? void 0 : pI.frames) && void 0 !== JI ? JI : []).find((II => lI.test(II.filename)));
+                 if (II && (0, MI.j)(II.filename)) return null
```

#### 2131. `bundles/bloxd.io/main.js` (Changed code · before: `L31275` → after: `L32033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L32033) · [Before (L31275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L31275)

```diff
-               kD && (FD.longest_script_source_url = (0, yD.p)(kD));
+               pI && (iI.longest_script_source_url = (0, FI.t)(pI));
```

#### 2132. `bundles/bloxd.io/main.js` (Changed code · before: `L31277` → after: `L32035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L32035) · [Before (L31277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L31277)

```diff
-               xD && (FD.longest_script_source_function_name = (0, yD.h)(xD));
+               EI && (iI.longest_script_source_function_name = (0, FI.i)(EI));
```

#### 2133. `bundles/bloxd.io/main.js` (Changed code · before: `L31279` → after: `L32037-L32038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32037-L32038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L32037-L32038) · [Before (L31279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L31279)

```diff
-               "number" === typeof dD && Object.assign(FD, (0, eD.h)(dD, FD), iD(dD, FD));
+               "number" === typeof gI && Object.assign(iI, (0, CI.f)(gI, iI), YI(gI, iI));
+               "web-vitals" === JI.type && Object.assign(iI, yI(JI.values, iI));
```

#### 2134. `bundles/bloxd.io/main.js` (Changed code · before: `L31316-L31317` → after: `L32075-L32076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32075-L32076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L32075-L32076) · [Before (L31316-L31317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L31316-L31317)

```diff
-             return QD ??= FD.e(42).then((() => FD(9591))).then((DD => DD.initializeFaro({
-               url: (0, uD.isThroughDiscordProxy)() ? `https://${UD.e.discordDomain}/jotunn/r` : mD,
+             return wJ ??= iI.e(42).then((() => iI(9965))).then((II => II.initializeFaro({
+               url: (0, wI.isThroughDiscordProxy)() ? `https://${mI.b.discordDomain}/jotunn/r` : RI,
```

#### 2135. `bundles/bloxd.io/main.js` (Changed code · before: `L31320-L31322` → after: `L32079-L32081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32079-L32081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L32079-L32081) · [Before (L31320-L31322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L31320-L31322)

```diff
-                 version: String(sD.e),
-                 release: String(sD.e),
-                 environment: (0, kD.d)() ? "preprod" : "prod"
+                 version: String(rI.c),
+                 release: String(rI.c),
+                 environment: (0, pI.g)() ? "preprod" : "prod"
```

#### 2136. `bundles/bloxd.io/main.js` (Changed code · before: `L31366` → after: `L32125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L32125) · [Before (L31366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L31366)

```diff
-                   UD = null !== (JD = (0, zD.peekVisitSessionId)()) && void 0 !== JD ? JD : null === sD || void 0 === sD ? void 0 : sD.id;
+                   mI = null !== (JI = (0, uI.peekVisitSessionId)()) && void 0 !== JI ? JI : null === rI || void 0 === rI ? void 0 : rI.id;
```

#### 2137. `bundles/bloxd.io/main.js` (Changed code · before: `L31391` → after: `L32150-L32160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32150-L32160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L32150-L32160) · [Before (L31391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L31391)

```diff
-             HD && ((0, eD.j)(), VD(), tJ((() => {}), "Failed to start web vitals logging"))
+             JJ && ((0, CI.h)(), dI(), function() {
+               const II = {
+                 capture: !0,
+                 passive: !0
+               };
+               window.addEventListener("pointerdown", ZI, II), window.addEventListener("pointerup", (II => {
+                 KI(II, "pointerup")
+               }), II), window.addEventListener("click", (II => {
+                 KI(II, "click")
+               }), II), XI = !0
+             }(), nJ((() => {}), "Failed to start web vitals logging"))
```

#### 2138. `bundles/bloxd.io/main.js` (Changed code · before: `L31430` → after: `L32199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L32199) · [Before (L31430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L31430)

```diff
-                   ...(0, dD.b)(),
+                   ...(0, gI.e)(),
```

#### 2139. `bundles/bloxd.io/main.js` (Changed code · before: `L31434` → after: `L32203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L32203) · [Before (L31434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L31434)

```diff
-                   return DD instanceof Error ? DD : new Error("string" === typeof DD ? DD : String(DD))
+                   return II instanceof Error ? II : new Error("string" === typeof II ? II : String(II))
```

#### 2140. `bundles/bloxd.io/main.js` (Changed code · before: `L31436-L31438` → after: `L32205-L32207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32205-L32207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L32205-L32207) · [Before (L31436-L31438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L31436-L31438)

```diff
-                 sD = `${kD.name}: ${kD.message}`;
-               if ((0, pD.k)(sD)) return;
-               const UD = `${sD}|${JSON.stringify(FD)}`,
+                 rI = `${pI.name}: ${pI.message}`;
+               if ((0, MI.h)(rI)) return;
+               const mI = `${rI}|${JSON.stringify(iI)}`,
```

#### 2141. `bundles/bloxd.io/main.js` (Changed code · before: `L31455` → after: `L32224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L32224) · [Before (L31455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L31455)

```diff
-         }, , , , , , , , , (DD, JD, FD) => {
+         }, , , , , , (II, JI, iI) => {
```

#### 2142. `bundles/bloxd.io/main.js` (Changed code · before: `L31457` → after: `L32226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L32226) · [Before (L31457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L31457)

```diff
-             e: () => LD,
+             d: () => qI,
```

#### 2143. `bundles/bloxd.io/main.js` (Changed code · before: `L31465` → after: `L32233-L32234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32233-L32234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L32233-L32234) · [Before (L31465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L31465)

```diff
-             v: () => eD
+             v: () => PI,
+             z: () => eI
```

#### 2144. `bundles/bloxd.io/main.js` (Changed code · before: `L31467-L31470` → after: `L32236-L32239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32236-L32239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L32236-L32239) · [Before (L31467-L31470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L31467-L31470)

```diff
-           var kD, sD = FD(1603),
-             UD = FD(1618),
-             xD = FD(861),
-             dD = FD(1600);
+           var pI, rI = iI(1712),
+             mI = iI(1719),
+             EI = iI(946),
+             gI = iI(1706);
```

#### 2145. `bundles/bloxd.io/main.js` (Changed code · before: `L31486-L31487` → after: `L32255-L32256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32255-L32256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L32255-L32256) · [Before (L31486-L31487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L31486-L31487)

```diff
-             } = FD, uD = (0, sD.e)(kD);
-             return null === uD || JD >= uD.expMs || null !== xD && "string" !== typeof xD || null !== dD && !UD.e.includes(dD) ? null : {
+             } = iI, wI = (0, rI.d)(pI);
+             return null === wI || JI >= wI.expMs || null !== EI && "string" !== typeof EI || null !== gI && !mI.c.includes(gI) ? null : {
```

#### 2146. `bundles/bloxd.io/main.js` (Changed code · before: `L31493-L31494` → after: `L32262-L32263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32262-L32263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L32262-L32263) · [Before (L31493-L31494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L31493-L31494)

```diff
-           const zD = pD((0, dD.j)((0, dD.g)(), uD), Date.now()),
-             jD = null !== (kD = null === zD || void 0 === zD ? void 0 : zD.claim) && void 0 !== kD ? kD : null,
+           const uI = MI((0, gI.q)((0, gI.o)(), wI), Date.now()),
+             xI = null !== (pI = null === uI || void 0 === uI ? void 0 : uI.claim) && void 0 !== pI ? pI : null,
```

#### 2147. `bundles/bloxd.io/main.js` (Changed code · before: `L31498` → after: `L32267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L32267) · [Before (L31498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L31498)

```diff
-             const JD = (0, dD.g)();
+             const JI = (0, gI.o)();
```

#### 2148. `bundles/bloxd.io/main.js` (Changed code · before: `L31507` → after: `L32276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L32276) · [Before (L31507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L31507)

```diff
-             return pD((0, dD.j)((0, dD.g)(), uD), Date.now())
+             return MI((0, gI.q)((0, gI.o)(), wI), Date.now())
```

#### 2149. `bundles/bloxd.io/main.js` (Changed code · before: `L31521` → after: `L32290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L32290) · [Before (L31521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L31521)

```diff
-             return null !== (DD = null === JD || void 0 === JD ? void 0 : JD.arm.renderer) && void 0 !== DD ? DD : null
+             return null !== (II = null === JI || void 0 === JI ? void 0 : JI.arm.renderer) && void 0 !== II ? II : null
```

#### 2150. `bundles/bloxd.io/main.js` (Changed code · before: `L31527` → after: `L32296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L32296) · [Before (L31527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L31527)

```diff
-             return null !== (JD = null === FD || void 0 === FD ? void 0 : FD.arm.clientOptions[DD]) && void 0 !== JD ? JD : null
+             return null !== (JI = null === iI || void 0 === iI ? void 0 : iI.arm.clientOptions[II]) && void 0 !== JI ? JI : null
```

#### 2151. `bundles/bloxd.io/main.js` (Changed code · before: `L31537` → after: `L32306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L32306) · [Before (L31537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L31537)

```diff
-               abTestName: xD.Tb.diagRule,
+               abTestName: EI.bc.diagRule,
```

#### 2152. `bundles/bloxd.io/main.js` (Changed code · before: `L31540` → after: `L32309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L32309) · [Before (L31540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L31540)

```diff
-               abTestName: xD.Tb.diagArm,
+               abTestName: EI.bc.diagArm,
```

#### 2153. `bundles/bloxd.io/main.js` (Changed code · before: `L31543` → after: `L32312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L32312) · [Before (L31543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L31543)

```diff
-               abTestName: xD.Tb.diagClaim,
+               abTestName: EI.bc.diagClaim,
```

#### 2154. `bundles/bloxd.io/main.js` (Changed code · before: `L31547` → after: `L32316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L32316) · [Before (L31547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L31547)

```diff
-         }, , , , , , (DD, JD, FD) => {
+         }, , , , (II, JI, iI) => {
```

#### 2155. `bundles/bloxd.io/main.js` (Changed code · before: `L31549-L31553` → after: `L32318-L32319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32318-L32319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L32318-L32319) · [Before (L31549-L31553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L31549-L31553)

```diff
-             b: () => uD,
-             f: () => UD,
-             g: () => dD,
-             i: () => sD,
-             j: () => xD,
+             d: () => wI,
+             h: () => kI,
```

#### 2156. `bundles/bloxd.io/main.js` (Changed code · before: `L31555-L31556` → after: `L32321-L32326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32321-L32326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L32321-L32326) · [Before (L31555-L31556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L31555-L31556)

```diff
-             m: () => zD,
-             n: () => pD
+             o: () => gI,
+             p: () => rI,
+             q: () => EI,
+             u: () => xI,
+             v: () => uI,
+             y: () => MI
```

#### 2157. `bundles/bloxd.io/main.js` (Changed code · before: `L31558` → after: `L32328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L32328) · [Before (L31558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L31558)

```diff
-           var kD = FD(730);
+           var pI = iI(789);
```

#### 2158. `bundles/bloxd.io/main.js` (Changed code · before: `L31563-L31564` → after: `L32333-L32334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32333-L32334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L32333-L32334) · [Before (L31563-L31564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L31563-L31564)

```diff
-             const [UD, uD] = null !== (JD = null === (FD = xD(sD, DD)) || void 0 === FD ? void 0 : FD.split(":")) && void 0 !== JD ? JD : [];
-             return UD === String(kD.e) && void 0 !== uD ? uD : null
+             const [mI, wI] = null !== (JI = null === (iI = EI(rI, II)) || void 0 === iI ? void 0 : iI.split(":")) && void 0 !== JI ? JI : [];
+             return mI === String(pI.c) && void 0 !== wI ? wI : null
```

#### 2159. `bundles/bloxd.io/main.js` (Changed code · before: `L31570` → after: `L32340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L32340) · [Before (L31570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L31570)

```diff
-               null === FD || void 0 === FD || FD.setItem(DD, `${String(kD.e)}:${JD}`)
+               null === iI || void 0 === iI || iI.setItem(II, `${String(pI.c)}:${JI}`)
```

#### 2160. `bundles/bloxd.io/main.js` (Changed code · before: `L31577` → after: `L32347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L32347) · [Before (L31577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L31577)

```diff
-               return null !== (FD = null === DD || void 0 === DD ? void 0 : DD.getItem(JD)) && void 0 !== FD ? FD : null
+               return null !== (iI = null === II || void 0 === II ? void 0 : II.getItem(JI)) && void 0 !== iI ? iI : null
```

#### 2161. `bundles/bloxd.io/main.js` (Changed code · before: `L31602` → after: `L32372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L32372) · [Before (L31602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L31602)

```diff
-             const UD = Number(null !== (sD = xD(DD, JD)) && void 0 !== sD ? sD : NaN);
+             const mI = Number(null !== (rI = EI(II, JI)) && void 0 !== rI ? rI : NaN);
```

#### 2162. `bundles/bloxd.io/main.js` (Changed code · before: `L31615` → after: `L32385-L32389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32385-L32389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L32385-L32389) · [Before (L31615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L31615)

```diff
-         }, , , (DD, JD, FD) => {
+ 
+           function kI(II, JI, iI) {
+             return !uI(MI(), II, JI, iI) && xI(II, JI, iI)
+           }
+         }, , , , , , (II, JI, iI) => {
```

#### 2163. `bundles/bloxd.io/main.js` (Changed code · before: `L31617` → after: `L32391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L32391) · [Before (L31617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L31617)

```diff
-             e: () => jD
+             d: () => xI
```

#### 2164. `bundles/bloxd.io/main.js` (Changed code · before: `L31619-L31620` → after: `L32393-L32394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32393-L32394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L32393-L32394) · [Before (L31619-L31620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L31619-L31620)

```diff
-           var kD = FD(850),
-             sD = FD(1055);
+           var pI = iI(933),
+             rI = iI(1108);
```

#### 2165. `bundles/bloxd.io/main.js` (Changed code · before: `L31622-L31623` → after: `L32396-L32397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32396-L32397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L32396-L32397) · [Before (L31622-L31623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L31622-L31623)

```diff
-           (0, sD.i)(kD.o);
-           var xD = FD(1609);
+           (0, rI.l)(pI.i);
+           var EI = iI(1714);
```

#### 2166. `bundles/bloxd.io/main.js` (Changed code · before: `L31628` → after: `L32402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L32402) · [Before (L31628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L31628)

```diff
-             const JD = Object.keys(xD.h);
+             const JI = Object.keys(EI.d);
```

#### 2167. `bundles/bloxd.io/main.js` (Changed code · before: `L31632` → after: `L32406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L32406) · [Before (L31632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L31632)

```diff
-               const JD = DD.oneOf(kD, xD.h[kD].values);
+               const JI = II.oneOf(pI, EI.d[pI].values);
```

#### 2168. `bundles/bloxd.io/main.js` (Changed code · before: `L31641` → after: `L32415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L32415) · [Before (L31641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L31641)

```diff
-               armId: null !== JD && void 0 !== JD ? JD : DD.string("armId", uD),
+               armId: null !== JI && void 0 !== JI ? JI : II.string("armId", wI),
```

#### 2169. `bundles/bloxd.io/main.js` (Changed code · before: `L31643` → after: `L32417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L32417) · [Before (L31643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L31643)

```diff
-               topics: null !== (kD = DD.list("topics", xD.k, xD.k.length, 0)) && void 0 !== kD ? kD : [],
+               topics: null !== (pI = II.list("topics", EI.j, EI.j.length, 0)) && void 0 !== pI ? pI : [],
```

#### 2170. `bundles/bloxd.io/main.js` (Changed code · before: `L31645` → after: `L32419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L32419) · [Before (L31645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L31645)

```diff
-               renderer: DD.oneOf("renderer", xD.o),
+               renderer: II.oneOf("renderer", EI.m),
```

#### 2171. `bundles/bloxd.io/main.js` (Changed code · before: `L31652` → after: `L32426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L32426) · [Before (L31652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L31652)

```diff
-             if (!(0, sD.d)(DD)) return null;
+             if (!(0, rI.e)(II)) return null;
```

#### 2172. `bundles/bloxd.io/main.js` (Changed code · before: `L31654` → after: `L32428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L32428) · [Before (L31654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L31654)

```diff
-               kD = new sD.b(DD, "", FD);
+               pI = new rI.d(II, "", iI);
```

#### 2173. `bundles/bloxd.io/main.js` (Changed code · before: `L31657` → after: `L32431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L32431) · [Before (L31657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L31657)

```diff
-               claimId: kD.string("claimId", xD.d),
+               claimId: pI.string("claimId", EI.c),
```

#### 2174. `bundles/bloxd.io/main.js` (Changed code · before: `L31660` → after: `L32434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L32434) · [Before (L31660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L31660)

```diff
-               perClientLines: kD.whole("perClientLines", 1, xD.i),
+               perClientLines: pI.whole("perClientLines", 1, EI.g),
```

#### 2175. `bundles/bloxd.io/main.js` (Changed code · before: `L31666` → after: `L32440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L32440) · [Before (L31666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L31666)

```diff
-         }, , , , , , (DD, JD, FD) => {
+         }, , (II, JI, iI) => {
```

#### 2176. `bundles/bloxd.io/main.js` (Changed code · before: `L31669-L31672` → after: `L32444-L32446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32444-L32446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L32444-L32446) · [Before (L31669-L31672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L31669-L31672)

```diff
-             h: () => UD,
-             i: () => xD,
-             k: () => kD,
-             o: () => sD
+             g: () => EI,
+             j: () => pI,
+             m: () => rI
```

#### 2177. `bundles/bloxd.io/main.js` (Changed code · before: `L31674` → after: `L32448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L32448) · [Before (L31674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L31674)

```diff
-           const kD = ["renderlite", "renderprobe", "frame", "webgpuloss", "scroll", "look", "memory", "leavecover", "boards", "menu", "spawn", "remesh"],
+           const pI = ["renderlite", "renderprobe", "frame", "webgpuloss", "scroll", "look", "memory", "leavecover", "boards", "menu", "spawn", "remesh", "yesno"],
```

#### 2178. `bundles/bloxd.io/main.js` (Changed code · before: `L31732` → after: `L32506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L32506) · [Before (L31732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L31732)

```diff
-         }, , , , , , , , , (DD, JD, FD) => {
+         }, , , , , (II, JI, iI) => {
```

#### 2179. `bundles/bloxd.io/main.js` (Changed code · before: `L31734-L31735` → after: `L32508-L32509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32508-L32509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L32508-L32509) · [Before (L31734-L31735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L31734-L31735)

```diff
-             e: () => sD,
-             i: () => kD
+             c: () => rI,
+             g: () => pI
```

#### 2180. `bundles/bloxd.io/main.js` (Changed code · before: `L31739` → after: `L32513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L32513) · [Before (L31739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L31739)

```diff
-         }, , , , , , , (DD, JD, FD) => {
+         }, , , (II, JI, iI) => {
```

#### 2181. `bundles/bloxd.io/main.js` (Changed code · before: `L31741` → after: `L32515-L32516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32515-L32516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L32515-L32516) · [Before (L31741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L31741)

```diff
-             e: () => kD,
+             b: () => pI,
+             d: () => rI,
```

#### 2182. `bundles/bloxd.io/main.js` (Changed code · before: `L31744-L31746` → after: `L32520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L32520) · [Before (L31744-L31746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L31744-L31746)

```diff
-             k: () => zD,
-             n: () => uD,
-             o: () => xD
+             j: () => EI
```

#### 2183. `bundles/bloxd.io/main.js` (Changed code · before: `L31768` → after: `L32542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L32542) · [Before (L31768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L31768)

```diff
-         }, , , (DD, JD, FD) => {
+         }, , , , , , , (II, JI, iI) => {
```

#### 2184. `bundles/bloxd.io/main.js` (Changed code · before: `L31770-L31771` → after: `L32544-L32549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32544-L32549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L32544-L32549) · [Before (L31770-L31771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L31770-L31771)

```diff
-             b: () => dD,
-             e: () => nD,
+             d: () => pI
+           });
+           const pI = "data-analytics-id"
+         }, , , , , , , , (II, JI, iI) => {
+           iI.d(JI, {
+             d: () => gI,
```

#### 2185. `bundles/bloxd.io/main.js` (Changed code · before: `L31774-L31778` → after: `L32552-L32557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32552-L32557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L32552-L32557) · [Before (L31774-L31778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L31774-L31778)

```diff
-             k: () => qD,
-             m: () => ID,
-             o: () => fD,
-             p: () => SD,
-             q: () => uD
+             j: () => nI,
+             n: () => yI,
+             r: () => cI,
+             s: () => ZI,
+             u: () => hI,
+             w: () => wI
```

#### 2186. `bundles/bloxd.io/main.js` (Changed code · before: `L31780-L31783` → after: `L32559-L32562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32559-L32562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L32559-L32562) · [Before (L31780-L31783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L31780-L31783)

```diff
-           var kD = FD(856),
-             sD = FD(1633),
-             UD = FD(916),
-             xD = FD(791);
+           var pI = iI(939),
+             rI = iI(1746),
+             mI = iI(853),
+             EI = iI(870);
```

#### 2187. `bundles/bloxd.io/main.js` (Changed code · before: `L31785-L31786` → after: `L32564-L32565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32564-L32565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L32564-L32565) · [Before (L31785-L31786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L31785-L31786)

```diff
-           const uD = UD.e.strip_defer_app_v1,
-             pD = (zD = (0, sD.j)("stripDefer"), jD = uD, tD = null !== xD.siteUsed && (0, kD.B)(xD.siteUsed), "on" === zD || "off" !== zD && tD && "after_strip" === jD);
+           const wI = mI.c.strip_defer_app_v1,
+             MI = (uI = (0, rI.n)("stripDefer"), xI = wI, kI = null !== EI.siteUsed && (0, pI.x)(EI.siteUsed), "on" === uI || "off" !== uI && kI && "after_strip" === xI);
```

#### 2188. `bundles/bloxd.io/main.js` (Changed code · before: `L31844` → after: `L32623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L32623) · [Before (L31844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L31844)

```diff
-         }, , , , , (DD, JD, FD) => {
+         }, , , , , , , , , (II, JI, iI) => {
```

#### 2189. `bundles/bloxd.io/main.js` (Changed code · before: `L31846` → after: `L32625-L32628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32625-L32628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L32625-L32628) · [Before (L31846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L31846)

```diff
-             B: () => GD,
+             A: () => cI,
+             E: () => nI,
+             H: () => VI,
+             J: () => XI,
```

#### 2190. `bundles/bloxd.io/main.js` (Changed code · before: `L31848-L31851` → after: `L32630-L32632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32630-L32632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L32630-L32632) · [Before (L31848-L31851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L31848-L31851)

```diff
-             d: () => ZD,
-             e: () => VD,
-             h: () => nD,
-             j: () => fD,
+             f: () => FI,
+             g: () => NI,
+             k: () => KI,
```

#### 2191. `bundles/bloxd.io/main.js` (Changed code · before: `L31855-L31856` → after: `L32635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L32635) · [Before (L31855-L31856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L31855-L31856)

```diff
-             t: () => LD,
-             v: () => ID,
+             u: () => HI,
```

#### 2192. `bundles/bloxd.io/main.js` (Changed code · before: `L31860` → after: `L32639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L32639) · [Before (L31860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L31860)

```diff
-           var kD = FD(730);
+           var pI = iI(789);
```

#### 2193. `bundles/bloxd.io/main.js` (Changed code · before: `L31896` → after: `L32675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L32675) · [Before (L31896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L31896)

```diff
-             }(DD, pD)), uD = null !== DD && void 0 !== DD ? DD : function() {
+             }(II, MI)), wI = null !== II && void 0 !== II ? II : function() {
```

#### 2194. `bundles/bloxd.io/main.js` (Changed code · before: `L31906` → after: `L32685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L32685) · [Before (L31906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L31906)

```diff
-                 return new URLSearchParams(null !== (DD = window.sessionStorage.getItem(UD)) && void 0 !== DD ? DD : "")
+                 return new URLSearchParams(null !== (II = window.sessionStorage.getItem(mI)) && void 0 !== II ? II : "")
```

#### 2195. `bundles/bloxd.io/main.js` (Changed code · before: `L31913` → after: `L32692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L32692) · [Before (L31913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L31913)

```diff
-             }, FD.e(39).then((() => FD(9600))).then((DD => {
+             }, iI.e(39).then((() => iI(9979))).then((II => {
```

#### 2196. `bundles/bloxd.io/main.js` (Changed code · before: `L31920` → after: `L32699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L32699) · [Before (L31920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L31920)

```diff
-             })), console.log(`[debug] topics on: ${[...JD].join(", ")} (version ${kD.e}). Run bloxdDebug.save() to download the log; open the page with ?debug=off to stop.`)) : null !== zD && (uD = zD), uD
+             })), console.log(`[debug] topics on: ${[...JI].join(", ")} (version ${pI.c}). Run bloxdDebug.save() to download the log; open the page with ?debug=off to stop.`)) : null !== uI && (wI = uI), wI
```

#### 2197. `bundles/bloxd.io/main.js` (Changed code · before: `L31924` → after: `L32703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L32703) · [Before (L31924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L31924)

```diff
-             null === uD ? zD = DD : console.warn("A diag claim's debug topics came after the page read its topics, so they stay off")
+             null === wI ? uI = II : console.warn("A diag claim's debug topics came after the page read its topics, so they stay off")
```

#### 2198. `bundles/bloxd.io/main.js` (Changed code · before: `L31941` → after: `L32720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L32720) · [Before (L31941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L31941)

```diff
-             return rD(), null !== (JD = null === (FD = pD) || void 0 === FD ? void 0 : FD.get(DD)) && void 0 !== JD ? JD : null
+             return LI(), null !== (JI = null === (iI = MI) || void 0 === iI ? void 0 : iI.get(II)) && void 0 !== JI ? JI : null
```

#### 2199. `bundles/bloxd.io/main.js` (Changed code · before: `L31946` → after: `L32725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L32725) · [Before (L31946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L31946)

```diff
-             const kD = `[debug:${DD}] ${JD}`;
+             const pI = `[debug:${II}] ${JI}`;
```

#### 2200. `bundles/bloxd.io/main.js` (Changed code · before: `L31948` → after: `L32727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L32727) · [Before (L31948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L31948)

```diff
-             const sD = `${(new Date).toISOString()} ${kD}`;
+             const rI = `${(new Date).toISOString()} ${pI}`;
```

#### 2201. `bundles/bloxd.io/main.js` (Changed code · before: `L31977` → after: `L32756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L32756) · [Before (L31977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L31977)

```diff
-             return tD.length < dD ? tD : [...tD.slice(eD), ...tD.slice(0, eD)]
+             return kI.length < gI ? kI : [...kI.slice(eI), ...kI.slice(0, eI)]
```

#### 2202. `bundles/bloxd.io/main.js` (Changed code · before: `L31982` → after: `L32761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L32761) · [Before (L31982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L31982)

```diff
-             const FD = [`Bloxd debug log: ${[...rD()].join(",")}`, `version ${kD.e}`, `page ${window.location.href}`, `ua ${navigator.userAgent}`, ...null !== (DD = null === (JD = hD) || void 0 === JD ? void 0 : JD()) && void 0 !== DD ? DD : ["device lines not loaded"]],
+             const iI = [`Bloxd debug log: ${[...LI()].join(",")}`, `version ${pI.c}`, `page ${window.location.href}`, `ua ${navigator.userAgent}`, ...null !== (II = null === (JI = DI) || void 0 === JI ? void 0 : JI()) && void 0 !== II ? II : ["device lines not loaded"]],
```

#### 2203. `bundles/bloxd.io/main.js` (Changed code · before: `L31985` → after: `L32764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L32764) · [Before (L31985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L31985)

```diff
-                 return `\n== ${JD} ==\n${FD}`
+                 return `\n== ${JI} ==\n${iI}`
```

#### 2204. `bundles/bloxd.io/main.js` (Changed code · before: `L32002` → after: `L32781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L32781) · [Before (L32002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L32002)

```diff
-         }, , , , , (DD, JD, FD) => {
+         }, , , , , , , (II, JI, iI) => {
```

#### 2205. `bundles/bloxd.io/main.js` (Changed code · before: `L32005` → after: `L32784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L32784) · [Before (L32005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L32005)

```diff
-             return null !== (DD = null === (JD = performance.getEntriesByType("navigation")[0]) || void 0 === JD ? void 0 : JD.activationStart) && void 0 !== DD ? DD : 0
+             return null !== (II = null === (JI = performance.getEntriesByType("navigation")[0]) || void 0 === JI ? void 0 : JI.activationStart) && void 0 !== II ? II : 0
```

#### 2206. `bundles/bloxd.io/main.js` (Changed code · before: `L32008` → after: `L32787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L32787) · [Before (L32008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L32008)

```diff
-             e: () => kD
+             d: () => pI
```

#### 2207. `bundles/bloxd.io/main.js` (Changed code · before: `L32010` → after: `L32789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L32789) · [Before (L32010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L32010)

```diff
-         }, , , , (DD, JD, FD) => {
+         }, , (II, JI, iI) => {
```

#### 2208. `bundles/bloxd.io/main.js` (Changed code · before: `L32012-L32015` → after: `L32791-L32794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32791-L32794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L32791-L32794) · [Before (L32012-L32015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L32012-L32015)

```diff
-             d: () => uD,
-             h: () => GD,
-             i: () => LD,
-             j: () => rD
+             b: () => wI,
+             f: () => XI,
+             g: () => qI,
+             h: () => LI
```

#### 2209. `bundles/bloxd.io/main.js` (Changed code · before: `L32017-L32019` → after: `L32796-L32798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32796-L32798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L32796-L32798) · [Before (L32017-L32019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L32017-L32019)

```diff
-           var kD = FD(1625),
-             sD = FD(1638);
-           const UD = [...kD.e, "googletagservices.com", "adservice.google", "imasdk.googleapis.com", "nitropay", "amazon-adsystem.com", "adnxs.com", "pubmatic.com", "rubiconproject.com", "criteo", "casalemedia.com", "openx.net", "adsrvr.org", "page-kit.io", "3lift.com", "sharethr … [truncated]
+           var pI = iI(1722),
+             rI = iI(1753);
+           const mI = [...pI.b, "googletagservices.com", "adservice.google", "imasdk.googleapis.com", "nitropay", "amazon-adsystem.com", "adnxs.com", "pubmatic.com", "rubiconproject.com", "criteo", "casalemedia.com", "openx.net", "adsrvr.org", "page-kit.io", "assets.bloxd.io", "3l … [truncated]
```

#### 2210. `bundles/bloxd.io/main.js` (Changed code · before: `L32022` → after: `L32801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L32801) · [Before (L32022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L32022)

```diff
-             uD = /(^|\.)(bloxd\.io|bloxdhop\.io)$/,
+             wI = /^(?!(.+\.)?assets\.bloxd\.io$)(.+\.)?(bloxd\.io|bloxdhop\.io)$/,
```

#### 2211. `bundles/bloxd.io/main.js` (Changed code · before: `L32034-L32036` → after: `L32813-L32815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32813-L32815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L32813-L32815) · [Before (L32034-L32036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L32034-L32036)

```diff
-             const pD = `.${sD}`,
-               zD = DD => pD.includes(`.${DD}`);
-             return UD.some(zD) || kD.g.some((DD => FD.pathname.includes(DD))) ? "ad" : xD.some(zD) ? "portal" : dD.some(zD) ? "analytics" : "other"
+             const MI = `.${rI}`,
+               uI = II => MI.includes(`.${II}`);
+             return mI.some(uI) || pI.d.some((II => iI.pathname.includes(II))) ? "ad" : EI.some(uI) ? "portal" : gI.some(uI) ? "analytics" : "other"
```

#### 2212. `bundles/bloxd.io/main.js` (Changed code · before: `L32040` → after: `L32819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L32819) · [Before (L32040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L32040)

```diff
-             return "finished" === DD ? DD : JD.responseEnd <= FD ? "finished" : "started"
+             return "finished" === II ? II : JI.responseEnd <= iI ? "finished" : "started"
```

#### 2213. `bundles/bloxd.io/main.js` (Changed code · before: `L32047-L32048` → after: `L32826-L32827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32826-L32827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L32826-L32827) · [Before (L32047-L32048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L32047-L32048)

```diff
-             const sD = null !== (FD = DD.split(">").pop()) && void 0 !== FD ? FD : "",
-               UD = sD.startsWith("#") ? "" : null !== (kD = sD.split(".")[0]) && void 0 !== kD ? kD : "";
+             const rI = null !== (iI = II.split(">").pop()) && void 0 !== iI ? iI : "",
+               mI = rI.startsWith("#") ? "" : null !== (pI = rI.split(".")[0]) && void 0 !== pI ? pI : "";
```

#### 2214. `bundles/bloxd.io/main.js` (Changed code · before: `L32100` → after: `L32879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L32879) · [Before (L32100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L32100)

```diff
-               }(FD, DD + (0, sD.e)(), location.hostname, kD, {
+               }(iI, II + (0, rI.d)(), location.hostname, pI, {
```

#### 2215. `bundles/bloxd.io/main.js` (Changed code · before: `L32113` → after: `L32892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L32892) · [Before (L32113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L32113)

```diff
-         }, , , , , (DD, JD, FD) => {
+         }, , , , , , (II, JI, iI) => {
```

#### 2216. `bundles/bloxd.io/main.js` (Changed code · before: `L32116-L32117` → after: `L32896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L32896) · [Before (L32116-L32117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L32116-L32117)

```diff
-             f: () => zD,
-             h: () => pD,
+             i: () => MI,
```

#### 2217. `bundles/bloxd.io/main.js` (Changed code · before: `L32119-L32121` → after: `L32898-L32900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32898-L32900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L32898-L32900) · [Before (L32119-L32121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L32119-L32121)

```diff
-             m: () => xD,
-             o: () => UD,
-             p: () => dD
+             p: () => EI,
+             r: () => mI,
+             t: () => gI
```

#### 2218. `bundles/bloxd.io/main.js` (Changed code · before: `L32148` → after: `L32927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L32927) · [Before (L32148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L32148)

```diff
-             return "data:" === JD.protocol ? "data:" : "blob:" === JD.protocol ? `blob:${JD.origin}` : `${JD.protocol}//${JD.host}${JD.pathname}`.slice(0, FD)
+             return "data:" === JI.protocol ? "data:" : "blob:" === JI.protocol ? `blob:${JI.origin}` : `${JI.protocol}//${JI.host}${JI.pathname}`.slice(0, iI)
```

#### 2219. `bundles/bloxd.io/main.js` (Changed code · before: `L32153` → after: `L32932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L32932) · [Before (L32153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L32153)

```diff
-             return "classic-script" === JD || "module-script" === JD ? dD(DD, FD) : DD.replace(/(\[src=)(.*)(\][^\]]*)$/, ((DD, JD, FD, kD) => `${JD}${function(DD){let JD;try{JD=new URL(DD)}catch{return""}return""===JD.host?"":`
+             return "classic-script" === JI || "module-script" === JI ? gI(II, iI) : II.replace(/(\[src=)(.*)(\][^\]]*)$/, ((II, JI, iI, pI) => `${JI}${function(II){let JI;try{JI=new URL(II)}catch{return""}return""===JI.host?"":`
```

#### 2220. `bundles/bloxd.io/main.js` (Changed code · before: `L32156` → after: `L32935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L32935) · [Before (L32156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L32156)

```diff
-                   } //${JD.host}`}(FD)}${kD}`)).slice(0,FD)}function pD(DD){return DD.slice(0,sD)}class zD{constructor(DD,JD){this.client=DD,this.send=JD,this.worst=null,this.longFrameCount=0,this.sent=!0,this.windowWorst=null,this.windowLongFrameCount=0}onEntry(DD){this.windowLo … [truncated]
+                   } //${JI.host}`}(iI)}${pI}`)).slice(0,iI)}function MI(II){return II.slice(0,rI)}class uI{constructor(II,JI){this.client=II,this.send=JI,this.worst=null,this.longFrameCount=0,this.sent=!0,this.windowWorst=null,this.windowLongFrameCount=0}onEntry(II){this.windowLo … [truncated]
```
