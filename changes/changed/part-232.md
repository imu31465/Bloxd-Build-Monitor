# Changed — Bundle Modifications Report (Part 232 / 235)

- **Updated at**: `2026-12-05T02:36 JST`
- **Part**: `232 / 235` (**450** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 231](part-231.md) · [Part 233 →](part-233.md)

## `bloxd.io` · `bundles/bloxd.io/main.js` (tjvbl.ddc90569 → 03psyh.04fd175c · continued)

- **File**: `bundles/bloxd.io/main.js` (3005 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6)

#### 1406. `bundles/bloxd.io/main.js` (Changed code · before: `L16465-L16467` → after: `L16481-L16483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16481-L16483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L16481-L16483) · [Before (L16465-L16467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L16465-L16467)

```diff
-             FF._zod.parse = (sF, AF) => {
-               const uF = sF.value;
-               if (!SF(uF)) return sF.issues.push({
+             ss._zod.parse = (as, Ys) => {
+               const bs = as.value;
+               if (!ts(bs)) return as.issues.push({
```

#### 1407. `bundles/bloxd.io/main.js` (Changed code · before: `L16472` → after: `L16488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L16488) · [Before (L16472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L16472)

```diff
-               }), sF;
+               }), as;
```

#### 1408. `bundles/bloxd.io/main.js` (Changed code · before: `L16474` → after: `L16490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L16490) · [Before (L16474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L16474)

```diff
-               return iF ? iF._zod.run(sF, AF) : cF.unionFallback ? IF(sF, AF) : (sF.issues.push({
+               return gs ? gs._zod.run(as, Ys) : Ms.unionFallback ? qs(as, Ys) : (as.issues.push({
```

#### 1409. `bundles/bloxd.io/main.js` (Changed code · before: `L16482` → after: `L16498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L16498) · [Before (L16482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L16482)

```diff
-               }), sF)
+               }), as)
```

#### 1410. `bundles/bloxd.io/main.js` (Changed code · before: `L16487-L16488` → after: `L16503-L16504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16503-L16504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L16503-L16504) · [Before (L16487-L16488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L16487-L16488)

```diff
-               const sF = IF.value;
-               if (!VF(sF)) return IF.issues.push({
+               const as = qs.value;
+               if (!Gs(as)) return qs.issues.push({
```

#### 1411. `bundles/bloxd.io/main.js` (Changed code · before: `L16491` → after: `L16507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L16507) · [Before (L16491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L16491)

```diff
-                 input: sF,
+                 input: as,
```

#### 1412. `bundles/bloxd.io/main.js` (Changed code · before: `L16503` → after: `L16519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L16519) · [Before (L16503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L16503)

```diff
-                       value: sF[FF],
+                       value: as[ss],
```

#### 1413. `bundles/bloxd.io/main.js` (Changed code · before: `L16510` → after: `L16526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L16526) · [Before (L16510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L16510)

```diff
-                 for (const FF in sF) iF.has(FF) || (bF = bF ?? [], bF.push(FF));
+                 for (const ss in as) gs.has(ss) || (vs = vs ?? [], vs.push(ss));
```

#### 1414. `bundles/bloxd.io/main.js` (Changed code · before: `L16513` → after: `L16529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L16529) · [Before (L16513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L16513)

```diff
-                   input: sF,
+                   input: as,
```

#### 1415. `bundles/bloxd.io/main.js` (Changed code · before: `L16519` → after: `L16535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L16535) · [Before (L16519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L16519)

```diff
-                 for (const uF of Reflect.ownKeys(sF)) {
+                 for (const bs of Reflect.ownKeys(as)) {
```

#### 1416. `bundles/bloxd.io/main.js` (Changed code · before: `L16535` → after: `L16551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L16551) · [Before (L16535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L16535)

```diff
-                     "loose" === cF.mode ? IF.value[uF] = sF[uF] : IF.issues.push({
+                     "loose" === Ms.mode ? qs.value[bs] = as[bs] : qs.issues.push({
```

#### 1417. `bundles/bloxd.io/main.js` (Changed code · before: `L16546` → after: `L16562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L16562) · [Before (L16546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L16546)

```diff
-                     value: sF[uF],
+                     value: as[bs],
```

#### 1418. `bundles/bloxd.io/main.js` (Changed code · before: `L16561` → after: `L16577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L16577) · [Before (L16561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L16561)

```diff
-               FF._zod.values = KF, FF._zod.pattern = new RegExp(`^(${IF.filter((FF=>tF.has(typeof FF))).map((FF=>"string"===typeof FF?RF(FF):FF.toString())).join("|")})$`), FF._zod.parse = (cF, sF) => {
+               ss._zod.values = Ps, ss._zod.pattern = new RegExp(`^(${qs.filter((ss=>Zs.has(typeof ss))).map((ss=>"string"===typeof ss?Us(ss):ss.toString())).join("|")})$`), ss._zod.parse = (Ms, as) => {
```

#### 1419. `bundles/bloxd.io/main.js` (Changed code · before: `L16574` → after: `L16590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L16590) · [Before (L16574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L16574)

```diff
-               FF._zod.values = IF, FF._zod.pattern = new RegExp(`^(${cF.values.map((FF=>"string"===typeof FF?RF(FF):FF?RF(FF.toString()):String(FF))).join("|")})$`), FF._zod.parse = (KF, sF) => {
+               ss._zod.values = qs, ss._zod.pattern = new RegExp(`^(${Ms.values.map((ss=>"string"===typeof ss?Us(ss):ss?Us(ss.toString()):String(ss))).join("|")})$`), ss._zod.parse = (Ps, as) => {
```

#### 1420. `bundles/bloxd.io/main.js` (Changed code · before: `L16589` → after: `L16605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L16605) · [Before (L16589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L16589)

```diff
-                   return (uF instanceof Promise ? uF : Promise.resolve(uF)).then((FF => (IF.value = FF, IF)))
+                   return (bs instanceof Promise ? bs : Promise.resolve(bs)).then((ss => (qs.value = ss, qs)))
```

#### 1421. `bundles/bloxd.io/main.js` (Changed code · before: `L16591` → after: `L16607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L16607) · [Before (L16591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L16591)

```diff
-                 if (uF instanceof Promise) throw new sF;
+                 if (bs instanceof Promise) throw new as;
```

#### 1422. `bundles/bloxd.io/main.js` (Changed code · before: `L16605` → after: `L16621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L16621) · [Before (L16605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L16605)

```diff
-                 return FF ? new RegExp(`^(${kF(FF.source)})?$`) : void 0
+                 return ss ? new RegExp(`^(${ds(ss.source)})?$`) : void 0
```

#### 1423. `bundles/bloxd.io/main.js` (Changed code · before: `L16611` → after: `L16627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L16627) · [Before (L16611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L16611)

```diff
-                 return void 0 === FF.value ? FF : cF.innerType._zod.run(FF, IF)
+                 return void 0 === ss.value ? ss : Ms.innerType._zod.run(ss, qs)
```

#### 1424. `bundles/bloxd.io/main.js` (Changed code · before: `L16617-L16618` → after: `L16633-L16634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16633-L16634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L16633-L16634) · [Before (L16617-L16618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L16617-L16618)

```diff
-                 return FF ? new RegExp(`^(${kF(FF.source)}|null)$`) : void 0
-               })), YF(FF._zod, "values", (() => cF.innerType._zod.values ? new Set([...cF.innerType._zod.values, null]) : void 0)), FF._zod.parse = (FF, IF) => null === FF.value ? FF : cF.innerType._zod.run(FF, IF)
+                 return ss ? new RegExp(`^(${ds(ss.source)}|null)$`) : void 0
+               })), Bs(ss._zod, "values", (() => Ms.innerType._zod.values ? new Set([...Ms.innerType._zod.values, null]) : void 0)), ss._zod.parse = (ss, qs) => null === ss.value ? ss : Ms.innerType._zod.run(ss, qs)
```

#### 1425. `bundles/bloxd.io/main.js` (Changed code · before: `L16671-L16673` → after: `L16687-L16689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16687-L16689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L16687-L16689) · [Before (L16671-L16673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L16671-L16673)

```diff
-                 sF = cF.fG(KF);
-               if (sF instanceof Promise) return sF.then((cF => Dc(cF, IF, KF, FF)));
-               Dc(sF, IF, KF, FF)
+                 as = Ms.jz(Ps);
+               if (as instanceof Promise) return as.then((Ms => pM(Ms, qs, Ps, ss)));
+               pM(as, qs, Ps, ss)
```

#### 1426. `bundles/bloxd.io/main.js` (Changed code · before: `L16688` → after: `L16704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L16704) · [Before (L16688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L16688)

```diff
-                 const [KF, sF, AF] = cF;
+                 const [Ps, as, Ys] = Ms;
```

#### 1427. `bundles/bloxd.io/main.js` (Changed code · before: `L16692` → after: `L16708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L16708) · [Before (L16692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L16692)

```diff
-                   input: sF,
+                   input: as,
```

#### 1428. `bundles/bloxd.io/main.js` (Changed code · before: `L16728` → after: `L16744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L16744) · [Before (L16728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L16728)

```diff
-                 return Object.keys(KF).length ? KF : void 0
+                 return Object.keys(Ps).length ? Ps : void 0
```

#### 1429. `bundles/bloxd.io/main.js` (Changed code · before: `L16769` → after: `L16785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L16785) · [Before (L16769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L16769)

```diff
-                 for (var IF = arguments.length, KF = new Array(IF), sF = 0; sF < IF; sF++) KF[sF] = arguments[sF];
+                 for (var qs = arguments.length, Ps = new Array(qs), as = 0; as < qs; as++) Ps[as] = arguments[as];
```

#### 1430. `bundles/bloxd.io/main.js` (Changed code · before: `L16954` → after: `L16970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L16970) · [Before (L16954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L16954)

```diff
-               values: Array.isArray(FF) ? FF : [FF],
+               values: Array.isArray(ss) ? ss : [ss],
```

#### 1431. `bundles/bloxd.io/main.js` (Changed code · before: `L17012` → after: `L17028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L17028) · [Before (L17012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L17012)

```diff
-               catchValue: "function" === typeof cF ? cF : () => cF
+               catchValue: "function" === typeof Ms ? Ms : () => Ms
```

#### 1432. `bundles/bloxd.io/main.js` (Changed code · before: `L17035` → after: `L17051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L17051) · [Before (L17035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L17035)

```diff
-                 fG: cF,
+                 jz: Ms,
```

#### 1433. `bundles/bloxd.io/main.js` (Changed code · before: `L17040` → after: `L17056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L17056) · [Before (L17040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L17040)

```diff
-         }, , , , , , , (FF, cF, IF) => {
+         }, , , , , , , , (ss, Ms, qs) => {
```

#### 1434. `bundles/bloxd.io/main.js` (Changed code · before: `L17043-L17046` → after: `L17059-L17062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17059-L17062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L17059-L17062) · [Before (L17043-L17046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L17043-L17046)

```diff
-             h: () => rF,
-             l: () => oF,
-             p: () => QF,
-             s: () => GF
+             e: () => zs,
+             f: () => Fs,
+             i: () => os,
+             m: () => Xs
```

#### 1435. `bundles/bloxd.io/main.js` (Changed code · before: `L17048-L17055` → after: `L17064-L17071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17064-L17071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L17064-L17071) · [Before (L17048-L17055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L17048-L17055)

```diff
-           var KF = IF(816),
-             sF = IF(827),
-             AF = IF(832);
-           const uF = KF.G({
-               safeArea: sF.f,
-               notificationCanAsk: KF.f(),
-               pushToken: KF.E(KF.Z()),
-               privacyOptionsRequired: KF.E(KF.f())
+           var Ps = qs(841),
+             as = qs(854),
+             Ys = qs(862);
+           const bs = Ps.I({
+               safeArea: as.l,
+               notificationCanAsk: Ps.j(),
+               pushToken: Ps.C(Ps.eb()),
+               privacyOptionsRequired: Ps.C(Ps.j())
```

#### 1436. `bundles/bloxd.io/main.js` (Changed code · before: `L17057` → after: `L17073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L17073) · [Before (L17057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L17057)

```diff
-             iF = KF.G({
+             gs = Ps.I({
```

#### 1437. `bundles/bloxd.io/main.js` (Changed code · before: `L17059-L17062` → after: `L17075-L17078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17075-L17078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L17075-L17078) · [Before (L17059-L17062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L17059-L17062)

```diff
-               platform: KF.p(["ios", "android"]),
-               appVersion: KF.Z(),
-               build: KF.Z(),
-               capabilities: KF.Q(KF.Z(), KF.F())
+               platform: Ps.r(["ios", "android"]),
+               appVersion: Ps.eb(),
+               build: Ps.eb(),
+               capabilities: Ps.T(Ps.eb(), Ps.F())
```

#### 1438. `bundles/bloxd.io/main.js` (Changed code · before: `L17064` → after: `L17080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L17080) · [Before (L17064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L17064)

```diff
-             bF = KF.K(KF.E(AF.d)),
+             vs = Ps.K(Ps.C(Ys.g)),
```

#### 1439. `bundles/bloxd.io/main.js` (Changed code · before: `L17072-L17074` → after: `L17088-L17090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17088-L17090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L17088-L17090) · [Before (L17072-L17074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L17072-L17074)

```diff
-             GF = KF.G({
-               protocols: KF.d(KF.F()),
-               webVersion: KF.Z()
+             Xs = Ps.I({
+               protocols: Ps.g(Ps.F()),
+               webVersion: Ps.eb()
```

#### 1440. `bundles/bloxd.io/main.js` (Changed code · before: `L17082` → after: `L17098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L17098) · [Before (L17082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L17082)

```diff
-         }, , , , (FF, cF, IF) => {
+         }, , , , , (ss, Ms, qs) => {
```

#### 1441. `bundles/bloxd.io/main.js` (Changed code · before: `L17084-L17086` → after: `L17100-L17102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17100-L17102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L17100-L17102) · [Before (L17084-L17086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L17084-L17086)

```diff
-             b: () => uF,
-             c: () => AF,
-             f: () => sF
+             e: () => bs,
+             h: () => Ys,
+             l: () => as
```

#### 1442. `bundles/bloxd.io/main.js` (Changed code · before: `L17088-L17089` → after: `L17104-L17105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17104-L17105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L17104-L17105) · [Before (L17088-L17089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L17088-L17089)

```diff
-           var KF = IF(816);
-           const sF = KF.G({
+           var Ps = qs(841);
+           const as = Ps.I({
```

#### 1443. `bundles/bloxd.io/main.js` (Changed code · before: `L17096-L17097` → after: `L17112-L17113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17112-L17113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L17112-L17113) · [Before (L17096-L17097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L17096-L17097)

```diff
-               setOrientation: KF.G({
-                 orientation: KF.p(["portrait", "landscape", "default"])
+               setOrientation: Ps.I({
+                 orientation: Ps.r(["portrait", "landscape", "default"])
```

#### 1444. `bundles/bloxd.io/main.js` (Changed code · before: `L17101` → after: `L17117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L17117) · [Before (L17101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L17101)

```diff
-               safeArea: sF
+               safeArea: as
```

#### 1445. `bundles/bloxd.io/main.js` (Changed code · before: `L17103` → after: `L17119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L17119) · [Before (L17103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L17103)

```diff
-         }, , , , , (FF, cF, IF) => {
+         }, , , , , , , , (ss, Ms, qs) => {
```

#### 1446. `bundles/bloxd.io/main.js` (Changed code · before: `L17105-L17106` → after: `L17121-L17122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17121-L17122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L17121-L17122) · [Before (L17105-L17106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L17105-L17106)

```diff
-             b: () => AF,
-             d: () => sF
+             c: () => Ys,
+             g: () => as
```

#### 1447. `bundles/bloxd.io/main.js` (Changed code · before: `L17108-L17112` → after: `L17124-L17128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17124-L17128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L17124-L17128) · [Before (L17108-L17112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L17108-L17112)

```diff
-           var KF = IF(816);
-           const sF = KF.G({
-               token: KF.Z(),
-               fromRecovery: KF.f(),
-               accountId: KF.K(KF.Z())
+           var Ps = qs(841);
+           const as = Ps.I({
+               token: Ps.eb(),
+               fromRecovery: Ps.j(),
+               accountId: Ps.K(Ps.eb())
```

#### 1448. `bundles/bloxd.io/main.js` (Changed code · before: `L17116-L17119` → after: `L17132-L17135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17132-L17135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L17132-L17135) · [Before (L17116-L17119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L17116-L17119)

```diff
-                 params: KF.G({
-                   token: KF.E(KF.Z()),
-                   fromRecovery: KF.f(),
-                   accountId: KF.K(KF.Z())
+                 params: Ps.I({
+                   token: Ps.C(Ps.eb()),
+                   fromRecovery: Ps.j(),
+                   accountId: Ps.K(Ps.eb())
```

#### 1449. `bundles/bloxd.io/main.js` (Changed code · before: `L17121` → after: `L17137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L17137) · [Before (L17121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L17121)

```diff
-                 result: KF.G({}),
+                 result: Ps.I({}),
```

#### 1450. `bundles/bloxd.io/main.js` (Changed code · before: `L17125` → after: `L17141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L17141) · [Before (L17125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L17125)

```diff
-         }, , , , , , , , , (FF, cF, IF) => {
+         }, , , , , , , (ss, Ms, qs) => {
```

#### 1451. `bundles/bloxd.io/main.js` (Changed code · before: `L17127` → after: `L17143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L17143) · [Before (L17127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L17127)

```diff
-             b: () => bF
+             d: () => vs
```

#### 1452. `bundles/bloxd.io/main.js` (Changed code · before: `L17129-L17132` → after: `L17145-L17148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17145-L17148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L17145-L17148) · [Before (L17129-L17132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L17129-L17132)

```diff
-           var KF = IF(823),
-             sF = IF(812),
-             AF = IF(49),
-             uF = IF(128);
+           var Ps = qs(849),
+             as = qs(838),
+             Ys = qs(36),
+             bs = qs(103);
```

#### 1453. `bundles/bloxd.io/main.js` (Changed code · before: `L17137` → after: `L17153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L17153) · [Before (L17137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L17137)

```diff
-               uF.currentUrl.removeSearchParam(iF), FF ? AF.i.setItem(iF, "1") : AF.i.removeItem(iF)
+               bs.currentUrl.removeSearchParam(gs), ss ? Ys.l.setItem(gs, "1") : Ys.l.removeItem(gs)
```

#### 1454. `bundles/bloxd.io/main.js` (Changed code · before: `L17139-L17140` → after: `L17155-L17156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17155-L17156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L17155-L17156) · [Before (L17139-L17140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L17139-L17140)

```diff
-             const FF = (0, sF.c)();
-             return null !== FF ? (0, KF.p)(FF, "appCheck") : !!(0, sF.e)() || "1" === AF.i.getItem(iF) && void 0 !== window.ReactNativeWebView
+             const ss = (0, as.c)();
+             return null !== ss ? (0, Ps.i)(ss, "appCheck") : !!(0, as.f)() || "1" === Ys.l.getItem(gs) && void 0 !== window.ReactNativeWebView
```

#### 1455. `bundles/bloxd.io/main.js` (Changed code · before: `L17142` → after: `L17158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L17158) · [Before (L17142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L17142)

```diff
-         }, , , , , , , (FF, cF, IF) => {
+         }, , , , , , (ss, Ms, qs) => {
```

#### 1456. `bundles/bloxd.io/main.js` (Changed code · before: `L17145-L17146` → after: `L17162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L17162) · [Before (L17145-L17146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L17145-L17146)

```diff
-             f: () => oF,
-             j: () => rF,
+             h: () => zs,
```

#### 1457. `bundles/bloxd.io/main.js` (Changed code · before: `L17149-L17150` → after: `L17165-L17166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17165-L17166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L17165-L17166) · [Before (L17149-L17150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L17149-L17150)

```diff
-             s: () => zF,
-             w: () => QF
+             q: () => Os,
+             s: () => os
```

#### 1458. `bundles/bloxd.io/main.js` (Changed code · before: `L17152-L17153` → after: `L17168-L17169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17168-L17169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L17168-L17169) · [Before (L17152-L17153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L17152-L17153)

```diff
-           var KF = IF(850);
-           const sF = /vmware|svga3d|virtualbox|parallels|hyper-v|qxl|virgl|virtio|red hat|citrix|bochs|qemu|remote display/i,
+           var Ps = qs(884);
+           const as = /vmware|svga3d|virtualbox|parallels|hyper-v|qxl|virgl|virtio|red hat|citrix|bochs|qemu|remote display/i,
```

#### 1459. `bundles/bloxd.io/main.js` (Changed code · before: `L17169-L17170` → after: `L17185-L17186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17185-L17186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L17185-L17186) · [Before (L17169-L17170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L17169-L17170)

```diff
-             const cF = `${FF.vendor} ${FF.renderer}`;
-             return sF.test(cF) ? "vm" : FF.majorPerformanceCaveat && (rF(cF) || oF(FF.renderer)) ? "browser_fallback" : AF.test(cF) ? "no_driver" : uF.test(cF) ? "mesa" : iF.test(cF) ? "other_software" : "none"
+             const Ms = `${ss.vendor} ${ss.renderer}`;
+             return as.test(Ms) ? "vm" : ss.majorPerformanceCaveat && (zs(Ms) || Fs(ss.renderer)) ? "browser_fallback" : Ys.test(Ms) ? "no_driver" : bs.test(Ms) ? "mesa" : gs.test(Ms) ? "other_software" : "none"
```

#### 1460. `bundles/bloxd.io/main.js` (Changed code · before: `L17174` → after: `L17190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L17190) · [Before (L17174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L17174)

```diff
-             return "vm" === FF || KF.i.includes(FF)
+             return "vm" === ss || Ps.e.includes(ss)
```

#### 1461. `bundles/bloxd.io/main.js` (Changed code · before: `L17183-L17186` → after: `L17199-L17202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17199-L17202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L17199-L17202) · [Before (L17183-L17186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L17183-L17186)

```diff
-             const sF = {};
-             (null !== (IF = FF.antiAliasing) && void 0 !== IF ? IF : cF.antiAliasing) && cF.antiAliasing && (sF.antiAliasing = FF.antiAliasing);
-             const AF = null !== (KF = FF.pixelScale) && void 0 !== KF ? KF : cF.pixelScale;
-             return AF < QF.pixelScale && AF === cF.pixelScale && (sF.pixelScale = FF.pixelScale), sF
+             const as = {};
+             (null !== (qs = ss.antiAliasing) && void 0 !== qs ? qs : Ms.antiAliasing) && Ms.antiAliasing && (as.antiAliasing = ss.antiAliasing);
+             const Ys = null !== (Ps = ss.pixelScale) && void 0 !== Ps ? Ps : Ms.pixelScale;
+             return Ys < os.pixelScale && Ys === Ms.pixelScale && (as.pixelScale = ss.pixelScale), as
```

#### 1462. `bundles/bloxd.io/main.js` (Changed code · before: `L17191-L17193` → after: `L17207-L17209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17207-L17209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L17207-L17209) · [Before (L17191-L17193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L17191-L17193)

```diff
-             var sF, AF;
-             void 0 !== cF.antiAliasing && FF.antiAliasing === QF.antiAliasing && (KF.antiAliasing = null !== (sF = cF.antiAliasing) && void 0 !== sF ? sF : IF.antiAliasing);
-             void 0 !== cF.pixelScale && FF.pixelScale === QF.pixelScale && (KF.pixelScale = null !== (AF = cF.pixelScale) && void 0 !== AF ? AF : IF.pixelScale);
+             var as, Ys;
+             void 0 !== Ms.antiAliasing && ss.antiAliasing === os.antiAliasing && (Ps.antiAliasing = null !== (as = Ms.antiAliasing) && void 0 !== as ? as : qs.antiAliasing);
+             void 0 !== Ms.pixelScale && ss.pixelScale === os.pixelScale && (Ps.pixelScale = null !== (Ys = Ms.pixelScale) && void 0 !== Ys ? Ys : qs.pixelScale);
```

#### 1463. `bundles/bloxd.io/main.js` (Changed code · before: `L17196` → after: `L17212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L17212) · [Before (L17196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L17196)

```diff
-         }, , (FF, cF, IF) => {
+         }, , , , , , , , , (ss, Ms, qs) => {
```

#### 1464. `bundles/bloxd.io/main.js` (Changed code · before: `L17198-L17200` → after: `L17214-L17216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17214-L17216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L17214-L17216) · [Before (L17198-L17200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L17198-L17200)

```diff
-             B: () => sF,
-             F: () => uF,
-             G: () => YF,
+             B: () => as,
+             C: () => bs,
+             E: () => Bs,
```

#### 1465. `bundles/bloxd.io/main.js` (Changed code · before: `L17203` → after: `L17221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L17221) · [Before (L17203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L17203)

```diff
-             f: () => GF,
+             h: () => vs,
```

#### 1466. `bundles/bloxd.io/main.js` (Changed code · before: `L17210` → after: `L17226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L17226) · [Before (L17210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L17210)

```diff
-             w: () => QF,
+             v: () => os,
```

#### 1467. `bundles/bloxd.io/main.js` (Changed code · before: `L17214` → after: `L17230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L17230) · [Before (L17214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L17214)

```diff
-             sF = ["rust_webgpu", "rust_webgl2", "rust_webgl1"],
+             as = ["rust_webgpu", "rust_webgl2", "rust_webgl1"],
```

#### 1468. `bundles/bloxd.io/main.js` (Changed code · before: `L17216` → after: `L17232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L17232) · [Before (L17216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L17216)

```diff
-             uF = [...AF, ...sF, "_unloaded"];
+             bs = [...Ys, ...as, "_unloaded"];
```

#### 1469. `bundles/bloxd.io/main.js` (Changed code · before: `L17219` → after: `L17235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L17235) · [Before (L17219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L17219)

```diff
-             return sF.includes(FF)
+             return as.includes(ss)
```

#### 1470. `bundles/bloxd.io/main.js` (Changed code · before: `L17231` → after: `L17247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L17247) · [Before (L17231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L17231)

```diff
-         }, , , , , , , , , (FF, cF, IF) => {
+         }, , , , (ss, Ms, qs) => {
```

#### 1471. `bundles/bloxd.io/main.js` (Changed code · before: `L17235-L17236` → after: `L17251-L17252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17251-L17252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L17251-L17252) · [Before (L17235-L17236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L17235-L17236)

```diff
-             F: () => rF,
-             H: () => AF,
+             E: () => zs,
+             G: () => Ys,
```

#### 1472. `bundles/bloxd.io/main.js` (Changed code · before: `L17238-L17241` → after: `L17254-L17257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17254-L17257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L17254-L17257) · [Before (L17238-L17241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L17238-L17241)

```diff
-             O: () => bF,
-             b: () => kF,
-             d: () => sF,
-             h: () => QF,
+             M: () => vs,
+             c: () => ds,
+             e: () => as,
+             g: () => os,
```

#### 1473. `bundles/bloxd.io/main.js` (Changed code · before: `L17246` → after: `L17261-L17262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17261-L17262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L17261-L17262) · [Before (L17246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L17246)

```diff
-             s: () => SF,
+             r: () => is,
+             u: () => ts,
```

#### 1474. `bundles/bloxd.io/main.js` (Changed code · before: `L17249-L17250` → after: `L17265-L17266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17265-L17266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L17265-L17266) · [Before (L17249-L17250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L17249-L17250)

```diff
-           var KF = IF(867);
-           const sF = "_unloaded",
+           var Ps = qs(891);
+           const as = "_unloaded",
```

#### 1475. `bundles/bloxd.io/main.js` (Changed code · before: `L17266` → after: `L17282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L17282) · [Before (L17266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L17266)

```diff
-             return KF.x.some((cF => cF === FF))
+             return Ps.v.some((Ms => Ms === ss))
```

#### 1476. `bundles/bloxd.io/main.js` (Changed code · before: `L17268` → after: `L17284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L17284) · [Before (L17268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L17268)

```diff
-         }, , , , , , , , (FF, cF, IF) => {
+         }, , , (ss, Ms, qs) => {
```

#### 1477. `bundles/bloxd.io/main.js` (Changed code · before: `L17270-L17274` → after: `L17286-L17287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17286-L17287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L17286-L17287) · [Before (L17270-L17274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L17270-L17274)

```diff
-             $: () => EF,
-             A: () => Ic,
-             Bb: () => VF,
-             C: () => cc,
-             Eb: () => HF,
+             B: () => PM,
+             D: () => gM,
```

#### 1478. `bundles/bloxd.io/main.js` (Changed code · before: `L17276-L17282` → after: `L17289-L17297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17289-L17297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L17289-L17297) · [Before (L17276-L17282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L17276-L17282)

```diff
-             Ib: () => uF,
-             J: () => OF,
-             Lb: () => aF,
-             N: () => vF,
-             Q: () => WF,
-             T: () => Yc,
-             U: () => ic,
+             G: () => MM,
+             H: () => sM,
+             I: () => JM,
+             L: () => FM,
+             O: () => dM,
+             P: () => rs,
+             S: () => iM,
+             V: () => OM,
+             W: () => qM,
```

#### 1479. `bundles/bloxd.io/main.js` (Changed code · before: `L17287` → after: `L17303-L17304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17303-L17304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L17303-L17304) · [Before (L17287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L17287)

```diff
-             db: () => zc,
+             e: () => oM,
+             eb: () => Ds,
```

#### 1480. `bundles/bloxd.io/main.js` (Changed code · before: `L17289` → after: `L17306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L17306) · [Before (L17289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L17289)

```diff
-             g: () => kc,
+             fb: () => Ws,
```

#### 1481. `bundles/bloxd.io/main.js` (Changed code · before: `L17291` → after: `L17308-L17310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17308-L17310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L17308-L17310) · [Before (L17291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L17291)

```diff
-             hb: () => Fc,
+             i: () => BM,
+             ib: () => Gs,
+             j: () => zs,
```

#### 1482. `bundles/bloxd.io/main.js` (Changed code · before: `L17294-L17295` → after: `L17313-L17314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17313-L17314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L17313-L17314) · [Before (L17294-L17295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L17294-L17295)

```diff
-             mb: () => SF,
-             n: () => bF,
+             m: () => zM,
+             o: () => XM,
```

#### 1483. `bundles/bloxd.io/main.js` (Changed code · before: `L17298-L17299` → after: `L17317-L17318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17317-L17318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L17317-L17318) · [Before (L17298-L17299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L17298-L17299)

```diff
-             t: () => oc,
-             tb: () => JF,
+             s: () => YM,
+             sb: () => ns,
```

#### 1484. `bundles/bloxd.io/main.js` (Changed code · before: `L17301-L17304` → after: `L17320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L17320) · [Before (L17301-L17304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L17301-L17304)

```diff
-             vb: () => fF,
-             w: () => Kc,
-             x: () => oF,
-             xb: () => zF
+             y: () => aM
```

#### 1485. `bundles/bloxd.io/main.js` (Changed code · before: `L17306-L17308` → after: `L17322-L17324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17322-L17324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L17322-L17324) · [Before (L17306-L17308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L17306-L17308)

```diff
-           var KF = IF(727),
-             sF = IF(850),
-             AF = IF(874);
+           var Ps = qs(753),
+             as = qs(884),
+             Ys = qs(897);
```

#### 1486. `bundles/bloxd.io/main.js` (Changed code · before: `L17322` → after: `L17338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L17338) · [Before (L17322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L17322)

```diff
-             GF = ["cached", "a", "b", "a_b", "appCheck", "appCheck_b", ...["failed", "error", "timeout", "late", "refused"].map((FF => `appCheck_b_${FF}`))],
+             Xs = ["cached", "a", "b", "a_b", "appCheck", "appCheck_b", ...["failed", "error", "timeout", "late", "refused"].map((ss => `appCheck_b_${ss}`))],
```

#### 1487. `bundles/bloxd.io/main.js` (Changed code · before: `L17335` → after: `L17351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L17351) · [Before (L17335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L17335)

```diff
-             MF = [...QF.flatMap((FF => [`${YF}:${FF}:popup`, `${YF}:${FF}:click`, `${zF}:${FF}`, ...kF.map((cF => `${zF}:${FF}:${cF}`))])), ...BF.map((FF => `${JF}:${FF}`)), SF, ...BF.flatMap((FF => tF.flatMap((cF => RF.map((IF => `${VF}:${FF}:${cF}:${IF}`)))))), ...pF.flatMap((F … [truncated]
+             Es = [...os.flatMap((ss => [`${Bs}:${ss}:popup`, `${Bs}:${ss}:click`, `${Os}:${ss}`, ...ds.map((Ms => `${Os}:${ss}:${Ms}`))])), ...is.map((ss => `${Ds}:${ss}`)), ts, ...is.flatMap((ss => Zs.flatMap((Ms => Us.map((qs => `${Gs}:${ss}:${Ms}:${qs}`)))))), ...Qs.flatMap((s … [truncated]
```

#### 1488. `bundles/bloxd.io/main.js` (Changed code · before: `L17338` → after: `L17354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L17354) · [Before (L17338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L17338)

```diff
-             LF = eF.flatMap((FF => DF.map((cF => `${FF}:${cF}`)))),
+             ps = cs.flatMap((ss => Ss.map((Ms => `${ss}:${Ms}`)))),
```

#### 1489. `bundles/bloxd.io/main.js` (Changed code · before: `L17342` → after: `L17358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L17358) · [Before (L17342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L17342)

```diff
-             }, ((FF, cF) => `queued_${cF}`));
+             }, ((ss, Ms) => `queued_${Ms}`));
```

#### 1490. `bundles/bloxd.io/main.js` (Changed code · before: `L17345` → after: `L17361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L17361) · [Before (L17345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L17345)

```diff
-             return `queued_${Math.min(FF,CF)}`
+             return `queued_${Math.min(ss,Hs)}`
```

#### 1491. `bundles/bloxd.io/main.js` (Changed code · before: `L17358-L17360` → after: `L17374-L17376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17374-L17376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L17374-L17376) · [Before (L17358-L17360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L17358-L17360)

```diff
-             XF = ["ok", "fetch", "timeout", "integrity", "compile", "call", ...dF.flatMap((FF => [`instantiate_${FF}`, `core_${FF}`]))],
-             yF = PF.flatMap((FF => TF.flatMap((cF => qF.map((IF => `${FF}:${cF}:${IF}`)))))),
-             lF = XF.flatMap((FF => qF.map((cF => `${FF}:${cF}`)))),
+             Ts = ["ok", "fetch", "timeout", "integrity", "compile", "call", ...Ls.flatMap((ss => [`instantiate_${ss}`, `core_${ss}`]))],
+             ls = ks.flatMap((ss => xs.flatMap((Ms => Is.map((qs => `${ss}:${Ms}:${qs}`)))))),
+             As = Ts.flatMap((ss => Is.map((Ms => `${ss}:${Ms}`)))),
```

#### 1492. `bundles/bloxd.io/main.js` (Changed code · before: `L17364` → after: `L17380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L17380) · [Before (L17364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L17364)

```diff
-             hF = ["blocked", "blocked_ipv6", "direct_reachable", "cf_unreachable", "cf_join", "cf_join_failed", ...UF.map((FF => `cf_join_failed:${FF}`)), "cf_join_refused", "cf_join_left", "alias_recovery_on", "alias_recovery_holdout", "cf_failed_since_route", "cf_retry_joined", … [truncated]
+             Cs = ["blocked", "blocked_ipv6", "direct_reachable", "cf_unreachable", "cf_join", "cf_join_failed", ...ys.map((ss => `cf_join_failed:${ss}`)), "cf_join_refused", "cf_join_left", "alias_recovery_on", "alias_recovery_holdout", "cf_failed_since_route", "cf_retry_joined", … [truncated]
```

#### 1493. `bundles/bloxd.io/main.js` (Changed code · before: `L17369` → after: `L17385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L17385) · [Before (L17369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L17369)

```diff
-             NF = mF.flatMap((FF => nF.flatMap((cF => ZF.flatMap((IF => jF.map((KF => `${FF}:${cF}:${IF}:${KF}`)))))))),
+             Vs = es.flatMap((ss => hs.flatMap((Ms => Ns.flatMap((qs => us.map((Ps => `${ss}:${Ms}:${qs}:${Ps}`)))))))),
```

#### 1494. `bundles/bloxd.io/main.js` (Changed code · before: `L17371` → after: `L17387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L17387) · [Before (L17371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L17371)

```diff
-             EF = (AF.e, AF.i, KF.S, sF.B, 20),
+             rs = (Ys.g, Ys.j, Ps.O, as.B, 20),
```

#### 1495. `bundles/bloxd.io/main.js` (Changed code · before: `L17383` → after: `L17399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L17399) · [Before (L17383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L17383)

```diff
-             bc = new RegExp(`^[A-Za-z0-9_.:-]{0,${ic}}$`),
+             zM = new RegExp(`^[A-Za-z0-9_.:-]{0,${FM}}$`),
```

#### 1496. `bundles/bloxd.io/main.js` (Changed code · before: `L17391` → after: `L17407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L17407) · [Before (L17391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L17391)

```diff
-         }, , , , , , , (FF, cF, IF) => {
+         }, , , , , , (ss, Ms, qs) => {
```

#### 1497. `bundles/bloxd.io/main.js` (Changed code · before: `L17393-L17397` → after: `L17409-L17412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17409-L17412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L17409-L17412) · [Before (L17393-L17397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L17393-L17397)

```diff
-             c: () => iF,
-             e: () => KF,
-             i: () => sF,
-             j: () => uF,
-             n: () => oF,
+             d: () => gs,
+             g: () => Ps,
+             j: () => as,
+             l: () => bs,
```

#### 1498. `bundles/bloxd.io/main.js` (Changed code · before: `L17399-L17400` → after: `L17414-L17416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17414-L17416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L17414-L17416) · [Before (L17399-L17400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L17399-L17400)

```diff
-             p: () => rF,
-             t: () => AF
+             q: () => vs,
+             t: () => zs,
+             x: () => Ys
```

#### 1499. `bundles/bloxd.io/main.js` (Changed code · before: `L17403` → after: `L17419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L17419) · [Before (L17403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L17403)

```diff
-             sF = ["arm", "x86"],
+             as = ["arm", "x86"],
```

#### 1500. `bundles/bloxd.io/main.js` (Changed code · before: `L17406-L17419` → after: `L17422-L17435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17422-L17435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L17422-L17435) · [Before (L17406-L17419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L17406-L17419)

```diff
-               operatingSystem: "Kr",
-               platformType: "vo",
-               gpuVendor: "Fr",
-               gpuFamily: "br",
-               softwareRenderer: "pr",
-               iosDeviceClass: "qr",
-               deviceMemory: "Lr",
-               screenResolutionBand: "Tr",
-               refreshHzBand: "ar",
-               renderBackend: "cr",
-               webgpuFallbackReason: "Sr",
-               antiAliasing: "Pr",
-               shaderPackActive: "Br",
-               shaderPackShadows: "er"
+               operatingSystem: "LF",
+               platformType: "nF",
+               gpuVendor: "IF",
+               gpuFamily: "RF",
+               softwareRenderer: "Mz",
+               iosDeviceClass: "vz",
+               deviceMemory: "Yz",
+               screenResolutionBand: "zz",
+               refreshHzBand: "gz",
+               renderBackend: "kF",
+               webgpuFallbackReason: "rF",
+               antiAliasing: "Fz",
+               shaderPackActive: "VF",
+               shaderPackShadows: "Pz"
```

#### 1501. `bundles/bloxd.io/main.js` (Changed code · before: `L17427-L17429` → after: `L17443-L17445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17443-L17445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L17443-L17445) · [Before (L17427-L17429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L17427-L17429)

```diff
-             c: () => iF,
-             g: () => uF,
-             k: () => oF,
+             b: () => gs,
+             f: () => bs,
+             i: () => Fs,
```

#### 1502. `bundles/bloxd.io/main.js` (Changed code · before: `L17431` → after: `L17447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L17447) · [Before (L17431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L17431)

```diff
-             q: () => AF,
+             p: () => Ys,
```

#### 1503. `bundles/bloxd.io/main.js` (Changed code · before: `L17434-L17435` → after: `L17450-L17451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17450-L17451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L17450-L17451) · [Before (L17434-L17435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L17434-L17435)

```diff
-           var KF = IF(396),
-             sF = IF(408);
+           var Ps = qs(387),
+             as = qs(400);
```

#### 1504. `bundles/bloxd.io/main.js` (Changed code · before: `L17447-L17448` → after: `L17463-L17464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17463-L17464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L17463-L17464) · [Before (L17447-L17448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L17447-L17448)

```diff
-               fJ: .5,
-               MJ: 1.8,
+               oi: .5,
+               Bi: 1.8,
```

#### 1505. `bundles/bloxd.io/main.js` (Changed code · before: `L17458` → after: `L17474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L17474) · [Before (L17458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L17458)

```diff
-               qG: 32,
+               bX: 32,
```

#### 1506. `bundles/bloxd.io/main.js` (Changed code · before: `L17465` → after: `L17481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L17481) · [Before (L17465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L17465)

```diff
-               eJ: !0,
+               Oi: !0,
```

#### 1507. `bundles/bloxd.io/main.js` (Changed code · before: `L17469` → after: `L17485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L17485) · [Before (L17469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L17469)

```diff
-               LJ: 6,
+               Ji: 6,
```

#### 1508. `bundles/bloxd.io/main.js` (Changed code · before: `L17504` → after: `L17520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L17520) · [Before (L17504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L17504)

```diff
-               bQ: 3,
+               Rd: 3,
```

#### 1509. `bundles/bloxd.io/main.js` (Changed code · before: `L17506-L17507` → after: `L17522-L17523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17522-L17523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L17522-L17523) · [Before (L17506-L17507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L17506-L17507)

```diff
-               discordProductionId: sF.c,
-               discordPreprodId: sF.b,
+               discordProductionId: as.d,
+               discordPreprodId: as.b,
```

#### 1510. `bundles/bloxd.io/main.js` (Changed code · before: `L17509-L17510` → after: `L17525-L17526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17525-L17526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L17525-L17526) · [Before (L17509-L17510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L17509-L17510)

```diff
-               turnstileDisabled: !1 === KF.d.greenlightChecksEnabled,
-               recaptchaDisabled: !1 === KF.d.greenlightChecksEnabled,
+               turnstileDisabled: !1 === Ps.c.greenlightChecksEnabled,
+               recaptchaDisabled: !1 === Ps.c.greenlightChecksEnabled,
```

#### 1511. `bundles/bloxd.io/main.js` (Changed code · before: `L17912` → after: `L17928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L17928) · [Before (L17912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L17912)

```diff
-             if (GF.has(FF)) throw new Error(`Duplicate leave code: ${FF}`);
+             if (Xs.has(ss)) throw new Error(`Duplicate leave code: ${ss}`);
```

#### 1512. `bundles/bloxd.io/main.js` (Changed code · before: `L17915` → after: `L17931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L17931) · [Before (L17915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L17915)

```diff
-         }, , , , , , , , (FF, cF, IF) => {
+         }, , (ss, Ms, qs) => {
```

#### 1513. `bundles/bloxd.io/main.js` (Changed code · before: `L17923` → after: `L17939-L17941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17939-L17941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L17939-L17941) · [Before (L17923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L17923)

```diff
-           var KF = IF(891),
+           var Ps = qs(912),
+             as = qs.n(Ps),
+             Ys = qs(917),
```

#### 1514. `bundles/bloxd.io/main.js` (Changed code · before: `L17925-L17927` → after: `L17943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L17943) · [Before (L17925-L17927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L17925-L17927)

```diff
-             AF = IF(899),
-             uF = IF.n(AF),
-             iF = IF(901),
+             gs = qs(925),
```

#### 1515. `bundles/bloxd.io/main.js` (Changed code · before: `L17929-L17930` → after: `L17945-L17946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17945-L17946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L17945-L17946) · [Before (L17929-L17930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L17929-L17930)

```diff
-             oF = IF(907);
-           sF().extend(uF()), sF().extend(bF());
+             Fs = qs(933);
+           as().extend(bs()), as().extend(vs());
```

#### 1516. `bundles/bloxd.io/main.js` (Changed code · before: `L18033` → after: `L18049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L18049) · [Before (L18033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L18033)

```diff
-             return void 0 === IF && (IF = kF(cF), null === IF && console.error(`LocationDetection: "${cF}" (listed for ${FF}) is not a timezone this browser recognises`), YF.set(cF, IF)), IF
+             return void 0 === qs && (qs = ds(Ms), null === qs && console.error(`LocationDetection: "${Ms}" (listed for ${ss}) is not a timezone this browser recognises`), Bs.set(Ms, qs)), qs
```

#### 1517. `bundles/bloxd.io/main.js` (Changed code · before: `L18038` → after: `L18054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L18054) · [Before (L18038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L18038)

```diff
-             return (null !== (IF = QF[FF]) && void 0 !== IF ? IF : []).some((IF => zF(FF, IF) === cF))
+             return (null !== (qs = os[ss]) && void 0 !== qs ? qs : []).some((qs => Os(ss, qs) === Ms))
```

#### 1518. `bundles/bloxd.io/main.js` (Changed code · before: `L18048` → after: `L18064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L18064) · [Before (L18048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L18048)

```diff
-               return (null !== (cF = QF[FF]) && void 0 !== cF ? cF : []).map((cF => ({
+               return (null !== (Ms = os[ss]) && void 0 !== Ms ? Ms : []).map((Ms => ({
```

#### 1519. `bundles/bloxd.io/main.js` (Changed code · before: `L18055-L18057` → after: `L18071-L18073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18071-L18073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L18071-L18073) · [Before (L18055-L18057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L18055-L18057)

```diff
-               const sF = Math.min(IF + 8, cF.length);
-               for (; IF < sF && FF.timeRemaining() > 0;) zF(cF[IF].code, cF[IF].zone), IF++;
-               IF < cF.length && (0, oF.e)(KF)
+               const as = Math.min(qs + 8, Ms.length);
+               for (; qs < as && ss.timeRemaining() > 0;) Os(Ms[qs].code, Ms[qs].zone), qs++;
+               qs < Ms.length && (0, Fs.c)(Ps)
```

#### 1520. `bundles/bloxd.io/main.js` (Changed code · before: `L18059` → after: `L18075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L18075) · [Before (L18059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L18059)

```diff
-             (0, oF.e)(KF)
+             (0, Fs.c)(Ps)
```

#### 1521. `bundles/bloxd.io/main.js` (Changed code · before: `L18063` → after: `L18079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L18079) · [Before (L18063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L18063)

```diff
-             const cF = kF(sF().tz.guess());
+             const Ms = ds(as().tz.guess());
```

#### 1522. `bundles/bloxd.io/main.js` (Changed code · before: `L18069` → after: `L18085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L18085) · [Before (L18069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L18069)

```diff
-             const FF = kF(sF().tz.guess());
+             const ss = ds(as().tz.guess());
```

#### 1523. `bundles/bloxd.io/main.js` (Changed code · before: `L18072` → after: `L18088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L18088) · [Before (L18072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L18072)

```diff
-         }, , , , function(FF) {
+         }, , , , , , , , function(ss) {
```

#### 1524. `bundles/bloxd.io/main.js` (Changed code · before: `L18078` → after: `L18094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L18094) · [Before (L18078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L18078)

```diff
-               sF = "second",
+               as = "second",
```

#### 1525. `bundles/bloxd.io/main.js` (Changed code · before: `L18102` → after: `L18118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L18118) · [Before (L18102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L18102)

```diff
-                 return !KF || KF.length >= cF ? FF : "" + Array(cF + 1 - KF.length).join(IF) + FF
+                 return !Ps || Ps.length >= Ms ? ss : "" + Array(Ms + 1 - Ps.length).join(qs) + ss
```

#### 1526. `bundles/bloxd.io/main.js` (Changed code · before: `L18110-L18111` → after: `L18126-L18127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18126-L18127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L18126-L18127) · [Before (L18110-L18111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L18110-L18111)

```diff
-                     sF = IF % 60;
-                   return (cF <= 0 ? "+" : "-") + JF(KF, 2, "0") + ":" + JF(sF, 2, "0")
+                     as = qs % 60;
+                   return (Ms <= 0 ? "+" : "-") + Ds(Ps, 2, "0") + ":" + Ds(as, 2, "0")
```

#### 1527. `bundles/bloxd.io/main.js` (Changed code · before: `L18116-L18117` → after: `L18132-L18133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18132-L18133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L18132-L18133) · [Before (L18116-L18117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L18116-L18117)

```diff
-                     sF = cF.clone().add(KF, oF),
-                     AF = IF - sF < 0,
+                     as = Ms.clone().add(Ps, Fs),
+                     Ys = qs - as < 0,
```

#### 1528. `bundles/bloxd.io/main.js` (Changed code · before: `L18119` → after: `L18135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L18135) · [Before (L18119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L18119)

```diff
-                   return +(-(KF + (IF - sF) / (AF ? sF - uF : uF - sF)) || 0)
+                   return +(-(Ps + (qs - as) / (Ys ? as - bs : bs - as)) || 0)
```

#### 1529. `bundles/bloxd.io/main.js` (Changed code · before: `L18133` → after: `L18149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L18149) · [Before (L18133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L18133)

```diff
-                     s: sF,
+                     s: as,
```

#### 1530. `bundles/bloxd.io/main.js` (Changed code · before: `L18150` → after: `L18166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L18166) · [Before (L18150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L18150)

```diff
-                 var sF;
+                 var as;
```

#### 1531. `bundles/bloxd.io/main.js` (Changed code · before: `L18154` → after: `L18170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L18170) · [Before (L18154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L18154)

```diff
-                   tF[AF] && (sF = AF), IF && (tF[AF] = IF, sF = AF);
+                   Zs[Ys] && (as = Ys), qs && (Zs[Ys] = qs, as = Ys);
```

#### 1532. `bundles/bloxd.io/main.js` (Changed code · before: `L18156` → after: `L18172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L18172) · [Before (L18156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L18156)

```diff
-                   if (!sF && uF.length > 1) return FF(uF[0])
+                   if (!as && bs.length > 1) return ss(bs[0])
```

#### 1533. `bundles/bloxd.io/main.js` (Changed code · before: `L18159` → after: `L18175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L18175) · [Before (L18159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L18159)

```diff
-                   tF[iF] = cF, sF = iF
+                   Zs[gs] = Ms, as = gs
```

#### 1534. `bundles/bloxd.io/main.js` (Changed code · before: `L18161` → after: `L18177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L18177) · [Before (L18161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L18161)

```diff
-                 return !KF && sF && (VF = sF), sF || !KF && VF
+                 return !Ps && as && (Gs = as), as || !Ps && Gs
```

#### 1535. `bundles/bloxd.io/main.js` (Changed code · before: `L18165` → after: `L18181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L18181) · [Before (L18165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L18165)

```diff
-                 var IF = "object" == typeof cF ? cF : {};
+                 var qs = "object" == typeof Ms ? Ms : {};
```

#### 1536. `bundles/bloxd.io/main.js` (Changed code · before: `L18192` → after: `L18208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L18208) · [Before (L18192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L18192)

```diff
-                         var sF = KF[2] - 1 || 0,
+                         var as = Ps[2] - 1 || 0,
```

#### 1537. `bundles/bloxd.io/main.js` (Changed code · before: `L18194` → after: `L18210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L18210) · [Before (L18194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L18194)

```diff
-                         return IF ? new Date(Date.UTC(KF[1], sF, KF[3] || 1, KF[4] || 0, KF[5] || 0, KF[6] || 0, AF)) : new Date(KF[1], sF, KF[3] || 1, KF[4] || 0, KF[5] || 0, KF[6] || 0, AF)
+                         return qs ? new Date(Date.UTC(Ps[1], as, Ps[3] || 1, Ps[4] || 0, Ps[5] || 0, Ps[6] || 0, Ys)) : new Date(Ps[1], as, Ps[3] || 1, Ps[4] || 0, Ps[5] || 0, Ps[6] || 0, Ys)
```

#### 1538. `bundles/bloxd.io/main.js` (Changed code · before: `L18224-L18225` → after: `L18240-L18241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18240-L18241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L18240-L18241) · [Before (L18224-L18225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L18224-L18225)

```diff
-                       var sF = eF.w(IF.$u ? Date.UTC(IF.$y, cF, FF) : new Date(IF.$y, cF, FF), IF);
-                       return KF ? sF : sF.endOf(iF)
+                       var as = cs.w(qs.$u ? Date.UTC(qs.$y, Ms, ss) : new Date(qs.$y, Ms, ss), qs);
+                       return Ps ? as : as.endOf(gs)
```

#### 1539. `bundles/bloxd.io/main.js` (Changed code · before: `L18235` → after: `L18251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L18251) · [Before (L18235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L18235)

```diff
-                     case GF:
+                     case Xs:
```

#### 1540. `bundles/bloxd.io/main.js` (Changed code · before: `L18237` → after: `L18253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L18253) · [Before (L18237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L18237)

```diff
-                     case oF:
+                     case Fs:
```

#### 1541. `bundles/bloxd.io/main.js` (Changed code · before: `L18239` → after: `L18255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L18255) · [Before (L18239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L18239)

```diff
-                     case bF:
+                     case vs:
```

#### 1542. `bundles/bloxd.io/main.js` (Changed code · before: `L18242-L18244` → after: `L18258-L18260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18258-L18260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L18258-L18260) · [Before (L18242-L18244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L18242-L18244)

```diff
-                       return QF(KF ? JF - tF : JF + (6 - tF), BF);
-                     case iF:
-                     case kF:
+                       return os(Ps ? Ds - Zs : Ds + (6 - Zs), is);
+                     case gs:
+                     case ds:
```

#### 1543. `bundles/bloxd.io/main.js` (Changed code · before: `L18246` → after: `L18262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L18262) · [Before (L18246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L18246)

```diff
-                     case uF:
+                     case bs:
```

#### 1544. `bundles/bloxd.io/main.js` (Changed code · before: `L18248` → after: `L18264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L18264) · [Before (L18248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L18248)

```diff
-                     case AF:
+                     case Ys:
```

#### 1545. `bundles/bloxd.io/main.js` (Changed code · before: `L18250` → after: `L18266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L18266) · [Before (L18250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L18250)

```diff
-                     case sF:
+                     case as:
```

#### 1546. `bundles/bloxd.io/main.js` (Changed code · before: `L18260` → after: `L18276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L18276) · [Before (L18260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L18260)

```diff
-                     QF = (IF = {}, IF[iF] = rF + "Date", IF[kF] = rF + "Date", IF[oF] = rF + "Month", IF[GF] = rF + "FullYear", IF[uF] = rF + "Hours", IF[AF] = rF + "Minutes", IF[sF] = rF + "Seconds", IF[KF] = rF + "Milliseconds", IF)[bF],
+                     os = (qs = {}, qs[gs] = zs + "Date", qs[ds] = zs + "Date", qs[Fs] = zs + "Month", qs[Xs] = zs + "FullYear", qs[bs] = zs + "Hours", qs[Ys] = zs + "Minutes", qs[as] = zs + "Seconds", qs[Ps] = zs + "Milliseconds", qs)[vs],
```

#### 1547. `bundles/bloxd.io/main.js` (Changed code · before: `L18283` → after: `L18299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L18299) · [Before (L18283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L18283)

```diff
-                   var BF = (kF = {}, kF[AF] = cF, kF[uF] = IF, kF[sF] = FF, kF)[YF] || 1,
+                   var is = (ds = {}, ds[Ys] = Ms, ds[bs] = qs, ds[as] = ss, ds)[Bs] || 1,
```

#### 1548. `bundles/bloxd.io/main.js` (Changed code · before: `L18293` → after: `L18309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L18309) · [Before (L18293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L18293)

```diff
-                     sF = eF.z(this),
+                     as = cs.z(this),
```

#### 1549. `bundles/bloxd.io/main.js` (Changed code · before: `L18300-L18301` → after: `L18316-L18317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18316-L18317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L18316-L18317) · [Before (L18300-L18301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L18300-L18301)

```diff
-                     GF = function(FF, IF, sF, AF) {
-                       return FF && (FF[IF] || FF(cF, KF)) || sF[IF].slice(0, AF)
+                     Xs = function(ss, qs, as, Ys) {
+                       return ss && (ss[qs] || ss(Ms, Ps)) || as[qs].slice(0, Ys)
```

#### 1550. `bundles/bloxd.io/main.js` (Changed code · before: `L18360` → after: `L18376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L18376) · [Before (L18360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L18360)

```diff
-                           return sF
+                           return as
```

#### 1551. `bundles/bloxd.io/main.js` (Changed code · before: `L18363` → after: `L18379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L18379) · [Before (L18363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L18363)

```diff
-                     }(FF) || sF.replace(":", "")
+                     }(ss) || as.replace(":", "")
```

#### 1552. `bundles/bloxd.io/main.js` (Changed code · before: `L18377` → after: `L18393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L18393) · [Before (L18377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L18377)

```diff
-                     case GF:
+                     case Xs:
```

#### 1553. `bundles/bloxd.io/main.js` (Changed code · before: `L18380` → after: `L18396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L18396) · [Before (L18380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L18380)

```diff
-                     case oF:
+                     case Fs:
```

#### 1554. `bundles/bloxd.io/main.js` (Changed code · before: `L18383` → after: `L18399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L18399) · [Before (L18383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L18383)

```diff
-                     case rF:
+                     case zs:
```

#### 1555. `bundles/bloxd.io/main.js` (Changed code · before: `L18386` → after: `L18402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L18402) · [Before (L18386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L18386)

```diff
-                     case bF:
+                     case vs:
```

#### 1556. `bundles/bloxd.io/main.js` (Changed code · before: `L18389` → after: `L18405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L18405) · [Before (L18389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L18389)

```diff
-                     case iF:
+                     case gs:
```

#### 1557. `bundles/bloxd.io/main.js` (Changed code · before: `L18392` → after: `L18408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L18408) · [Before (L18392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L18392)

```diff
-                     case uF:
+                     case bs:
```

#### 1558. `bundles/bloxd.io/main.js` (Changed code · before: `L18395` → after: `L18411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L18411) · [Before (L18395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L18395)

```diff
-                     case AF:
+                     case Ys:
```

#### 1559. `bundles/bloxd.io/main.js` (Changed code · before: `L18398` → after: `L18414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L18414) · [Before (L18398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L18398)

```diff
-                     case sF:
+                     case as:
```

#### 1560. `bundles/bloxd.io/main.js` (Changed code · before: `L18404` → after: `L18420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L18420) · [Before (L18404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L18404)

```diff
-                   return QF ? YF : eF.a(YF)
+                   return os ? Bs : cs.a(Bs)
```

#### 1561. `bundles/bloxd.io/main.js` (Changed code · before: `L18429` → after: `L18445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L18445) · [Before (L18429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L18429)

```diff
-               ["$s", sF],
+               ["$s", as],
```

#### 1562. `bundles/bloxd.io/main.js` (Changed code · before: `L18446` → after: `L18462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L18462) · [Before (L18446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L18446)

```diff
-         }, , , , , , , , function(FF) {
+         }, , , , , function(ss) {
```

#### 1563. `bundles/bloxd.io/main.js` (Changed code · before: `L18451-L18452` → after: `L18467-L18468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18467-L18468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L18467-L18468) · [Before (L18451-L18452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L18451-L18452)

```diff
-             return function(KF, sF, AF) {
-               var uF = sF.prototype;
+             return function(Ps, as, Ys) {
+               var bs = as.prototype;
```

#### 1564. `bundles/bloxd.io/main.js` (Changed code · before: `L18454` → after: `L18470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L18470) · [Before (L18454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L18454)

```diff
-                 return new sF({
+                 return new as({
```

#### 1565. `bundles/bloxd.io/main.js` (Changed code · before: `L18483` → after: `L18499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L18499) · [Before (L18483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L18483)

```diff
-               uF.utcOffset = function(KF, sF) {
+               bs.utcOffset = function(Ps, as) {
```

#### 1566. `bundles/bloxd.io/main.js` (Changed code · before: `L18490-L18493` → after: `L18506-L18509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18506-L18509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L18506-L18509) · [Before (L18490-L18493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L18490-L18493)

```diff
-                     var sF = ("" + KF[0]).match(IF) || ["-", 0, 0],
-                       AF = sF[0],
-                       uF = 60 * +sF[1] + +sF[2];
-                     return 0 === uF ? 0 : "+" === AF ? uF : -uF
+                     var as = ("" + Ps[0]).match(qs) || ["-", 0, 0],
+                       Ys = as[0],
+                       bs = 60 * +as[1] + +as[2];
+                     return 0 === bs ? 0 : "+" === Ys ? bs : -bs
```

#### 1567. `bundles/bloxd.io/main.js` (Changed code · before: `L18495` → after: `L18511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L18511) · [Before (L18495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L18495)

```diff
-                 var uF = Math.abs(KF) <= 16 ? 60 * KF : KF,
+                 var bs = Math.abs(Ps) <= 16 ? 60 * Ps : Ps,
```

#### 1568. `bundles/bloxd.io/main.js` (Changed code · before: `L18497` → after: `L18513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L18513) · [Before (L18497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L18497)

```diff
-                 if (sF) return iF.$offset = uF, iF.$u = 0 === KF, iF;
+                 if (as) return gs.$offset = bs, gs.$u = 0 === Ps, gs;
```

#### 1569. `bundles/bloxd.io/main.js` (Changed code · before: `L18526-L18527` → after: `L18542-L18543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18542-L18543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L18542-L18543) · [Before (L18526-L18527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L18526-L18527)

```diff
-                   sF = AF(FF).local();
-                 return kF.call(KF, sF, cF, IF)
+                   as = Ys(ss).local();
+                 return ds.call(Ps, as, Ms, qs)
```

#### 1570. `bundles/bloxd.io/main.js` (Changed code · before: `L18531` → after: `L18547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L18547) · [Before (L18531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L18531)

```diff
-         }, , function(FF) {
+         }, , , , , , , , function(ss) {
```

#### 1571. `bundles/bloxd.io/main.js` (Changed code · before: `L18542` → after: `L18558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L18558) · [Before (L18542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L18542)

```diff
-             return function(IF, KF, sF) {
+             return function(qs, Ps, as) {
```

#### 1572. `bundles/bloxd.io/main.js` (Changed code · before: `L18545` → after: `L18561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L18561) · [Before (L18545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L18545)

```diff
-                   var sF = new Date(FF),
+                   var as = new Date(ss),
```

#### 1573. `bundles/bloxd.io/main.js` (Changed code · before: `L18549-L18550` → after: `L18565-L18566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18565-L18566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L18565-L18566) · [Before (L18549-L18550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L18549-L18550)

```diff
-                         sF = FF + "|" + KF,
-                         AF = cF[sF];
+                         as = ss + "|" + Ps,
+                         Ys = Ms[as];
```

#### 1574. `bundles/bloxd.io/main.js` (Changed code · before: `L18561` → after: `L18577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L18577) · [Before (L18561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L18561)

```diff
-                       }), cF[sF] = AF), AF
+                       }), Ms[as] = Ys), Ys
```

#### 1575. `bundles/bloxd.io/main.js` (Changed code · before: `L18563` → after: `L18579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L18579) · [Before (L18563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L18563)

```diff
-                   return AF.formatToParts(sF)
+                   return Ys.formatToParts(as)
```

#### 1576. `bundles/bloxd.io/main.js` (Changed code · before: `L18577` → after: `L18593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L18593) · [Before (L18577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L18577)

```diff
-                   return (sF.utc(YF).valueOf() - (zF -= zF % 1e3)) / 6e4
+                   return (as.utc(Bs).valueOf() - (Os -= Os % 1e3)) / 6e4
```

#### 1577. `bundles/bloxd.io/main.js` (Changed code · before: `L18590` → after: `L18606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L18606) · [Before (L18590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L18590)

```diff
-                   if (IF = sF(iF, {
+                   if (qs = as(gs, {
```

#### 1578. `bundles/bloxd.io/main.js` (Changed code · before: `L18599` → after: `L18615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L18615) · [Before (L18599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L18599)

```diff
-                 var cF = this.$x.$timezone || sF.tz.guess(),
+                 var Ms = this.$x.$timezone || as.tz.guess(),
```

#### 1579. `bundles/bloxd.io/main.js` (Changed code · before: `L18610` → after: `L18626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L18626) · [Before (L18610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L18610)

```diff
-                 var IF = sF(this.format("YYYY-MM-DD HH:mm:ss:SSS"), {
+                 var qs = as(this.format("YYYY-MM-DD HH:mm:ss:SSS"), {
```

#### 1580. `bundles/bloxd.io/main.js` (Changed code · before: `L18614` → after: `L18630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L18630) · [Before (L18614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L18614)

```diff
-               }, sF.tz = function(FF, cF, IF) {
+               }, as.tz = function(ss, Ms, qs) {
```

#### 1581. `bundles/bloxd.io/main.js` (Changed code · before: `L18617-L18618` → after: `L18633-L18634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18633-L18634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L18633-L18634) · [Before (L18617-L18618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L18617-L18618)

```diff
-                   bF = iF(+sF(), uF);
-                 if ("string" != typeof FF) return sF(FF).tz(uF);
+                   vs = gs(+as(), bs);
+                 if ("string" != typeof ss) return as(ss).tz(bs);
```

#### 1582. `bundles/bloxd.io/main.js` (Changed code · before: `L18621-L18625` → after: `L18637-L18641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18637-L18641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L18637-L18641) · [Before (L18621-L18625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L18621-L18625)

```diff
-                       sF = iF(KF, IF);
-                     if (cF === sF) return [KF, cF];
-                     var AF = iF(KF -= 60 * (sF - cF) * 1e3, IF);
-                     return sF === AF ? [KF, sF] : [FF - 60 * Math.min(sF, AF) * 1e3, Math.max(sF, AF)]
-                   }(sF.utc(FF, KF).valueOf(), bF, uF),
+                       as = gs(Ps, qs);
+                     if (Ms === as) return [Ps, Ms];
+                     var Ys = gs(Ps -= 60 * (as - Ms) * 1e3, qs);
+                     return as === Ys ? [Ps, as] : [ss - 60 * Math.min(as, Ys) * 1e3, Math.max(as, Ys)]
+                   }(as.utc(ss, Ps).valueOf(), vs, bs),
```

#### 1583. `bundles/bloxd.io/main.js` (Changed code · before: `L18628` → after: `L18644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L18644) · [Before (L18628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L18628)

```diff
-                   kF = sF(rF).utcOffset(GF);
+                   ds = as(zs).utcOffset(Xs);
```

#### 1584. `bundles/bloxd.io/main.js` (Changed code · before: `L18630` → after: `L18646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L18646) · [Before (L18630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L18630)

```diff
-               }, sF.tz.guess = function() {
+               }, as.tz.guess = function() {
```

#### 1585. `bundles/bloxd.io/main.js` (Changed code · before: `L18632` → after: `L18648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L18648) · [Before (L18632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L18632)

```diff
-               }, sF.tz.setDefault = function(FF) {
+               }, as.tz.setDefault = function(ss) {
```

#### 1586. `bundles/bloxd.io/main.js` (Changed code · before: `L18637` → after: `L18653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L18653) · [Before (L18637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L18637)

```diff
-         }, , , , , , (FF, cF, IF) => {
+         }, , , , , , , , (ss, Ms, qs) => {
```

#### 1587. `bundles/bloxd.io/main.js` (Changed code · before: `L18639` → after: `L18655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L18655) · [Before (L18639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L18639)

```diff
-             e: () => sF
+             c: () => as
```

#### 1588. `bundles/bloxd.io/main.js` (Changed code · before: `L18644` → after: `L18660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L18660) · [Before (L18644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L18644)

```diff
-             sF = function(FF) {
+             as = function(ss) {
```

#### 1589. `bundles/bloxd.io/main.js` (Changed code · before: `L18649-L18651` → after: `L18665-L18667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18665-L18667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L18665-L18667) · [Before (L18649-L18651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L18649-L18651)

```diff
-               const sF = globalThis,
-                 AF = null !== (cF = sF.nativeRequestIdleCallback) && void 0 !== cF ? cF : sF.requestIdleCallback,
-                 uF = sF.cancelIdleCallback;
+               const as = globalThis,
+                 Ys = null !== (Ms = as.nativeRequestIdleCallback) && void 0 !== Ms ? Ms : as.requestIdleCallback,
+                 bs = as.cancelIdleCallback;
```

#### 1590. `bundles/bloxd.io/main.js` (Changed code · before: `L18667` → after: `L18683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L18683) · [Before (L18667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L18667)

```diff
-         }, , , , , , , (FF, cF, IF) => {
+         }, , , , , , , , (ss, Ms, qs) => {
```

#### 1591. `bundles/bloxd.io/main.js` (Changed code · before: `L18671` → after: `L18687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L18687) · [Before (L18671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L18671)

```diff
-             g: () => oF
+             i: () => Fs
```

#### 1592. `bundles/bloxd.io/main.js` (Changed code · before: `L18673-L18677` → after: `L18689-L18693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18689-L18693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L18689-L18693) · [Before (L18673-L18677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L18673-L18677)

```diff
-           var KF = IF(920),
-             sF = IF(922),
-             AF = IF(120),
-             uF = IF(925),
-             iF = IF(804);
+           var Ps = qs(948),
+             as = qs(951),
+             Ys = qs(90),
+             bs = qs(960),
+             gs = qs(821);
```

#### 1593. `bundles/bloxd.io/main.js` (Changed code · before: `L18681-L18682` → after: `L18697-L18698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18697-L18698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L18697-L18698) · [Before (L18681-L18682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L18681-L18682)

```diff
-             var FF, cF, IF, sF;
-             if ((0, uF.i)()) return !1;
+             var ss, Ms, qs, as;
+             if ((0, bs.e)()) return !1;
```

#### 1594. `bundles/bloxd.io/main.js` (Changed code · before: `L18685` → after: `L18701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L18701) · [Before (L18685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L18685)

```diff
-             const oF = null !== (FF = null !== (cF = null === (IF = (0, iF.l)()) || void 0 === IF ? void 0 : IF.renderer) && void 0 !== cF ? cF : null === (sF = (0, iF.y)()) || void 0 === sF ? void 0 : sF.renderer) && void 0 !== FF ? FF : "";
+             const Fs = null !== (ss = null !== (Ms = null === (qs = (0, gs.l)()) || void 0 === qs ? void 0 : qs.renderer) && void 0 !== Ms ? Ms : null === (as = (0, gs.z)()) || void 0 === as ? void 0 : as.renderer) && void 0 !== ss ? ss : "";
```

#### 1595. `bundles/bloxd.io/main.js` (Changed code · before: `L18690` → after: `L18706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L18706) · [Before (L18690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L18690)

```diff
-             return !(0, uF.i)() && GF(FF)
+             return !(0, bs.e)() && Xs(ss)
```

#### 1596. `bundles/bloxd.io/main.js` (Changed code · before: `L18696` → after: `L18712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L18712) · [Before (L18696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L18696)

```diff
-             const cF = (0, sF.g)(FF.vendor, FF.architecture);
+             const Ms = (0, as.f)(ss.vendor, ss.architecture);
```

#### 1597. `bundles/bloxd.io/main.js` (Changed code · before: `L18707` → after: `L18723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L18723) · [Before (L18707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L18707)

```diff
-         }, , , , , , (FF, cF, IF) => {
+         }, , , , , , , (ss, Ms, qs) => {
```

#### 1598. `bundles/bloxd.io/main.js` (Changed code · before: `L18709` → after: `L18725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L18725) · [Before (L18709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L18709)

```diff
-             b: () => SF,
+             c: () => ts,
```

#### 1599. `bundles/bloxd.io/main.js` (Changed code · before: `L18711` → after: `L18727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L18727) · [Before (L18711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L18711)

```diff
-             h: () => YF,
+             i: () => Bs,
```

#### 1600. `bundles/bloxd.io/main.js` (Changed code · before: `L18714` → after: `L18730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L18730) · [Before (L18714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L18714)

```diff
-             q: () => zF
+             p: () => Os
```

#### 1601. `bundles/bloxd.io/main.js` (Changed code · before: `L18716-L18717` → after: `L18732-L18733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18732-L18733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L18732-L18733) · [Before (L18716-L18717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L18716-L18717)

```diff
-           var KF = IF(120),
-             sF = IF(804);
+           var Ps = qs(90),
+             as = qs(821);
```

#### 1602. `bundles/bloxd.io/main.js` (Changed code · before: `L18722` → after: `L18738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L18738) · [Before (L18722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L18722)

```diff
-                 return "intel" === cF ? `windows_intel_${IF()}` : "nvidia" === cF || "amd" === cF ? `windows_${cF}` : "other";
+                 return "intel" === Ms ? `windows_intel_${qs()}` : "nvidia" === Ms || "amd" === Ms ? `windows_${Ms}` : "other";
```

#### 1603. `bundles/bloxd.io/main.js` (Changed code · before: `L18728` → after: `L18744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L18744) · [Before (L18728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L18728)

```diff
-                 return "qualcomm" === cF || "arm" === cF ? `android_${cF}` : "android_other";
+                 return "qualcomm" === Ms || "arm" === Ms ? `android_${Ms}` : "android_other";
```

#### 1604. `bundles/bloxd.io/main.js` (Changed code · before: `L18798-L18799` → after: `L18814-L18815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18814-L18815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L18814-L18815) · [Before (L18798-L18799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L18798-L18799)

```diff
-             for (const [sF, AF, uF] of oF)
-               if (sF.test(cF)) return {
+             for (const [as, Ys, bs] of Fs)
+               if (as.test(Ms)) return {
```

#### 1605. `bundles/bloxd.io/main.js` (Changed code · before: `L18828` → after: `L18844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L18844) · [Before (L18828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L18828)

```diff
-               const cF = (0, sF.y)();
+               const Ms = (0, as.z)();
```

#### 1606. `bundles/bloxd.io/main.js` (Changed code · before: `L18830` → after: `L18846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L18846) · [Before (L18830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L18830)

```diff
-             }(), null !== (FF = QF) && void 0 !== FF ? FF : "other"
+             }(), null !== (ss = os) && void 0 !== ss ? ss : "other"
```

#### 1607. `bundles/bloxd.io/main.js` (Changed code · before: `L18836` → after: `L18852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L18852) · [Before (L18836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L18836)

```diff
-               IF = (0, sF.r)();
+               qs = (0, as.t)();
```

#### 1608. `bundles/bloxd.io/main.js` (Changed code · before: `L18838` → after: `L18854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L18854) · [Before (L18838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L18838)

```diff
-               const FF = null === IF ? (0, sF.v)() : IF;
+               const ss = null === qs ? (0, as.v)() : qs;
```

#### 1609. `bundles/bloxd.io/main.js` (Changed code · before: `L18857` → after: `L18873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L18873) · [Before (L18857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L18857)

```diff
-         }, , (FF, cF, IF) => {
+         }, , , (ss, Ms, qs) => {
```

#### 1610. `bundles/bloxd.io/main.js` (Changed code · before: `L18860-L18861` → after: `L18876-L18878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18876-L18878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L18876-L18878) · [Before (L18860-L18861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L18860-L18861)

```diff
-             g: () => VF,
-             k: () => SF,
+             f: () => Gs,
+             h: () => ts,
+             j: () => Ks,
```

#### 1611. `bundles/bloxd.io/main.js` (Changed code · before: `L18863-L18866` → after: `L18880-L18882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18880-L18882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L18880-L18882) · [Before (L18863-L18866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L18863-L18866)

```diff
-             p: () => tF,
-             r: () => MF,
-             s: () => LF,
-             u: () => pF
+             m: () => Es,
+             n: () => ps,
+             r: () => Qs
```

#### 1612. `bundles/bloxd.io/main.js` (Changed code · before: `L18868-L18873` → after: `L18884-L18889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18884-L18889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L18884-L18889) · [Before (L18868-L18873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L18868-L18873)

```diff
-           var KF = IF(850),
-             sF = IF(120),
-             AF = IF(804),
-             uF = IF(848),
-             iF = IF(49),
-             bF = IF(920);
+           var Ps = qs(884),
+             as = qs(90),
+             Ys = qs(821),
+             bs = qs(875),
+             gs = qs(36),
+             vs = qs(948);
```

#### 1613. `bundles/bloxd.io/main.js` (Changed code · before: `L18985-L18986` → after: `L19001-L19002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19001-L19002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L19001-L19002) · [Before (L18985-L18986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L18985-L18986)

```diff
-             if ((0, uF.f)(cF)) return "unknown";
-             if ((0, uF.j)(cF)) return "other";
+             if ((0, bs.d)(Ms)) return "unknown";
+             if ((0, bs.h)(Ms)) return "other";
```

#### 1614. `bundles/bloxd.io/main.js` (Changed code · before: `L18989` → after: `L19005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L19005) · [Before (L18989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L18989)

```diff
-             if (/\b(mali|immortalis)\b/.test(AF)) return null !== (iF = JF(oF, AF)) && void 0 !== iF ? iF : "other_arm";
+             if (/\b(mali|immortalis)\b/.test(Ys)) return null !== (gs = Ds(Fs, Ys)) && void 0 !== gs ? gs : "other_arm";
```

#### 1615. `bundles/bloxd.io/main.js` (Changed code · before: `L18992` → after: `L19008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L19008) · [Before (L18992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L18992)

```diff
-             if (BF) return null !== (SF = rF[BF[1]]) && void 0 !== SF ? SF : "other_qualcomm";
+             if (is) return null !== (ts = zs[is[1]]) && void 0 !== ts ? ts : "other_qualcomm";
```

#### 1616. `bundles/bloxd.io/main.js` (Changed code · before: `L18996` → after: `L19012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L19012) · [Before (L18996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L18996)

```diff
-             const VF = null !== (IF = JF(YF, AF)) && void 0 !== IF ? IF : (0, sF.normaliseGpuVendor)(FF),
+             const Gs = null !== (qs = Ds(Bs, Ys)) && void 0 !== qs ? qs : (0, as.normaliseGpuVendor)(ss),
```

#### 1617. `bundles/bloxd.io/main.js` (Changed code · before: `L19017` → after: `L19033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L19033) · [Before (L19017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L19017)

```diff
-             return null !== (KF = null !== tF && void 0 !== tF ? tF : zF[VF]) && void 0 !== KF ? KF : "other"
+             return null !== (Ps = null !== Zs && void 0 !== Zs ? Zs : Os[Gs]) && void 0 !== Ps ? Ps : "other"
```

#### 1618. `bundles/bloxd.io/main.js` (Changed code · before: `L19022` → after: `L19038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L19038) · [Before (L19022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L19022)

```diff
-             const uF = (0, sF.normaliseGpuVendor)(FF),
+             const bs = (0, as.normaliseGpuVendor)(ss),
```

#### 1619. `bundles/bloxd.io/main.js` (Changed code · before: `L19024` → after: `L19040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L19040) · [Before (L19024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L19024)

```diff
-             return null !== (IF = null !== (KF = null === (AF = BF[uF]) || void 0 === AF ? void 0 : AF[iF]) && void 0 !== KF ? KF : zF[uF]) && void 0 !== IF ? IF : "other"
+             return null !== (qs = null !== (Ps = null === (Ys = is[bs]) || void 0 === Ys ? void 0 : Ys[gs]) && void 0 !== Ps ? Ps : Os[bs]) && void 0 !== qs ? qs : "other"
```

#### 1620. `bundles/bloxd.io/main.js` (Changed code · before: `L19028` → after: `L19044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L19044) · [Before (L19028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L19028)

```diff
-             const IF = BF[(0, sF.normaliseGpuVendor)(FF)];
+             const qs = is[(0, as.normaliseGpuVendor)(ss)];
```

#### 1621. `bundles/bloxd.io/main.js` (Changed code · before: `L19035` → after: `L19051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L19051) · [Before (L19035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L19035)

```diff
-             iF.g.getItem(RF) !== IF && iF.g.setItem(RF, IF)
+             gs.h.getItem(Us) !== qs && gs.h.setItem(Us, qs)
```

#### 1622. `bundles/bloxd.io/main.js` (Changed code · before: `L19040-L19041` → after: `L19056-L19057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19056-L19057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L19056-L19057) · [Before (L19040-L19041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L19040-L19041)

```diff
-             const cF = iF.g.getItem(RF);
-             return null !== (FF = KF.o.find((FF => FF === cF && "_unloaded" !== FF))) && void 0 !== FF ? FF : null
+             const Ms = gs.h.getItem(Us);
+             return null !== (ss = Ps.k.find((ss => ss === Ms && "_unloaded" !== ss))) && void 0 !== ss ? ss : null
```

#### 1623. `bundles/bloxd.io/main.js` (Changed code · before: `L19056` → after: `L19072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L19072) · [Before (L19056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L19056)

```diff
-             return null !== (FF = eF) && void 0 !== FF ? FF : CF()
+             return null !== (ss = cs) && void 0 !== ss ? ss : Hs()
```

#### 1624. `bundles/bloxd.io/main.js` (Changed code · before: `L19064` → after: `L19080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L19080) · [Before (L19064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L19064)

```diff
-             if ("" === cF.architecture || (0, AF.f)()) {
+             if ("" === Ms.architecture || (0, Ys.h)()) {
```

#### 1625. `bundles/bloxd.io/main.js` (Changed code · before: `L19077-L19081` → after: `L19093-L19097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19093-L19097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L19093-L19097) · [Before (L19077-L19081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L19077-L19081)

```diff
-                   const sF = /^angle \((.*)\)$/i.exec(FF);
-                   if (!sF) return FF;
-                   const AF = sF[1].split(", "),
-                     uF = null !== (cF = AF[1]) && void 0 !== cF ? cF : AF[0];
-                   return null !== (IF = null === (KF = /^vulkan [\d.]+ \((.*)\)$/i.exec(uF)) || void 0 === KF ? void 0 : KF[1]) && void 0 !== IF ? IF : uF.replace(/^angle metal renderer:\s*/i, "")
+                   const as = /^angle \((.*)\)$/i.exec(ss);
+                   if (!as) return ss;
+                   const Ys = as[1].split(", "),
+                     bs = null !== (Ms = Ys[1]) && void 0 !== Ms ? Ms : Ys[0];
+                   return null !== (qs = null === (Ps = /^vulkan [\d.]+ \((.*)\)$/i.exec(bs)) || void 0 === Ps ? void 0 : Ps[1]) && void 0 !== qs ? qs : bs.replace(/^angle metal renderer:\s*/i, "")
```

#### 1626. `bundles/bloxd.io/main.js` (Changed code · before: `L19083-L19085` → after: `L19099-L19101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19099-L19101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L19099-L19101) · [Before (L19083-L19085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L19083-L19085)

```diff
-                 sF = (0, bF.m)(KF),
-                 AF = `${void 0===sF?"":`:${sF}`}${IF?":similar":""}`;
-               return `${KF.replace(/\(0x[0-9a-f]+\)/gi,"").replace(/\((r|tm)\)|[\xae\u2122]/gi,"").toLowerCase().replace(/[^a-z0-9.-]+/g,"_").replace(/^_+|_+$/g,"").slice(0,64-AF.length)}${AF}`
+                 as = (0, vs.m)(Ps),
+                 Ys = `${void 0===as?"":`:${as}`}${qs?":similar":""}`;
+               return `${Ps.replace(/\(0x[0-9a-f]+\)/gi,"").replace(/\((r|tm)\)|[\xae\u2122]/gi,"").toLowerCase().replace(/[^a-z0-9.-]+/g,"_").replace(/^_+|_+$/g,"").slice(0,64-Ys.length)}${Ys}`
```

#### 1627. `bundles/bloxd.io/main.js` (Changed code · before: `L19089` → after: `L19105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L19105) · [Before (L19089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L19089)

```diff
-               return `webgpu:${FF(cF.vendor)}:${FF(cF.architecture)}`.slice(0, 64)
+               return `webgpu:${ss(Ms.vendor)}:${ss(Ms.architecture)}`.slice(0, 64)
```

#### 1628. `bundles/bloxd.io/main.js` (Changed code · before: `L19093` → after: `L19109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L19109) · [Before (L19093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L19093)

```diff
-         }, , , (FF, cF, IF) => {
+         }, , , , , , , , , (ss, Ms, qs) => {
```

#### 1629. `bundles/bloxd.io/main.js` (Changed code · before: `L19096-L19098` → after: `L19113-L19114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19113-L19114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L19113-L19114) · [Before (L19096-L19098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L19096-L19098)

```diff
-             i: () => VF,
-             l: () => QF,
-             m: () => tF
+             g: () => os,
+             k: () => Zs
```

#### 1630. `bundles/bloxd.io/main.js` (Changed code · before: `L19100-L19105` → after: `L19116-L19121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19116-L19121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L19116-L19121) · [Before (L19100-L19105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L19100-L19105)

```diff
-           var KF = IF(964),
-             sF = IF(975),
-             AF = IF(934),
-             uF = IF(120),
-             iF = IF(949),
-             bF = IF(971);
+           var Ps = qs(990),
+             as = qs(1001),
+             Ys = qs(964),
+             bs = qs(90),
+             gs = qs(976),
+             vs = qs(998);
```

#### 1631. `bundles/bloxd.io/main.js` (Changed code · before: `L19107` → after: `L19123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L19123) · [Before (L19107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L19107)

```diff
-             rF = new Set(Object.values(KF.c).flatMap((FF => FF.filter((FF => {
+             zs = new Set(Object.values(Ps.d).flatMap((ss => ss.filter((ss => {
```

#### 1632. `bundles/bloxd.io/main.js` (Changed code · before: `L19109` → after: `L19125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L19125) · [Before (L19109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L19109)

```diff
-               return KF.e.includes(cF)
+               return Ps.g.includes(Ms)
```

#### 1633. `bundles/bloxd.io/main.js` (Changed code · before: `L19114` → after: `L19130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L19130) · [Before (L19114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L19114)

```diff
-             GF = new bF.b(sF.i, "iosLowMemMsaaFlagOnAt"),
+             Xs = new vs.e(as.k, "iosLowMemMsaaFlagOnAt"),
```

#### 1634. `bundles/bloxd.io/main.js` (Changed code · before: `L19123` → after: `L19139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L19139) · [Before (L19123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L19123)

```diff
-             } = (0, iF.i)();
+             } = (0, gs.j)();
```

#### 1635. `bundles/bloxd.io/main.js` (Changed code · before: `L19125` → after: `L19141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L19141) · [Before (L19125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L19125)

```diff
-               return rF.has((0, KF.f)(FF, cF, IF))
+               return zs.has((0, Ps.i)(ss, Ms, qs))
```

#### 1636. `bundles/bloxd.io/main.js` (Changed code · before: `L19140` → after: `L19156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L19156) · [Before (L19140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L19140)

```diff
-             return void 0 === zF && (zF = QF() && "msaa_off" === AF.b.ios_lowmem_msaa_v1), zF
+             return void 0 === Os && (Os = os() && "msaa_off" === Ys.e.ios_lowmem_msaa_v1), Os
```

#### 1637. `bundles/bloxd.io/main.js` (Changed code · before: `L19145` → after: `L19161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L19161) · [Before (L19145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L19145)

```diff
-             return !!kF && (null !== (FF = BF()) && void 0 !== FF ? FF : SF() && GF.on())
+             return !!ds && (null !== (ss = is()) && void 0 !== ss ? ss : ts() && Xs.on())
```

#### 1638. `bundles/bloxd.io/main.js` (Changed code · before: `L19151` → after: `L19167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L19167) · [Before (L19151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L19151)

```diff
-         }, , , , , , , , , (FF, cF, IF) => {
+         }, , , , (ss, Ms, qs) => {
```

#### 1639. `bundles/bloxd.io/main.js` (Changed code · before: `L19153-L19157` → after: `L19169-L19173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19169-L19173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L19169-L19173) · [Before (L19153-L19157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L19153-L19157)

```diff
-             b: () => iF,
-             c: () => QF,
-             d: () => kF,
-             g: () => bF,
-             i: () => GF
+             e: () => gs,
+             i: () => os,
+             j: () => ds,
+             m: () => vs,
+             p: () => Xs
```

#### 1640. `bundles/bloxd.io/main.js` (Changed code · before: `L19159-L19161` → after: `L19175-L19177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19175-L19177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L19175-L19177) · [Before (L19159-L19161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L19159-L19161)

```diff
-           var KF = IF(938),
-             sF = IF(49),
-             AF = IF(943);
+           var Ps = qs(968),
+             as = qs(36),
+             Ys = qs(973);
```

#### 1641. `bundles/bloxd.io/main.js` (Changed code · before: `L19165-L19166` → after: `L19181-L19182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19181-L19182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L19181-L19182) · [Before (L19165-L19166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L19165-L19166)

```diff
-               const IF = AF.Y[FF].bucketWeights;
-               return (0, KF.b)(IF, cF, FF)
+               const qs = Ys.fb[ss].bucketWeights;
+               return (0, Ps.c)(qs, Ms, ss)
```

#### 1642. `bundles/bloxd.io/main.js` (Changed code · before: `L19168` → after: `L19184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L19184) · [Before (L19168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L19168)

```diff
-               const cF = `ab_p_${FF}`;
+               const Ms = `ab_p_${ss}`;
```

#### 1643. `bundles/bloxd.io/main.js` (Changed code · before: `L19171` → after: `L19187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L19187) · [Before (L19171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L19171)

```diff
-                 IF = parseFloat(sF.g.getItem(cF))
+                 qs = parseFloat(as.h.getItem(Ms))
```

#### 1644. `bundles/bloxd.io/main.js` (Changed code · before: `L19173` → after: `L19189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L19189) · [Before (L19173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L19173)

```diff
-                 console.error(`Failed to parse user percentile for "${FF}", defaulting to a random percentile:`, KF)
+                 console.error(`Failed to parse user percentile for "${ss}", defaulting to a random percentile:`, Ps)
```

#### 1645. `bundles/bloxd.io/main.js` (Changed code · before: `L19175` → after: `L19191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L19191) · [Before (L19175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L19175)

```diff
-               return (isNaN(IF) || IF < 0 || IF >= 1) && (IF = Math.random()), sF.g.setItem(cF, IF), IF
+               return (isNaN(qs) || qs < 0 || qs >= 1) && (qs = Math.random()), as.h.setItem(Ms, qs), qs
```

#### 1646. `bundles/bloxd.io/main.js` (Changed code · before: `L19180` → after: `L19196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L19196) · [Before (L19180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L19180)

```diff
-             for (const cF in AF.Y) FF[cF] = uF(cF);
+             for (const Ms in Ys.fb) ss[Ms] = bs(Ms);
```

#### 1647. `bundles/bloxd.io/main.js` (Changed code · before: `L19185` → after: `L19201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L19201) · [Before (L19185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L19185)

```diff
-             const cF = AF.Y[FF].bucketWeights;
+             const Ms = Ys.fb[ss].bucketWeights;
```

#### 1648. `bundles/bloxd.io/main.js` (Changed code · before: `L19194` → after: `L19210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L19210) · [Before (L19194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L19194)

```diff
-             return `ab_exposed_${FF}`
+             return `ab_exposed_${ss}`
```

#### 1649. `bundles/bloxd.io/main.js` (Changed code · before: `L19198` → after: `L19214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L19214) · [Before (L19198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L19198)

```diff
-             oF.add(FF), sF.g.setItem(rF(FF), !0)
+             Fs.add(ss), as.h.setItem(zs(ss), !0)
```

#### 1650. `bundles/bloxd.io/main.js` (Changed code · before: `L19202` → after: `L19218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L19218) · [Before (L19202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L19202)

```diff
-             return oF.has(FF) || !0 === sF.g.getItem(rF(FF))
+             return Fs.has(ss) || !0 === as.h.getItem(zs(ss))
```

#### 1651. `bundles/bloxd.io/main.js` (Changed code · before: `L19213` → after: `L19229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L19229) · [Before (L19213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L19213)

```diff
-             let sF = 0;
+             let as = 0;
```

#### 1652. `bundles/bloxd.io/main.js` (Changed code · before: `L19215-L19216` → after: `L19231-L19232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19231-L19232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L19231-L19232) · [Before (L19215-L19216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L19215-L19216)

```diff
-               if (sF += FF[AF], FF[AF] > 0 && cF <= sF / KF) return AF;
-             throw new Error(`Failed to determine A/B testing bucket: test key=${IF} user percentile=${cF} bucket weights=${JSON.stringify(FF)}`)
+               if (as += ss[Ys], ss[Ys] > 0 && Ms <= as / Ps) return Ys;
+             throw new Error(`Failed to determine A/B testing bucket: test key=${qs} user percentile=${Ms} bucket weights=${JSON.stringify(ss)}`)
```

#### 1653. `bundles/bloxd.io/main.js` (Changed code · before: `L19219` → after: `L19235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L19235) · [Before (L19219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L19219)

```diff
-             b: () => KF
+             c: () => Ps
```

#### 1654. `bundles/bloxd.io/main.js` (Changed code · before: `L19227-L19233` → after: `L19244-L19248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19244-L19248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L19244-L19248) · [Before (L19227-L19233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L19227-L19233)

```diff
-             F: () => iF,
-             H: () => uF,
-             K: () => VF,
-             O: () => bF,
-             R: () => oF,
-             S: () => rF,
-             V: () => fF,
+             E: () => os,
+             I: () => Os,
+             M: () => Ds,
+             P: () => gs,
+             T: () => bs,
```

#### 1655. `bundles/bloxd.io/main.js` (Changed code · before: `L19238-L19243` → after: `L19254-L19260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19254-L19260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L19254-L19260) · [Before (L19238-L19243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L19238-L19243)

```diff
-             g: () => SF,
-             k: () => RF,
-             l: () => tF,
-             m: () => pF,
-             o: () => YF,
-             p: () => kF,
+             cb: () => Ws,
+             eb: () => as,
+             f: () => ts,
+             fb: () => Es,
+             gb: () => Ps,
+             j: () => Us,
+             n: () => Zs,
```

#### 1656. `bundles/bloxd.io/main.js` (Changed code · before: `L19247` → after: `L19263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L19263) · [Before (L19247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L19247)

```diff
-             z: () => zF
+             w: () => ds
```

#### 1657. `bundles/bloxd.io/main.js` (Changed code · before: `L19249` → after: `L19265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L19265) · [Before (L19249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L19249)

```diff
-           const sF = "firefox_exempt",
+           const as = "firefox_exempt",
```

#### 1658. `bundles/bloxd.io/main.js` (Changed code · before: `L19373` → after: `L19389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L19389) · [Before (L19373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L19373)

```diff
-                 ccuAnalyticsOtherLabels: ["game_name_with_variation", "Ir"],
+                 ccuAnalyticsOtherLabels: ["game_name_with_variation", "xF"],
```

#### 1659. `bundles/bloxd.io/main.js` (Changed code · before: `L19419` → after: `L19435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L19435) · [Before (L19419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L19419)

```diff
-                 extraLabelValues: [sF]
+                 extraLabelValues: [as]
```

#### 1660. `bundles/bloxd.io/main.js` (Changed code · before: `L19444` → after: `L19460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L19460) · [Before (L19444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L19444)

```diff
-                 ccuAnalyticsOtherLabels: ["ir", "cr"]
+                 ccuAnalyticsOtherLabels: ["fF", "kF"]
```

#### 1661. `bundles/bloxd.io/main.js` (Changed code · before: `L19464` → after: `L19480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L19480) · [Before (L19464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L19464)

```diff
-                 ccuAnalyticsOtherLabels: ["ir", "cr"]
+                 ccuAnalyticsOtherLabels: ["fF", "kF"]
```

#### 1662. `bundles/bloxd.io/main.js` (Changed code · before: `L19484` → after: `L19500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L19500) · [Before (L19484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L19484)

```diff
-                 ccuAnalyticsOtherLabels: ["ir", "cr"],
+                 ccuAnalyticsOtherLabels: ["fF", "kF"],
```

#### 1663. `bundles/bloxd.io/main.js` (Changed code · before: `L19505` → after: `L19521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L19521) · [Before (L19505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L19505)

```diff
-                 ccuAnalyticsOtherLabels: ["vo"],
+                 ccuAnalyticsOtherLabels: ["nF"],
```

#### 1664. `bundles/bloxd.io/main.js` (Changed code · before: `L19537` → after: `L19553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L19553) · [Before (L19537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L19537)

```diff
-                 ccuAnalyticsOtherLabels: ["vo"],
+                 ccuAnalyticsOtherLabels: ["nF"],
```

#### 1665. `bundles/bloxd.io/main.js` (Changed code · before: `L19558` → after: `L19574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L19574) · [Before (L19558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L19558)

```diff
-                 ccuAnalyticsOtherLabels: ["Kr"]
+                 ccuAnalyticsOtherLabels: ["LF"]
```

#### 1666. `bundles/bloxd.io/main.js` (Changed code · before: `L19578` → after: `L19594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L19594) · [Before (L19578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L19578)

```diff
-                 ccuAnalyticsOtherLabels: ["Ar", "site_used"],
+                 ccuAnalyticsOtherLabels: ["lF", "site_used"],
```

#### 1667. `bundles/bloxd.io/main.js` (Changed code · before: `L19599` → after: `L19615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L19615) · [Before (L19599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L19599)

```diff
-                 ccuAnalyticsOtherLabels: ["Ar", "site_used"],
+                 ccuAnalyticsOtherLabels: ["lF", "site_used"],
```

#### 1668. `bundles/bloxd.io/main.js` (Changed code · before: `L19620` → after: `L19636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L19636) · [Before (L19620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L19620)

```diff
-                 ccuAnalyticsOtherLabels: ["Ar", "site_used"],
+                 ccuAnalyticsOtherLabels: ["lF", "site_used"],
```

#### 1669. `bundles/bloxd.io/main.js` (Changed code · before: `L19711` → after: `L19727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L19727) · [Before (L19711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L19711)

```diff
-                 ccuAnalyticsOtherLabels: ["ir", "cr"],
+                 ccuAnalyticsOtherLabels: ["fF", "kF"],
```

#### 1670. `bundles/bloxd.io/main.js` (Changed code · before: `L19737` → after: `L19753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L19753) · [Before (L19737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L19737)

```diff
-                 ccuAnalyticsOtherLabels: ["site_used", "vo"],
+                 ccuAnalyticsOtherLabels: ["site_used", "nF"],
```

#### 1671. `bundles/bloxd.io/main.js` (Changed code · before: `L19759` → after: `L19775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L19775) · [Before (L19759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L19759)

```diff
-                 ccuAnalyticsOtherLabels: ["qr", "Pr"],
+                 ccuAnalyticsOtherLabels: ["vz", "Fz"],
```

#### 1672. `bundles/bloxd.io/main.js` (Changed code · before: `L19786` → after: `L19802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L19802) · [Before (L19786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L19786)

```diff
-                 ccuAnalyticsOtherLabels: ["vo"],
+                 ccuAnalyticsOtherLabels: ["nF"],
```

#### 1673. `bundles/bloxd.io/main.js` (Changed code · before: `L19817` → after: `L19833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L19833) · [Before (L19817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L19817)

```diff
-                 ccuAnalyticsOtherLabels: ["site_used", "vo"],
+                 ccuAnalyticsOtherLabels: ["site_used", "nF"],
```

#### 1674. `bundles/bloxd.io/main.js` (Changed code · before: `L19839` → after: `L19855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L19855) · [Before (L19839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L19839)

```diff
-                 ccuAnalyticsOtherLabels: ["site_used", "vo"],
+                 ccuAnalyticsOtherLabels: ["site_used", "nF"],
```

#### 1675. `bundles/bloxd.io/main.js` (Changed code · before: `L19861` → after: `L19877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L19877) · [Before (L19861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L19861)

```diff
-                 ccuAnalyticsOtherLabels: ["site_used", "vo"],
+                 ccuAnalyticsOtherLabels: ["site_used", "nF"],
```

#### 1676. `bundles/bloxd.io/main.js` (Changed code · before: `L19883` → after: `L19899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L19899) · [Before (L19883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L19883)

```diff
-                 ccuAnalyticsOtherLabels: ["site_used", "vo"],
+                 ccuAnalyticsOtherLabels: ["site_used", "nF"],
```

#### 1677. `bundles/bloxd.io/main.js` (Changed code · before: `L19905` → after: `L19921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L19921) · [Before (L19905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L19905)

```diff
-                 ccuAnalyticsOtherLabels: ["qr"],
+                 ccuAnalyticsOtherLabels: ["vz"],
```

#### 1678. `bundles/bloxd.io/main.js` (Changed code · before: `L19927` → after: `L19943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L19943) · [Before (L19927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L19927)

```diff
-                 ccuAnalyticsOtherLabels: ["qr"],
+                 ccuAnalyticsOtherLabels: ["vz"],
```

#### 1679. `bundles/bloxd.io/main.js` (Changed code · before: `L19954` → after: `L19970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L19970) · [Before (L19954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L19954)

```diff
-                 ccuAnalyticsOtherLabels: ["vo"],
+                 ccuAnalyticsOtherLabels: ["nF"],
```

#### 1680. `bundles/bloxd.io/main.js` (Changed code · before: `L19997` → after: `L20013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L20013) · [Before (L19997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L19997)

```diff
-                 ccuAnalyticsOtherLabels: ["qr", "cr"],
+                 ccuAnalyticsOtherLabels: ["vz", "kF"],
```

#### 1681. `bundles/bloxd.io/main.js` (Changed code · before: `L20045` → after: `L20061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L20061) · [Before (L20045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L20045)

```diff
-                 ccuAnalyticsOtherLabels: ["vo"],
+                 ccuAnalyticsOtherLabels: ["nF"],
```

#### 1682. `bundles/bloxd.io/main.js` (Changed code · before: `L20067` → after: `L20083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L20083) · [Before (L20067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L20067)

```diff
-                 ccuAnalyticsOtherLabels: ["site_used", "vo"],
+                 ccuAnalyticsOtherLabels: ["site_used", "nF"],
```

#### 1683. `bundles/bloxd.io/main.js` (Changed code · before: `L20178` → after: `L20194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L20194) · [Before (L20178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L20178)

```diff
-                 ccuAnalyticsOtherLabels: ["qr"],
+                 ccuAnalyticsOtherLabels: ["vz"],
```

#### 1684. `bundles/bloxd.io/main.js` (Changed code · before: `L20253` → after: `L20269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L20269) · [Before (L20253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L20253)

```diff
-                 ccuAnalyticsOtherLabels: ["vo"],
+                 ccuAnalyticsOtherLabels: ["nF"],
```

#### 1685. `bundles/bloxd.io/main.js` (Changed code · before: `L20280` → after: `L20296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L20296) · [Before (L20280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L20280)

```diff
-                 ccuAnalyticsOtherLabels: ["vo"],
+                 ccuAnalyticsOtherLabels: ["nF"],
```

#### 1686. `bundles/bloxd.io/main.js` (Changed code · before: `L20324` → after: `L20340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L20340) · [Before (L20324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L20324)

```diff
-                 ccuAnalyticsOtherLabels: ["vo"],
+                 ccuAnalyticsOtherLabels: ["nF"],
```

#### 1687. `bundles/bloxd.io/main.js` (Changed code · before: `L20367` → after: `L20383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L20383) · [Before (L20367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L20367)

```diff
-                 ccuAnalyticsOtherLabels: ["site_used", "vo"],
+                 ccuAnalyticsOtherLabels: ["site_used", "nF"],
```

#### 1688. `bundles/bloxd.io/main.js` (Changed code · before: `L20389` → after: `L20405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L20405) · [Before (L20389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L20389)

```diff
-                 ccuAnalyticsOtherLabels: ["vo"],
+                 ccuAnalyticsOtherLabels: ["nF"],
```

#### 1689. `bundles/bloxd.io/main.js` (Changed code · before: `L20411` → after: `L20427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L20427) · [Before (L20411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L20411)

```diff
-                 ccuAnalyticsOtherLabels: ["ir", "cr"],
+                 ccuAnalyticsOtherLabels: ["fF", "kF"],
```

#### 1690. `bundles/bloxd.io/main.js` (Changed code · before: `L20459` → after: `L20475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L20475) · [Before (L20459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L20459)

```diff
-                 ccuAnalyticsOtherLabels: ["site_used", "vo"],
+                 ccuAnalyticsOtherLabels: ["site_used", "nF"],
```

#### 1691. `bundles/bloxd.io/main.js` (Changed code · before: `L20481` → after: `L20497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L20497) · [Before (L20481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L20481)

```diff
-                 ccuAnalyticsOtherLabels: ["qr"],
+                 ccuAnalyticsOtherLabels: ["vz"],
```

#### 1692. `bundles/bloxd.io/main.js` (Changed code · before: `L20503` → after: `L20519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L20519) · [Before (L20503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L20503)

```diff
-                 ccuAnalyticsOtherLabels: ["cr", "site_used"],
+                 ccuAnalyticsOtherLabels: ["kF", "site_used"],
```

#### 1693. `bundles/bloxd.io/main.js` (Changed code · before: `L20530` → after: `L20546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L20546) · [Before (L20530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L20530)

```diff
-                 ccuAnalyticsOtherLabels: ["ir", "cr"],
+                 ccuAnalyticsOtherLabels: ["fF", "kF"],
```

#### 1694. `bundles/bloxd.io/main.js` (Changed code · before: `L20551` → after: `L20567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L20567) · [Before (L20551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L20551)

```diff
-                 ccuAnalyticsOtherLabels: ["vo"],
+                 ccuAnalyticsOtherLabels: ["nF"],
```

#### 1695. `bundles/bloxd.io/main.js` (Changed code · before: `L20621` → after: `L20637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L20637) · [Before (L20621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L20621)

```diff
-                 ccuAnalyticsOtherLabels: ["ir", "cr"],
+                 ccuAnalyticsOtherLabels: ["fF", "kF"],
```

#### 1696. `bundles/bloxd.io/main.js` (Changed code · before: `L20626` → after: `L20642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L20642) · [Before (L20626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L20626)

```diff
-         }, , , , , , (FF, cF, IF) => {
+         }, , , (ss, Ms, qs) => {
```

#### 1697. `bundles/bloxd.io/main.js` (Changed code · before: `L20628-L20630` → after: `L20644-L20646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20644-L20646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L20644-L20646) · [Before (L20628-L20630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L20628-L20630)

```diff
-             d: () => rF,
-             e: () => oF,
-             i: () => uF
+             c: () => zs,
+             f: () => Fs,
+             j: () => bs
```

#### 1698. `bundles/bloxd.io/main.js` (Changed code · before: `L20632-L20634` → after: `L20648-L20650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20648-L20650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L20648-L20650) · [Before (L20632-L20634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L20632-L20634)

```diff
-           var KF = IF(964),
-             sF = IF(120),
-             AF = IF(954);
+           var Ps = qs(990),
+             as = qs(90),
+             Ys = qs(982);
```

#### 1699. `bundles/bloxd.io/main.js` (Changed code · before: `L20646` → after: `L20662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L20662) · [Before (L20646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L20646)

```diff
-             return Math.min(FF.screenWidth, FF.screenHeight) >= KF.d ? FF.hardwareConcurrency >= bF ? "ipad_m" : "ipad" : iF.has((0, KF.f)(FF.screenWidth, FF.screenHeight, FF.devicePixelRatio)) ? "iphone_6gb" : "iphone"
+             return Math.min(ss.screenWidth, ss.screenHeight) >= Ps.e ? ss.hardwareConcurrency >= vs ? "ipad_m" : "ipad" : gs.has((0, Ps.i)(ss.screenWidth, ss.screenHeight, ss.devicePixelRatio)) ? "iphone_6gb" : "iphone"
```

#### 1700. `bundles/bloxd.io/main.js` (Changed code · before: `L20650` → after: `L20666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L20666) · [Before (L20650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L20650)

```diff
-             return "ios" !== (0, sF.getOperatingSystem)() ? "not_ios" : oF(uF())
+             return "ios" !== (0, as.getOperatingSystem)() ? "not_ios" : Fs(bs())
```

#### 1701. `bundles/bloxd.io/main.js` (Changed code · before: `L20652` → after: `L20668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L20668) · [Before (L20652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L20652)

```diff
-         }, , , , , (FF, cF, IF) => {
+         }, , , , , , (ss, Ms, qs) => {
```

#### 1702. `bundles/bloxd.io/main.js` (Changed code · before: `L20656` → after: `L20672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L20672) · [Before (L20656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L20656)

```diff
-             h: () => xF,
+             i: () => Ks,
```

#### 1703. `bundles/bloxd.io/main.js` (Changed code · before: `L20660-L20661` → after: `L20676-L20677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20676-L20677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L20676-L20677) · [Before (L20660-L20661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L20660-L20661)

```diff
-           var KF = IF(120),
-             sF = IF(958);
+           var Ps = qs(90),
+             as = qs(987);
```

#### 1704. `bundles/bloxd.io/main.js` (Changed code · before: `L20678` → after: `L20694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L20694) · [Before (L20678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L20678)

```diff
-               topLevel: !(0, sF.f)()
+               topLevel: !(0, as.h)()
```

#### 1705. `bundles/bloxd.io/main.js` (Changed code · before: `L20727` → after: `L20743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L20743) · [Before (L20727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L20727)

```diff
-             return "windows" === FF ? cF > 1 - oF : "macos" !== FF || (rF(cF, 1) || rF(cF, 2))
+             return "windows" === ss ? Ms > 1 - Fs : "macos" !== ss || (zs(Ms, 1) || zs(Ms, 2))
```

#### 1706. `bundles/bloxd.io/main.js` (Changed code · before: `L20740-L20741` → after: `L20756-L20757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20756-L20757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L20756-L20757) · [Before (L20740-L20741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L20740-L20741)

```diff
-                 let [cF, sF] = FF;
-                 return rF(IF, cF) && rF(KF, sF)
+                 let [Ms, as] = ss;
+                 return zs(qs, Ms) && zs(Ps, as)
```

#### 1707. `bundles/bloxd.io/main.js` (Changed code · before: `L20752-L20753` → after: `L20768-L20769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20768-L20769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L20768-L20769) · [Before (L20752-L20753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L20752-L20753)

```diff
-             const KF = "windows" === IF && FF.outerWidth < FF.availWidth ? YF : 0,
-               sF = Math.abs(FF.outerWidth - cF.screenWidth) <= 1 && Math.abs(FF.outerHeight - cF.screenHeight) <= 1,
+             const Ps = "windows" === qs && ss.outerWidth < ss.availWidth ? Bs : 0,
+               as = Math.abs(ss.outerWidth - Ms.screenWidth) <= 1 && Math.abs(ss.outerHeight - Ms.screenHeight) <= 1,
```

#### 1708. `bundles/bloxd.io/main.js` (Changed code · before: `L20756` → after: `L20772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L20772) · [Before (L20756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L20756)

```diff
-                 const uF = sF && Math.abs(FF.innerWidth * AF - cF.screenWidth) <= AF + 1 && Math.abs(FF.innerHeight * AF - cF.screenHeight) <= AF + 1,
+                 const bs = as && Math.abs(ss.innerWidth * Ys - Ms.screenWidth) <= Ys + 1 && Math.abs(ss.innerHeight * Ys - Ms.screenHeight) <= Ys + 1,
```

#### 1709. `bundles/bloxd.io/main.js` (Changed code · before: `L20765` → after: `L20781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L20781) · [Before (L20765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L20765)

```diff
-             var sF, AF;
+             var as, Ys;
```

#### 1710. `bundles/bloxd.io/main.js` (Changed code · before: `L20770` → after: `L20786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L20786) · [Before (L20770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L20770)

```diff
-             return void 0 === iF || 0 !== bF.length && !bF.includes(iF) ? null !== (sF = null !== (AF = bF.find((FF => 1 === FF || kF(uF / FF)))) && void 0 !== AF ? AF : bF[0]) && void 0 !== sF ? sF : 1 : iF
+             return void 0 === gs || 0 !== vs.length && !vs.includes(gs) ? null !== (as = null !== (Ys = vs.find((ss => 1 === ss || ds(bs / ss)))) && void 0 !== Ys ? Ys : vs[0]) && void 0 !== as ? as : 1 : gs
```

#### 1711. `bundles/bloxd.io/main.js` (Changed code · before: `L20779` → after: `L20795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L20795) · [Before (L20779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L20779)

```diff
-             const sF = AF(),
+             const as = Ys(),
```

#### 1712. `bundles/bloxd.io/main.js` (Changed code · before: `L20783` → after: `L20799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L20799) · [Before (L20783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L20783)

```diff
-               rF = zF(bF, oF) ? BF(iF, sF, bF) : void 0;
+               zs = Os(vs, Fs) ? is(gs, as, vs) : void 0;
```

#### 1713. `bundles/bloxd.io/main.js` (Changed code · before: `L20785-L20788` → after: `L20801-L20804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20801-L20804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L20801-L20804) · [Before (L20785-L20788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L20785-L20788)

```diff
-             void 0 !== rF && rF === JF(sF, iF, bF, oF) ? GF = {
-               scale: Math.round(sF.devicePixelRatio / rF * 1e4) / 1e4,
-               dpr: sF.devicePixelRatio
-             } : (null === (FF = VF) || void 0 === FF ? void 0 : FF.dpr) !== sF.devicePixelRatio && (GF = void 0);
+             void 0 !== zs && zs === Ds(as, gs, vs, Fs) ? Xs = {
+               scale: Math.round(as.devicePixelRatio / zs * 1e4) / 1e4,
+               dpr: as.devicePixelRatio
+             } : (null === (ss = Gs) || void 0 === ss ? void 0 : ss.dpr) !== as.devicePixelRatio && (Xs = void 0);
```

#### 1714. `bundles/bloxd.io/main.js` (Changed code · before: `L20824` → after: `L20840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L20840) · [Before (L20824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L20824)

```diff
-             return Math.min(cF.screenWidth, cF.screenHeight) * (null !== (FF = CF()) && void 0 !== FF ? FF : cF.devicePixelRatio / JF(cF, uF(), (0, KF.getOperatingSystem)(), (0, KF.isBlink)()))
+             return Math.min(Ms.screenWidth, Ms.screenHeight) * (null !== (ss = Hs()) && void 0 !== ss ? ss : Ms.devicePixelRatio / Ds(Ms, bs(), (0, Ps.getOperatingSystem)(), (0, Ps.isBlink)()))
```

#### 1715. `bundles/bloxd.io/main.js` (Changed code · before: `L20826` → after: `L20842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L20842) · [Before (L20826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L20826)

```diff
-         }, , , , (FF, cF, IF) => {
+         }, , , , , (ss, Ms, qs) => {
```

#### 1716. `bundles/bloxd.io/main.js` (Changed code · before: `L20835` → after: `L20851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L20851) · [Before (L20835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L20835)

```diff
-           function sF() {
+           function as() {
```

#### 1717. `bundles/bloxd.io/main.js` (Changed code · before: `L20843-L20844` → after: `L20859-L20860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20859-L20860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L20859-L20860) · [Before (L20843-L20844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L20843-L20844)

```diff
-             c: () => KF,
-             f: () => sF
+             d: () => Ps,
+             h: () => as
```

#### 1718. `bundles/bloxd.io/main.js` (Changed code · before: `L20846` → after: `L20862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L20862) · [Before (L20846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L20846)

```diff
-         }, , , , , , (FF, cF, IF) => {
+         }, , , (ss, Ms, qs) => {
```

#### 1719. `bundles/bloxd.io/main.js` (Changed code · before: `L20851` → after: `L20866-L20867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20866-L20867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L20866-L20867) · [Before (L20851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L20851)

```diff
-             f: () => uF
+             g: () => as,
+             i: () => bs
```

#### 1720. `bundles/bloxd.io/main.js` (Changed code · before: `L20865` → after: `L20881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L20881) · [Before (L20865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L20865)

```diff
-             sF = ["iphone_2_3gb", "ipad_2_3gb", "ipad_3gb"],
+             as = ["iphone_2_3gb", "ipad_2_3gb", "ipad_3gb"],
```

#### 1721. `bundles/bloxd.io/main.js` (Changed code · before: `L20869` → after: `L20885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L20885) · [Before (L20869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L20869)

```diff
-             return `${Math.min(FF,cF)}x${Math.max(FF,cF)}@${IF}`
+             return `${Math.min(ss,Ms)}x${Math.max(ss,Ms)}@${qs}`
```

#### 1722. `bundles/bloxd.io/main.js` (Changed code · before: `L20871` → after: `L20887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L20887) · [Before (L20871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L20871)

```diff
-         }, , , , , , , (FF, cF, IF) => {
+         }, , , , , , , , (ss, Ms, qs) => {
```

#### 1723. `bundles/bloxd.io/main.js` (Changed code · before: `L20873` → after: `L20889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L20889) · [Before (L20873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L20873)

```diff
-             b: () => sF
+             e: () => as
```

#### 1724. `bundles/bloxd.io/main.js` (Changed code · before: `L20875-L20876` → after: `L20891-L20892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20891-L20892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L20891-L20892) · [Before (L20875-L20876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L20875-L20876)

```diff
-           var KF = IF(49);
-           class sF {
+           var Ps = qs(36);
+           class as {
```

#### 1725. `bundles/bloxd.io/main.js` (Changed code · before: `L20882` → after: `L20898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L20898) · [Before (L20882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L20882)

```diff
-               return null !== (FF = this.answer) && void 0 !== FF ? FF : this.lastAnswerOn()
+               return null !== (ss = this.answer) && void 0 !== ss ? ss : this.lastAnswerOn()
```

#### 1726. `bundles/bloxd.io/main.js` (Changed code · before: `L20886` → after: `L20902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L20902) · [Before (L20886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L20886)

```diff
-                 null !== FF && (this.answer = FF, FF ? KF.g.setItem(this.storageKey, Date.now()) : KF.g.removeItem(this.storageKey))
+                 null !== ss && (this.answer = ss, ss ? Ps.h.setItem(this.storageKey, Date.now()) : Ps.h.removeItem(this.storageKey))
```

#### 1727. `bundles/bloxd.io/main.js` (Changed code · before: `L20890` → after: `L20906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L20906) · [Before (L20890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L20890)

```diff
-               const FF = KF.g.getItem(this.storageKey);
+               const ss = Ps.h.getItem(this.storageKey);
```

#### 1728. `bundles/bloxd.io/main.js` (Changed code · before: `L20894` → after: `L20910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L20910) · [Before (L20894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L20894)

```diff
-         }, , , , (FF, cF, IF) => {
+         }, , , (ss, Ms, qs) => {
```

#### 1729. `bundles/bloxd.io/main.js` (Changed code · before: `L20896` → after: `L20912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L20912) · [Before (L20896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L20896)

```diff
-             e: () => AF,
+             d: () => Ys,
```

#### 1730. `bundles/bloxd.io/main.js` (Changed code · before: `L20901-L20904` → after: `L20915-L20920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20915-L20920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L20915-L20920) · [Before (L20901-L20904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L20901-L20904)

```diff
-             l: () => oF,
-             p: () => rF,
-             t: () => iF,
-             v: () => GF
+             o: () => as,
+             r: () => vs,
+             v: () => Fs,
+             w: () => zs,
+             y: () => gs,
+             z: () => Xs
```

#### 1731. `bundles/bloxd.io/main.js` (Changed code · before: `L20907` → after: `L20923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L20923) · [Before (L20907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L20907)

```diff
-             sF = "ios_mid_frames_v1",
+             as = "ios_mid_frames_v1",
```

#### 1732. `bundles/bloxd.io/main.js` (Changed code · before: `L20915` → after: `L20931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L20931) · [Before (L20915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L20915)

```diff
-         }, , , , , (FF, cF, IF) => {
+         }, , (ss, Ms, qs) => {
```

#### 1733. `bundles/bloxd.io/main.js` (Changed code · before: `L20918` → after: `L20934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L20934) · [Before (L20918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L20918)

```diff
-             h: () => SF,
+             g: () => ts,
```

#### 1734. `bundles/bloxd.io/main.js` (Changed code · before: `L20920-L20921` → after: `L20936-L20937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20936-L20937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L20936-L20937) · [Before (L20920-L20921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L20920-L20921)

```diff
-             l: () => BF,
-             n: () => VF
+             o: () => is,
+             r: () => Gs
```

#### 1735. `bundles/bloxd.io/main.js` (Changed code · before: `L20923-L20925` → after: `L20939-L20941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20939-L20941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L20939-L20941) · [Before (L20923-L20925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L20923-L20925)

```diff
-           var KF = IF(874),
-             sF = IF(120),
-             AF = IF(49);
+           var Ps = qs(897),
+             as = qs(90),
+             Ys = qs(36);
```

#### 1736. `bundles/bloxd.io/main.js` (Changed code · before: `L20930` → after: `L20946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L20946) · [Before (L20930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L20930)

```diff
-             rF = `const kept = []\ntry {\n\twhile (kept.length < ${KF.t}) {\n\t\tkept.push(new WebAssembly.Memory({ initial: 1 }))\n\t}\n} catch {}\npostMessage(kept.length)\nclose()`;
+             zs = `const kept = []\ntry {\n\twhile (kept.length < ${Ps.x}) {\n\t\tkept.push(new WebAssembly.Memory({ initial: 1 }))\n\t}\n} catch {}\npostMessage(kept.length)\nclose()`;
```

#### 1737. `bundles/bloxd.io/main.js` (Changed code · before: `L20938` → after: `L20954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L20954) · [Before (L20938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L20938)

```diff
-               if ("chrome_os" !== (0, sF.getOperatingSystem)() || "undefined" === typeof Worker || "undefined" === typeof WebAssembly) return Promise.resolve();
+               if ("chrome_os" !== (0, as.getOperatingSystem)() || "undefined" === typeof Worker || "undefined" === typeof WebAssembly) return Promise.resolve();
```

#### 1738. `bundles/bloxd.io/main.js` (Changed code · before: `L20950` → after: `L20966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L20966) · [Before (L20950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L20950)

```diff
-                   kF = null, FF.terminate(), URL.revokeObjectURL(IF), QF = KF, KF > 0 && (YF = JF(), AF.g.setItem(bF, [KF, ...YF].slice(0, 2))), cF()
+                   ds = null, ss.terminate(), URL.revokeObjectURL(qs), os = Ps, Ps > 0 && (Bs = Ds(), Ys.h.setItem(vs, [Ps, ...Bs].slice(0, 2))), Ms()
```

#### 1739. `bundles/bloxd.io/main.js` (Changed code · before: `L20953` → after: `L20969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L20969) · [Before (L20953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L20953)

```diff
-                   null === (cF = kF) || void 0 === cF || cF("number" === typeof FF.data ? Math.min(FF.data, KF.t) : 0)
+                   null === (Ms = ds) || void 0 === Ms || Ms("number" === typeof ss.data ? Math.min(ss.data, Ps.x) : 0)
```

#### 1740. `bundles/bloxd.io/main.js` (Changed code · before: `L20967` → after: `L20983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L20983) · [Before (L20967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L20967)

```diff
-             const FF = AF.g.getItem(bF);
+             const ss = Ys.h.getItem(vs);
```

#### 1741. `bundles/bloxd.io/main.js` (Changed code · before: `L20983` → after: `L20999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L20999) · [Before (L20983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L20983)

```diff
-         }, , , , , , (FF, cF, IF) => {
+         }, , , , , (ss, Ms, qs) => {
```

#### 1742. `bundles/bloxd.io/main.js` (Changed code · before: `L20985-L20986` → after: `L21001-L21002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21001-L21002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L21001-L21002) · [Before (L20985-L20986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L20985-L20986)

```diff
-             c: () => sF,
-             f: () => AF
+             c: () => as,
+             g: () => Ys
```

#### 1743. `bundles/bloxd.io/main.js` (Changed code · before: `L20988-L20989` → after: `L21004-L21005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21004-L21005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L21004-L21005) · [Before (L20988-L20989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L20988-L20989)

```diff
-           var KF = IF(49);
-           const sF = "antiAliasing";
+           var Ps = qs(36);
+           const as = "antiAliasing";
```

#### 1744. `bundles/bloxd.io/main.js` (Changed code · before: `L20992` → after: `L21008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L21008) · [Before (L20992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L20992)

```diff
-             return null === KF.g.getItem(sF) || null === KF.g.getItem("pixelScale")
+             return null === Ps.h.getItem(as) || null === Ps.h.getItem("pixelScale")
```

#### 1745. `bundles/bloxd.io/main.js` (Changed code · before: `L20994` → after: `L21010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L21010) · [Before (L20994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L20994)

```diff
-         }, , (FF, cF, IF) => {
+         }, , , (ss, Ms, qs) => {
```

#### 1746. `bundles/bloxd.io/main.js` (Changed code · before: `L20996-L21004` → after: `L21012-L21016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21012-L21016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L21012-L21016) · [Before (L20996-L21004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L20996-L21004)

```diff
-             A: () => MF,
-             D: () => dF,
-             H: () => qF,
-             L: () => pF,
-             P: () => DF,
-             Q: () => TF,
-             T: () => aF,
-             e: () => eF,
-             f: () => GF,
+             C: () => xs,
+             F: () => ns,
+             c: () => cs,
+             d: () => Xs,
+             g: () => Bs,
```

#### 1747. `bundles/bloxd.io/main.js` (Changed code · before: `L21006` → after: `L21018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L21018) · [Before (L21006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L21006)

```diff
-             j: () => XF,
+             l: () => Ws,
```

#### 1748. `bundles/bloxd.io/main.js` (Changed code · before: `L21008` → after: `L21020-L21022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21020-L21022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L21020-L21022) · [Before (L21008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L21008)

```diff
-             o: () => xF,
+             p: () => ls,
+             q: () => Os,
+             r: () => Es,
```

#### 1749. `bundles/bloxd.io/main.js` (Changed code · before: `L21010` → after: `L21024-L21026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21024-L21026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L21024-L21026) · [Before (L21010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L21010)

```diff
-             w: () => zF
+             u: () => Is,
+             x: () => Qs,
+             z: () => Ss
```

#### 1750. `bundles/bloxd.io/main.js` (Changed code · before: `L21012-L21013` → after: `L21028-L21029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21028-L21029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L21028-L21029) · [Before (L21012-L21013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L21012-L21013)

```diff
-           var KF, sF = IF(440),
-             AF = IF(1001),
+           var Ps, as = qs(436),
+             Ys = qs(1018),
```

#### 1751. `bundles/bloxd.io/main.js` (Changed code · before: `L21015-L21018` → after: `L21031-L21034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21031-L21034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L21031-L21034) · [Before (L21015-L21018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L21015-L21018)

```diff
-             iF = IF(120),
-             bF = IF(996),
-             oF = IF(49),
-             rF = IF(789);
+             gs = qs(90),
+             vs = qs(1014),
+             Fs = qs(36),
+             zs = qs(808);
```

#### 1752. `bundles/bloxd.io/main.js` (Changed code · before: `L21024` → after: `L21040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L21040) · [Before (L21024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L21024)

```diff
-             return `${(0,iF.getBrowserName)()} ${String((0,iF.getBrowserVersion)()).split(".")[0]}`
+             return `${(0,gs.getBrowserName)()} ${String((0,gs.getBrowserVersion)()).split(".")[0]}`
```

#### 1753. `bundles/bloxd.io/main.js` (Changed code · before: `L21028` → after: `L21044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L21044) · [Before (L21028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L21028)

```diff
-             let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : oF.g.getItem(sF.xc);
+             let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Fs.h.getItem(as.yc);
```

#### 1754. `bundles/bloxd.io/main.js` (Changed code · before: `L21035` → after: `L21051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L21051) · [Before (L21035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L21035)

```diff
-                 }, oF.g.setItem(sF.xc, cF)), Date.now() - cF.at < AF.g) return cF
+                 }, Fs.h.setItem(as.yc, Ms)), Date.now() - Ms.at < Ys.i) return Ms
```

#### 1755. `bundles/bloxd.io/main.js` (Changed code · before: `L21037` → after: `L21053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L21053) · [Before (L21037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L21037)

```diff
-             return oF.g.removeItem(sF.xc), JF(["hidden", "visible"]), null
+             return Fs.h.removeItem(as.yc), Ds(["hidden", "visible"]), null
```

#### 1756. `bundles/bloxd.io/main.js` (Changed code · before: `L21042-L21045` → after: `L21058-L21061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21058-L21061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L21058-L21061) · [Before (L21042-L21045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L21042-L21045)

```diff
-             const sF = null !== (IF = oF.g.getItem(kF)) && void 0 !== IF ? IF : {};
-             oF.g.setItem(kF, {
-               ...sF,
-               [FF]: (null !== (KF = sF[FF]) && void 0 !== KF ? KF : 0) + cF
+             const as = null !== (qs = Fs.h.getItem(ds)) && void 0 !== qs ? qs : {};
+             Fs.h.setItem(ds, {
+               ...as,
+               [ss]: (null !== (Ps = as[ss]) && void 0 !== Ps ? Ps : 0) + Ms
```

#### 1757. `bundles/bloxd.io/main.js` (Changed code · before: `L21051` → after: `L21067`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L21067) · [Before (L21051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L21051)

```diff
-             const IF = null !== (cF = oF.g.getItem(kF)) && void 0 !== cF ? cF : {},
+             const qs = null !== (Ms = Fs.h.getItem(ds)) && void 0 !== Ms ? Ms : {},
```

#### 1758. `bundles/bloxd.io/main.js` (Changed code · before: `L21053-L21054` → after: `L21069-L21070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21069-L21070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L21069-L21070) · [Before (L21053-L21054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L21053-L21054)

```diff
-             for (const sF of FF) void 0 !== IF[sF] && (KF[sF] = IF[sF], delete IF[sF]);
-             return Object.keys(KF).length > 0 && (0 === Object.keys(IF).length ? oF.g.removeItem(kF) : oF.g.setItem(kF, IF)), KF
+             for (const as of ss) void 0 !== qs[as] && (Ps[as] = qs[as], delete qs[as]);
+             return Object.keys(Ps).length > 0 && (0 === Object.keys(qs).length ? Fs.h.removeItem(ds) : Fs.h.setItem(ds, qs)), Ps
```

#### 1759. `bundles/bloxd.io/main.js` (Changed code · before: `L21059` → after: `L21075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L21075) · [Before (L21059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L21059)

```diff
-             return null !== (cF = FF.holdStep) && void 0 !== cF ? cF : 1
+             return null !== (Ms = ss.holdStep) && void 0 !== Ms ? Ms : 1
```

#### 1760. `bundles/bloxd.io/main.js` (Changed code · before: `L21063` → after: `L21079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L21079) · [Before (L21063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L21063)

```diff
-             return "ios" === (0, iF.getOperatingSystem)() ? cF - FF.at < AF.g : cF - FF.at < AF.j[SF(FF) - 1]
+             return "ios" === (0, gs.getOperatingSystem)() ? Ms - ss.at < Ys.i : Ms - ss.at < Ys.m[ts(ss) - 1]
```

#### 1761. `bundles/bloxd.io/main.js` (Changed code · before: `L21065` → after: `L21081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L21081) · [Before (L21065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L21065)

```diff
-           const tF = oF.g.getItem(sF.xc),
+           const Zs = Fs.h.getItem(as.yc),
```

#### 1762. `bundles/bloxd.io/main.js` (Changed code · before: `L21067` → after: `L21083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L21083) · [Before (L21067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L21067)

```diff
-             pF = null === RF ? "none" : null !== (KF = RF.firstPage) && void 0 !== KF ? KF : "visible";
+             Qs = null === Us ? "none" : null !== (Ps = Us.firstPage) && void 0 !== Ps ? Ps : "visible";
```

#### 1763. `bundles/bloxd.io/main.js` (Changed code · before: `L21072` → after: `L21088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L21088) · [Before (L21072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L21072)

```diff
-             const IF = (0, bF.e)(),
+             const qs = (0, vs.i)(),
```

#### 1764. `bundles/bloxd.io/main.js` (Changed code · before: `L21080-L21081` → after: `L21096-L21097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21096-L21097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L21096-L21097) · [Before (L21080-L21081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L21080-L21081)

```diff
-             const KF = oF.g.setItem(sF.xc, function(FF, cF, IF) {
-               var KF, sF;
+             const Ps = Fs.h.setItem(as.yc, function(ss, Ms, qs) {
+               var Ps, as;
```

#### 1765. `bundles/bloxd.io/main.js` (Changed code · before: `L21084` → after: `L21100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L21100) · [Before (L21084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L21084)

```diff
-               const oF = null !== FF && IF - FF.at < uF.f ? (null !== (KF = FF.losses) && void 0 !== KF ? KF : 1) + 1 : 1,
+               const Fs = null !== ss && qs - ss.at < bs.i ? (null !== (Ps = ss.losses) && void 0 !== Ps ? Ps : 1) + 1 : 1,
```

#### 1766. `bundles/bloxd.io/main.js` (Changed code · before: `L21087` → after: `L21103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L21103) · [Before (L21087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L21087)

```diff
-                 kF = iF ? AF.j.length : GF ? rF : Math.min(rF + 1, AF.j.length);
+                 ds = gs ? Ys.m.length : Xs ? zs : Math.min(zs + 1, Ys.m.length);
```

#### 1767. `bundles/bloxd.io/main.js` (Changed code · before: `L21091` → after: `L21107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L21107) · [Before (L21091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L21091)

```diff
-                 firstPage: null === FF ? cF : null !== (sF = FF.firstPage) && void 0 !== sF ? sF : "visible",
+                 firstPage: null === ss ? Ms : null !== (as = ss.firstPage) && void 0 !== as ? as : "visible",
```

#### 1768. `bundles/bloxd.io/main.js` (Changed code · before: `L21128` → after: `L21144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L21144) · [Before (L21128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L21128)

```diff
-             return `${FF.vendor}/${FF.architecture}`
+             return `${ss.vendor}/${ss.architecture}`
```

#### 1769. `bundles/bloxd.io/main.js` (Changed code · before: `L21132` → after: `L21148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L21148) · [Before (L21132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L21132)

```diff
-             const FF = oF.g.getItem(rF.T);
+             const ss = Fs.h.getItem(zs.U);
```

#### 1770. `bundles/bloxd.io/main.js` (Changed code · before: `L21137-L21138` → after: `L21153-L21154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21153-L21154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L21153-L21154) · [Before (L21137-L21138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L21137-L21138)

```diff
-             const sF = DF.reloaded(cF, IF) && "visible" === fF((0, bF.i)());
-             return !(null === FF || !sF && !KF) && (function(FF) {
+             const as = Ss.reloaded(Ms, qs) && "visible" === Ws((0, vs.k)());
+             return !(null === ss || !as && !Ps) && (function(ss) {
```

#### 1771. `bundles/bloxd.io/main.js` (Changed code · before: `L21141` → after: `L21157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L21157) · [Before (L21141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L21141)

```diff
-               cF.includes(IF) || oF.g.setItem(rF.T, {
+               Ms.includes(qs) || Fs.h.setItem(zs.U, {
```

#### 1772. `bundles/bloxd.io/main.js` (Changed code · before: `L21158` → after: `L21174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L21174) · [Before (L21158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L21158)

```diff
-             return null === FF ? null : VF(FF, Date.now()) ? FF : null
+             return null === ss ? null : Gs(ss, Date.now()) ? ss : null
```

#### 1773. `bundles/bloxd.io/main.js` (Changed code · before: `L21164` → after: `L21180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L21180) · [Before (L21164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L21164)

```diff
-             return null !== cF && ("ios" !== (0, iF.getOperatingSystem)() || (null !== (FF = cF.losses) && void 0 !== FF ? FF : 1) > 1)
+             return null !== Ms && ("ios" !== (0, gs.getOperatingSystem)() || (null !== (ss = Ms.losses) && void 0 !== ss ? ss : 1) > 1)
```

#### 1774. `bundles/bloxd.io/main.js` (Changed code · before: `L21171` → after: `L21187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L21187) · [Before (L21171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L21171)

```diff
-               return [cF, null !== (IF = FF[cF]) && void 0 !== IF ? IF : null]
+               return [Ms, null !== (qs = ss[Ms]) && void 0 !== qs ? qs : null]
```

#### 1775. `bundles/bloxd.io/main.js` (Changed code · before: `L21182-L21183` → after: `L21198-L21199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21198-L21199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L21198-L21199) · [Before (L21182-L21183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L21182-L21183)

```diff
-               now: oF.g.getItem(sF.xc),
-               unreported: oF.g.getItem(kF)
+               now: Fs.h.getItem(as.yc),
+               unreported: Fs.h.getItem(ds)
```

#### 1776. `bundles/bloxd.io/main.js` (Changed code · before: `L21186` → after: `L21202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L21202) · [Before (L21186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L21186)

```diff
-         }, , , , , , , , (FF, cF, IF) => {
+         }, , , (ss, Ms, qs) => {
```

#### 1777. `bundles/bloxd.io/main.js` (Changed code · before: `L21191` → after: `L21206-L21207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21206-L21207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L21206-L21207) · [Before (L21191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L21191)

```diff
-             k: () => uF
+             k: () => Fs,
+             l: () => bs
```

#### 1778. `bundles/bloxd.io/main.js` (Changed code · before: `L21194` → after: `L21210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L21210) · [Before (L21194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L21194)

```diff
-             sF = null,
+             as = null,
```

#### 1779. `bundles/bloxd.io/main.js` (Changed code · before: `L21208` → after: `L21224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L21224) · [Before (L21208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L21208)

```diff
-             sF = FF
+             as = ss
```

#### 1780. `bundles/bloxd.io/main.js` (Changed code · before: `L21212` → after: `L21228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L21228) · [Before (L21212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L21212)

```diff
-             return sF
+             return as
```

#### 1781. `bundles/bloxd.io/main.js` (Changed code · before: `L21214` → after: `L21230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L21230) · [Before (L21214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L21214)

```diff
-         }, , , , , (FF, cF, IF) => {
+         }, , , , (ss, Ms, qs) => {
```

#### 1782. `bundles/bloxd.io/main.js` (Changed code · before: `L21216-L21218` → after: `L21232-L21233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21232-L21233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L21232-L21233) · [Before (L21216-L21218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L21216-L21218)

```diff
-             c: () => uF,
-             g: () => bF,
-             j: () => oF,
+             e: () => bs,
+             i: () => vs,
```

#### 1783. `bundles/bloxd.io/main.js` (Changed code · before: `L21220-L21221` → after: `L21235-L21237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21235-L21237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L21235-L21237) · [Before (L21220-L21221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L21220-L21221)

```diff
-             o: () => rF,
-             q: () => iF
+             q: () => Xs,
+             s: () => zs,
+             t: () => gs
```

#### 1784. `bundles/bloxd.io/main.js` (Changed code · before: `L21223-L21224` → after: `L21239-L21240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21239-L21240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L21239-L21240) · [Before (L21223-L21224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L21223-L21224)

```diff
-           var KF = IF(859),
-             sF = IF(450);
+           var Ps = qs(888),
+             as = qs(450);
```

#### 1785. `bundles/bloxd.io/main.js` (Changed code · before: `L21232-L21234` → after: `L21248-L21250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21248-L21250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L21248-L21250) · [Before (L21232-L21234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L21232-L21234)

```diff
-           const bF = 28 * sF.f,
-             oF = [sF.f, 7 * sF.f, bF];
-           KF.o.filter((FF => "not_ios" !== FF && "_unloaded" !== FF));
+           const vs = 28 * as.i,
+             Fs = [as.i, 7 * as.i, vs];
+           Ps.r.filter((ss => "not_ios" !== ss && "_unloaded" !== ss));
```

#### 1786. `bundles/bloxd.io/main.js` (Changed code · before: `L21241` → after: `L21257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L21257) · [Before (L21241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L21241)

```diff
-             return `${FF} ${cF}`
+             return `${ss} ${Ms}`
```

#### 1787. `bundles/bloxd.io/main.js` (Changed code · before: `L21243` → after: `L21259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L21259) · [Before (L21243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L21243)

```diff
-         }, , , , , , , (FF, cF, IF) => {
+         }, , , , , , , , , (ss, Ms, qs) => {
```

#### 1788. `bundles/bloxd.io/main.js` (Changed code · before: `L21248-L21254` → after: `L21264-L21270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21264-L21270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L21264-L21270) · [Before (L21248-L21254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L21248-L21254)

```diff
-           var KF = IF(147),
-             sF = IF(1001),
-             AF = IF(440),
-             uF = IF(949),
-             iF = IF(49),
-             bF = IF(988),
-             oF = IF(1016);
+           var Ps = qs(110),
+             as = qs(1018),
+             Ys = qs(436),
+             bs = qs(976),
+             gs = qs(36),
+             vs = qs(1011),
+             Fs = qs(1031);
```

#### 1789. `bundles/bloxd.io/main.js` (Changed code · before: `L21257` → after: `L21273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L21273) · [Before (L21257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L21257)

```diff
-             const FF = (0, uF.d)();
+             const ss = (0, bs.c)();
```

#### 1790. `bundles/bloxd.io/main.js` (Changed code · before: `L21264` → after: `L21280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L21280) · [Before (L21264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L21264)

```diff
-             const cF = (0, bF.w)();
+             const Ms = (0, vs.q)();
```

#### 1791. `bundles/bloxd.io/main.js` (Changed code · before: `L21269` → after: `L21285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L21285) · [Before (L21269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L21269)

```diff
-               causeSent: sF,
+               causeSent: as,
```

#### 1792. `bundles/bloxd.io/main.js` (Changed code · before: `L21281-L21283` → after: `L21297-L21299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21297-L21299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L21297-L21299) · [Before (L21281-L21283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L21281-L21283)

```diff
-             const IF = (0, KF.d)(FF, (0, sF.m)(cF, (0, bF.h)())),
-               uF = (0, bF.w)();
-             return !(void 0 === IF || null !== uF && uF.at >= IF.at) && (null === uF || !0 === uF.causeSent || void 0 === uF.reason && void 0 === uF.message || (0, oF.b)({
+             const qs = (0, Ps.b)(ss, (0, as.q)(Ms, (0, vs.g)())),
+               bs = (0, vs.q)();
+             return !(void 0 === qs || null !== bs && bs.at >= qs.at) && (null === bs || !0 === bs.causeSent || void 0 === bs.reason && void 0 === bs.message || (0, Fs.d)({
```

#### 1793. `bundles/bloxd.io/main.js` (Changed code · before: `L21288` → after: `L21304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L21304) · [Before (L21288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L21288)

```diff
-             }), iF.g.setItem(AF.xc, IF), !0)
+             }), gs.h.setItem(Ys.yc, qs), !0)
```

#### 1794. `bundles/bloxd.io/main.js` (Changed code · before: `L21290` → after: `L21306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L21306) · [Before (L21290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L21290)

```diff
-         }, , , , , , , , (FF, cF, IF) => {
+         }, , , , (ss, Ms, qs) => {
```

#### 1795. `bundles/bloxd.io/main.js` (Changed code · before: `L21292-L21295` → after: `L21308-L21311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21308-L21311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L21308-L21311) · [Before (L21292-L21295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L21292-L21295)

```diff
-             b: () => bF,
-             f: () => oF,
-             j: () => GF,
-             n: () => kF
+             d: () => vs,
+             h: () => Fs,
+             i: () => Xs,
+             l: () => ds
```

#### 1796. `bundles/bloxd.io/main.js` (Changed code · before: `L21297-L21300` → after: `L21313-L21316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21313-L21316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L21313-L21316) · [Before (L21297-L21300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L21297-L21300)

```diff
-           var KF = IF(440),
-             sF = IF(1001),
-             AF = IF(49),
-             uF = IF(988);
+           var Ps = qs(436),
+             as = qs(1018),
+             Ys = qs(36),
+             bs = qs(1011);
```

#### 1797. `bundles/bloxd.io/main.js` (Changed code · before: `L21304-L21305` → after: `L21320-L21321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21320-L21321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L21320-L21321) · [Before (L21304-L21305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L21304-L21305)

```diff
-             const cF = AF.g.getItem(iF);
-             ("number" !== typeof(null === cF || void 0 === cF ? void 0 : cF.at) || cF.browser !== FF.browser || cF.at <= FF.at) && AF.g.setItem(iF, FF)
+             const Ms = Ys.h.getItem(gs);
+             ("number" !== typeof(null === Ms || void 0 === Ms ? void 0 : Ms.at) || Ms.browser !== ss.browser || Ms.at <= ss.at) && Ys.h.setItem(gs, ss)
```

#### 1798. `bundles/bloxd.io/main.js` (Changed code · before: `L21311` → after: `L21327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L21327) · [Before (L21311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L21311)

```diff
-               browser: (0, uF.h)(),
+               browser: (0, bs.g)(),
```

#### 1799. `bundles/bloxd.io/main.js` (Changed code · before: `L21317` → after: `L21333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L21333) · [Before (L21317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L21317)

```diff
-               return AF.g.getItem(iF)
+               return Ys.h.getItem(gs)
```

#### 1800. `bundles/bloxd.io/main.js` (Changed code · before: `L21328` → after: `L21344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L21344) · [Before (L21328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L21328)

```diff
-             const FF = (0, uF.w)(),
+             const ss = (0, bs.q)(),
```

#### 1801. `bundles/bloxd.io/main.js` (Changed code · before: `L21330` → after: `L21346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L21346) · [Before (L21330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L21330)

```diff
-             null !== cF && AF.g.setItem(KF.xc, {
+             null !== Ms && Ys.h.setItem(Ps.yc, {
```

#### 1802. `bundles/bloxd.io/main.js` (Changed code · before: `L21335` → after: `L21351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L21351) · [Before (L21335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L21335)

```diff
-               const FF = AF.g.getItem(iF);
+               const ss = Ys.h.getItem(gs);
```

#### 1803. `bundles/bloxd.io/main.js` (Changed code · before: `L21337` → after: `L21353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L21353) · [Before (L21337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L21337)

```diff
-               AF.g.removeItem(iF);
+               Ys.h.removeItem(gs);
```

#### 1804. `bundles/bloxd.io/main.js` (Changed code · before: `L21339-L21340` → after: `L21355-L21356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21355-L21356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L21355-L21356) · [Before (L21339-L21340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L21339-L21340)

```diff
-               if ("object" !== typeof FF || cF.browser !== (0, uF.h)() || "number" !== typeof cF.at) return null;
-               return Date.now() - cF.at < sF.g ? cF : null
+               if ("object" !== typeof ss || Ms.browser !== (0, bs.g)() || "number" !== typeof Ms.at) return null;
+               return Date.now() - Ms.at < as.i ? Ms : null
```

#### 1805. `bundles/bloxd.io/main.js` (Changed code · before: `L21346` → after: `L21362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L21362) · [Before (L21346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L21346)

```diff
-               nu: !1
+               fb: !1
```

#### 1806. `bundles/bloxd.io/main.js` (Changed code · before: `L21353` → after: `L21369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L21369) · [Before (L21353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L21353)

```diff
-               nu: !0
+               fb: !0
```

#### 1807. `bundles/bloxd.io/main.js` (Changed code · before: `L21356` → after: `L21372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L21372) · [Before (L21356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L21356)

```diff
-         }, , (FF, cF, IF) => {
+         }, , , , , , (ss, Ms, qs) => {
```

#### 1808. `bundles/bloxd.io/main.js` (Changed code · before: `L21358-L21360` → after: `L21374-L21375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21374-L21375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L21374-L21375) · [Before (L21358-L21360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L21358-L21360)

```diff
-             c: () => aF,
-             f: () => pF,
-             i: () => MF,
+             e: () => ns,
+             h: () => Qs,
```

#### 1809. `bundles/bloxd.io/main.js` (Changed code · before: `L21363-L21364` → after: `L21378-L21380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21378-L21380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L21378-L21380) · [Before (L21363-L21364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L21363-L21364)

```diff
-             m: () => xF,
-             q: () => RF
+             p: () => Hs,
+             s: () => Ks,
+             t: () => Us
```

#### 1810. `bundles/bloxd.io/main.js` (Changed code · before: `L21366-L21373` → after: `L21382-L21388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21382-L21388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L21382-L21388) · [Before (L21366-L21373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L21366-L21373)

```diff
-           var KF = IF(440),
-             sF = IF(943),
-             AF = IF(1023),
-             uF = IF(1032),
-             iF = IF(934),
-             bF = IF(120),
-             oF = IF(1116),
-             rF = IF(1122),
+           var Ps = qs(436),
+             as = qs(973),
+             Ys = qs(1046),
+             bs = qs(1048),
+             gs = qs(964),
+             vs = qs(90),
+             Fs = qs(1125),
```

#### 1811. `bundles/bloxd.io/main.js` (Changed code · before: `L21375-L21382` → after: `L21390-L21398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21390-L21398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L21390-L21398) · [Before (L21375-L21382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L21375-L21382)

```diff
-             kF = IF(949),
-             QF = IF(1131),
-             YF = IF(49),
-             zF = IF(789),
-             BF = IF(1146),
-             JF = IF(1140);
-           (0, GF.l)((0, rF.i)() ? "guard" : (0, rF.l)() ? "packsOnly" : null);
-           const SF = !0 === YF.g.getItem(JF.e);
+             Xs = qs(1144),
+             ds = qs(976),
+             os = qs(1137),
+             Bs = qs(36),
+             Os = qs(808),
+             is = qs(1155),
+             Ds = qs(1152);
+           (0, Xs.i)((0, zs.d)() ? "guard" : (0, zs.e)() ? "packsOnly" : null);
+           const ts = !0 === Bs.h.getItem(Ds.e);
```

#### 1812. `bundles/bloxd.io/main.js` (Changed code · before: `L21387-L21391` → after: `L21403-L21407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21403-L21407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L21403-L21407) · [Before (L21387-L21391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L21387-L21391)

```diff
-           const tF = !BF.d && VF(iF.b.webgl_holdback_v1, SF) && !(uF.D && !0 === YF.g.getItem(zF.H)),
-             RF = KF.pc && !tF,
-             pF = KF.pc && !RF,
-             fF = iF.b.intel_gen9_lite_v1,
-             MF = VF(fF, SF) || !uF.D && VF(fF, SF, "wasm_webgpu_default"),
+           const Zs = !is.e && Gs(gs.e.webgl_holdback_v1, ts) && !(bs.J && !0 === Bs.h.getItem(Os.K)),
+             Us = Ps.sc && !Zs,
+             Qs = Ps.sc && !Us,
+             Ws = gs.e.intel_gen9_lite_v1,
+             Es = Gs(Ws, ts) || !bs.J && Gs(Ws, ts, "wasm_webgpu_default"),
```

#### 1813. `bundles/bloxd.io/main.js` (Changed code · before: `L21398` → after: `L21414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L21414) · [Before (L21398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L21398)

```diff
-                 if ((0, rF.e)(FF, cF, IF, KF)) return !0;
+                 if ((0, zs.c)(ss, Ms, qs, Ps)) return !0;
```

#### 1814. `bundles/bloxd.io/main.js` (Changed code · before: `L21400-L21402` → after: `L21416-L21418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21416-L21418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L21416-L21418) · [Before (L21400-L21402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L21400-L21402)

```diff
-                 const sF = (0, AF.e)(cF);
-                 return !(null !== sF && sF >= oF.c) || sF >= eF
-               }((0, bF.getOperatingSystem)(), navigator.userAgent, (0, rF.p)(), QF.f)
+                 const as = (0, Ys.g)(Ms);
+                 return !(null !== as && as >= Fs.c) || as >= cs
+               }((0, vs.getOperatingSystem)(), navigator.userAgent, (0, zs.i)(), os.h)
```

#### 1815. `bundles/bloxd.io/main.js` (Changed code · before: `L21411-L21412` → after: `L21427-L21428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21427-L21428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L21427-L21428) · [Before (L21411-L21412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L21411-L21412)

```diff
-               return IF ? null : "ipad" !== cF && "ipad_m" !== cF ? (0, AF.e)(FF) : null !== (KF = (0, oF.f)(FF)) && void 0 !== KF ? KF : 27
-             }(navigator.userAgent, (0, kF.d)(), (0, rF.p)()) : null
+               return qs ? null : "ipad" !== Ms && "ipad_m" !== Ms ? (0, Ys.g)(ss) : null !== (Ps = (0, Fs.h)(ss)) && void 0 !== Ps ? Ps : 27
+             }(navigator.userAgent, (0, ds.c)(), (0, zs.i)()) : null
```

#### 1816. `bundles/bloxd.io/main.js` (Changed code · before: `L21416-L21417` → after: `L21432-L21433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21432-L21433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L21432-L21433) · [Before (L21416-L21417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L21416-L21417)

```diff
-             const cF = iF.b.safari26_lite_v1;
-             return VF(cF, SF) || !sF.O.includes(FF) && VF(cF, SF, "iphone_lite_default") || !SF && sF.R.includes(FF)
+             const Ms = gs.e.safari26_lite_v1;
+             return Gs(Ms, ts) || !as.Z.includes(ss) && Gs(Ms, ts, "iphone_lite_default") || !ts && as._.includes(ss)
```

#### 1817. `bundles/bloxd.io/main.js` (Changed code · before: `L21421` → after: `L21437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L21437) · [Before (L21421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L21421)

```diff
-             return sF.S.includes(FF) && VF(iF.b.safari27_lite_v1, SF)
+             return as.ab.includes(ss) && Gs(gs.e.safari27_lite_v1, ts)
```

#### 1818. `bundles/bloxd.io/main.js` (Changed code · before: `L21428-L21429` → after: `L21444-L21445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21444-L21445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L21444-L21445) · [Before (L21428-L21429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L21428-L21429)

```diff
-               return Object.prototype.hasOwnProperty.call(sF.Y.gpu_class_webgl_v2_bifrost.bucketWeights, FF)
-             }(cF) ? iF.b.gpu_class_webgl_v2_bifrost : iF.b.gpu_class_webgl_v1;
+               return Object.prototype.hasOwnProperty.call(as.fb.gpu_class_webgl_v2_bifrost.bucketWeights, ss)
+             }(Ms) ? gs.e.gpu_class_webgl_v2_bifrost : gs.e.gpu_class_webgl_v1;
```

#### 1819. `bundles/bloxd.io/main.js` (Changed code · before: `L21432` → after: `L21448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L21448) · [Before (L21432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L21432)

```diff
-         }, , , , , (FF, cF, IF) => {
+         }, , , , , , , , , (ss, Ms, qs) => {
```

#### 1820. `bundles/bloxd.io/main.js` (Changed code · before: `L21434-L21435` → after: `L21450-L21451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21450-L21451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L21450-L21451) · [Before (L21434-L21435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L21434-L21435)

```diff
-             b: () => iF,
-             e: () => bF
+             c: () => gs,
+             g: () => vs
```

#### 1821. `bundles/bloxd.io/main.js` (Changed code · before: `L21437-L21439` → after: `L21453-L21455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21453-L21455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L21453-L21455) · [Before (L21437-L21439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L21437-L21439)

```diff
-           var KF = IF(867),
-             sF = IF(122),
-             AF = IF.n(sF);
+           var Ps = qs(891),
+             as = qs(99),
+             Ys = qs.n(as);
```

#### 1822. `bundles/bloxd.io/main.js` (Changed code · before: `L21444` → after: `L21460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L21460) · [Before (L21444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L21444)

```diff
-               const FF = `ios_app_${parseInt(IF,10)}`;
+               const ss = `ios_app_${parseInt(qs,10)}`;
```

#### 1823. `bundles/bloxd.io/main.js` (Changed code · before: `L21450-L21451` → after: `L21466-L21467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21466-L21467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L21466-L21467) · [Before (L21450-L21451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L21450-L21451)

```diff
-             const sF = cF.split(".")[0];
-             return KF.f.test(sF) ? sF : null
+             const as = Ms.split(".")[0];
+             return Ps.f.test(as) ? as : null
```

#### 1824. `bundles/bloxd.io/main.js` (Changed code · before: `L21460` → after: `L21476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L21476) · [Before (L21460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L21460)

```diff
-         }, , , , , , , , , (FF, cF, IF) => {
+         }, , (ss, Ms, qs) => {
```

#### 1825. `bundles/bloxd.io/main.js` (Changed code · before: `L21465-L21467` → after: `L21480-L21481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21480-L21481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L21480-L21481) · [Before (L21465-L21467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L21465-L21467)

```diff
-             j: () => TF,
-             l: () => pF,
-             o: () => qF,
+             k: () => ks,
+             m: () => xs,
```

#### 1826. `bundles/bloxd.io/main.js` (Changed code · before: `L21472` → after: `L21485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L21485) · [Before (L21472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L21472)

```diff
-             x: () => OF,
+             w: () => es,
```

#### 1827. `bundles/bloxd.io/main.js` (Changed code · before: `L21474` → after: `L21487-L21490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21487-L21490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L21487-L21490) · [Before (L21474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L21474)

```diff
-             D: () => ZF
+             C: () => hs,
+             D: () => Rs,
+             F: () => us,
+             J: () => Ns
```

#### 1828. `bundles/bloxd.io/main.js` (Changed code · before: `L21476-L21481` → after: `L21492-L21497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21492-L21497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L21492-L21497) · [Before (L21476-L21481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L21476-L21481)

```diff
-           var KF = IF(1041),
-             sF = IF(1064),
-             AF = IF(810),
-             uF = IF(1066),
-             iF = IF(1090),
-             bF = IF(120);
+           var Ps = qs(1057),
+             as = qs(1083),
+             Ys = qs(830),
+             bs = qs(1087),
+             gs = qs(1105),
+             vs = qs(90);
```

#### 1829. `bundles/bloxd.io/main.js` (Changed code · before: `L21486-L21491` → after: `L21502-L21507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21502-L21507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L21502-L21507) · [Before (L21486-L21491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L21486-L21491)

```diff
-           var rF = IF(1096);
-           var GF = IF(1110),
-             kF = IF(1046),
-             QF = IF(1101),
-             YF = IF(958),
-             zF = IF(1108);
+           var zs = qs(1107);
+           var Xs = qs(1121),
+             ds = qs(1065),
+             os = qs(1114),
+             Bs = qs(987),
+             Os = qs(1116);
```

#### 1830. `bundles/bloxd.io/main.js` (Changed code · before: `L21496` → after: `L21512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L21512) · [Before (L21496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L21496)

```diff
-             const KF = Number(null !== (IF = (0, sF.k)(FF, BF)) && void 0 !== IF ? IF : NaN);
+             const Ps = Number(null !== (qs = (0, as.r)(ss, is)) && void 0 !== qs ? qs : NaN);
```

#### 1831. `bundles/bloxd.io/main.js` (Changed code · before: `L21498` → after: `L21514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L21514) · [Before (L21498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L21498)

```diff
-             const AF = null === cF ? Math.floor(100 * Math.random()) : (uF = cF.id, (0, zF.e)("wasmClientBucket:" + uF) % 100);
+             const Ys = null === Ms ? Math.floor(100 * Math.random()) : (bs = Ms.id, (0, Os.b)("wasmClientBucket:" + bs) % 100);
```

#### 1832. `bundles/bloxd.io/main.js` (Changed code · before: `L21508-L21509` → after: `L21524-L21525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21524-L21525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L21524-L21525) · [Before (L21508-L21509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L21508-L21509)

```diff
-             const cF = null !== (FF = (0, QF.g)()) && void 0 !== FF ? FF : (0, GF.h)((0, kF.e)(), (0, kF.e)(), (0, kF.e)());
-             return (0, QF.l)(cF), cF
+             const Ms = null !== (ss = (0, os.k)()) && void 0 !== ss ? ss : (0, Xs.h)((0, ds.f)(), (0, ds.f)(), (0, ds.f)());
+             return (0, os.r)(Ms), Ms
```

#### 1833. `bundles/bloxd.io/main.js` (Changed code · before: `L21513` → after: `L21529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L21529) · [Before (L21513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L21513)

```diff
-             const IF = (0, QF.k)(FF);
+             const qs = (0, os.o)(ss);
```

#### 1834. `bundles/bloxd.io/main.js` (Changed code · before: `L21520` → after: `L21536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L21536) · [Before (L21520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L21520)

```diff
-                 const IF = Number(null !== (cF = (0, sF.k)(FF, BF)) && void 0 !== cF ? cF : NaN);
+                 const qs = Number(null !== (Ms = (0, as.r)(ss, is)) && void 0 !== Ms ? Ms : NaN);
```

#### 1835. `bundles/bloxd.io/main.js` (Changed code · before: `L21549` → after: `L21565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L21565) · [Before (L21549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L21549)

```diff
-             xF = sF.b,
+             Ks = as.d,
```

#### 1836. `bundles/bloxd.io/main.js` (Changed code · before: `L21558` → after: `L21574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L21574) · [Before (L21558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L21558)

```diff
-             return "wasm" === cF || "js" === cF ? cF : null
+             return "wasm" === Ms || "js" === Ms ? Ms : null
```

#### 1837. `bundles/bloxd.io/main.js` (Changed code · before: `L21565` → after: `L21581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L21581) · [Before (L21565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L21565)

```diff
-               outsideShare: !cF && FF.bucket >= (IF = FF.share, qF(IF) ? IF : tF)
+               outsideShare: !Ms && ss.bucket >= (qs = ss.share, Is(qs) ? qs : Zs)
```

#### 1838. `bundles/bloxd.io/main.js` (Changed code · before: `L21585` → after: `L21601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L21601) · [Before (L21585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L21585)

```diff
-             const sF = FF.hostname === fF,
+             const as = ss.hostname === Ws,
```

#### 1839. `bundles/bloxd.io/main.js` (Changed code · before: `L21612` → after: `L21628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L21628) · [Before (L21612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L21612)

```diff
-               reason: uF || iF ? "rule" : sF ? "staging" : "share"
+               reason: bs || gs ? "rule" : as ? "staging" : "share"
```

#### 1840. `bundles/bloxd.io/main.js` (Changed code · before: `L21624-L21625` → after: `L21640-L21641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21640-L21641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L21640-L21641) · [Before (L21624-L21625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L21624-L21625)

```diff
-             const IF = Number((0, sF.k)(FF, MF) || NaN);
-             return qF(IF) ? IF : cF
+             const qs = Number((0, as.r)(ss, Es) || NaN);
+             return Is(qs) ? qs : Ms
```

#### 1841. `bundles/bloxd.io/main.js` (Changed code · before: `L21637` → after: `L21653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L21653) · [Before (L21637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L21637)

```diff
-             const cF = (0, sF.g)(),
+             const Ms = (0, as.j)(),
```

#### 1842. `bundles/bloxd.io/main.js` (Changed code · before: `L21642` → after: `L21658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L21658) · [Before (L21642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L21642)

```diff
-                 }(cF, (0, YF.c)())))
+                 }(Ms, (0, Bs.d)())))
```

#### 1843. `bundles/bloxd.io/main.js` (Changed code · before: `L21645` → after: `L21661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L21661) · [Before (L21645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L21645)

```diff
-                 return null === IF && (0, rF.c)(FF, cF)
+                 return null === qs && (0, zs.b)(ss, Ms)
```

#### 1844. `bundles/bloxd.io/main.js` (Changed code · before: `L21649` → after: `L21665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L21665) · [Before (L21649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L21649)

```diff
-               GF = (0, KF.N)("wasm").filter((FF => !0 !== FF.unconfirmed)).length,
+               Xs = (0, Ps.K)("wasm").filter((ss => !0 !== ss.unconfirmed)).length,
```

#### 1845. `bundles/bloxd.io/main.js` (Changed code · before: `L21663` → after: `L21679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L21679) · [Before (L21663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L21663)

```diff
-                 killsDeclined: BF || null !== bF && "kills" === (0, sF.j)(eF, cF),
+                 killsDeclined: is || null !== vs && "kills" === (0, as.n)(cs, Ms),
```

#### 1846. `bundles/bloxd.io/main.js` (Changed code · before: `L21669` → after: `L21685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L21685) · [Before (L21669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L21669)

```diff
-             if (BF && (0, sF.e)(eF, "kills", cF), zF && GF >= 2 && "wasm" === (null === (FF = SF.rule) || void 0 === FF ? void 0 : FF.client)) {
+             if (is && (0, as.g)(cs, "kills", Ms), Os && Xs >= 2 && "wasm" === (null === (ss = ts.rule) || void 0 === ss ? void 0 : ss.client)) {
```

#### 1847. `bundles/bloxd.io/main.js` (Changed code · before: `L21682-L21684` → after: `L21698-L21700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21698-L21700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L21698-L21700) · [Before (L21682-L21684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L21682-L21684)

```diff
-           iF.e.noteClient(yF.choice);
-           const lF = "undefined" !== typeof window && (0, sF.q)((0, sF.r)(), DF, Date.now(), xF),
-             HF = "undefined" !== typeof window && "reload" === (0, KF.t)(),
+           gs.d.noteClient(ls.choice);
+           const As = "undefined" !== typeof window && (0, as.v)((0, as.x)(), Ss, Date.now(), Ks),
+             fs = "undefined" !== typeof window && "reload" === (0, Ps.u)(),
```

#### 1848. `bundles/bloxd.io/main.js` (Changed code · before: `L21688` → after: `L21704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L21704) · [Before (L21688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L21688)

```diff
-             const FF = (0, sF.r)(),
+             const ss = (0, as.x)(),
```

#### 1849. `bundles/bloxd.io/main.js` (Changed code · before: `L21690-L21691` → after: `L21706-L21707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21706-L21707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L21706-L21707) · [Before (L21690-L21691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L21690-L21691)

```diff
-             if (lF || (0, sF.q)(FF, DF, cF, xF) || HF && (0, sF.q)((0, sF.g)(), LF, cF, CF)) return !1;
-             if (!(0, sF.n)(DF, cF, xF)) return !1;
+             if (As || (0, as.v)(ss, Ss, Ms, Ks) || fs && (0, as.v)((0, as.j)(), ps, Ms, Hs)) return !1;
+             if (!(0, as.s)(Ss, Ms, Ks)) return !1;
```

#### 1850. `bundles/bloxd.io/main.js` (Changed code · before: `L21694` → after: `L21710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L21710) · [Before (L21694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L21694)

```diff
-               null === (IF = (0, sF.g)()) || void 0 === IF || IF.setItem(LF, String(cF))
+               null === (qs = (0, as.j)()) || void 0 === qs || qs.setItem(ps, String(Ms))
```

#### 1851. `bundles/bloxd.io/main.js` (Changed code · before: `L21710` → after: `L21726-L21728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21726-L21728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L21726-L21728) · [Before (L21710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L21710)

```diff
-             H: () => oc,
+             F: () => Gs,
+             I: () => XM,
+             J: () => bM,
```

#### 1852. `bundles/bloxd.io/main.js` (Changed code · before: `L21712-L21718` → after: `L21730-L21736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21730-L21736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L21730-L21736) · [Before (L21712-L21718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L21712-L21718)

```diff
-             N: () => UF,
-             O: () => lF,
-             S: () => zc,
-             U: () => EF,
-             Y: () => TF,
-             _: () => PF,
-             c: () => zF,
+             L: () => As,
+             M: () => iM,
+             Q: () => rs,
+             R: () => xs,
+             V: () => ks,
+             Z: () => Ls,
+             ab: () => ms,
```

#### 1853. `bundles/bloxd.io/main.js` (Changed code · before: `L21723` → after: `L21740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L21740) · [Before (L21723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L21723)

```diff
-             fb: () => NF,
+             h: () => fs,
```

#### 1854. `bundles/bloxd.io/main.js` (Changed code · before: `L21725-L21726` → after: `L21742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L21742) · [Before (L21725-L21726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L21725-L21726)

```diff
-             ib: () => wF,
-             l: () => nF,
+             k: () => Ns,
```

#### 1855. `bundles/bloxd.io/main.js` (Changed code · before: `L21730-L21731` → after: `L21746-L21747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21746-L21747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L21746-L21747) · [Before (L21730-L21731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L21730-L21731)

```diff
-             v: () => Ac,
-             x: () => Qc,
+             u: () => us,
+             y: () => gM,
```
