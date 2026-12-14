# Changed — Bundle Modifications Report (Part 007 / 098)

- **Updated at**: `2026-12-15T01:45 JST`
- **Part**: `7 / 98` (**407** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 006](part-006.md) · [Part 008 →](part-008.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/114.js` (bvbs3a.145410a6 → wzxp2c.0107583b · continued)

- **File**: `bundles/bloxd.io/chunks/js/114.js` (1277 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731)

#### 925. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L11328-L11329` → after: `L11428-L11429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R11428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L11428-L11429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L11428-L11429) · [Before (L11328-L11329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L11328-L11329)

```diff
-       ux = null !== (Hx = Gx(rx)) && void 0 !== Hx ? Hx : (() => {
-         const xx = dx.flatMap((xx => Array.from(rx(xx).matchAll(vx), (xx => `"${xx[2]}":`))));
+       Vp = null !== (gp = dp(Tp)) && void 0 !== gp ? gp : (() => {
+         const pp = rp.flatMap((pp => Array.from(Tp(pp).matchAll(zp), (pp => `"${pp[2]}":`))));
```

#### 926. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L11344` → after: `L11444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R11444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L11444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L11444) · [Before (L11344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L11344)

```diff
-     return null !== (Ex = null === (Hx = /^[ \t]*/.exec(xx)) || void 0 === Hx ? void 0 : Hx[0]) && void 0 !== Ex ? Ex : ""
+     return null !== (op = null === (gp = /^[ \t]*/.exec(pp)) || void 0 === gp ? void 0 : gp[0]) && void 0 !== op ? op : ""
```

#### 927. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L11363` → after: `L11463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R11463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L11463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L11463) · [Before (L11363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L11363)

```diff
-       return (null !== (Hx = null === (Kx = xx.replace(/\\`/g, "").match(/`/g)) || void 0 === Kx ? void 0 : Kx.length) && void 0 !== Hx ? Hx : 0) % 2 === 1 && (hx = !hx), rx || fx && Ex !== px ? xx : function(xx, Ex, Hx) {
+       return (null !== (gp = null === (Zp = pp.replace(/\\`/g, "").match(/`/g)) || void 0 === Zp ? void 0 : Zp.length) && void 0 !== gp ? gp : 0) % 2 === 1 && (bp = !bp), Tp || ap && op !== lp ? pp : function(pp, op, gp) {
```

#### 928. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L11384` → after: `L11484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R11484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L11484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L11484) · [Before (L11384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L11384)

```diff
-       (null !== (Bx = null === (ox = xx.replace(/\\`/g, "").match(/`/g)) || void 0 === ox ? void 0 : ox.length) && void 0 !== Bx ? Bx : 0) % 2 === 1 && (vx = !vx);
+       (null !== (Op = null === (Dp = pp.replace(/\\`/g, "").match(/`/g)) || void 0 === Dp ? void 0 : Dp.length) && void 0 !== Op ? Op : 0) % 2 === 1 && (zp = !zp);
```

#### 929. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L11388-L11389` → after: `L11488-L11489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R11488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L11488-L11489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L11488-L11489) · [Before (L11388-L11389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L11388-L11389)

```diff
-       const hx = null !== (fx = rx.slice(Ex + 1).find((xx => "" !== xx.trim()))) && void 0 !== fx ? fx : Hx;
-       return /^(?:[([`+-]|\/(?![/*]))/.test(hx.trim()) ? xx : xx.slice(0, xx.length - xx.trimStart().length) + px
+       const bp = null !== (ap = Tp.slice(op + 1).find((pp => "" !== pp.trim()))) && void 0 !== ap ? ap : gp;
+       return /^(?:[([`+-]|\/(?![/*]))/.test(bp.trim()) ? pp : pp.slice(0, pp.length - pp.trimStart().length) + lp
```

#### 930. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L11391` → after: `L11491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R11491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L11491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L11491) · [Before (L11391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L11391)

```diff
-     return Bx.trim() === xx.trim() && Ex.trim() !== xx.trim() ? Ex : Bx
+     return Op.trim() === pp.trim() && op.trim() !== pp.trim() ? op : Op
```

#### 931. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L11396` → after: `L11496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R11496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L11496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L11496) · [Before (L11396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L11396)

```diff
-     return null !== (Ex = xx.split("\n").find((xx => "" !== xx.trim()))) && void 0 !== Ex ? Ex : ""
+     return null !== (op = pp.split("\n").find((pp => "" !== pp.trim()))) && void 0 !== op ? op : ""
```

#### 932. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L11403` → after: `L11503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R11503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L11503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L11503) · [Before (L11403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L11403)

```diff
-       Hx.set(Bx, (null !== (Kx = Hx.get(Bx)) && void 0 !== Kx ? Kx : 0) + 1)
+       gp.set(Op, (null !== (Zp = gp.get(Op)) && void 0 !== Zp ? Zp : 0) + 1)
```

#### 933. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L11408` → after: `L11508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R11508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L11508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L11508) · [Before (L11408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L11408)

```diff
-       const xx = null !== (vx = Hx.get(Bx)) && void 0 !== vx ? vx : 0;
+       const pp = null !== (zp = gp.get(Op)) && void 0 !== zp ? zp : 0;
```

#### 934. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L11449` → after: `L11549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R11549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L11549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L11549) · [Before (L11449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L11449)

```diff
- }, 53657: (xx, Ex, Hx) => {
+ }, 54825: (pp, op, gp) => {
```

#### 935. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L11451` → after: `L11551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R11551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L11551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L11551) · [Before (L11451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L11451)

```diff
-     b: () => Sx,
+     d: () => Up,
```

#### 936. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L11453-L11456` → after: `L11553-L11556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R11553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L11553-L11556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L11553-L11556) · [Before (L11453-L11456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L11453-L11456)

```diff
-     h: () => Zx,
-     j: () => Yx,
-     l: () => dx,
-     m: () => Kx.p
+     f: () => qp,
+     i: () => ip,
+     k: () => rp,
+     m: () => Zp.m
```

#### 937. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L11458-L11460` → after: `L11558-L11560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R11558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L11558-L11560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L11558-L11560) · [Before (L11458-L11460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L11458-L11460)

```diff
-   var Kx = Hx(53665),
-     rx = Hx(53673),
-     vx = Hx(53652);
+   var Zp = gp(54829),
+     Tp = gp(54832),
+     zp = gp(54822);
```

#### 938. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L11493` → after: `L11593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R11593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L11593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L11593) · [Before (L11493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L11493)

```diff
-     return (0, vx.c)(xx.name).inputSchema.required.every((Ex => void 0 !== xx.args[Ex]))
+     return (0, zp.e)(pp.name).inputSchema.required.every((op => void 0 !== pp.args[op]))
```

#### 939. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L11497-L11498` → after: `L11597-L11598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R11597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L11597-L11598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L11597-L11598) · [Before (L11497-L11498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L11497-L11498)

```diff
-     const Hx = (0, Kx.m)(xx),
-       rx = (0, Kx.e)(Ex);
+     const gp = (0, Zp.j)(pp),
+       Tp = (0, Zp.d)(op);
```

#### 940. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L11507` → after: `L11607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R11607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L11607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L11607) · [Before (L11507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L11507)

```diff
-     for (const vx of (0, rx.g)(Ex)) Hx.push(...vx((0, Kx.d)(xx, Hx)));
+     for (const zp of (0, Tp.i)(op)) gp.push(...zp((0, Zp.c)(pp, gp)));
```

#### 941. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L11526` → after: `L11626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R11626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L11626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L11626) · [Before (L11526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L11526)

```diff
-       if ("export_game" !== fx.name && "switch_to_world_code" !== fx.name && !(0, vx.g)(fx.name) && !xx) Kx.set(`${fx.name} ${null!==(rx=fx.args.path)&&void 0!==rx?rx:""} ${null!==(Bx=fx.args.search)&&void 0!==Bx?Bx:""} ${null!==(ox=fx.args.name)&&void 0!==ox?ox:""}`, fx.source)
+       if ("export_game" !== ap.name && "switch_to_world_code" !== ap.name && !(0, zp.g)(ap.name) && !pp) Zp.set(`${ap.name} ${null!==(Tp=ap.args.path)&&void 0!==Tp?Tp:""} ${null!==(Op=ap.args.search)&&void 0!==Op?Op:""} ${null!==(Dp=ap.args.name)&&void 0!==Dp?Dp:""}`, ap.source)
```

#### 942. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L11556` → after: `L11656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R11656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L11656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L11656) · [Before (L11556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L11556)

```diff
- }, 53690: (xx, Ex, Hx) => {
+ }, 54851: (pp, op, gp) => {
```

#### 943. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L11558` → after: `L11658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R11658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L11658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L11658) · [Before (L11558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L11558)

```diff
-     d: () => Kx
+     b: () => Zp
```

#### 944. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L12155` → after: `L12255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R12255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L12255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L12255) · [Before (L12155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L12155)

```diff
- }, 53626: (xx, Ex, Hx) => {
+ }, 54802: (pp, op, gp) => {
```

#### 945. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L12157-L12159` → after: `L12257-L12258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R12257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L12257-L12258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L12257-L12258) · [Before (L12157-L12159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L12157-L12159)

```diff
-     b: () => ax,
-     f: () => Bx,
-     j: () => Xx,
+     e: () => vp,
+     g: () => Op,
```

#### 946. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L12161-L12162` → after: `L12260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R12260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L12260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L12260) · [Before (L12161-L12162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L12161-L12162)

```diff
-     m: () => Sx,
-     q: () => gx,
+     o: () => Bp,
```

#### 947. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L12164` → after: `L12262-L12264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R12262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L12262-L12264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L12262-L12264) · [Before (L12164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L12164)

```diff
-     s: () => qx
+     t: () => Xp,
+     x: () => mp,
+     y: () => np
```

#### 948. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L12166` → after: `L12266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R12266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L12266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L12266) · [Before (L12166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L12166)

```diff
-   var Kx = Hx(53517),
+   var Zp = gp(54693),
```

#### 949. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L12168` → after: `L12268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R12268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L12268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L12268) · [Before (L12168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L12168)

```diff
-     vx = Hx(7250);
+     zp = gp(7513);
```

#### 950. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L12176` → after: `L12276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R12276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L12276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L12276) · [Before (L12176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L12176)

```diff
-         stopsWhen: xx => `${xx} !== undefined && ${xx} !== false`,
+         stopsWhen: pp => `${pp} !== undefined && ${pp} !== false`,
```

#### 951. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L12180` → after: `L12280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R12280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L12280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L12280) · [Before (L12180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L12180)

```diff
-         stopsWhen: xx => `${xx} === false || ${xx} === null`,
+         stopsWhen: pp => `${pp} === false || ${pp} === null`,
```

#### 952. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L12184` → after: `L12284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R12284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L12284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L12284) · [Before (L12184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L12184)

```diff
-         stopsWhen: xx => `${xx} === "preventDamage"`,
+         stopsWhen: pp => `${pp} === "preventDamage"`,
```

#### 953. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L12197` → after: `L12297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R12297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L12297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L12297) · [Before (L12197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L12197)

```diff
-       hasErrors: (null !== (Ex = null === Kx || void 0 === Kx ? void 0 : Kx.length) && void 0 !== Ex ? Ex : 0) > 0
+       hasErrors: (null !== (op = null === Zp || void 0 === Zp ? void 0 : Zp.length) && void 0 !== op ? op : 0) > 0
```

#### 954. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L12207` → after: `L12307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R12307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L12307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L12307) · [Before (L12207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L12207)

```diff
-       wp: xx,
+       Il: pp,
```

#### 955. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L12214` → after: `L12314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R12314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L12314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L12314) · [Before (L12214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L12214)

```diff
-         wp: Hx,
+         Il: gp,
```

#### 956. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L12221` → after: `L12321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R12321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L12321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L12321) · [Before (L12221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L12221)

```diff
-       wp: Hx,
+       Il: gp,
```

#### 957. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L12252` → after: `L12352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R12352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L12352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L12352) · [Before (L12252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L12252)

```diff
-           for (const Bx of (null !== (vx = rx().getLeadingCommentRanges(xx, Hx.getFullStart())) && void 0 !== vx ? vx : []).reverse()) {
+           for (const Op of (null !== (zp = Tp().getLeadingCommentRanges(pp, gp.getFullStart())) && void 0 !== zp ? zp : []).reverse()) {
```

#### 958. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L12318` → after: `L12418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R12418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L12418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L12418) · [Before (L12318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L12318)

```diff
-     return /^\s*$/.test(rx) ? rx : `${null!==(Hx=null===(Kx=/^\s*/.exec(rx))||void 0===Kx?void 0:Kx[0])&&void 0!==Hx?Hx:""}\t`
+     return /^\s*$/.test(Tp) ? Tp : `${null!==(gp=null===(Zp=/^\s*/.exec(Tp))||void 0===Zp?void 0:Zp[0])&&void 0!==gp?gp:""}\t`
```

#### 959. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L12327-L12328` → after: `L12427-L12428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R12427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L12427-L12428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L12427-L12428) · [Before (L12327-L12328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L12327-L12328)

```diff
-       vx = /^[\w$"']+\s*:/.test(rx) && "" === xx.slice(dx(xx, Ex.getStart(Hx)), Ex.getStart(Hx)).trim() ? Kx.replace(/^\s*/, "\t") : `\t${Ex.getText(Hx)},`;
-     return /,\s*(?:\/\/.*)?$/.test(vx) ? vx : vx.replace(/(\s*(?:\/\/.*)?)$/, ",$1")
+       zp = /^[\w$"']+\s*:/.test(Tp) && "" === pp.slice(rp(pp, op.getStart(gp)), op.getStart(gp)).trim() ? Zp.replace(/^\s*/, "\t") : `\t${op.getText(gp)},`;
+     return /,\s*(?:\/\/.*)?$/.test(zp) ? zp : zp.replace(/(\s*(?:\/\/.*)?)$/, ",$1")
```

#### 960. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L12351` → after: `L12451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R12451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L12451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L12451) · [Before (L12351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L12351)

```diff
-       ox = null !== (Hx = Bx[Bx.length - 1]) && void 0 !== Hx ? Hx : vx[vx.length - 1];
+       Dp = null !== (gp = Op[Op.length - 1]) && void 0 !== gp ? gp : zp[zp.length - 1];
```

#### 961. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L12362` → after: `L12462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R12462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L12462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L12462) · [Before (L12362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L12362)

```diff
-     return 1 === cx.length ? hx : null
+     return 1 === Bp.length ? bp : null
```

#### 962. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L12373` → after: `L12473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R12473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L12473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L12473) · [Before (L12373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L12373)

```diff
-       wp: hx
+       Il: bp
```

#### 963. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L12382` → after: `L12482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R12482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L12482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L12482) · [Before (L12382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L12382)

```diff
-         for (let Kx = Ex; Sx.has(Hx); Kx++) Hx = `${xx}${Kx}`;
+         for (let Zp = op; Up.has(gp); Zp++) gp = `${pp}${Zp}`;
```

#### 964. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L12390` → after: `L12490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R12490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L12490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L12490) · [Before (L12390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L12390)

```diff
-         Yx.push(null === xx ? "undefined" : `...${xx}`);
+         ip.push(null === pp ? "undefined" : `...${pp}`);
```

#### 965. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L12394` → after: `L12494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R12494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L12494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L12494) · [Before (L12394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L12394)

```diff
-         Yx.push(null !== xx && void 0 !== xx ? xx : "undefined");
+         ip.push(null !== pp && void 0 !== pp ? pp : "undefined");
```

#### 966. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L12409` → after: `L12509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R12509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L12509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L12509) · [Before (L12409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L12409)

```diff
-           text: `(${[xx.getText(Ex),...ax].join(", ")})`
+           text: `(${[pp.getText(op),...vp].join(", ")})`
```

#### 967. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L12416` → after: `L12516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R12516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L12516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L12516) · [Before (L12416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L12416)

```diff
-           text: `${xx}${ax.join(", ")}`
+           text: `${pp}${vp.join(", ")}`
```

#### 968. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L12420-L12421` → after: `L12520-L12521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R12520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L12520-L12521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L12520-L12521) · [Before (L12420-L12421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L12420-L12421)

```diff
-     const Ax = `${vx}(${Yx.join(", ")})`,
-       Qx = ux(`${tx(cx)}Result`, 2),
+     const Fp = `${zp}(${ip.join(", ")})`,
+       yp = Vp(`${Rp(Bp)}Result`, 2),
```

#### 969. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L12423` → after: `L12523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R12523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L12523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L12523) · [Before (L12423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L12423)

```diff
-       Xx = ox.has(Kx) ? [Ax] : Fx ? [`const ${Qx} = ${Ax}`, `if (${Fx.stopsWhen(Qx)}) return ${Qx}`] : [`const ${Qx} = ${Ax}`],
+       Mp = Dp.has(Zp) ? [Fp] : kp ? [`const ${yp} = ${Fp}`, `if (${kp.stopsWhen(yp)}) return ${yp}`] : [`const ${yp} = ${Fp}`],
```

#### 970. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L12438` → after: `L12538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R12538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L12538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L12538) · [Before (L12438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L12438)

```diff
-               return rx().isIdentifier(Kx) && Ex.has(Kx.text) && xx.expression.getText(Hx).startsWith(`${Kx.text} `)
+               return Tp().isIdentifier(Zp) && op.has(Zp.text) && pp.expression.getText(gp).startsWith(`${Zp.text} `)
```

#### 971. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L12443` → after: `L12543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R12543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L12543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L12543) · [Before (L12443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L12443)

```diff
-               text: `return ${Qx}`
+               text: `return ${yp}`
```

#### 972. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L12450` → after: `L12550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R12550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L12550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L12550) · [Before (L12450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L12450)

```diff
-                 text: `${Kx.text} !== undefined ? ${Kx.text} : ${Qx}`
+                 text: `${Zp.text} !== undefined ? ${Zp.text} : ${yp}`
```

#### 973. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L12460` → after: `L12560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R12560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L12560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L12560) · [Before (L12460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L12460)

```diff
-           Kx = Bx ? Gx(xx, Bx.getStart(Ex)) : `${xx.slice(dx(xx,hx.getStart(Ex)),hx.getStart(Ex)).replace(/\S.*$/,"")}\t`,
+           Zp = Op ? dp(pp, Op.getStart(op)) : `${pp.slice(rp(pp,bp.getStart(op)),bp.getStart(op)).replace(/\S.*$/,"")}\t`,
```

#### 974. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L12462` → after: `L12562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R12562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L12562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L12562) · [Before (L12462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L12462)

```diff
-           vx = /^\s*$/.test(rx) ? `${Kx}return ${Qx}\n${rx}` : `\n${Kx}return ${Qx}\n`;
+           zp = /^\s*$/.test(Tp) ? `${Zp}return ${yp}\n${Tp}` : `\n${Zp}return ${yp}\n`;
```

#### 975. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L12478` → after: `L12578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R12578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L12578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L12578) · [Before (L12478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L12478)

```diff
-       text: `\n${Gx(xx,Ix.getStart(Ex))}${Ax}`
+       text: `\n${dp(pp,Wp.getStart(op))}${Fp}`
```

#### 976. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L12482` → after: `L12582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R12582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L12582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L12582) · [Before (L12482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L12482)

```diff
-         Kx = Hx ? Gx(xx, Hx.getStart(Ex)) : `${xx.slice(dx(xx,hx.getStart(Ex)),hx.getStart(Ex)).replace(/\S.*$/,"")}\t`,
+         Zp = gp ? dp(pp, gp.getStart(op)) : `${pp.slice(rp(pp,bp.getStart(op)),bp.getStart(op)).replace(/\S.*$/,"")}\t`,
```

#### 977. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L12488` → after: `L12588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R12588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L12588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L12588) · [Before (L12488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L12488)

```diff
-         text: `\n${Xx.map((xx=>`${Kx}${xx}`)).join("\n")}${Hx?vx?`\n${Kx}`:"":"\n"}`
+         text: `\n${Mp.map((pp=>`${Zp}${pp}`)).join("\n")}${gp?zp?`\n${Zp}`:"":"\n"}`
```

#### 978. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L12493` → after: `L12593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R12593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L12593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L12593) · [Before (L12493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L12493)

```diff
-         rx = qx ? [`const ${Kx} = ${Px.getText(Ex)}`, `return ${Kx} !== undefined ? ${Kx} : ${Qx}`] : [`return ${Px.getText(Ex)}`];
+         Tp = np ? [`const ${Zp} = ${jp.getText(op)}`, `return ${Zp} !== undefined ? ${Zp} : ${yp}`] : [`return ${jp.getText(op)}`];
```

#### 979. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L12497` → after: `L12597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R12597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L12597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L12597) · [Before (L12497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L12497)

```diff
-         text: `{\n${[...Xx,...rx].map((xx=>`${Hx}\t${xx}`)).join("\n")}\n${Hx}}`
+         text: `{\n${[...Mp,...Tp].map((pp=>`${gp}\t${pp}`)).join("\n")}\n${gp}}`
```

#### 980. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L12508` → after: `L12608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R12608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L12608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L12608) · [Before (L12508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L12508)

```diff
-     return rx().isIdentifier(xx) ? Ex.has(xx.text) ? xx : null : rx().isConditionalExpression(xx) ? wx(xx.whenFalse, Ex) : null
+     return Tp().isIdentifier(pp) ? op.has(pp.text) ? pp : null : Tp().isConditionalExpression(pp) ? Jp(pp.whenFalse, op) : null
```

#### 981. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L12521` → after: `L12621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R12621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L12621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L12621) · [Before (L12521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L12521)

```diff
-     return (0, vx.f)(null !== (Kx = null === (rx = xx.body) || void 0 === rx ? void 0 : rx.getText(Ex)) && void 0 !== Kx ? Kx : "", new RegExp(`${Hx}\\s*\\(`), vx.p).length > 0
+     return (0, zp.f)(null !== (Zp = null === (Tp = pp.body) || void 0 === Tp ? void 0 : Tp.getText(op)) && void 0 !== Zp ? Zp : "", new RegExp(`${gp}\\s*\\(`), zp.l).length > 0
```

#### 982. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L12529` → after: `L12629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R12629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L12629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L12629) · [Before (L12529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L12529)

```diff
-     } = Hx, fx = null !== (Kx = Hx.overrides) && void 0 !== Kx ? Kx : new Set;
+     } = gp, ap = null !== (Zp = gp.overrides) && void 0 !== Zp ? Zp : new Set;
```

#### 983. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L12531` → after: `L12631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R12631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L12631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L12631) · [Before (L12531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L12531)

```diff
-       const xx = `${Bx?`${Bx}\n`:""}${Ex.trim()}\n`,
+       const pp = `${Op?`${Op}\n`:""}${op.trim()}\n`,
```

#### 984. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L12545` → after: `L12645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R12645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L12645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L12645) · [Before (L12545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L12545)

```diff
-           return (null !== (Ex = null === Hx || void 0 === Hx ? void 0 : Hx.properties) && void 0 !== Ex ? Ex : []).flatMap((xx => {
+           return (null !== (op = null === gp || void 0 === gp ? void 0 : gp.properties) && void 0 !== op ? op : []).flatMap((pp => {
```

#### 985. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L12604` → after: `L12704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R12704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L12704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L12704) · [Before (L12604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L12604)

```diff
-               return rx().isPropertyAssignment(xx) && void 0 !== Hx ? `\t${xx.name.getText(Ex)}: ${Hx},` : `\t${xx.getText(Ex)},`
+               return Tp().isPropertyAssignment(pp) && void 0 !== gp ? `\t${pp.name.getText(op)}: ${gp},` : `\t${pp.getText(op)},`
```

#### 986. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L12610` → after: `L12710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R12710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L12710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L12710) · [Before (L12610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L12610)

```diff
-                 text: `{\n${[...xx,...px].join("\n")}\n}`
+                 text: `{\n${[...pp,...lp].join("\n")}\n}`
```

#### 987. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L12625` → after: `L12725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R12725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L12725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L12725) · [Before (L12625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L12625)

```diff
-             text: `${px.join("\n")}\n`
+             text: `${lp.join("\n")}\n`
```

#### 988. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L12639` → after: `L12739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R12739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L12739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L12739) · [Before (L12639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L12639)

```diff
-             text: `${Rx?",":""}\n${px.join("\n")}\n`
+             text: `${Sp?",":""}\n${lp.join("\n")}\n`
```

#### 989. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L12656` → after: `L12756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R12756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L12756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L12756) · [Before (L12656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L12656)

```diff
-           text: `${rx}${Ex.slice(Vx.from,Vx.to)}\n\n`
+           text: `${Tp}${op.slice(mp.from,mp.to)}\n\n`
```

#### 990. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L12667` → after: `L12767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R12767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L12767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L12767) · [Before (L12667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L12667)

```diff
-         Dx.push(0 === Dx.length ? xx : `${rx}${xx}`), lx.push(Hx)
+         Lp.push(0 === Lp.length ? pp : `${Tp}${pp}`), cp.push(gp)
```

#### 991. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L12683` → after: `L12783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R12783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L12783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L12783) · [Before (L12683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L12683)

```diff
-         const fx = `${tx(vx)}${Rx(Ex)}`,
+         const ap = `${Rp(zp)}${Sp(op)}`,
```

#### 992. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L12691` → after: `L12791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R12791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L12791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L12791) · [Before (L12691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L12691)

```diff
-         const jx = bx(Zx.wp).map(((xx, Ex) => null !== xx && void 0 !== xx ? xx : `arg${Ex}`));
+         const Cp = Ap(qp.Il).map(((pp, op) => null !== pp && void 0 !== pp ? pp : `arg${op}`));
```

#### 993. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L12693-L12695` → after: `L12793-L12795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R12793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L12793-L12795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L12793-L12795) · [Before (L12693-L12695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L12693-L12695)

```diff
-           const xx = `${fx}(${jx.join(", ")})`,
-             Hx = `${tx(vx)}Result`;
-           yx(`function ${Ex}(${jx.join(", ")}) {\n\t${ox.has(Ex)?xx:`const ${Hx} = ${xx}\n\treturn ${Hx}`}\n}`, -1), Xx.push(Ex), nx.add(Ex);
+           const pp = `${ap}(${Cp.join(", ")})`,
+             gp = `${Rp(zp)}Result`;
+           Gp(`function ${op}(${Cp.join(", ")}) {\n\t${Dp.has(op)?pp:`const ${gp} = ${pp}\n\treturn ${gp}`}\n}`, -1), Mp.push(op), sp.add(op);
```

#### 994. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L12698` → after: `L12798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R12798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L12798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L12798) · [Before (L12698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L12698)

```diff
-         Fx(Bx.wp, Tx.file, fx) || (wx.push(...Qx(xx, Tx.file, Bx, Ex, fx, jx, vx, !0 === Hx.runsLast)), qx.push(Ex));
+         kp(Op.Il, Ip.file, ap) || (Jp.push(...yp(pp, Ip.file, Op, op, ap, Cp, zp, !0 === gp.runsLast)), np.push(op));
```

#### 995. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L12710` → after: `L12810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R12810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L12810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L12810) · [Before (L12710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L12710)

```diff
-       Ux = `${""===xx?"":`${xx}\n\n`}${Bx?`${Bx}\n`:""}${Dx.join("")}\n`
+       wp = `${""===pp?"":`${pp}\n\n`}${Op?`${Op}\n`:""}${Lp.join("")}\n`
```

#### 996. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L12739` → after: `L12839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R12839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L12839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L12839) · [Before (L12739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L12739)

```diff
- }, 53698: (xx, Ex, Hx) => {
+ }, 54865: (pp, op, gp) => {
```

#### 997. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L12741` → after: `L12841-L12842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R12841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L12841-L12842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L12841-L12842) · [Before (L12741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L12741)

```diff
-     d: () => Bx,
+     b: () => Op,
+     f: () => Ip,
```

#### 998. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L12743-L12746` → after: `L12844-L12846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R12844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L12844-L12846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L12844-L12846) · [Before (L12743-L12746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L12743-L12746)

```diff
-     j: () => Px,
-     l: () => hx,
-     n: () => px,
-     q: () => cx
+     h: () => bp,
+     k: () => lp,
+     o: () => Bp
```

#### 999. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L12748-L12750` → after: `L12848-L12850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R12848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L12848-L12850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L12848-L12850) · [Before (L12748-L12750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L12748-L12750)

```diff
-   var Kx = Hx(53646),
-     rx = Hx(53690),
-     vx = Hx(53688);
+   var Zp = gp(54818),
+     Tp = gp(54851),
+     zp = gp(54843);
```

#### 1000. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L12765-L12768` → after: `L12865-L12868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R12865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L12865-L12868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L12865-L12868) · [Before (L12765-L12768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L12765-L12768)

```diff
-     if ("all" === Hx.list) return [...vx.K];
-     const rx = (0, vx.p)(xx, 4);
-     if (!(!fx(Ex) && (ox.test(xx) || (0, Kx.c)(xx)))) return rx;
-     const Bx = vx.K.filter((xx => "game" === xx.kind && !rx.includes(xx)));
+     if ("all" === gp.list) return [...zp.G];
+     const Tp = (0, zp.q)(pp, 4);
+     if (!(!ap(op) && (Dp.test(pp) || (0, Zp.b)(pp)))) return Tp;
+     const Op = zp.G.filter((pp => "game" === pp.kind && !Tp.includes(pp)));
```

#### 1001. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L12773` → after: `L12873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R12873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L12873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L12873) · [Before (L12773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L12773)

```diff
-     return "never" !== Hx.offer && ("always" === Hx.offer || ((0, vx.p)(xx, 1).length > 0 || (0, Kx.c)(xx) || !fx(Ex) && ox.test(xx)))
+     return "never" !== gp.offer && ("always" === gp.offer || ((0, zp.q)(pp, 1).length > 0 || (0, Zp.b)(pp) || !ap(op) && Dp.test(pp)))
```

#### 1002. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L12777-L12780` → after: `L12877-L12880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R12877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L12877-L12880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L12877-L12880) · [Before (L12777-L12780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L12777-L12780)

```diff
-     const Kx = Ex ? `\nOther kinds of game have prefabs too: look them up with list_prefabs (${[...vx.y.keys()].join(", ")}).` : "";
-     if (0 === xx.length) return Ex ? `## Prefabs (ready-made games)${Kx}` : "";
-     const rx = Hx && xx.includes(Hx) ? `\nThis request fits ${Hx.name}: put it in with use_prefab, then change only what the request wants differently: what it already does needs no code of yours (its sidebar is the text on the right of the screen).\n${(0,vx.g)(Hx,!1)}` : "";
-     return `## Prefabs: ready-made games and features to start from (use_prefab)\n${xx.map(vx.G).join("\n")}${rx}${Kx}`
+     const Zp = op ? `\nOther kinds of game have prefabs too: look them up with list_prefabs (${[...zp.z.keys()].join(", ")}).` : "";
+     if (0 === pp.length) return op ? `## Prefabs (ready-made games)${Zp}` : "";
+     const Tp = gp && pp.includes(gp) ? `\nThis request fits ${gp.name}: put it in with use_prefab, then change only what the request wants differently: what it already does needs no code of yours (its sidebar is the text on the right of the screen).\n${(0,zp.h)(gp,!1)}` : "";
+     return `## Prefabs: ready-made games and features to start from (use_prefab)\n${pp.map(zp.E).join("\n")}${Tp}${Zp}`
```

#### 1003. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L12784` → after: `L12884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R12884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L12884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L12884) · [Before (L12784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L12784)

```diff
-     const Ex = (0, vx.p)(xx, 1)[0];
+     const op = (0, zp.q)(pp, 1)[0];
```

#### 1004. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L12786-L12787` → after: `L12886-L12887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R12886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L12886-L12887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L12886-L12887) · [Before (L12786-L12787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L12786-L12787)

```diff
-     const Hx = (0, vx.d)((0, vx.x)(Ex)).text;
-     return `## Tested code for this kind of game (${Ex.title})\nThis code works. Start from it: put it in the file, keeping what the file already has, and change what the request needs. Change settings in its CONFIG.\n\`\`\`js\n${Hx}\`\`\``
+     const gp = (0, zp.d)((0, zp.w)(op)).text;
+     return `## Tested code for this kind of game (${op.title})\nThis code works. Start from it: put it in the file, keeping what the file already has, and change what the request needs. Change settings in its CONFIG.\n\`\`\`js\n${gp}\`\`\``
```

#### 1005. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L12791` → after: `L12891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R12891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L12891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L12891) · [Before (L12791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L12791)

```diff
-     return `## Ready-made functions (call them by name, without api. and without writing them: their code is added to the file by itself; get_docs shows one)\n${rx.d.map((xx=>xx.signature)).join(", ")}`
+     return `## Ready-made functions (call them by name, without api. and without writing them: their code is added to the file by itself; get_docs shows one)\n${Tp.b.map((pp=>pp.signature)).join(", ")}`
```

#### 1006. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L12793` → after: `L12893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R12893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L12893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L12893) · [Before (L12793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L12793)

```diff
- }, 53688: (xx, Ex, Hx) => {
+ }, 54843: (pp, op, gp) => {
```

#### 1007. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L12798-L12799` → after: `L12897-L12898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R12897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L12897-L12898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L12897-L12898) · [Before (L12798-L12799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L12798-L12799)

```diff
-     i: () => dx,
-     j: () => wx,
+     h: () => mp,
+     k: () => rp,
```

#### 1008. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L12803-L12807` → after: `L12903-L12907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R12903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L12903-L12907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L12903-L12907) · [Before (L12803-L12807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L12803-L12807)

```diff
-     x: () => ux,
-     y: () => Yx,
-     C: () => lx,
-     G: () => qx,
-     K: () => jx
+     w: () => Vp,
+     z: () => ip,
+     D: () => cp,
+     E: () => np,
+     G: () => Cp
```

#### 1009. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L15044-L15046` → after: `L15144-L15146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R15144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L15144-L15146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L15144-L15146) · [Before (L15044-L15046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L15044-L15046)

```diff
-   var rx = Hx(53690),
-     vx = Hx(53626),
-     Bx = Hx(53517),
+   var Tp = gp(54851),
+     zp = gp(54802),
+     Op = gp(54693),
```

#### 1010. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L15053` → after: `L15153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R15153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L15153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L15153) · [Before (L15053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L15053)

```diff
-     } = (0, vx.k)(`(${xx})`), Kx = Ex.statements[0];
+     } = (0, zp.o)(`(${pp})`), Zp = op.statements[0];
```

#### 1011. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L15091` → after: `L15191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R15191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L15191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L15191) · [Before (L15091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L15091)

```diff
-     }(Ex.startsWith("{") ? Ex : `{${Ex}}`);
+     }(op.startsWith("{") ? op : `{${op}}`);
```

#### 1012. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L15102` → after: `L15202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R15202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L15202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L15202) · [Before (L15102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L15102)

```diff
-       if (rx && vx > 0) rx[1] += `\n${Ex}`;
+       if (Tp && zp > 0) Tp[1] += `\n${op}`;
```

#### 1013. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L15109` → after: `L15209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R15209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L15209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L15209) · [Before (L15109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L15109)

```diff
-       vx = Math.max(0, vx + (null !== (cx = null === (Tx = Hx.match(/[[{(]/g)) || void 0 === Tx ? void 0 : Tx.length) && void 0 !== cx ? cx : 0) - (null !== (px = null === (Px = Hx.match(/[\]})]/g)) || void 0 === Px ? void 0 : Px.length) && void 0 !== px ? px : 0))
+       zp = Math.max(0, zp + (null !== (Bp = null === (Ip = gp.match(/[[{(]/g)) || void 0 === Ip ? void 0 : Ip.length) && void 0 !== Bp ? Bp : 0) - (null !== (lp = null === (jp = gp.match(/[\]})]/g)) || void 0 === jp ? void 0 : jp.length) && void 0 !== lp ? lp : 0))
```

#### 1014. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L15123` → after: `L15223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R15223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L15223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L15223) · [Before (L15123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L15123)

```diff
-       problem: `${xx.key} must be a plain value like ${xx.value}, not ${Ex}`
+       problem: `${pp.key} must be a plain value like ${pp.value}, not ${op}`
```

#### 1015. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L15126` → after: `L15226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R15226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L15226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L15226) · [Before (L15126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L15126)

```diff
-       problem: `${xx.key} must be a number, like ${xx.value}`
+       problem: `${pp.key} must be a number, like ${pp.value}`
```

#### 1016. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L15129` → after: `L15229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R15229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L15229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L15229) · [Before (L15129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L15129)

```diff
-       problem: `${xx.key} must be true or false`
+       problem: `${pp.key} must be true or false`
```

#### 1017. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L15134` → after: `L15234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R15234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L15234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L15234) · [Before (L15134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L15134)

```diff
-       problem: `${xx.key} must be a position [x, y, z], like ${"null"===xx.value?"[0, 10, 0]":xx.value}`
+       problem: `${pp.key} must be a position [x, y, z], like ${"null"===pp.value?"[0, 10, 0]":pp.value}`
```

#### 1018. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L15137` → after: `L15237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R15237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L15237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L15237) · [Before (L15137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L15137)

```diff
-       problem: `${xx.key} must be a list in [ ], like ${xx.value}`
+       problem: `${pp.key} must be a list in [ ], like ${pp.value}`
```

#### 1019. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L15165` → after: `L15265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R15265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L15265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L15265) · [Before (L15165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L15165)

```diff
-             Bx = vx ? Px.get(null !== (Ex = px(vx.initializer)) && void 0 !== Ex ? Ex : "") : void 0;
+             Op = zp ? jp.get(null !== (op = lp(zp.initializer)) && void 0 !== op ? op : "") : void 0;
```

#### 1020. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L15174` → after: `L15274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R15274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L15274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L15274) · [Before (L15174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L15174)

```diff
-         const xx = null !== (jx = px(ox)) && void 0 !== jx ? jx : "",
+         const pp = null !== (Cp = lp(Dp)) && void 0 !== Cp ? Cp : "",
```

#### 1021. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L15178-L15180` → after: `L15278-L15280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R15278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L15278-L15280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L15278-L15280) · [Before (L15178-L15180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L15178-L15180)

```diff
-           const Ex = rx.named ? `item: ${JSON.stringify(rx.item)}` : `item: ${JSON.stringify(rx.item)}, name: ${JSON.stringify(xx)}`;
-           Tx.unshift(`"${xx}" isn't an item, so it is a ${rx.item}${rx.named?"":` named "${xx}"`}`), cx = `${cx.slice(0,rx.property.getStart()-fx)}${Ex}${cx.slice(rx.property.getEnd()-fx)}`
-         } else null === Ex ? hx.unshift(`"${xx}"`) : Ex !== xx && (Tx.unshift(`"${xx}" is "${Ex}"`), cx = `${cx.slice(0,ox.getStart()-fx)}${JSON.stringify(Ex)}${cx.slice(ox.getEnd()-fx)}`)
+           const op = Tp.named ? `item: ${JSON.stringify(Tp.item)}` : `item: ${JSON.stringify(Tp.item)}, name: ${JSON.stringify(pp)}`;
+           Ip.unshift(`"${pp}" isn't an item, so it is a ${Tp.item}${Tp.named?"":` named "${pp}"`}`), Bp = `${Bp.slice(0,Tp.property.getStart()-ap)}${op}${Bp.slice(Tp.property.getEnd()-ap)}`
+         } else null === op ? bp.unshift(`"${pp}"`) : op !== pp && (Ip.unshift(`"${pp}" is "${op}"`), Bp = `${Bp.slice(0,Dp.getStart()-ap)}${JSON.stringify(op)}${Bp.slice(Dp.getEnd()-ap)}`)
```

#### 1022. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L15183` → after: `L15283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R15283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L15283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L15283) · [Before (L15183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L15183)

```diff
-         problem: `${hx.join(", ")} ${1===hx.length?"item"===Hx?"isn't an":"isn't a":"aren't"} ${Hx} name${1===hx.length?"":"s"}, so ${xx.key} kept ${xx.value}`
+         problem: `${bp.join(", ")} ${1===bp.length?"item"===gp?"isn't an":"isn't a":"aren't"} ${gp} name${1===bp.length?"":"s"}, so ${pp.key} kept ${pp.value}`
```

#### 1023. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L15195` → after: `L15295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R15295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L15295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L15295) · [Before (L15195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L15195)

```diff
-         problem: `${xx.key} must be text in quotes, like ${xx.value}`
+         problem: `${pp.key} must be text in quotes, like ${pp.value}`
```

#### 1024. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L15200` → after: `L15300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R15300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L15300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L15300) · [Before (L15200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L15200)

```diff
-           problem: `"${Ex}" isn't ${"item"===xx.kind?"an":"a"} ${xx.kind} name, so ${xx.key} kept ${xx.value}`
+           problem: `"${op}" isn't ${"item"===pp.kind?"an":"a"} ${pp.kind} name, so ${pp.key} kept ${pp.value}`
```

#### 1025. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L15204` → after: `L15304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R15304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L15304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L15304) · [Before (L15204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L15204)

```diff
-           fixed: `"${Ex}" is "${Kx}"`
+           fixed: `"${op}" is "${Zp}"`
```

#### 1026. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L15234` → after: `L15334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R15334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L15334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L15334) · [Before (L15234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L15234)

```diff
-     return null !== (Ex = jx.find((xx => Sx(xx.name) === Hx || Sx(xx.title) === Hx))) && void 0 !== Ex ? Ex : null
+     return null !== (op = Cp.find((pp => Up(pp.name) === gp || Up(pp.title) === gp))) && void 0 !== op ? op : null
```

#### 1027. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L15239` → after: `L15339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R15339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L15339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L15339) · [Before (L15239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L15239)

```diff
-     return null !== (Ex = rx.d.find((Ex => Ex.name === xx))) && void 0 !== Ex ? Ex : null
+     return null !== (op = Tp.b.find((op => op.name === pp))) && void 0 !== op ? op : null
```

#### 1028. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L15246` → after: `L15346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R15346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L15346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L15346) · [Before (L15246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L15246)

```diff
-       return 0 === xx.length ? "" : `const CONFIG = {\n${xx.map((xx=>{var Hx;return`\t${xx.key}: ${null!==(Hx=Ex.get(xx.key))&&void 0!==Hx?Hx:xx.value}, // ${xx.about}`})).join("\n")}\n}`
+       return 0 === pp.length ? "" : `const CONFIG = {\n${pp.map((pp=>{var gp;return`\t${pp.key}: ${null!==(gp=op.get(pp.key))&&void 0!==gp?gp:pp.value}, // ${pp.about}`})).join("\n")}\n}`
```

#### 1029. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L15248` → after: `L15348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R15348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L15348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L15348) · [Before (L15248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L15248)

```diff
-     return `${""===Hx?"":`${Hx}\n\n`}${xx.code.trim()}\n`
+     return `${""===gp?"":`${gp}\n\n`}${pp.code.trim()}\n`
```

#### 1030. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L15258` → after: `L15358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R15358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L15358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L15358) · [Before (L15258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L15258)

```diff
-           for (const xx of null !== (vx = rx.uses) && void 0 !== vx ? vx : []) {
+           for (const pp of null !== (zp = Tp.uses) && void 0 !== zp ? zp : []) {
```

#### 1031. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L15274` → after: `L15374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R15374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L15374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L15374) · [Before (L15274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L15274)

```diff
-       Kx = new RegExp(`function ${Ex.name}\\s*\\([^)]*\\)\\s*\\{`).exec(xx);
+       Zp = new RegExp(`function ${op.name}\\s*\\([^)]*\\)\\s*\\{`).exec(pp);
```

#### 1032. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L15280` → after: `L15380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R15380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L15380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L15380) · [Before (L15280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L15280)

```diff
-     if (!(0, vx.r)(xx)) return {
+     if (!(0, zp.x)(pp)) return {
```

#### 1033. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L15287-L15288` → after: `L15387-L15388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R15387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L15387-L15388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L15387-L15388) · [Before (L15287-L15288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L15287-L15288)

```diff
-       const xx = (0, vx.s)(Hx),
-         Bx = [...(0, vx.q)(Hx)].filter((Kx => {
+       const pp = (0, zp.y)(gp),
+         Op = [...(0, zp.t)(gp)].filter((Zp => {
```

#### 1034. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L15294` → after: `L15394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R15394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L15394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L15394) · [Before (L15294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L15294)

```diff
-         const fx = (0, vx.j)(Hx, Ex.code, {
+         const ap = (0, zp.k)(gp, op.code, {
```

#### 1035. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L15298` → after: `L15398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R15398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L15398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L15398) · [Before (L15298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L15298)

```diff
-         fx && fx.text !== Hx && (Hx = fx.text, ox = !0, xx.has(Ex.name) || Kx.push(...rx.d.filter((xx => xx.group === Ex.group && Bx.includes(xx.name))).map((xx => xx.name))))
+         ap && ap.text !== gp && (gp = ap.text, Dp = !0, pp.has(op.name) || Zp.push(...Tp.b.filter((pp => pp.group === op.group && Op.includes(pp.name))).map((pp => pp.name))))
```

#### 1036. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L15311` → after: `L15411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R15411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L15411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L15411) · [Before (L15311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L15311)

```diff
-       error: `There is no prefab called ${Ex}. The prefabs are: ${jx.map((xx=>xx.name)).join(", ")}.`
+       error: `There is no prefab called ${op}. The prefabs are: ${Cp.map((pp=>pp.name)).join(", ")}.`
```

#### 1037. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L15316` → after: `L15416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R15416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L15416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L15416) · [Before (L15316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L15316)

```diff
-     const Hx = [...(0, vx.s)(Ex.code)].filter((xx => "CONFIG" !== xx && !(0, vx.f)(xx)));
+     const gp = [...(0, zp.y)(op.code)].filter((pp => "CONFIG" !== pp && !(0, zp.g)(pp)));
```

#### 1038. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L15318` → after: `L15418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R15418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L15418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L15418) · [Before (L15318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L15318)

```diff
-     const Kx = (0, vx.r)(xx) ? (0, vx.s)(xx) : new Set;
+     const Zp = (0, zp.x)(pp) ? (0, zp.y)(pp) : new Set;
```

#### 1039. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L15340` → after: `L15440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R15440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L15440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L15440) · [Before (L15340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L15340)

```diff
-     for (const Kx of ax((0, vx.q)(xx.code)))
+     for (const Zp of vp((0, zp.t)(pp.code)))
```

#### 1040. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L15355` → after: `L15455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R15455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L15455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L15455) · [Before (L15355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L15355)

```diff
-             rx.push(`${xx.name} has no setting ${ox}`);
+             Tp.push(`${pp.name} has no setting ${Dp}`);
```

#### 1041. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L15372` → after: `L15472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R15472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L15472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L15472) · [Before (L15372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L15372)

```diff
-       fx = (0, vx.j)(xx, ux({
+       ap = (0, zp.k)(pp, Vp({
```

#### 1042. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L15378` → after: `L15478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R15478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L15478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L15478) · [Before (L15378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L15378)

```diff
-         heading: "" === xx.trim() ? void 0 : `// ---- ${Ex.title} (ready-made) ----`
+         heading: "" === pp.trim() ? void 0 : `// ---- ${op.title} (ready-made) ----`
```

#### 1043. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L15381` → after: `L15481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R15481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L15481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L15481) · [Before (L15381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L15381)

```diff
-       error: (0, vx.r)(xx) ? "The prefab couldn't be fitted into the code around it without breaking it. Put it into an empty file instead." : "The code around it doesn't parse (a bracket is likely missing), so the prefab couldn't be fitted in. Fix the code first."
+       error: (0, zp.x)(pp) ? "The prefab couldn't be fitted into the code around it without breaking it. Put it into an empty file instead." : "The code around it doesn't parse (a bracket is likely missing), so the prefab couldn't be fitted in. Fix the code first."
```

#### 1044. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L15395` → after: `L15495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R15495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L15495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L15495) · [Before (L15395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L15395)

```diff
-     return `- ${xx.name}: ${xx.summary}. Settings: ${xx.settings.map((xx=>xx.key)).join(", ")}`
+     return `- ${pp.name}: ${pp.summary}. Settings: ${pp.settings.map((pp=>pp.key)).join(", ")}`
```

#### 1045. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L15400` → after: `L15500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R15500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L15500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L15500) · [Before (L15400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L15400)

```diff
-     const Hx = null !== (Ex = null === xx || void 0 === xx ? void 0 : xx.trim().toLowerCase()) && void 0 !== Ex ? Ex : "",
+     const gp = null !== (op = null === pp || void 0 === pp ? void 0 : pp.trim().toLowerCase()) && void 0 !== op ? op : "",
```

#### 1046. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L15403-L15404` → after: `L15503-L15504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R15503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L15503-L15504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L15503-L15504) · [Before (L15403-L15404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L15403-L15404)

```diff
-       Bx = Kx ? rx.d.filter((xx => xx.category === Kx)) : [];
-     return `${Kx?`Prefabs for ${Yx.get(Kx)}:`:""===Hx||"all"===Hx?"Every prefab:":`There is no category ${xx}. Every prefab:`}\n${vx.length>0?vx.map(qx).join("\n"):"(none yet)"}${Bx.length>0?`\nReady-made functions for it (call them; their code is added by itself):\n${Bx.map((xx= … [truncated]
+       Op = Zp ? Tp.b.filter((pp => pp.category === Zp)) : [];
+     return `${Zp?`Prefabs for ${ip.get(Zp)}:`:""===gp||"all"===gp?"Every prefab:":`There is no category ${pp}. Every prefab:`}\n${zp.length>0?zp.map(np).join("\n"):"(none yet)"}${Op.length>0?`\nReady-made functions for it (call them; their code is added by itself):\n${Op.map((pp= … [truncated]
```

#### 1047. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L15409-L15412` → after: `L15509-L15512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R15509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L15509-L15512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L15509-L15512) · [Before (L15409-L15412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L15409-L15412)

```diff
-     const Kx = [...xx.settings, ...Fx(xx)].map((xx => `- ${xx.key} (${xx.kind}, default ${xx.value}): ${xx.about}`)).join("\n"),
-       rx = null !== (Hx = xx.changeable) && void 0 !== Hx && Hx.length ? `\nFunctions to replace by name for a game of their own:\n${xx.changeable.map((xx=>`- ${xx.name}: ${xx.about}`)).join("\n")}` : "",
-       vx = Ex ? `\nIts code, as it goes in with the default settings:\n${ux(xx)}` : "";
-     return `${xx.name} (${xx.title}): ${xx.summary}.\nHow it plays: ${xx.howItPlays}\nSettings:\n${Kx}${rx}${xx.setup?`\nThe creator sets up: ${xx.setup}`:""}${vx}`
+     const Zp = [...pp.settings, ...kp(pp)].map((pp => `- ${pp.key} (${pp.kind}, default ${pp.value}): ${pp.about}`)).join("\n"),
+       Tp = null !== (gp = pp.changeable) && void 0 !== gp && gp.length ? `\nFunctions to replace by name for a game of their own:\n${pp.changeable.map((pp=>`- ${pp.name}: ${pp.about}`)).join("\n")}` : "",
+       zp = op ? `\nIts code, as it goes in with the default settings:\n${Vp(pp)}` : "";
+     return `${pp.name} (${pp.title}): ${pp.summary}.\nHow it plays: ${pp.howItPlays}\nSettings:\n${Zp}${Tp}${pp.setup?`\nThe creator sets up: ${pp.setup}`:""}${zp}`
```

#### 1048. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L15420` → after: `L15520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R15520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L15520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L15520) · [Before (L15420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L15420)

```diff
-       Kx = ` ${xx.toLowerCase().replace(/[^a-z0-9]+/g," ")} `;
+       Zp = ` ${pp.toLowerCase().replace(/[^a-z0-9]+/g," ")} `;
```

#### 1049. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L15422-L15423` → after: `L15522-L15523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R15522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L15522-L15523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L15522-L15523) · [Before (L15422-L15423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L15422-L15423)

```diff
-       const Ex = xx.keywords.map((xx => xx.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim())).filter((xx => xx.includes(" ") ? Kx.includes(` ${xx} `) : Hx.has(xx))),
-         rx = Math.min(...Ex.map((xx => Kx.indexOf(` ${xx} `))));
+       const op = pp.keywords.map((pp => pp.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim())).filter((pp => pp.includes(" ") ? Zp.includes(` ${pp} `) : gp.has(pp))),
+         Tp = Math.min(...op.map((pp => Zp.indexOf(` ${pp} `))));
```

#### 1050. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L15433-L15434` → after: `L15533-L15534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R15533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L15533-L15534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L15533-L15534) · [Before (L15433-L15434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L15433-L15434)

```diff
-     const xx = rx.d.map((xx => `## ${xx.name}\nReady-made function (${xx.category}): call it as it is, without api. and without writing it; its code is added to the file by itself.\n${xx.about}\n\nUsage: \`${xx.signature}\`\n\n\`\`\`js\n${xx.example}\n\`\`\``)),
-       Ex = jx.map((xx => `## ${xx.name}\nPrefab (${xx.kind}, ${xx.category}): put in with use_prefab. ${Vx(xx,!1)}`));
+     const pp = Tp.b.map((pp => `## ${pp.name}\nReady-made function (${pp.category}): call it as it is, without api. and without writing it; its code is added to the file by itself.\n${pp.about}\n\nUsage: \`${pp.signature}\`\n\n\`\`\`js\n${pp.example}\n\`\`\``)),
+       op = Cp.map((pp => `## ${pp.name}\nPrefab (${pp.kind}, ${pp.category}): put in with use_prefab. ${mp(pp,!1)}`));
```

#### 1051. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L15436-L15437` → after: `L15536-L15537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R15536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L15536-L15537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L15536-L15537) · [Before (L15436-L15437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L15436-L15437)

```diff
-       helpers: `# Ready-made functions\n\n${xx.join("\n\n")}\n`,
-       prefabs: `# Prefabs\n\n${Ex.join("\n\n")}\n`
+       helpers: `# Ready-made functions\n\n${pp.join("\n\n")}\n`,
+       prefabs: `# Prefabs\n\n${op.join("\n\n")}\n`
```

#### 1052. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L15440` → after: `L15540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R15540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L15540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L15540) · [Before (L15440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L15440)

```diff
- }, 53638: (xx, Ex, Hx) => {
+ }, 54816: (pp, op, gp) => {
```

#### 1053. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L15445-L15448` → after: `L15546-L15548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R15546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L15546-L15548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L15546-L15548) · [Before (L15445-L15448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L15445-L15448)

```diff
-     m: () => Zx,
-     p: () => rx,
-     t: () => vx,
-     u: () => px
+     j: () => Tp,
+     n: () => zp,
+     p: () => lp
```

#### 1054. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L15450` → after: `L15550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R15550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L15550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L15550) · [Before (L15450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L15450)

```diff
-   var Kx = Hx(53618);
+   var Zp = gp(54795);
```

#### 1055. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L15461` → after: `L15561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R15561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L15561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L15561) · [Before (L15461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L15461)

```diff
-       Ex = `${xx.slice(0,Math.max(xx.lastIndexOf(" "),vx/2)).trimEnd()}\u2026`
+       op = `${pp.slice(0,Math.max(pp.lastIndexOf(" "),zp/2)).trimEnd()}\u2026`
```

#### 1056. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L15478` → after: `L15578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R15578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L15578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L15578) · [Before (L15478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L15478)

```diff
-         const Ex = (0, Kx.e)(xx),
+         const op = (0, Zp.f)(pp),
```

#### 1057. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L15498` → after: `L15598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R15598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L15598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L15598) · [Before (L15498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L15498)

```diff
-       for (const vx of (0, Kx.t)(Bx)) Ex.has(vx) ? Hx.add(vx) : rx.add(vx);
+       for (const zp of (0, Zp.z)(Op)) op.has(zp) ? gp.add(zp) : Tp.add(zp);
```

#### 1058. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L15500` → after: `L15600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R15600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L15600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L15600) · [Before (L15500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L15500)

```diff
-         ox = xx.length > 0 || !/\bplayerCommand\b/.test(Bx) ? xx : [Bx];
+         Dp = pp.length > 0 || !/\bplayerCommand\b/.test(Op) ? pp : [Op];
```

#### 1059. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L15502` → after: `L15602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R15602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L15602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L15602) · [Before (L15502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L15502)

```diff
-         for (const xx of Ex.matchAll(cx)) vx.add(`/${xx[1].split(/\s/)[0]}`)
+         for (const pp of op.matchAll(Bp)) zp.add(`/${pp[1].split(/\s/)[0]}`)
```

#### 1060. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L15545` → after: `L15645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R15645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L15645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L15645) · [Before (L15545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L15545)

```diff
-     return `When: ${xx.replace(/^on/,"").replace(/([a-z])([A-Z])/g,"$1 $2").toLowerCase()}`
+     return `When: ${pp.replace(/^on/,"").replace(/([a-z])([A-Z])/g,"$1 $2").toLowerCase()}`
```

#### 1061. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L15549` → after: `L15649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R15649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L15649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L15649) · [Before (L15549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L15549)

```diff
-     return [xx.callbacks.length > 0 ? `Callbacks: ${xx.callbacks.join(", ")}` : "", xx.commands.length > 0 ? `Commands: ${xx.commands.join(", ")}` : "", xx.functions.length > 0 ? `Functions: ${xx.functions.join(", ")}` : ""].filter((xx => "" !== xx)).join("\n")
+     return [pp.callbacks.length > 0 ? `Callbacks: ${pp.callbacks.join(", ")}` : "", pp.commands.length > 0 ? `Commands: ${pp.commands.join(", ")}` : "", pp.functions.length > 0 ? `Functions: ${pp.functions.join(", ")}` : ""].filter((pp => "" !== pp)).join("\n")
```

#### 1062. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L15557` → after: `L15657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R15657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L15657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L15657) · [Before (L15557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L15557)

```diff
-       this.store = xx, this.signal = Ex, this.Ap = new Map
+       this.store = pp, this.signal = op, this.Ol = new Map
```

#### 1063. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L15565` → after: `L15665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R15665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L15665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L15665) · [Before (L15565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L15565)

```diff
-           return null !== (Hx = await this.read(xx)) && void 0 !== Hx ? Hx : Ex
+           return null !== (gp = await this.read(pp)) && void 0 !== gp ? gp : op
```

#### 1064. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L15567-L15568` → after: `L15667-L15668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R15667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L15667-L15668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L15667-L15668) · [Before (L15567-L15568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L15567-L15568)

```diff
-         this.Ap.set(xx, Kx), Kx.then(Ex)
-       }))) && void 0 !== Hx ? Hx : () => {}
+         this.Ol.set(pp, Zp), Zp.then(op)
+       }))) && void 0 !== gp ? gp : () => {}
```

#### 1065. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L15574` → after: `L15674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R15674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L15674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L15674) · [Before (L15574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L15574)

```diff
-       return this.update(xx, (xx => xx.includes(Ex) || xx.length >= rx ? xx : [...xx, Ex]))
+       return this.update(pp, (pp => pp.includes(op) || pp.length >= Tp ? pp : [...pp, op]))
```

#### 1066. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L15586` → after: `L15686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R15686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L15686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L15686) · [Before (L15586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L15586)

```diff
-         const vx = Ex(null !== (Kx = await this.read(xx)) && void 0 !== Kx ? Kx : Hx);
+         const zp = op(null !== (Zp = await this.read(pp)) && void 0 !== Zp ? Zp : gp);
```

#### 1067. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L15589` → after: `L15689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R15689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L15689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L15689) · [Before (L15589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L15589)

```diff
-       this.Ap.set(xx, Kx);
+       this.Ol.set(pp, Zp);
```

#### 1068. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L15597-L15598` → after: `L15697-L15698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R15697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L15697-L15698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L15697-L15698) · [Before (L15597-L15598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L15597-L15598)

```diff
-       let Ex = this.Ap.get(xx);
-       return Ex || (Ex = this.read(xx).then((xx => null !== xx && void 0 !== xx ? xx : [])), this.Ap.set(xx, Ex)), Ex
+       let op = this.Ol.get(pp);
+       return op || (op = this.read(pp).then((pp => null !== pp && void 0 !== pp ? pp : [])), this.Ol.set(pp, op)), op
```

#### 1069. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L15601` → after: `L15701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R15701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L15701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L15701) · [Before (L15601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L15601)

```diff
-       return `worldCodeAiNotes:${xx}`
+       return `worldCodeAiNotes:${pp}`
```

#### 1070. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L15604` → after: `L15704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R15704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L15704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L15704) · [Before (L15604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L15604)

```diff
- }, 53646: (xx, Ex, Hx) => {
+ }, 54818: (pp, op, gp) => {
```

#### 1071. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L15606-L15608` → after: `L15706-L15708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R15706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L15706-L15708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L15706-L15708) · [Before (L15606-L15608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L15606-L15608)

```diff
-     c: () => ox,
-     d: () => fx,
-     f: () => cx
+     b: () => Dp,
+     f: () => ap,
+     j: () => Bp
```

#### 1072. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L15618-L15619` → after: `L15718-L15719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R15718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L15718-L15719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L15718-L15719) · [Before (L15618-L15619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L15618-L15619)

```diff
-       rx = new Set((null !== (Ex = xx.match(vx)) && void 0 !== Ex ? Ex : []).map((xx => xx.toLowerCase().replace(/s$/, "")))).size,
-       ox = (null !== (Hx = xx.match(Bx)) && void 0 !== Hx ? Hx : []).length;
+       Tp = new Set((null !== (op = pp.match(zp)) && void 0 !== op ? op : []).map((pp => pp.toLowerCase().replace(/s$/, "")))).size,
+       Dp = (null !== (gp = pp.match(Op)) && void 0 !== gp ? gp : []).length;
```

#### 1073. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L15624-L15625` → after: `L15724-L15725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R15724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L15724-L15725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L15724-L15725) · [Before (L15624-L15625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L15624-L15625)

```diff
-     const Ex = xx.split(/\n|\|/).map((xx => xx.replace(/^\s*(?:[-*\u2022]|\d+[.)]|step\s*\d+[:.)]?)\s*/i, "").replace(/\s+/g, " ").trim())).filter((xx => "" !== xx)).slice(0, Kx).map((xx => xx.length > rx ? `${xx.slice(0,rx-1).trimEnd()}\u2026` : xx));
-     return Ex.length >= 2 ? Ex : []
+     const op = pp.split(/\n|\|/).map((pp => pp.replace(/^\s*(?:[-*\u2022]|\d+[.)]|step\s*\d+[:.)]?)\s*/i, "").replace(/\s+/g, " ").trim())).filter((pp => "" !== pp)).slice(0, Zp).map((pp => pp.length > Tp ? `${pp.slice(0,Tp-1).trimEnd()}\u2026` : pp));
+     return op.length >= 2 ? op : []
```

#### 1074. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L15629-L15630` → after: `L15729-L15730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R15729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L15729-L15730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L15729-L15730) · [Before (L15629-L15630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L15629-L15630)

```diff
-     const Hx = xx.map(((xx, Hx) => `${Hx+1}. ${xx}${Hx<Ex?" (built)":""}`)).join("\n");
-     return `Build step ${Ex+1} of our plan now: ${xx[Ex]}\nThe whole plan:\n${Hx}\nBuild only step ${Ex+1}, keeping what earlier steps built, so I can try it before the next.`
+     const gp = pp.map(((pp, gp) => `${gp+1}. ${pp}${gp<op?" (built)":""}`)).join("\n");
+     return `Build step ${op+1} of our plan now: ${pp[op]}\nThe whole plan:\n${gp}\nBuild only step ${op+1}, keeping what earlier steps built, so I can try it before the next.`
```

#### 1075. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L15632` → after: `L15732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R15732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L15732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L15732) · [Before (L15632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L15632)

```diff
- }, 53601: (xx, Ex, Hx) => {
+ }, 54783: (pp, op, gp) => {
```

#### 1076. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L15636` → after: `L15736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R15736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L15736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L15736) · [Before (L15636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L15636)

```diff
-     e: () => Dx,
+     f: () => Lp,
```

#### 1077. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L15644-L15651` → after: `L15744-L15751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R15744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L15744-L15751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L15744-L15751) · [Before (L15644-L15651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L15644-L15651)

```diff
-   var Kx = Hx(7172),
-     rx = Hx(53607),
-     vx = Hx(40917),
-     Bx = Hx(53646),
-     ox = Hx(53693),
-     fx = Hx(53652),
-     cx = Hx(53698),
-     Tx = Hx(53688);
+   var Zp = gp(7449),
+     Tp = gp(54787),
+     zp = gp(41724),
+     Op = gp(54818),
+     Dp = gp(54858),
+     ap = gp(54822),
+     Bp = gp(54865),
+     Ip = gp(54843);
```

#### 1078. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L15659` → after: `L15759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R15759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L15759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L15759) · [Before (L15659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L15659)

```diff
-     jx = xx => `You are the coding helper inside Bloxd's World Code editor. Bloxd is a voxel game; World Code is JavaScript that runs on the game server for one world. The person asking is a young creator (13 or older) who is new to coding.\n\nHow World Code works:\n- The engine  … [truncated]
+     Cp = pp => `You are the coding helper inside Bloxd's World Code editor. Bloxd is a voxel game; World Code is JavaScript that runs on the game server for one world. The person asking is a young creator (13 or older) who is new to coding.\n\nHow World Code works:\n- The engine  … [truncated]
```

#### 1079. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L15661` → after: `L15761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R15761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L15761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L15761) · [Before (L15661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L15661)

```diff
-     Sx = xx => `You are the coding helper inside Bloxd's code block editor. Bloxd is a voxel game; a code block is a block in the world holding JavaScript that runs on the game server when a player clicks it. The person asking is a young creator (13 or older) who is new to coding … [truncated]
+     Up = pp => `You are the coding helper inside Bloxd's code block editor. Bloxd is a voxel game; a code block is a block in the world holding JavaScript that runs on the game server when a player clicks it. The person asking is a young creator (13 or older) who is new to coding … [truncated]
```

#### 1080. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L15671` → after: `L15771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R15771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L15771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L15771) · [Before (L15671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L15671)

```diff
-   const ux = `You looked at World Code: its files are below, their paths starting ${vx.i}. Put the part of the request that needs World Code (a callback, or something that happens without a click) straight into World Code with the same calls, its path exactly as shown, e.g. ${vx. … [truncated]
+   const Vp = `You looked at World Code: its files are below, their paths starting ${zp.j}. Put the part of the request that needs World Code (a callback, or something that happens without a click) straight into World Code with the same calls, its path exactly as shown, e.g. ${zp. … [truncated]
```

#### 1081. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L15685-L15686` → after: `L15785-L15786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R15785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L15785-L15786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L15785-L15786) · [Before (L15685-L15686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L15685-L15686)

```diff
-     const bx = Ex ? vx.b : Ax,
-       Qx = Ex ? `${vx.i}index.js` : bx,
+     const Ap = op ? zp.d : Fp,
+       yp = op ? `${zp.j}index.js` : Ap,
```

#### 1082. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L15690-L15705` → after: `L15790-L15805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R15790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L15790-L15805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L15790-L15805) · [Before (L15690-L15705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L15690-L15705)

```diff
-       Fx = wx("edit_code_in_place") ? `\nFor a fix of one to a few lines in the code open in the editor, use edit_code_in_place instead: it changes their code straight away, as if they pressed Apply, and they can undo it. search is copied exactly from the open code:\n${nx("edit_c … [truncated]
-       Xx = wx("export_game") ? `\nWhen the creator asks to export, save or publish their world or game, your answer must contain the export_game call; without it nothing is exported. For example, if the creator writes "export the world", your whole answer is:\nSaving your world a … [truncated]
-       qx = wx("replace_function") ? `\nWhen you change only one or two functions or callbacks of a file that already has code, you can send just those instead of the whole file. replace_function finds a function by its name and puts your whole new function in its place; with a na … [truncated]
-       gx = wx("edit_file") ? `\nFor a file longer than ${Zx} characters, don't send it whole: change only the parts that need it, with replace_function where you can, and an edit_file call for each other part, where search is copied exactly from the current file:\n${nx("edit_file … [truncated]
-       Vx = Ex ? `2. Then give the whole new code with a write_file call, exactly like this:\n${nx("write_file",{path:bx,why:"what the change does",content:dx.codeBlock})}` : `2. Then give every file you change, in full, with a write_file call, exactly like this:\n${nx("write_file … [truncated]
-       Ix = Ex ? "" : ` If there is no code yet, write it in ${bx}.`,
-       lx = nx("switch_to_world_code", {}),
-       yx = Ex ? jx ? `\n${ux}` : `\nIf part of the request needs World Code (a callback, or something that happens without a click), give that part as World Code with an add_world_code call, with its callbacks written as functions (in World Code the player is playerId; there is n … [truncated]
-       Ux = ax && wx("use_prefab") && Gx.length >= 2,
-       kx = Ux ? Gx.slice(0, 3).map((xx => xx.title)).join("\n") : "A parkour race\nZombie survival\nCapture the flag",
-       Mx = Ux ? " When you ask what kind of game they want, the choices are the 2 to 4 listed prefabs that fit the request best, by their titles: the one they pick is put in with use_prefab next." : "",
-       Jx = wx("ask_creator") ? `\nOnly if the request is too unclear to build anything sensible, ask instead of writing code: call ask_creator with one short question and 2 to 4 short choices, one per line. That is: no idea what kind of thing they want ("make a game"), or asking  … [truncated]
-       ex = wx("plan") ? `\n${"deepseek"===Hx?"When a request is big, instead of writing it all at once, you may":"This request is big. Instead of writing it all at once, you may"} call plan with 2 to 5 short steps, one per line, each small enough to build and try on its own, the  … [truncated]
-       mx = null !== (cx = Gx[0]) && void 0 !== cx ? cx : (0, Tx.i)("parkour"),
-       Lx = (null !== (px = null === mx || void 0 === mx ? void 0 : mx.settings) && void 0 !== px ? px : []).slice(0, 2).map((xx => `${xx.key}: ${xx.value}`)).join("\n");
-     return `How to answer:\n1. Start with one or two short, friendly sentences in simple words saying what the change does, in the present tense as they read it before it goes in ("This adds...", "This changes..."; or what was wrong), and anything you had to do differently from w … [truncated]
+       kp = Jp("edit_code_in_place") ? `\nFor a fix of one to a few lines in the code open in the editor, use edit_code_in_place instead: it changes their code straight away, as if they pressed Apply, and they can undo it. search is copied exactly from the open code:\n${sp("edit_c … [truncated]
+       Mp = Jp("export_game") ? `\nWhen the creator asks to export, save or publish their world or game, your answer must contain the export_game call; without it nothing is exported. For example, if the creator writes "export the world", your whole answer is:\nSaving your world a … [truncated]
+       np = Jp("replace_function") ? `\nWhen you change only one or two functions or callbacks of a file that already has code, you can send just those instead of the whole file. replace_function finds a function by its name and puts your whole new function in its place; with a na … [truncated]
+       Xp = Jp("edit_file") ? `\nFor a file longer than ${qp} characters, don't send it whole: change only the parts that need it, with replace_function where you can, and an edit_file call for each other part, where search is copied exactly from the current file:\n${sp("edit_file … [truncated]
+       mp = op ? `2. Then give the whole new code with a write_file call, exactly like this:\n${sp("write_file",{path:Ap,why:"what the change does",content:rp.codeBlock})}` : `2. Then give every file you change, in full, with a write_file call, exactly like this:\n${sp("write_file … [truncated]
+       Wp = op ? "" : ` If there is no code yet, write it in ${Ap}.`,
+       cp = sp("switch_to_world_code", {}),
+       Gp = op ? Cp ? `\n${Vp}` : `\nIf part of the request needs World Code (a callback, or something that happens without a click), give that part as World Code with an add_world_code call, with its callbacks written as functions (in World Code the player is playerId; there is n … [truncated]
+       wp = vp && Jp("use_prefab") && dp.length >= 2,
+       Pp = wp ? dp.slice(0, 3).map((pp => pp.title)).join("\n") : "A parkour race\nZombie survival\nCapture the flag",
+       Hp = wp ? " When you ask what kind of game they want, the choices are the 2 to 4 listed prefabs that fit the request best, by their titles: the one they pick is put in with use_prefab next." : "",
+       Yp = Jp("ask_creator") ? `\nOnly if the request is too unclear to build anything sensible, ask instead of writing code: call ask_creator with one short question and 2 to 4 short choices, one per line. That is: no idea what kind of thing they want ("make a game"), or asking  … [truncated]
+       xp = Jp("plan") ? `\n${"deepseek"===gp?"When a request is big, instead of writing it all at once, you may":"This request is big. Instead of writing it all at once, you may"} call plan with 2 to 5 short steps, one per line, each small enough to build and try on its own, the  … [truncated]
+       Qp = null !== (Bp = dp[0]) && void 0 !== Bp ? Bp : (0, Ip.k)("parkour"),
+       Ep = (null !== (lp = null === Qp || void 0 === Qp ? void 0 : Qp.settings) && void 0 !== lp ? lp : []).slice(0, 2).map((pp => `${pp.key}: ${pp.value}`)).join("\n");
+     return `How to answer:\n1. Start with one or two short, friendly sentences in simple words saying what the change does, in the present tense as they read it before it goes in ("This adds...", "This changes..."; or what was wrong), and anything you had to do differently from w … [truncated]
```

#### 1083. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L15707` → after: `L15807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R15807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L15807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L15807) · [Before (L15707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L15707)

```diff
-       vx ? `The docs aren't in this message: before you use an api method, callback or client option, look up any you aren't sure of, with llms.txt where you can. Make every look-up you need in one answer where you can, up to ${rx.e}.` : "Most requests need no look-up: only look  … [truncated]
+       zp ? `The docs aren't in this message: before you use an api method, callback or client option, look up any you aren't sure of, with llms.txt where you can. Make every look-up you need in one answer where you can, up to ${Tp.g}.` : "Most requests need no look-up: only look  … [truncated]
```

#### 1084. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L15710` → after: `L15810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R15810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L15810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L15810) · [Before (L15710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L15710)

```diff
-       ox.join("\n")
+       Dp.join("\n")
```

#### 1085. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L15712` → after: `L15812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R15812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L15812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L15812) · [Before (L15712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L15712)

```diff
-     `}(xx,nx,Yx)}\nGive each call that changes code a why: a few plain words the creator sees beside that change, e.g. "gives everyone a sword when they join".\n3. Keep everything that already works; change only what the request needs. Don't add commands or features they didn't a … [truncated]
+     `}(pp,sp,ip)}\nGive each call that changes code a why: a few plain words the creator sees beside that change, e.g. "gives everyone a sword when they join".\n3. Keep everything that already works; change only what the request needs. Don't add commands or features they didn't a … [truncated]
```

#### 1086. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L15715-L15716` → after: `L15815-L15816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R15815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L15815-L15816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L15815-L15816) · [Before (L15715-L15716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L15715-L15716)

```diff
-   function Rx(xx, Ex, Hx) {
-     return Object.keys(xx).filter((xx => !Hx || !(0, vx.d)(xx))).sort(((xx, Hx) => (Hx === Ex ? 1 : 0) - (xx === Ex ? 1 : 0) || xx.localeCompare(Hx)))
+   function Sp(pp, op, gp) {
+     return Object.keys(pp).filter((pp => !gp || !(0, zp.g)(pp))).sort(((pp, gp) => (gp === op ? 1 : 0) - (pp === op ? 1 : 0) || pp.localeCompare(gp)))
```

#### 1087. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L15719-L15722` → after: `L15819-L15822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R15819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L15819-L15822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L15819-L15822) · [Before (L15719-L15722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L15719-L15722)

```diff
-   function tx(xx, Ex, Hx) {
-     var Kx;
-     const rx = Rx(xx, Ex, Hx);
-     return null !== Ex && rx.includes(Ex) ? Ex : null !== (Kx = rx[0]) && void 0 !== Kx ? Kx : null
+   function Rp(pp, op, gp) {
+     var Zp;
+     const Tp = Sp(pp, op, gp);
+     return null !== op && Tp.includes(op) ? op : null !== (Zp = Tp[0]) && void 0 !== Zp ? Zp : null
```

#### 1088. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L15725-L15726` → after: `L15825-L15826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R15825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L15825-L15826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L15825-L15826) · [Before (L15725-L15726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L15725-L15726)

```diff
-   function Ax(xx) {
-     return xx.includes("index.ts") ? "index.ts" : "index.js"
+   function Fp(pp) {
+     return pp.includes("index.ts") ? "index.ts" : "index.js"
```

#### 1089. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L15729-L15731` → after: `L15829-L15831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R15829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L15829-L15831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L15829-L15831) · [Before (L15729-L15731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L15729-L15731)

```diff
-   function bx(xx) {
-     const Ex = `${arguments.length>1&&void 0!==arguments[1]?arguments[1]:""}${Ax(xx)}`;
-     return `Only ${Ex} runs by itself: another file runs when ${Ex} imports or requires it, so keep the import, require and export lines their files have (no import/export is for one file), and put callbacks in ${Ex}.\n`
+   function Ap(pp) {
+     const op = `${arguments.length>1&&void 0!==arguments[1]?arguments[1]:""}${Fp(pp)}`;
+     return `Only ${op} runs by itself: another file runs when ${op} imports or requires it, so keep the import, require and export lines their files have (no import/export is for one file), and put callbacks in ${op}.\n`
```

#### 1090. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L15734-L15735` → after: `L15834-L15835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R15834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L15834-L15835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L15834-L15835) · [Before (L15734-L15735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L15734-L15735)

```diff
-   function Qx(xx, Ex) {
-     var Hx;
+   function yp(pp, op) {
+     var gp;
```

#### 1091. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L15737-L15742` → after: `L15837-L15842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R15837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L15837-L15842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L15837-L15842) · [Before (L15737-L15742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L15737-L15742)

```diff
-       files: Kx,
-       activePath: rx
-     } = xx, vx = !0 === xx.codeBlock, Bx = Rx(Kx, rx, vx);
-     if (0 === Bx.length || Bx.every((xx => "" === Kx[xx].trim()))) return vx ? "There is no code yet: the code block is empty." : Bx.includes("index.ts") ? "There is no code yet: index.ts is empty. Write it in index.ts." : "There is no code yet: index.js is empty.";
-     const fx = null !== (Hx = tx(Kx, rx, vx)) && void 0 !== Hx ? Hx : Bx[0];
-     return `${Bx.length>1?`Their files:\n${Bx.map((xx=>{const Ex=""===(Hx=Kx[xx])?0:Hx.replace(/\n$/,"").split("\n").length;var Hx;return`- ${xx}: ${1===Ex?"1 line":`${Ex} lines`}${xx===fx?" (open in the editor, its code below)":""}`})).join("\n")}\n${vx?"":bx(Bx)}\n`:""}${(0,ox. … [truncated]
+       files: Zp,
+       activePath: Tp
+     } = pp, zp = !0 === pp.codeBlock, Op = Sp(Zp, Tp, zp);
+     if (0 === Op.length || Op.every((pp => "" === Zp[pp].trim()))) return zp ? "There is no code yet: the code block is empty." : Op.includes("index.ts") ? "There is no code yet: index.ts is empty. Write it in index.ts." : "There is no code yet: index.js is empty.";
+     const ap = null !== (gp = Rp(Zp, Tp, zp)) && void 0 !== gp ? gp : Op[0];
+     return `${Op.length>1?`Their files:\n${Op.map((pp=>{const op=""===(gp=Zp[pp])?0:gp.replace(/\n$/,"").split("\n").length;var gp;return`- ${pp}: ${1===op?"1 line":`${op} lines`}${pp===ap?" (open in the editor, its code below)":""}`})).join("\n")}\n${zp?"":Ap(Op)}\n`:""}${(0,Dp. … [truncated]
```

#### 1092. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L15745-L15746` → after: `L15845-L15846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R15845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L15845-L15846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L15845-L15846) · [Before (L15745-L15746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L15745-L15746)

```diff
-   function nx(xx) {
-     var Ex, Hx, Kx;
+   function sp(pp) {
+     var op, gp, Zp;
```

#### 1093. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L15748-L15788` → after: `L15848-L15888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R15848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L15848-L15888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L15848-L15888) · [Before (L15748-L15788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L15748-L15788)

```diff
-       codeBlock: !0 === xx.codeBlock,
-       hasCode: "" !== (null !== (Ex = xx.files[null !== (Hx = xx.activePath) && void 0 !== Hx ? Hx : ""]) && void 0 !== Ex ? Ex : "").trim(),
-       hasBigFile: Object.values(xx.files).some((xx => xx.length > Zx)),
-       wantsExport: (0, ox.v)(xx.request),
-       canAsk: !0 === xx.canAsk,
-       canRemember: !0 === (null === (Kx = xx.about) || void 0 === Kx ? void 0 : Kx.canRemember),
-       isBigRequest: (0, Bx.c)(xx.request),
-       canLookUp: !0 === xx.canLookUp,
-       hasOtherFiles: Object.keys(xx.files).length > 1,
-       hasErrors: xx.errors.length > 0,
-       canChangeWorldCode: !0 === xx.canChangeWorldCode,
-       hasWorldCodeFiles: Object.keys(xx.files).some(vx.d),
-       addsToEntryFile: !0 === xx.addsToEntryFile,
-       offersPrefabs: (0, cx.g)(xx.request, xx.files, wx(xx)),
-       listsPrefabs: wx(xx).categories,
-       looksUpDocs: !0 === xx.looksUpDocs
- ... (25 more removed lines; see GitHub link above)
+       codeBlock: !0 === pp.codeBlock,
+       hasCode: "" !== (null !== (op = pp.files[null !== (gp = pp.activePath) && void 0 !== gp ? gp : ""]) && void 0 !== op ? op : "").trim(),
+       hasBigFile: Object.values(pp.files).some((pp => pp.length > qp)),
+       wantsExport: (0, Dp.v)(pp.request),
+       canAsk: !0 === pp.canAsk,
+       canRemember: !0 === (null === (Zp = pp.about) || void 0 === Zp ? void 0 : Zp.canRemember),
+       isBigRequest: (0, Op.b)(pp.request),
+       canLookUp: !0 === pp.canLookUp,
+       hasOtherFiles: Object.keys(pp.files).length > 1,
+       hasErrors: pp.errors.length > 0,
+       canChangeWorldCode: !0 === pp.canChangeWorldCode,
+       hasWorldCodeFiles: Object.keys(pp.files).some(zp.g),
+       addsToEntryFile: !0 === pp.addsToEntryFile,
+       offersPrefabs: (0, Bp.f)(pp.request, pp.files, Jp(pp)),
+       listsPrefabs: Jp(pp).categories,
+       looksUpDocs: !0 === pp.looksUpDocs
+ ... (25 more added lines; see GitHub link above)
```

#### 1094. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L15790-L15791` → after: `L15890-L15891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R15890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L15890-L15891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L15890-L15891) · [Before (L15790-L15791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L15790-L15791)

```diff
-         docsInTurn: Yx = !1,
-         vP: dx = !1
+         docsInTurn: ip = !1,
+         wb: rp = !1
```

#### 1095. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L15793-L15808` → after: `L15893-L15908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R15893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L15893-L15908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L15893-L15908) · [Before (L15793-L15808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L15793-L15808)

```diff
-     const Gx = "deepseek" === Zx.format,
-       ux = Object.values(Ex.files).join("\n"),
-       Rx = Ex.history.slice(-2).map((xx => xx.text)).join("\n"),
-       tx = `${Ex.request}\n${Rx}\n${Ex.errors.join("\n")}`,
-       Ax = !0 === Ex.looksUpDocs,
-       bx = Ax && !0 === Ex.canLookUp ? [] : xx.find(tx, ux, hx),
-       Xx = xx.matchItemAndBlockNames(tx, Px),
-       qx = !0 === Ex.codeBlock,
-       gx = qx ? "myId" : "playerId",
-       Vx = Dx(Ex, Zx.format),
-       Ix = Vx.some((xx => "use_prefab" === xx.name)),
-       lx = !Ix || Gx && !0 !== nx(Ex).offersPrefabs ? [] : (0, cx.q)(Ex.request, Ex.files, wx(Ex)),
-       yx = Ix ? (0, cx.n)(lx, wx(Ex).categories, (0, Tx.p)(Ex.request, 1)[0]) : "",
-       Ux = qx || !0 !== wx(Ex).inlineCode ? "" : (0, cx.l)(Ex.request),
-       kx = [bx.length > 0 ? `## Docs for this request\n${bx.map((xx=>xx.text)).join("\n\n")}` : "", Xx.length > 0 ? `## Exact item and block names that match the request\n${Xx.join(", ")}` : ""].filter((xx => "" !== xx)),
-       Mx = [qx ? Sx(Ax) : jx(Ax), ...Ax ? [] : [qx ? `## World Code callbacks (all of them; only for World Code, never in the code block)\n${xx.index("callback")}` : `## Callbacks (all of them)\n${xx.index("callback")}`, `## API methods (all of them, call as api.name(...))\n${xx. … [truncated]
+     const dp = "deepseek" === qp.format,
+       Vp = Object.values(op.files).join("\n"),
+       Sp = op.history.slice(-2).map((pp => pp.text)).join("\n"),
+       Rp = `${op.request}\n${Sp}\n${op.errors.join("\n")}`,
+       Fp = !0 === op.looksUpDocs,
+       Ap = Fp && !0 === op.canLookUp ? [] : pp.find(Rp, Vp, bp),
+       Mp = pp.matchItemAndBlockNames(Rp, jp),
+       np = !0 === op.codeBlock,
+       Xp = np ? "myId" : "playerId",
+       mp = Lp(op, qp.format),
+       Wp = mp.some((pp => "use_prefab" === pp.name)),
+       cp = !Wp || dp && !0 !== sp(op).offersPrefabs ? [] : (0, Bp.o)(op.request, op.files, Jp(op)),
+       Gp = Wp ? (0, Bp.k)(cp, Jp(op).categories, (0, Ip.q)(op.request, 1)[0]) : "",
+       wp = np || !0 !== Jp(op).inlineCode ? "" : (0, Bp.h)(op.request),
+       Pp = [Ap.length > 0 ? `## Docs for this request\n${Ap.map((pp=>pp.text)).join("\n\n")}` : "", Mp.length > 0 ? `## Exact item and block names that match the request\n${Mp.join(", ")}` : ""].filter((pp => "" !== pp)),
+       Hp = [np ? Up(Fp) : Cp(Fp), ...Fp ? [] : [np ? `## World Code callbacks (all of them; only for World Code, never in the code block)\n${pp.index("callback")}` : `## Callbacks (all of them)\n${pp.index("callback")}`, `## API methods (all of them, call as api.name(...))\n${pp. … [truncated]
```

#### 1096. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L15815-L15821` → after: `L15915-L15921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R15915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L15915-L15921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L15915-L15921) · [Before (L15815-L15821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L15815-L15821)

```diff
-         hasWorldCodeFiles: !0 === nx(Ex).hasWorldCodeFiles,
-         hasLookedUp: (null !== (Hx = null === (Kx = Ex.lookups) || void 0 === Kx ? void 0 : Kx.length) && void 0 !== Hx ? Hx : 0) > 0,
-         movesToWorldCode: !0 === Ex.canChangeWorldCode,
-         listedPrefabs: lx,
-         guidesToPrefabs: !0 === wx(Ex).guide
-       })].filter((xx => "" !== xx)).join("\n\n"),
-       Jx = [{
+         hasWorldCodeFiles: !0 === sp(op).hasWorldCodeFiles,
+         hasLookedUp: (null !== (gp = null === (Zp = op.lookups) || void 0 === Zp ? void 0 : Zp.length) && void 0 !== gp ? gp : 0) > 0,
+         movesToWorldCode: !0 === op.canChangeWorldCode,
+         listedPrefabs: cp,
+         guidesToPrefabs: !0 === Jp(op).guide
+       })].filter((pp => "" !== pp)).join("\n\n"),
+       Yp = [{
```

#### 1097. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L15823` → after: `L15923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R15923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L15923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L15923) · [Before (L15823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L15823)

```diff
-         content: (0, ox.d)(Mx, Vx, Zx.format, Zx.nativeTools)
+         content: (0, Dp.c)(Hp, mp, qp.format, qp.nativeTools)
```

#### 1098. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L15825-L15828` → after: `L15925-L15928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R15925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L15925-L15928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L15925-L15928) · [Before (L15825-L15828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L15825-L15828)

```diff
-     if (!Gx)
-       for (const ox of Ex.history) Jx.push({
-         role: ox.role,
-         content: ox.text
+     if (!dp)
+       for (const Dp of op.history) Yp.push({
+         role: Dp.role,
+         content: Dp.text
```

#### 1099. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L15830-L15837` → after: `L15930-L15937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R15930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L15930-L15937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L15930-L15937) · [Before (L15830-L15837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L15830-L15837)

```diff
-     const ex = Gx && !dx && Ex.history.length > 0 ? `Earlier in this chat:\n${Ex.history.map((xx=>`${"user"===xx.role?"They asked":"You answered"}: ${xx.text}`)).join("\n")}\n\n` : "",
-       mx = null !== (rx = Ex.about) && void 0 !== rx && rx.notes.length ? `AI notes (notes they kept):\n${Ex.about.notes.map((xx=>`- ${xx}`)).join("\n")}\n\n` : "",
-       Lx = null !== (vx = Ex.about) && void 0 !== vx && vx.outline ? `Outline of their code:\n${Ex.about.outline}\n\n` : "",
-       Ox = Ex.errors.length > 0 ? `\n\nErrors their world showed recently:\n${Ex.errors.slice(-5).join("\n")}` : "",
-       Wx = null === (Bx = Ex.failedEdits) || void 0 === Bx || !Bx.length || Gx && dx ? "" : `\n\nWhat happened to your last answer's changes:\n${(0,ox.l)(Ex.failedEdits,Zx.format)}`,
-       ix = [...Yx ? kx : [], ...Gx ? [yx, Ux] : []].filter((xx => "" !== xx)).map((xx => `${xx}\n\n`)).join(""),
-       zx = null === (fx = Ex.lookups) || void 0 === fx || !fx.length || Gx && dx ? "" : `\n\nWhat you looked up for this request:\n${(0,ox.p)(Ex.lookups,Zx.format)}`;
-     return Jx.push({
+     const xp = dp && !rp && op.history.length > 0 ? `Earlier in this chat:\n${op.history.map((pp=>`${"user"===pp.role?"They asked":"You answered"}: ${pp.text}`)).join("\n")}\n\n` : "",
+       Qp = null !== (Tp = op.about) && void 0 !== Tp && Tp.notes.length ? `AI notes (notes they kept):\n${op.about.notes.map((pp=>`- ${pp}`)).join("\n")}\n\n` : "",
+       Ep = null !== (zp = op.about) && void 0 !== zp && zp.outline ? `Outline of their code:\n${op.about.outline}\n\n` : "",
+       hp = op.errors.length > 0 ? `\n\nErrors their world showed recently:\n${op.errors.slice(-5).join("\n")}` : "",
+       tp = null === (Op = op.failedEdits) || void 0 === Op || !Op.length || dp && rp ? "" : `\n\nWhat happened to your last answer's changes:\n${(0,Dp.l)(op.failedEdits,qp.format)}`,
+       ep = [...ip ? Pp : [], ...dp ? [Gp, wp] : []].filter((pp => "" !== pp)).map((pp => `${pp}\n\n`)).join(""),
+       fp = null === (ap = op.lookups) || void 0 === ap || !ap.length || dp && rp ? "" : `\n\nWhat you looked up for this request:\n${(0,Dp.q)(op.lookups,qp.format)}`;
+     return Yp.push({
```

#### 1100. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L15840-L15853` → after: `L15940-L15953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R15940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L15940-L15953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L15940-L15953) · [Before (L15840-L15853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L15840-L15853)

```diff
-     }), Jx
-   }
- }, 53693: (xx, Ex, Hx) => {
-   Hx.d(Ex, {
-     d: () => Px,
-     e: () => px,
-     g: () => Sx,
-     k: () => hx,
-     l: () => dx,
-     o: () => Yx,
-     p: () => jx,
-     t: () => cx,
-     v: () => fx,
-     y: () => Zx
+     }), Yp
+   }
+ }, 54858: (pp, op, gp) => {
+   gp.d(op, {
+     c: () => jp,
+     d: () => lp,
+     h: () => Up,
+     k: () => bp,
+     l: () => rp,
+     n: () => ip,
+     q: () => Cp,
+     r: () => Bp,
+     v: () => ap,
+     y: () => qp
```

#### 1101. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L15855-L15859` → after: `L15955-L15959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R15955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L15955-L15959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L15955-L15959) · [Before (L15855-L15859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L15855-L15859)

```diff
-   var Kx = Hx(53673),
-     rx = Hx(40917),
-     vx = Hx(53652);
-   const Bx = 7,
-     ox = /\b(?:publish|export)\b|\bsave\b.{0,20}\b(?:game|world|map|it|this|work)\b/i;
+   var Zp = gp(54832),
+     Tp = gp(41724),
+     zp = gp(54822);
+   const Op = 7,
+     Dp = /\b(?:publish|export)\b|\bsave\b.{0,20}\b(?:game|world|map|it|this|work)\b/i;
```

#### 1102. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L15861-L15862` → after: `L15961-L15962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R15961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L15961-L15962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L15961-L15962) · [Before (L15861-L15862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L15861-L15862)

```diff
-   function fx(xx) {
-     return ox.test(xx)
+   function ap(pp) {
+     return Dp.test(pp)
```

#### 1103. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L15865-L15869` → after: `L15965-L15969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R15965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L15965-L15969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L15965-L15969) · [Before (L15865-L15869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L15865-L15869)

```diff
-   function cx(xx) {
-     const Ex = (xx.hasCode || xx.hasBigFile) && !xx.codeBlock || !0 === xx.hasWorldCodeFiles || !0 === xx.addsToEntryFile,
-       Hx = !0 === xx.canLookUp,
-       Kx = xx.codeBlock && !0 === xx.canChangeWorldCode && !0 !== xx.hasWorldCodeFiles && Hx,
-       rx = {
+   function Bp(pp) {
+     const op = (pp.hasCode || pp.hasBigFile) && !pp.codeBlock || !0 === pp.hasWorldCodeFiles || !0 === pp.addsToEntryFile,
+       gp = !0 === pp.canLookUp,
+       Zp = pp.codeBlock && !0 === pp.canChangeWorldCode && !0 !== pp.hasWorldCodeFiles && gp,
+       Tp = {
```

#### 1104. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L15871-L15872` → after: `L15971-L15972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R15971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L15971-L15972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L15971-L15972) · [Before (L15871-L15872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L15871-L15872)

```diff
-         edit_file: xx.hasBigFile,
-         replace_function: Ex,
+         edit_file: pp.hasBigFile,
+         replace_function: op,
```

#### 1105. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L15874-L15891` → after: `L15974-L15991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R15974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L15974-L15991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L15974-L15991) · [Before (L15874-L15891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L15874-L15891)

```diff
-         add_world_code: xx.codeBlock && !0 !== xx.hasWorldCodeFiles,
-         edit_code_in_place: xx.hasCode,
-         export_game: xx.wantsExport,
-         switch_to_world_code: xx.codeBlock,
-         ask_creator: xx.canAsk,
-         remember: !0 === xx.canRemember && !xx.codeBlock,
-         plan: !0 === xx.isBigRequest && xx.canAsk && !xx.codeBlock,
-         view_file: Hx && !0 === xx.hasOtherFiles && !xx.codeBlock,
-         view_world_code: Kx,
-         view_chunk: Hx,
-         view_game_state: Hx,
-         get_docs: Hx,
-         fetch_url: Hx && !0 === xx.looksUpDocs,
-         find_names: Hx,
-         view_errors: Hx && !0 === xx.hasErrors,
-         use_prefab: !0 === xx.offersPrefabs && !xx.codeBlock,
- ... (2 more removed lines; see GitHub link above)
+         add_world_code: pp.codeBlock && !0 !== pp.hasWorldCodeFiles,
+         edit_code_in_place: pp.hasCode,
+         export_game: pp.wantsExport,
+         switch_to_world_code: pp.codeBlock,
+         ask_creator: pp.canAsk,
+         remember: !0 === pp.canRemember && !pp.codeBlock,
+         plan: !0 === pp.isBigRequest && pp.canAsk && !pp.codeBlock,
+         view_file: gp && !0 === pp.hasOtherFiles && !pp.codeBlock,
+         view_world_code: Zp,
+         view_chunk: gp,
+         view_game_state: gp,
+         get_docs: gp,
+         fetch_url: gp && !0 === pp.looksUpDocs,
+         find_names: gp,
+         view_errors: gp && !0 === pp.hasErrors,
+         use_prefab: !0 === pp.offersPrefabs && !pp.codeBlock,
+ ... (2 more added lines; see GitHub link above)
```

#### 1106. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L15893-L15895` → after: `L15993-L15995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R15993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L15993-L15995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L15993-L15995) · [Before (L15893-L15895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L15893-L15895)

```diff
-     let ox = vx.o.filter((xx => rx[xx.name]));
-     for (const fx of ["remember", "plan"]) ox.filter((xx => !(0, vx.g)(xx.name))).length > Bx && (ox = ox.filter((xx => xx.name !== fx)));
-     return ox
+     let Dp = zp.l.filter((pp => Tp[pp.name]));
+     for (const ap of ["remember", "plan"]) Dp.filter((pp => !(0, zp.g)(pp.name))).length > Op && (Dp = Dp.filter((pp => pp.name !== ap)));
+     return Dp
```

#### 1107. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L15897` → after: `L15997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R15997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L15997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L15997) · [Before (L15897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L15897)

```diff
-   const Tx = {
+   const Ip = {
```

#### 1108. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L15902-L15904` → after: `L16002-L16004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R16002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L16002-L16004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L16002-L16004) · [Before (L15902-L15904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L15902-L15904)

```diff
-   function px(xx) {
-     const Ex = Tx[xx ? "codeBlock" : "worldCode"];
-     return vx.o.filter((xx => Ex.has(xx.name)))
+   function lp(pp) {
+     const op = Ip[pp ? "codeBlock" : "worldCode"];
+     return zp.l.filter((pp => op.has(pp.name)))
```

#### 1109. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L15907-L15908` → after: `L16007-L16008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R16007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L16007-L16008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L16007-L16008) · [Before (L15907-L15908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L15907-L15908)

```diff
-   function hx(xx, Ex, Hx) {
-     return Kx.h[xx].formatCall(Ex, Hx)
+   function bp(pp, op, gp) {
+     return Zp.l[pp].formatCall(op, gp)
```

#### 1110. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L15911-L15912` → after: `L16011-L16012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R16011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L16011-L16012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L16011-L16012) · [Before (L15911-L15912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L15911-L15912)

```diff
-   function Px(xx, Ex, Hx, rx) {
-     return Kx.h[Hx].declareTools(xx, Ex, rx)
+   function jp(pp, op, gp, Tp) {
+     return Zp.l[gp].declareTools(pp, op, Tp)
```

#### 1111. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L15915-L15916` → after: `L16015-L16016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R16015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L16015-L16016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L16015-L16016) · [Before (L15915-L15916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L15915-L15916)

```diff
-   function Zx(xx) {
-     return Kx.h[xx].callStyle
+   function qp(pp) {
+     return Zp.l[pp].callStyle
```

#### 1112. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L15919-L15920` → after: `L16019-L16020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R16019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L16019-L16020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L16019-L16020) · [Before (L15919-L15920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L15919-L15920)

```diff
-   function jx(xx, Ex) {
-     return xx.map((xx => Kx.h[Ex].lookupResult(xx.tool, xx.about, xx.text))).join("\n\n")
+   function Cp(pp, op) {
+     return pp.map((pp => Zp.l[op].lookupResult(pp.tool, pp.about, pp.text))).join("\n\n")
```

#### 1113. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L15923-L15924` → after: `L16023-L16024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R16023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L16023-L16024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L16023-L16024) · [Before (L15923-L15924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L15923-L15924)

```diff
-   function Yx(xx, Ex, Hx, rx) {
-     return Ex.map((Ex => Kx.h[rx].fileResult(Ex, xx[Ex], Ex === Hx))).join("\n\n")
+   function ip(pp, op, gp, Tp) {
+     return op.map((op => Zp.l[Tp].fileResult(op, pp[op], op === gp))).join("\n\n")
```

#### 1114. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L15927-L15935` → after: `L16027-L16035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R16027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L16027-L16035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L16027-L16035) · [Before (L15927-L15935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L15927-L15935)

```diff
-   function Sx(xx) {
-     const Ex = null === xx.path ? xx.tool : `${xx.tool} ${xx.path}`;
-     var Hx;
-     if ("prefab" === xx.reason) return `${Ex}: ${null!==(Hx=xx.detail)&&void 0!==Hx?Hx:"the prefab couldn't go in."} Nothing changed.`;
-     if ("missingArgs" === xx.reason) return `${Ex}: the call was missing an argument it needs, so nothing changed.`;
-     if ("placeholder" === xx.reason) return "write_file" === xx.tool ? `${Ex}: the content was only "..." or had a line standing in for the rest, so nothing changed. Send the whole file, every line of it.` : `${Ex}: the code had a line standing in for code left out ("// ... exist … [truncated]
-     if ("unread" === xx.reason) return `${Ex}: you hadn't seen this code, so writing it whole could have lost what it has, and nothing changed. Make the change from its code, which ${null!==xx.path&&(0,rx.d)(xx.path)?"view_world_code":"view_file"} shows.`;
-     if ("brokenCode" === xx.reason) return `${Ex}: the code around that function doesn't parse (a bracket is likely missing), so where it ends isn't clear and nothing changed. Send the whole fixed file with write_file instead.`;
-     return `${Ex}: search matched nothing in the file, so nothing changed. ${xx.closest?`The closest lines (${xx.closest.line}-${xx.closest.lastLine}) are:\n${xx.closest.text}`:"No lines in the file are like it."}\nCopy the lines exactly${xx.functions.length>0?`, or use replace_f … [truncated]
+   function Up(pp) {
+     const op = null === pp.path ? pp.tool : `${pp.tool} ${pp.path}`;
+     var gp;
+     if ("prefab" === pp.reason) return `${op}: ${null!==(gp=pp.detail)&&void 0!==gp?gp:"the prefab couldn't go in."} Nothing changed.`;
+     if ("missingArgs" === pp.reason) return `${op}: the call was missing an argument it needs, so nothing changed.`;
+     if ("placeholder" === pp.reason) return "write_file" === pp.tool ? `${op}: the content was only "..." or had a line standing in for the rest, so nothing changed. Send the whole file, every line of it.` : `${op}: the code had a line standing in for code left out ("// ... exist … [truncated]
+     if ("unread" === pp.reason) return `${op}: you hadn't seen this code, so writing it whole could have lost what it has, and nothing changed. Make the change from its code, which ${null!==pp.path&&(0,Tp.g)(pp.path)?"view_world_code":"view_file"} shows.`;
+     if ("brokenCode" === pp.reason) return `${op}: the code around that function doesn't parse (a bracket is likely missing), so where it ends isn't clear and nothing changed. Send the whole fixed file with write_file instead.`;
+     return `${op}: search matched nothing in the file, so nothing changed. ${pp.closest?`The closest lines (${pp.closest.line}-${pp.closest.lastLine}) are:\n${pp.closest.text}`:"No lines in the file are like it."}\nCopy the lines exactly${pp.functions.length>0?`, or use replace_f … [truncated]
```

#### 1115. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L15938-L15939` → after: `L16038-L16039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R16038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L16038-L16039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L16038-L16039) · [Before (L15938-L15939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L15938-L15939)

```diff
-   function dx(xx, Ex) {
-     return xx.map((xx => Kx.h[Ex].editFailure(xx.tool, Sx(xx)))).join("\n\n")
+   function rp(pp, op) {
+     return pp.map((pp => Zp.l[op].editFailure(pp.tool, Up(pp)))).join("\n\n")
```

#### 1116. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L15941-L15948` → after: `L16041-L16048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R16041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L16041-L16048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L16041-L16048) · [Before (L15941-L15948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L15941-L15948)

```diff
- }, 53652: (xx, Ex, Hx) => {
-   Hx.d(Ex, {
-     c: () => px,
-     g: () => Tx,
-     h: () => cx,
-     j: () => vx,
-     n: () => rx,
-     o: () => fx
+ }, 54822: (pp, op, gp) => {
+   gp.d(op, {
+     e: () => lp,
+     g: () => Ip,
+     h: () => Bp,
+     i: () => zp,
+     k: () => Tp,
+     l: () => ap
```

#### 1117. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L15950-L15951` → after: `L16050-L16051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R16050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L16050-L16051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L16050-L16051) · [Before (L15950-L15951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L15950-L15951)

```diff
-   var Kx = Hx(7172);
-   const rx = {
+   var Zp = gp(7449);
+   const Tp = {
```

#### 1118. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L15956-L15957` → after: `L16056-L16057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R16056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L16056-L16057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L16056-L16057) · [Before (L15956-L15957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L15956-L15957)

```diff
-     vx = Object.keys(rx).map((xx => `"${xx}"`)).join(", ").replace(/, ([^,]*)$/, " or $1"),
-     Bx = {
+     zp = Object.keys(Tp).map((pp => `"${pp}"`)).join(", ").replace(/, ([^,]*)$/, " or $1"),
+     Op = {
```

#### 1119. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L15961` → after: `L16061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R16061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L16061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L16061) · [Before (L15961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L15961)

```diff
-     ox = {
+     Dp = {
```

#### 1120. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L15967` → after: `L16067`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R16067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L16067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L16067) · [Before (L15967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L15967)

```diff
-     fx = [{
+     ap = [{
```

#### 1121. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L15978` → after: `L16078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R16078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L16078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L16078) · [Before (L15978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L15978)

```diff
-           why: Bx,
+           why: Op,
```

#### 1122. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16003` → after: `L16103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R16103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L16103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L16103) · [Before (L16003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L16003)

```diff
-           why: Bx,
+           why: Op,
```

#### 1123. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16036` → after: `L16136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R16136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L16136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L16136) · [Before (L16036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L16036)

```diff
-           why: Bx,
+           why: Op,
```

#### 1124. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16065` → after: `L16165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R16165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L16165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L16165) · [Before (L16065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L16065)

```diff
-           why: Bx,
+           why: Op,
```

#### 1125. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16098` → after: `L16198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R16198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L16198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L16198) · [Before (L16098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L16098)

```diff
-           why: Bx
+           why: Op
```

#### 1126. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16135` → after: `L16235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R16235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L16235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L16235) · [Before (L16135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L16135)

```diff
-           why: Bx,
+           why: Op,
```

#### 1127. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16324` → after: `L16424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R16424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L16424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L16424) · [Before (L16324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L16324)

```diff
-       description: `Reads a page of Bloxd's docs as Markdown. ${Kx.j} lists every page with its link; then read the page, or the part of a long page, you need`,
+       description: `Reads a page of Bloxd's docs as Markdown. ${Zp.j} lists every page with its link; then read the page, or the part of a long page, you need`,
```

#### 1128. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16330` → after: `L16430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R16430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L16430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L16430) · [Before (L16330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L16330)

```diff
-             description: `${Kx.j}, or a page it links to`
+             description: `${Zp.j}, or a page it links to`
```

#### 1129. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16348` → after: `L16448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R16448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L16448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L16448) · [Before (L16348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L16348)

```diff
-             description: `${vx}, to list every one of them`
+             description: `${zp}, to list every one of them`
```

#### 1130. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16441` → after: `L16541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R16541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L16541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L16541) · [Before (L16441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L16441)

```diff
-     if (!Ex) throw new Error(`No AI Helper tool ${xx}`);
+     if (!op) throw new Error(`No AI Helper tool ${pp}`);
```

#### 1131. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16444` → after: `L16544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R16544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L16544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L16544) · [Before (L16444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L16444)

```diff
- }, 53739: (xx, Ex, Hx) => {
+ }, 54905: (pp, op, gp) => {
```

#### 1132. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16446-L16449` → after: `L16546-L16547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R16546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L16546-L16547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L16546-L16547) · [Before (L16446-L16449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L16446-L16449)

```diff
-     D: () => Sx,
-     E: () => cx,
-     I: () => Gx,
-     M: () => fx,
+     B: () => dp,
+     F: () => ap,
```

#### 1133. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16451` → after: `L16549-L16551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R16549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L16549-L16551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L16549-L16551) · [Before (L16451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L16451)

```diff
-     h: () => Px,
+     g: () => jp,
+     i: () => vp,
+     j: () => Sp,
```

#### 1134. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16453` → after: `L16553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R16553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L16553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L16553) · [Before (L16453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L16453)

```diff
-     o: () => Rx,
+     n: () => Cp,
```

#### 1135. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16456` → after: `L16556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R16556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L16556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L16556) · [Before (L16456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L16456)

```diff
-     z: () => dx
+     y: () => Bp
```

#### 1136. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16458-L16461` → after: `L16558-L16561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R16558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L16558-L16561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L16558-L16561) · [Before (L16458-L16461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L16458-L16461)

```diff
-   var Kx = Hx(1415),
-     rx = Hx(53700),
-     vx = Hx(53744),
-     Bx = Hx(53657);
+   var Zp = gp(1549),
+     Tp = gp(54871),
+     zp = gp(54914),
+     Op = gp(54825);
```

#### 1137. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16464` → after: `L16564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R16564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L16564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L16564) · [Before (L16464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L16464)

```diff
-       super(`AI key request: ${xx}`), this.problem = xx, this.retryAfterMs = Ex, this.status = Hx, this.detail = Kx
+       super(`AI key request: ${pp}`), this.problem = pp, this.retryAfterMs = op, this.status = gp, this.detail = Zp
```

#### 1138. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16469` → after: `L16569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R16569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L16569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L16569) · [Before (L16469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L16469)

```diff
-     return ("" === Ex ? xx : xx.split(Ex).join("\u2026")).replace(/[\w-]{24,}/g, "\u2026")
+     return ("" === op ? pp : pp.split(op).join("\u2026")).replace(/[\w-]{24,}/g, "\u2026")
```

#### 1139. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16473` → after: `L16573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R16573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L16573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L16573) · [Before (L16473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L16473)

```diff
-     const Hx = "custom" === Ex ? "That server" : vx.w[Ex].shortName;
+     const gp = "custom" === op ? "That server" : zp.q[op].shortName;
```

#### 1140. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16476` → after: `L16576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R16576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L16576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L16576) · [Before (L16476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L16476)

```diff
-         return `${Hx} didn't accept your key: it may be wrong or deleted. Check you copied all of it.`;
+         return `${gp} didn't accept your key: it may be wrong or deleted. Check you copied all of it.`;
```

#### 1141. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16480` → after: `L16580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R16580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L16580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L16580) · [Before (L16480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L16480)

```diff
-         return `${Hx} can't find that model. Check its name.`;
+         return `${gp} can't find that model. Check its name.`;
```

#### 1142. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16482` → after: `L16582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R16582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L16582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L16582) · [Before (L16482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L16482)

```diff
-         return "anthropic" === Ex ? "Claude didn't accept your key: check it, or make a new one." : "custom" === Ex ? "Couldn't reach that address. Check it's typed right and the server is running. Your server must allow web pages to use it. In LM Studio turn on CORS; for Ollama  … [truncated]
+         return "anthropic" === op ? "Claude didn't accept your key: check it, or make a new one." : "custom" === op ? "Couldn't reach that address. Check it's typed right and the server is running. Your server must allow web pages to use it. In LM Studio turn on CORS; for Ollama  … [truncated]
```

#### 1143. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16484` → after: `L16584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R16584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L16584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L16584) · [Before (L16484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L16484)

```diff
-         return "custom" === Ex ? "That server stopped your key for now: it has used all it can." : `${Hx} stopped your key for now: it has used all it can. Check it on ${Hx}'s website.`;
+         return "custom" === op ? "That server stopped your key for now: it has used all it can." : `${gp} stopped your key for now: it has used all it can. Check it on ${gp}'s website.`;
```

#### 1144. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16486` → after: `L16586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R16586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L16586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L16586) · [Before (L16486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L16486)

```diff
-         return `${Hx} doesn't work from where you are.`;
+         return `${gp} doesn't work from where you are.`;
```

#### 1145. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16490` → after: `L16590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R16590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L16590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L16590) · [Before (L16490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L16490)

```diff
-         return `${Hx} had a problem with that. Try again in a minute.`
+         return `${gp} had a problem with that. Try again in a minute.`
```

#### 1146. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16498` → after: `L16598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R16598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L16598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L16598) · [Before (L16498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L16498)

```diff
-     return `Your answer was cut short. Continue exactly where you stopped, from the next character: don't repeat anything or start again, and add nothing before it.${xx?` Your ${xx.name} call${xx.path?` for ${xx.path}`:""} was cut off part way and didn't come through: make that c … [truncated]
+     return `Your answer was cut short. Continue exactly where you stopped, from the next character: don't repeat anything or start again, and add nothing before it.${pp?` Your ${pp.name} call${pp.path?` for ${pp.path}`:""} was cut off part way and didn't come through: make that c … [truncated]
```

#### 1147. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16501-L16504` → after: `L16601-L16604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R16601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L16601-L16604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L16601-L16604) · [Before (L16501-L16504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L16501-L16504)

```diff
-   function Zx(xx) {
-     var Ex;
-     const Hx = xx.at(-1);
-     if (!Hx || null !== (0, Bx.h)(Hx.name, Hx.args) || function(xx) {
+   function qp(pp) {
+     var op;
+     const gp = pp.at(-1);
+     if (!gp || null !== (0, Op.f)(gp.name, gp.args) || function(pp) {
```

#### 1148. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16506` → after: `L16606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R16606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L16606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L16606) · [Before (L16506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L16506)

```diff
-           return JSON.parse(xx), !0
+           return JSON.parse(pp), !0
```

#### 1149. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16510-L16511` → after: `L16610-L16611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R16610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L16610-L16611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L16610-L16611) · [Before (L16510-L16511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L16510-L16511)

```diff
-       }(Hx.args)) return;
-     const Kx = null === (Ex = /"path"\s*:\s*"((?:[^"\\]|\\.)*)"/.exec(Hx.args)) || void 0 === Ex ? void 0 : Ex[1];
+       }(gp.args)) return;
+     const Zp = null === (op = /"path"\s*:\s*"((?:[^"\\]|\\.)*)"/.exec(gp.args)) || void 0 === op ? void 0 : op[1];
```

#### 1150. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16513-L16514` → after: `L16613-L16614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R16613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L16613-L16614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L16613-L16614) · [Before (L16513-L16514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L16513-L16514)

```diff
-       name: Hx.name || "write_file",
-       path: Kx
+       name: gp.name || "write_file",
+       path: Zp
```

#### 1151. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16517-L16523` → after: `L16617-L16623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R16617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L16617-L16623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L16617-L16623) · [Before (L16517-L16523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L16517-L16523)

```diff
-   const jx = 1e4,
-     Yx = 3e5,
-     Sx = 16e3;
-   async function dx(xx, Ex, Hx, Kx) {
-     if ("custom" !== xx && !(0, vx.l)(Ex)) throw new Error(`AI key request to an unknown host for ${xx}`);
-     const rx = await fetch(Ex, {
-       ...Hx,
+   const Cp = 1e4,
+     ip = 3e5,
+     Up = 16e3;
+   async function rp(pp, op, gp, Zp) {
+     if ("custom" !== pp && !(0, zp.i)(op)) throw new Error(`AI key request to an unknown host for ${pp}`);
+     const Tp = await fetch(op, {
+       ...gp,
```

#### 1152. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16526` → after: `L16626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R16626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L16626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L16626) · [Before (L16526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L16526)

```diff
-       signal: Kx
+       signal: Zp
```

#### 1153. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16528-L16539` → after: `L16628-L16639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R16628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L16628-L16639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L16628-L16639) · [Before (L16528-L16539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L16528-L16539)

```diff
-     if (!rx.ok) {
-       const Ex = await rx.text().catch((() => ""));
-       throw console.warn(`AI key request: ${xx} answered ${rx.status}`), new ox(function(xx, Ex, Hx) {
-         const Kx = !("gemini" === xx && 429 === Ex) && /credit|quota|billing|balance|payment|spend|budget|limit[ _]exceeded|key limit/i.test(Hx);
-         return 401 === Ex ? "badKey" : 404 !== Ex && 400 !== Ex || !/model_not_found|not_found_error[^\n]{0,80}model:|models?\b[^\n]{0,80}?(does not exist|not found)|no such model|unknown model|(invalid|not a valid) model/i.test(Hx) ? 402 === Ex || (400 === Ex || 403 === Ex || 42 … [truncated]
-       }(xx, rx.status, Ex), function(xx) {
-         const Ex = xx.headers.get("retry-after");
-         if (!Ex) return;
-         const Hx = Number(Ex);
-         return Number.isFinite(Hx) ? 1e3 * Hx : Math.max(0, Date.parse(Ex) - Date.now()) || void 0
-       }(rx), rx.status, function(xx, Ex) {
-         let Hx = xx;
+     if (!Tp.ok) {
+       const op = await Tp.text().catch((() => ""));
+       throw console.warn(`AI key request: ${pp} answered ${Tp.status}`), new Dp(function(pp, op, gp) {
+         const Zp = !("gemini" === pp && 429 === op) && /credit|quota|billing|balance|payment|spend|budget|limit[ _]exceeded|key limit/i.test(gp);
+         return 401 === op ? "badKey" : 404 !== op && 400 !== op || !/model_not_found|not_found_error[^\n]{0,80}model:|models?\b[^\n]{0,80}?(does not exist|not found)|no such model|unknown model|(invalid|not a valid) model/i.test(gp) ? 402 === op || (400 === op || 403 === op || 42 … [truncated]
+       }(pp, Tp.status, op), function(pp) {
+         const op = pp.headers.get("retry-after");
+         if (!op) return;
+         const gp = Number(op);
+         return Number.isFinite(gp) ? 1e3 * gp : Math.max(0, Date.parse(op) - Date.now()) || void 0
+       }(Tp), Tp.status, function(pp, op) {
+         let gp = pp;
```

#### 1154. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16541-L16544` → after: `L16641-L16644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R16641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L16641-L16644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L16641-L16644) · [Before (L16541-L16544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L16541-L16544)

```diff
-           const Ex = JSON.parse(xx),
-             Kx = Ex.error && "object" === typeof Ex.error ? Ex.error.message : void 0,
-             rx = [Ex.error, Kx, Ex.message].find((xx => "string" === typeof xx));
-           Hx = "string" === typeof rx ? rx : xx
+           const op = JSON.parse(pp),
+             Zp = op.error && "object" === typeof op.error ? op.error.message : void 0,
+             Tp = [op.error, Zp, op.message].find((pp => "string" === typeof pp));
+           gp = "string" === typeof Tp ? Tp : pp
```

#### 1155. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16546-L16558` → after: `L16646-L16658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R16646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L16646-L16658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L16646-L16658) · [Before (L16546-L16558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L16546-L16558)

```diff
-         const Kx = Ex.reduce(((xx, Ex) => fx(xx, Ex)), Hx.replace(/\s+/g, " ").trim()).slice(0, 200);
-         return "" === Kx ? void 0 : Kx
-       }(Ex, function(xx) {
-         const Ex = [];
-         return new Headers(xx.headers).forEach(((xx, Hx) => {
-           /authorization|key/i.test(Hx) && Ex.push(xx, xx.replace(/^Bearer\s+/i, ""))
-         })), Ex.filter((xx => xx.length >= 6))
-       }(Hx)))
-     }
-     return rx
-   }
-   async function Gx(xx, Ex, Hx) {
-     const rx = (0, Kx.l)(xx, Ex);
+         const Zp = op.reduce(((pp, op) => ap(pp, op)), gp.replace(/\s+/g, " ").trim()).slice(0, 200);
+         return "" === Zp ? void 0 : Zp
+       }(op, function(pp) {
+         const op = [];
+         return new Headers(pp.headers).forEach(((pp, gp) => {
+           /authorization|key/i.test(gp) && op.push(pp, pp.replace(/^Bearer\s+/i, ""))
+         })), op.filter((pp => pp.length >= 6))
+       }(gp)))
+     }
+     return Tp
+   }
+   async function dp(pp, op, gp) {
+     const Tp = (0, Zp.g)(pp, op);
```

#### 1156. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16560-L16563` → after: `L16660-L16663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R16660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L16660-L16663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L16660-L16663) · [Before (L16560-L16563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L16560-L16563)

```diff
-       return await Hx(rx.signal)
-     } catch (vx) {
-       if (vx instanceof ox || null !== Ex && void 0 !== Ex && Ex.aborted) throw vx;
-       throw rx.signal.aborted || console.warn("AI key request couldn't be read", vx), new ox(rx.signal.aborted ? "timeout" : "unreachable")
+       return await gp(Tp.signal)
+     } catch (zp) {
+       if (zp instanceof Dp || null !== op && void 0 !== op && op.aborted) throw zp;
+       throw Tp.signal.aborted || console.warn("AI key request couldn't be read", zp), new Dp(Tp.signal.aborted ? "timeout" : "unreachable")
```

#### 1157. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16565` → after: `L16665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R16665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L16665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L16665) · [Before (L16565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L16565)

```diff
-       rx.clear()
+       Tp.clear()
```

#### 1158. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16569-L16571` → after: `L16669-L16671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R16669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L16669-L16671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L16669-L16671) · [Before (L16569-L16571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L16569-L16571)

```diff
-   function ux(xx) {
-     let Ex = xx.length;
-     const Hx = xx.lastIndexOf("<tool_call"); - 1 === Hx || xx.includes("</tool_call>", Hx) || (Ex = Hx);
+   function Vp(pp) {
+     let op = pp.length;
+     const gp = pp.lastIndexOf("<tool_call"); - 1 === gp || pp.includes("</tool_call>", gp) || (op = gp);
```

#### 1159. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16593` → after: `L16693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R16693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L16693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L16693) · [Before (L16593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L16593)

```diff
-       cHx: fx,
+       Ogp: ap,
```

#### 1160. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16601-L16602` → after: `L16701-L16702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R16701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L16701-L16702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L16701-L16702) · [Before (L16601-L16602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L16601-L16602)

```diff
-       const Bx = null !== (Hx = null === (Kx = xx.match(/```/g)) || void 0 === Kx ? void 0 : Kx.length) && void 0 !== Hx ? Hx : 0,
-         ox = ux(xx) !== xx.trim() || Bx % 2 === 1 ? px : Tx;
+       const Op = null !== (gp = null === (Zp = pp.match(/```/g)) || void 0 === Zp ? void 0 : Zp.length) && void 0 !== gp ? gp : 0,
+         Dp = Vp(pp) !== pp.trim() || Op % 2 === 1 ? lp : Ip;
```

#### 1161. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16606` → after: `L16706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R16706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L16706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L16706) · [Before (L16606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L16606)

```diff
-     }(Kx, jx).trim(), Sx = (0, rx.p)(Yx, "", Px, Hx), dx = (0, rx.p)(cx ? ux(Yx) : Yx, Bx, Px, Hx, cx), Gx = cx ? Zx(Px) : void 0;
+     }(Zp, Cp).trim(), Up = (0, Tp.r)(ip, "", jp, gp), rp = (0, Tp.r)(Bp ? Vp(ip) : ip, Op, jp, gp, Bp), dp = Bp ? qp(jp) : void 0;
```

#### 1162. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16614` → after: `L16714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R16714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L16714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L16714) · [Before (L16614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L16614)

```diff
-       written: cx ? Sx : void 0,
+       written: Bp ? Up : void 0,
```

#### 1163. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16623` → after: `L16723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R16723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L16723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L16723) · [Before (L16623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L16623)

```diff
- }, 53751: (xx, Ex, Hx) => {
+ }, 54923: (pp, op, gp) => {
```

#### 1164. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16625-L16628` → after: `L16725-L16728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R16725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L16725-L16728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L16725-L16728) · [Before (L16625-L16628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L16625-L16628)

```diff
-     b: () => Tx,
-     c: () => fx,
-     d: () => cx,
-     f: () => Kx
+     e: () => Ip,
+     f: () => ap,
+     h: () => Bp,
+     i: () => Zp
```

#### 1165. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16756` → after: `L16856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R16856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L16856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L16856) · [Before (L16756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L16756)

```diff
-       name: null !== (Kx = null === rx || void 0 === rx ? void 0 : rx.name) && void 0 !== Kx ? Kx : Ex,
+       name: null !== (Zp = null === Tp || void 0 === Tp ? void 0 : Tp.name) && void 0 !== Zp ? Zp : op,
```

#### 1166. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16780` → after: `L16880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R16880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L16880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L16880) · [Before (L16780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L16780)

```diff
-     return null !== (Ex = xx.find((xx => "smart" === xx.tier))) && void 0 !== Ex ? Ex : xx[0]
+     return null !== (op = pp.find((pp => "smart" === pp.tier))) && void 0 !== op ? op : pp[0]
```

#### 1167. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16782` → after: `L16882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R16882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L16882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L16882) · [Before (L16782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L16782)

```diff
- }, 53744: (xx, Ex, Hx) => {
+ }, 54914: (pp, op, gp) => {
```

#### 1168. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16784` → after: `L16884-L16885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R16884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L16884-L16885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L16884-L16885) · [Before (L16784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L16784)

```diff
-     e: () => ox,
+     d: () => Dp,
+     f: () => ap,
```

#### 1169. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16787-L16791` → after: `L16890-L16891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R16890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L16890-L16891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L16890-L16891) · [Before (L16787-L16791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L16787-L16791)

```diff
-     m: () => px,
-     p: () => cx,
-     r: () => Tx,
-     v: () => rx,
-     w: () => Kx
+     n: () => Tp,
+     q: () => Zp
```

#### 1170. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16849-L16850` → after: `L16949-L16950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R16949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L16949-L16950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L16949-L16950) · [Before (L16849-L16850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L16849-L16850)

```diff
-     if ("custom" === Ex) return `key \u2026${xx.slice(-4)}`;
-     return `${(null!==(Hx=null===(Kx=/^[a-zA-Z]+-/.exec(xx))||void 0===Kx?void 0:Kx[0])&&void 0!==Hx?Hx:xx.slice(0,4)).slice(0,6)}\u2026${xx.slice(-4)}`
+     if ("custom" === op) return `key \u2026${pp.slice(-4)}`;
+     return `${(null!==(gp=null===(Zp=/^[a-zA-Z]+-/.exec(pp))||void 0===Zp?void 0:Zp[0])&&void 0!==gp?gp:pp.slice(0,4)).slice(0,6)}\u2026${pp.slice(-4)}`
```

#### 1171. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16861` → after: `L16961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R16961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L16961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L16961) · [Before (L16861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L16861)

```diff
-     return "https:" !== Ex.protocol && ("http:" !== Ex.protocol || !Hx) || Ex.username || Ex.password || Ex.search ? null : `${Ex.origin}${Ex.pathname}`.replace(/\/chat\/completions\/?$/, "").replace(/\/+$/, "")
+     return "https:" !== op.protocol && ("http:" !== op.protocol || !gp) || op.username || op.password || op.search ? null : `${op.origin}${op.pathname}`.replace(/\/chat\/completions\/?$/, "").replace(/\/+$/, "")
```

#### 1172. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16868` → after: `L16968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R16968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L16968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L16968) · [Before (L16868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L16868)

```diff
- }, 53731: (xx, Ex, Hx) => {
+ }, 54898: (pp, op, gp) => {
```

#### 1173. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16870-L16875` → after: `L16970-L16975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R16970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L16970-L16975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L16970-L16975) · [Before (L16870-L16875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L16870-L16875)

```diff
-     b: () => bx,
-     f: () => Zx,
-     j: () => jx,
-     n: () => tx,
-     q: () => Rx,
-     s: () => ax
+     e: () => Ap,
+     g: () => qp,
+     h: () => Cp,
+     k: () => Rp,
+     m: () => Sp,
+     o: () => vp
```

#### 1174. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16877-L16880` → after: `L16977-L16980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R16977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L16977-L16980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L16977-L16980) · [Before (L16877-L16880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L16877-L16880)

```diff
-   var Kx = Hx(76),
-     rx = Hx(53700),
-     vx = Hx(53739),
-     Bx = Hx(53744);
+   var Zp = gp(64),
+     Tp = gp(54871),
+     zp = gp(54905),
+     Op = gp(54914);
```

#### 1175. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16884` → after: `L16984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R16984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L16984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L16984) · [Before (L16884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L16884)

```diff
-     const Kx = null !== (Hx = Ex.tools) && void 0 !== Hx ? Hx : [];
+     const Zp = null !== (gp = op.tools) && void 0 !== gp ? gp : [];
```

#### 1176. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16929` → after: `L17029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R17029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L17029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L17029) · [Before (L16929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L16929)

```diff
-       return (0, vx.I)(vx.v, xx, (async xx => {
+       return (0, zp.B)(zp.n, pp, (async pp => {
```

#### 1177. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16931` → after: `L17031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R17031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L17031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L17031) · [Before (L16931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L16931)

```diff
-         const Hx = await (0, vx.z)(this.provider, `${this.baseUrl}/models`, {
+         const gp = await (0, zp.r)(this.provider, `${this.baseUrl}/models`, {
```

#### 1178. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16935` → after: `L17035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R17035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L17035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L17035) · [Before (L16935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L16935)

```diff
-           models: (null !== (Ex = (await Hx.json()).data) && void 0 !== Ex ? Ex : []).map((xx => ({
+           models: (null !== (op = (await gp.json()).data) && void 0 !== op ? op : []).map((pp => ({
```

#### 1179. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16944` → after: `L17044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R17044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L17044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L17044) · [Before (L16944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L16944)

```diff
-       return (0, vx.I)(vx.r, Hx.signal, (async Kx => {
+       return (0, zp.B)(zp.l, gp.signal, (async Zp => {
```

#### 1180. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16946` → after: `L17046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R17046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L17046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L17046) · [Before (L16946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L16946)

```diff
-         const fx = await (0, vx.z)(this.provider, `${this.baseUrl}/chat/completions`, {
+         const ap = await (0, zp.r)(this.provider, `${this.baseUrl}/chat/completions`, {
```

#### 1181. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16952` → after: `L17052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R17052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L17052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L17052) · [Before (L16952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L16952)

```diff
-             ["openai" === this.provider ? "max_completion_tokens" : "max_tokens"]: vx.D,
+             ["openai" === this.provider ? "max_completion_tokens" : "max_tokens"]: zp.v,
```

#### 1182. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16962` → after: `L17062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R17062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L17062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L17062) · [Before (L16962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L16962)

```diff
-         return await (0, rx.k)(null !== (Bx = fx.body) && void 0 !== Bx ? Bx : new ReadableStream, (Ex => {
+         return await (0, Tp.n)(null !== (Op = ap.body) && void 0 !== Op ? Op : new ReadableStream, (op => {
```

#### 1183. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16967-L16968` → after: `L17067-L17068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R17067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L17067-L17068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L17067-L17068) · [Before (L16967-L16968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L16967-L16968)

```diff
-           Tx += null !== (Bx = null !== (ox = null === Gx || void 0 === Gx || null === (fx = Gx.delta) || void 0 === fx ? void 0 : fx.reasoning) && void 0 !== ox ? ox : null === Gx || void 0 === Gx || null === (Zx = Gx.delta) || void 0 === Zx ? void 0 : Zx.reasoning_content) && v … [truncated]
-           for (const xx of null !== (ux = null === Gx || void 0 === Gx || null === (ax = Gx.delta) || void 0 === ax ? void 0 : ax.tool_calls) && void 0 !== ux ? ux : []) {
+           Ip += null !== (Op = null !== (Dp = null === dp || void 0 === dp || null === (ap = dp.delta) || void 0 === ap ? void 0 : ap.reasoning) && void 0 !== Dp ? Dp : null === dp || void 0 === dp || null === (qp = dp.delta) || void 0 === qp ? void 0 : qp.reasoning_content) && v … [truncated]
+           for (const pp of null !== (Vp = null === dp || void 0 === dp || null === (vp = dp.delta) || void 0 === vp ? void 0 : vp.tool_calls) && void 0 !== Vp ? Vp : []) {
```

#### 1184. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16970` → after: `L17070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R17070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L17070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L17070) · [Before (L16970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L16970)

```diff
-             (0, rx.e)(Px, xx)
+             (0, Tp.h)(jp, pp)
```

#### 1185. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16977` → after: `L17077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R17077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L17077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L17077) · [Before (L16977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L16977)

```diff
-         })), (0, vx.l)(xx, {
+         })), (0, zp.i)(pp, {
```

#### 1186. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16980` → after: `L17080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R17080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L17080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L17080) · [Before (L16980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L16980)

```diff
-           cHx: px,
+           Ogp: lp,
```

#### 1187. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16997` → after: `L17097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R17097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L17097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L17097) · [Before (L16997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L16997)

```diff
-       this.key = xx, this.chat = void 0, this.chat = new fx("openrouter", Bx.w.openrouter.baseUrl, xx)
+       this.key = pp, this.chat = void 0, this.chat = new ap("openrouter", Op.q.openrouter.baseUrl, pp)
```

#### 1188. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L17000` → after: `L17100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R17100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L17100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L17100) · [Before (L17000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L17000)

```diff
-       return await (0, vx.I)(vx.v, xx, (async xx => (0, vx.z)("openrouter", `${Bx.w.openrouter.baseUrl}/key`, {
+       return await (0, zp.B)(zp.n, pp, (async pp => (0, zp.r)("openrouter", `${Op.q.openrouter.baseUrl}/key`, {
```

#### 1189. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L17012` → after: `L17112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R17112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L17112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L17112) · [Before (L17012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L17012)

```diff
-       this.key = xx, this.baseUrl = Bx.w.anthropic.baseUrl
+       this.key = pp, this.baseUrl = Op.q.anthropic.baseUrl
```

#### 1190. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L17015` → after: `L17115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R17115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L17115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L17115) · [Before (L17015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L17015)

```diff
-       return (0, vx.I)(vx.v, xx, (async xx => {
+       return (0, zp.B)(zp.n, pp, (async pp => {
```

#### 1191. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L17017` → after: `L17117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R17117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L17117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L17117) · [Before (L17017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L17017)

```diff
-         const Hx = await (0, vx.z)("anthropic", `${this.baseUrl}/models?limit=1000`, {
+         const gp = await (0, zp.r)("anthropic", `${this.baseUrl}/models?limit=1000`, {
```

#### 1192. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L17021` → after: `L17121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R17121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L17121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L17121) · [Before (L17021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L17021)

```diff
-           models: (null !== (Ex = (await Hx.json()).data) && void 0 !== Ex ? Ex : []).map((xx => ({
+           models: (null !== (op = (await gp.json()).data) && void 0 !== op ? op : []).map((pp => ({
```

#### 1193. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L17031` → after: `L17131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R17131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L17131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L17131) · [Before (L17031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L17031)

```diff
-         Bx = (0, vx.o)(Ex).map((xx => ({
+         Op = (0, zp.j)(op).map((pp => ({
```

#### 1194. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L17035` → after: `L17135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R17135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L17135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L17135) · [Before (L17035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L17035)

```diff
-       return (0, vx.I)(vx.r, Hx.signal, (async Ex => {
+       return (0, zp.B)(zp.l, gp.signal, (async op => {
```

#### 1195. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L17037` → after: `L17137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R17137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L17137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L17137) · [Before (L17037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L17037)

```diff
-         const cx = await (0, vx.z)("anthropic", `${this.baseUrl}/messages`, {
+         const Bp = await (0, zp.r)("anthropic", `${this.baseUrl}/messages`, {
```

#### 1196. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L17042` → after: `L17142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R17142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L17142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L17142) · [Before (L17042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L17042)

```diff
-             max_tokens: vx.D,
+             max_tokens: zp.v,
```

#### 1197. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L17054` → after: `L17154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R17154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L17154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L17154) · [Before (L17054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L17054)

```diff
-         await (0, rx.k)(null !== (fx = cx.body) && void 0 !== fx ? fx : new ReadableStream, (Ex => {
+         await (0, Tp.n)(null !== (ap = Bp.body) && void 0 !== ap ? ap : new ReadableStream, (op => {
```

#### 1198. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L17059-L17060` → after: `L17159-L17160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R17159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L17159-L17160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L17159-L17160) · [Before (L17059-L17060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L17059-L17060)

```diff
-           if ("content_block_start" === Bx.type && "tool_use" === (null === (Kx = Bx.content_block) || void 0 === Kx ? void 0 : Kx.type)) Zx.set(null !== (cx = Bx.index) && void 0 !== cx ? cx : Zx.size, {
-             name: null !== (jx = Bx.content_block.name) && void 0 !== jx ? jx : "",
+           if ("content_block_start" === Op.type && "tool_use" === (null === (Zp = Op.content_block) || void 0 === Zp ? void 0 : Zp.type)) qp.set(null !== (Bp = Op.index) && void 0 !== Bp ? Bp : qp.size, {
+             name: null !== (Cp = Op.content_block.name) && void 0 !== Cp ? Cp : "",
```

#### 1199. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L17065-L17066` → after: `L17165-L17166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R17165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L17165-L17166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L17165-L17166) · [Before (L17065-L17066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L17065-L17066)

```diff
-             Tx += null !== (Yx = null === (Sx = Bx.delta) || void 0 === Sx ? void 0 : Sx.text) && void 0 !== Yx ? Yx : "", px += null !== (dx = null === (Gx = Bx.delta) || void 0 === Gx ? void 0 : Gx.thinking) && void 0 !== dx ? dx : "";
-             const xx = Zx.get(null !== (ux = Bx.index) && void 0 !== ux ? ux : -1);
+             Ip += null !== (ip = null === (Up = Op.delta) || void 0 === Up ? void 0 : Up.text) && void 0 !== ip ? ip : "", lp += null !== (rp = null === (dp = Op.delta) || void 0 === dp ? void 0 : dp.thinking) && void 0 !== rp ? rp : "";
+             const pp = qp.get(null !== (Vp = Op.index) && void 0 !== Vp ? Vp : -1);
```

#### 1200. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L17068` → after: `L17168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R17168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L17168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L17168) · [Before (L17068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L17068)

```diff
-             if (xx && "input_json_delta" === (null === (ax = Bx.delta) || void 0 === ax ? void 0 : ax.type)) xx.args += null !== (Rx = Bx.delta.partial_json) && void 0 !== Rx ? Rx : ""
+             if (pp && "input_json_delta" === (null === (vp = Op.delta) || void 0 === vp ? void 0 : vp.type)) pp.args += null !== (Sp = Op.delta.partial_json) && void 0 !== Sp ? Sp : ""
```

#### 1201. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L17080` → after: `L17180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R17180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L17180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L17180) · [Before (L17080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L17080)

```diff
-         return (0, vx.l)(xx, {
+         return (0, zp.i)(pp, {
```

#### 1202. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L17083` → after: `L17183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R17183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L17183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L17183) · [Before (L17083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L17083)

```diff
-           cHx: hx,
+           Ogp: bp,
```

#### 1203. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L17100` → after: `L17200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R17200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L17200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L17200) · [Before (L17100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L17100)

```diff
-       this.key = xx, this.baseUrl = Bx.w.gemini.baseUrl
+       this.key = pp, this.baseUrl = Op.q.gemini.baseUrl
```

#### 1204. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L17103` → after: `L17203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R17203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L17203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L17203) · [Before (L17103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L17103)

```diff
-       return (0, vx.I)(vx.v, xx, (async xx => {
+       return (0, zp.B)(zp.n, pp, (async pp => {
```

#### 1205. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L17105` → after: `L17205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R17205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L17205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L17205) · [Before (L17105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L17105)

```diff
-         const Hx = await (0, vx.z)("gemini", `${this.baseUrl}/models?pageSize=1000`, {
+         const gp = await (0, zp.r)("gemini", `${this.baseUrl}/models?pageSize=1000`, {
```

#### 1206. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L17109` → after: `L17209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R17209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L17209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L17209) · [Before (L17109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L17109)

```diff
-           models: (null !== (Ex = (await Hx.json()).models) && void 0 !== Ex ? Ex : []).filter((xx => {
+           models: (null !== (op = (await gp.json()).models) && void 0 !== op ? op : []).filter((pp => {
```

#### 1207. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L17124` → after: `L17224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R17224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L17224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L17224) · [Before (L17124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L17124)

```diff
-         Bx = (0, vx.o)(Ex).map((xx => ({
+         Op = (0, zp.j)(op).map((pp => ({
```

#### 1208. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L17130` → after: `L17230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R17230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L17230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L17230) · [Before (L17130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L17130)

```diff
-       return (0, vx.I)(vx.r, Hx.signal, (async Ex => {
+       return (0, zp.B)(zp.l, gp.signal, (async op => {
```

#### 1209. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L17132` → after: `L17232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R17232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L17232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L17232) · [Before (L17132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L17132)

```diff
-         const cx = await (0, vx.z)("gemini", `${this.baseUrl}/models/${encodeURIComponent(xx)}:streamGenerateContent?alt=sse`, {
+         const Bp = await (0, zp.r)("gemini", `${this.baseUrl}/models/${encodeURIComponent(pp)}:streamGenerateContent?alt=sse`, {
```

#### 1210. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L17141` → after: `L17241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R17241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L17241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L17241) · [Before (L17141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L17141)

```diff
-               maxOutputTokens: vx.D
+               maxOutputTokens: zp.v
```

#### 1211. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L17151` → after: `L17251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R17251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L17251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L17251) · [Before (L17151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L17151)

```diff
-         return await (0, rx.k)(null !== (fx = cx.body) && void 0 !== fx ? fx : new ReadableStream, (Ex => {
+         return await (0, Tp.n)(null !== (ap = Bp.body) && void 0 !== ap ? ap : new ReadableStream, (op => {
```

#### 1212. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L17155` → after: `L17255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R17255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L17255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L17255) · [Before (L17155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L17155)

```diff
-           for (const xx of null !== (fx = null === ox || void 0 === ox || null === (cx = ox.content) || void 0 === cx ? void 0 : cx.parts) && void 0 !== fx ? fx : []) {
+           for (const pp of null !== (ap = null === Dp || void 0 === Dp || null === (Bp = Dp.content) || void 0 === Bp ? void 0 : Bp.parts) && void 0 !== ap ? ap : []) {
```

#### 1213. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L17158-L17159` → after: `L17258-L17259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R17258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L17258-L17259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L17258-L17259) · [Before (L17158-L17159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L17158-L17159)

```diff
-               name: null !== (jx = xx.functionCall.name) && void 0 !== jx ? jx : "",
-               args: JSON.stringify(null !== (Yx = xx.functionCall.args) && void 0 !== Yx ? Yx : {})
+               name: null !== (Cp = pp.functionCall.name) && void 0 !== Cp ? Cp : "",
+               args: JSON.stringify(null !== (ip = pp.functionCall.args) && void 0 !== ip ? ip : {})
```

#### 1214. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L17163` → after: `L17263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R17263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L17263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L17263) · [Before (L17163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L17163)

```diff
-               px += null !== (Sx = xx.text) && void 0 !== Sx ? Sx : ""
+               lp += null !== (Up = pp.text) && void 0 !== Up ? Up : ""
```

#### 1215. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L17166` → after: `L17266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R17266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L17266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L17266) · [Before (L17166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L17166)

```diff
-               Tx += null !== (dx = xx.text) && void 0 !== dx ? dx : ""
+               Ip += null !== (rp = pp.text) && void 0 !== rp ? rp : ""
```

#### 1216. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L17174` → after: `L17274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R17274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L17274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L17274) · [Before (L17174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L17174)

```diff
-         })), (0, vx.l)(xx, {
+         })), (0, zp.i)(pp, {
```

#### 1217. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L17177` → after: `L17277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R17277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L17277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L17277) · [Before (L17177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L17177)

```diff
-           cHx: hx,
+           Ogp: bp,
```

#### 1218. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L17200` → after: `L17300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R17300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L17300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L17300) · [Before (L17200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L17200)

```diff
-         return new fx("openai", Bx.w.openai.baseUrl, Ex);
+         return new ap("openai", Op.q.openai.baseUrl, op);
```

#### 1219. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L17202` → after: `L17302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R17302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L17302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L17302) · [Before (L17202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L17202)

```diff
-         return new fx("custom", null !== Hx && void 0 !== Hx ? Hx : "", Ex)
+         return new ap("custom", null !== gp && void 0 !== gp ? gp : "", op)
```

#### 1220. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L17205` → after: `L17305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R17305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L17305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L17305) · [Before (L17205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L17205)

```diff
-   var Px = Hx(53751);
+   var jp = gp(54923);
```

#### 1221. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L17211` → after: `L17311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R17311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L17311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L17311) · [Before (L17211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L17211)

```diff
-     return null !== (Ex = xx.name) && void 0 !== Ex ? Ex : (0, Bx.m)(xx.provider, xx.baseUrl, Hx)
+     return null !== (op = pp.name) && void 0 !== op ? op : (0, Op.j)(pp.provider, pp.baseUrl, gp)
```

#### 1222. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L17228` → after: `L17328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R17328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L17328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L17328) · [Before (L17228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L17228)

```diff
-       return new URL(null !== (Ex = xx.baseUrl) && void 0 !== Ex ? Ex : "").protocol.startsWith("http")
+       return new URL(null !== (op = pp.baseUrl) && void 0 !== op ? op : "").protocol.startsWith("http")
```

#### 1223. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L17238` → after: `L17338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R17338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L17338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L17338) · [Before (L17238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L17238)

```diff
-       return console.warn(`AI Helper: no ${xx}`, Ex), null
+       return console.warn(`AI Helper: no ${pp}`, op), null
```

#### 1224. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L17250` → after: `L17350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R17350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L17350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L17350) · [Before (L17250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L17250)

```diff
-       this.state = null !== Kx && void 0 !== Kx && Kx.remember ? null !== rx && void 0 !== rx && rx.remember ? rx : {
+       this.state = null !== Zp && void 0 !== Zp && Zp.remember ? null !== Tp && void 0 !== Tp && Tp.remember ? Tp : {
```

#### 1225. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L17253` → after: `L17353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R17353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L17353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L17353) · [Before (L17253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L17253)

```diff
-       } : null !== (Hx = null !== Kx && void 0 !== Kx ? Kx : rx) && void 0 !== Hx ? Hx : Sx, this.ownsRemembered = this.state.remember && null !== rx
+       } : null !== (gp = null !== Zp && void 0 !== Zp ? Zp : Tp) && void 0 !== gp ? gp : Up, this.ownsRemembered = this.state.remember && null !== Tp
```

#### 1226. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L17270-L17271` → after: `L17370-L17371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R17370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L17370-L17371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L17370-L17371) · [Before (L17270-L17271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L17270-L17271)

```diff
-         ox = "custom" !== xx.provider ? xx.provider : null !== (Kx = null === Bx || void 0 === Bx ? void 0 : Bx.id) && void 0 !== Kx ? Kx : `custom-${Date.now().toString(36)}${Math.random().toString(36).slice(2,6)}`,
-         fx = void 0 === Ex ? (0, Px.b)(xx.models) : null !== (rx = xx.models.find((xx => xx.id === Ex))) && void 0 !== rx ? rx : xx.models[0],
+         Dp = "custom" !== pp.provider ? pp.provider : null !== (Zp = null === Op || void 0 === Op ? void 0 : Op.id) && void 0 !== Zp ? Zp : `custom-${Date.now().toString(36)}${Math.random().toString(36).slice(2,6)}`,
+         ap = void 0 === op ? (0, jp.e)(pp.models) : null !== (Tp = pp.models.find((pp => pp.id === op))) && void 0 !== Tp ? Tp : pp.models[0],
```

#### 1227. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L17286` → after: `L17386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R17386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L17386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L17386) · [Before (L17286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L17286)

```diff
-         Zx = hx ? this.state.keys.filter((xx => xx.id !== ox)).map((xx => xx.id === Hx ? Tx : xx)) : px ? [...this.state.keys, Tx] : this.state.keys.map((xx => xx.id === ox ? Tx : xx)),
+         qp = bp ? this.state.keys.filter((pp => pp.id !== Dp)).map((pp => pp.id === gp ? Ip : pp)) : lp ? [...this.state.keys, Ip] : this.state.keys.map((pp => pp.id === Dp ? Ip : pp)),
```

#### 1228. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L17305` → after: `L17405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R17405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L17405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L17405) · [Before (L17305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L17305)

```diff
-           return "" === Hx ? rx : {
+           return "" === gp ? Tp : {
```

#### 1229. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L17341` → after: `L17441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R17441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L17441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L17441) · [Before (L17341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L17341)

```diff
-         ox = (0, Px.b)(rx);
+         Dp = (0, jp.e)(Tp);
```

#### 1230. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L17399` → after: `L17499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R17499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L17499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L17499) · [Before (L17399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L17399)

```diff
-         Kx = (null !== (Ex = null === Hx || void 0 === Hx ? void 0 : Hx.keys) && void 0 !== Ex ? Ex : []).filter((xx => this.state.keys.every((Ex => !dx(Ex, xx)))));
+         Zp = (null !== (op = null === gp || void 0 === gp ? void 0 : gp.keys) && void 0 !== op ? op : []).filter((pp => this.state.keys.every((op => !rp(op, pp)))));
```

#### 1231. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L17443` → after: `L17543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R17543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L17543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L17543) · [Before (L17443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L17443)

```diff
-         return Array.isArray(Ex.keys) && Ex.keys.every(Gx) ? Ex : (console.warn("AI Helper: saved keys are in a form this version doesn't read"), null)
+         return Array.isArray(op.keys) && op.keys.every(dp) ? op : (console.warn("AI Helper: saved keys are in a form this version doesn't read"), null)
```

#### 1232. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L17485` → after: `L17585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R17585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L17585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L17585) · [Before (L17485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L17485)

```diff
-     const fx = null !== (Hx = null === ox || void 0 === ox ? void 0 : ox.trim()) && void 0 !== Hx ? Hx : "";
+     const ap = null !== (gp = null === Dp || void 0 === Dp ? void 0 : Dp.trim()) && void 0 !== gp ? gp : "";
```

#### 1233. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L17494` → after: `L17594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R17594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L17594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L17594) · [Before (L17494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L17494)

```diff
-       ...(0, Px.c)(Kx, fx, cx),
+       ...(0, jp.f)(Zp, ap, Bp),
```

#### 1234. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L17496` → after: `L17596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R17596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L17596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L17596) · [Before (L17496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L17496)

```diff
-     }] : (0, Px.d)(Kx, cx)
+     }] : (0, jp.h)(Zp, Bp)
```

#### 1235. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L17516` → after: `L17616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R17616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L17616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L17616) · [Before (L17516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L17516)

```diff
-             return 0 !== (null !== (Hx = null === (Kx = Ex.tools) || void 0 === Kx ? void 0 : Kx.length) && void 0 !== Hx ? Hx : 0) && xx instanceof vx.e && "failed" === xx.problem && (400 === xx.status || 404 === xx.status && /\btool/i.test(null !== (rx = xx.detail) && void 0 != … [truncated]
+             return 0 !== (null !== (gp = null === (Zp = op.tools) || void 0 === Zp ? void 0 : Zp.length) && void 0 !== gp ? gp : 0) && pp instanceof zp.e && "failed" === pp.problem && (400 === pp.status || 404 === pp.status && /\btool/i.test(null !== (Tp = pp.detail) && void 0 != … [truncated]
```

#### 1236. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L17531` → after: `L17631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R17631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L17631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L17631) · [Before (L17531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L17531)

```diff
-       return await (cx = Math.min(null !== (ox = null !== (fx = Px.retryAfterMs) && void 0 !== fx ? fx : Hx.retryWaitMs) && void 0 !== ox ? ox : 3e3, Ax), Tx = Hx.signal, new Promise(((xx, Ex) => {
+       return await (Bp = Math.min(null !== (Dp = null !== (ap = jp.retryAfterMs) && void 0 !== ap ? ap : gp.retryWaitMs) && void 0 !== Dp ? Dp : 3e3, Fp), Ip = gp.signal, new Promise(((pp, op) => {
```

#### 1237. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L17543` → after: `L17643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R17643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L17643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L17643) · [Before (L17543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L17543)

```diff
- }, 8858: (xx, Ex, Hx) => {
+ }, 9083: (pp, op, gp) => {
```

#### 1238. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L17545-L17547` → after: `L17645-L17647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R17645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L17645-L17647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L17645-L17647) · [Before (L17545-L17547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L17545-L17547)

```diff
-     d: () => px,
-     h: () => Bx,
-     k: () => ox
+     b: () => lp,
+     c: () => Op,
+     e: () => Dp
```

#### 1239. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L17549-L17552` → after: `L17649-L17652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R17649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L17649-L17652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L17649-L17652) · [Before (L17549-L17552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L17549-L17552)

```diff
-   Hx(8855);
-   var Kx = Hx(76),
-     rx = Hx(7122),
-     vx = Hx(1482);
+   gp(9080);
+   var Zp = gp(64),
+     Tp = gp(7389),
+     zp = gp(1620);
```

#### 1240. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L17556` → after: `L17656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R17656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L17656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L17656) · [Before (L17556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L17556)

```diff
-     return xx === Ex ? xx : `${xx} (${Ex})`
+     return pp === op ? pp : `${pp} (${op})`
```

#### 1241. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L17566` → after: `L17666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R17666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L17666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L17666) · [Before (L17566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L17566)

```diff
-         children: null !== fx && void 0 !== fx ? fx : cx
+         children: null !== ap && void 0 !== ap ? ap : Bp
```

#### 1242. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L17642` → after: `L17742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R17742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L17742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L17742) · [Before (L17642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L17642)

```diff
-       children: (0, rx.v)(Ex).map(((xx, Ex) => {
+       children: (0, Tp.F)(op).map(((pp, op) => {
```

#### 1243. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L17651` → after: `L17751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R17751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L17751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L17751) · [Before (L17651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L17651)

```diff
- }, 7181: (xx, Ex, Hx) => {
+ }, 7453: (pp, op, gp) => {
```

#### 1244. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L17653-L17657` → after: `L17753-L17757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R17753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L17753-L17757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L17753-L17757) · [Before (L17653-L17657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L17653-L17657)

```diff
-     d: () => ox,
-     h: () => rx,
-     l: () => fx,
-     p: () => Bx,
-     r: () => vx
+     e: () => Dp,
+     i: () => Tp,
+     k: () => ap,
+     m: () => Op,
+     p: () => zp
```

#### 1245. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L17659` → after: `L17759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R17759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L17759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L17759) · [Before (L17659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L17659)

```diff
-   var Kx = Hx(7172);
+   var Zp = gp(7449);
```

#### 1246. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L17668` → after: `L17768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R17768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L17768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L17768) · [Before (L17668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L17668)

```diff
-     Bx = `${Kx.j} lists every page of the Bloxd Code API docs.`;
+     Op = `${Zp.j} lists every page of the Bloxd Code API docs.`;
```

#### 1247. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L17671` → after: `L17771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R17771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L17771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L17771) · [Before (L17671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L17671)

```diff
-     return `${xx.url}${encodeURIComponent(Ex.toWellFormed())}`
+     return `${pp.url}${encodeURIComponent(op.toWellFormed())}`
```

#### 1248. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L17684` → after: `L17784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R17784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L17784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L17784) · [Before (L17684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L17684)

```diff
- }, 7122: (xx, Ex, Hx) => {
+ }, 7389: (pp, op, gp) => {
```

#### 1249. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L17686` → after: `L17786-L17788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R17786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L17786-L17788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L17786-L17788) · [Before (L17686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L17686)

```diff
-     b: () => Kx,
+     A: () => qp,
+     E: () => jp,
+     F: () => bp,
```

#### 1250. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L17690-L17695` → after: `L17791-L17795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R17791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L17791-L17795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L17791-L17795) · [Before (L17690-L17695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L17690-L17695)

```diff
-     i: () => ox,
-     j: () => rx,
-     l: () => vx,
-     o: () => Zx,
-     s: () => Px,
-     v: () => hx
+     k: () => ip,
+     n: () => Cp,
+     r: () => Dp,
+     u: () => Tp,
+     w: () => zp
```

#### 1251. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L17710` → after: `L17810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R17810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L17810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L17810) · [Before (L17710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L17710)

```diff
-   const Bx = new RegExp(`${/(`{1,2})(.+?)\1(?!`)|\*\*(.+?)\*\*|/.source}${Kx.source}`, "g");
+   const Op = new RegExp(`${/(`{1,2})(.+?)\1(?!`)|\*\*(.+?)\*\*|/.source}${Zp.source}`, "g");
```

#### 1252. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L17722` → after: `L17822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R17822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L17822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L17822) · [Before (L17722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L17722)

```diff
-     for (const Hx of xx.trim().replace(/^\|/, "").replace(/\|$/, "").split("|")) Ex.length > 0 && Ex[Ex.length - 1].endsWith("\\") ? Ex[Ex.length - 1] += `|${Hx}` : Ex.push(Hx);
+     for (const gp of pp.trim().replace(/^\|/, "").replace(/\|$/, "").split("|")) op.length > 0 && op[op.length - 1].endsWith("\\") ? op[op.length - 1] += `|${gp}` : op.push(gp);
```

#### 1253. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L17737` → after: `L17837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R17837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L17837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L17837) · [Before (L17737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L17737)

```diff
-         Kx && (Kx.text += ` ${rx.trim()}`);
+         Zp && (Zp.text += ` ${Tp.trim()}`);
```

#### 1254. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L17842-L17843` → after: `L17942-L17943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R17942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L17942-L17943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L17942-L17943) · [Before (L17842-L17843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L17842-L17843)

```diff
-         const xx = (null !== (ox = Bx.get(cx.anchor)) && void 0 !== ox ? ox : 0) + 1;
-         Bx.set(cx.anchor, xx), xx > 1 && (cx.anchor = `${cx.anchor}-${xx}`)
+         const pp = (null !== (Dp = Op.get(Bp.anchor)) && void 0 !== Dp ? Dp : 0) + 1;
+         Op.set(Bp.anchor, pp), pp > 1 && (Bp.anchor = `${Bp.anchor}-${pp}`)
```

#### 1255. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L17899` → after: `L17999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R17999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L17999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L17999) · [Before (L17899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L17899)

```diff
-         const Ex = xx => xx.map((xx => `${xx.text} ${Ex(xx.children)}`)).join(" ");
+         const op = pp => pp.map((pp => `${pp.text} ${op(pp.children)}`)).join(" ");
```

#### 1256. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L17908` → after: `L18008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R18008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L18008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L18008) · [Before (L17908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L17908)

```diff
- }, 7172: (xx, Ex, Hx) => {
+ }, 7449: (pp, op, gp) => {
```

#### 1257. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L17910` → after: `L18010-L18011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R18010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L18010-L18011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L18010-L18011) · [Before (L17910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L17910)

```diff
-     d: () => rx,
+     c: () => Tp,
+     e: () => ap,
```

#### 1258. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L17914` → after: `L18014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R18014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L18014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L18014) · [Before (L17914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L17914)

```diff
-     l: () => ox,
+     k: () => Dp,
```

#### 1259. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L17918-L17919` → after: `L18017-L18019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R18017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L18017-L18019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L18017-L18019) · [Before (L17918-L17919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L17918-L17919)

```diff
-     p: () => jx,
-     t: () => Px
+     s: () => lp,
+     t: () => Cp,
+     w: () => jp
```

#### 1260. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L17921` → after: `L18021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R18021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L18021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L18021) · [Before (L17921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L17921)

```diff
-   var Kx = Hx(764);
+   var Zp = gp(821);
```

#### 1261. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L17924` → after: `L18024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R18024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L18024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L18024) · [Before (L17924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L17924)

```diff
-     Bx = `${Kx.d}${vx}`,
+     Op = `${Zp.b}${zp}`,
```

#### 1262. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L17933` → after: `L18033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R18033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L18033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L18033) · [Before (L17933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L17933)

```diff
-     return `/docs/${cx(xx)}.md`
+     return `/docs/${Bp(pp)}.md`
```

#### 1263. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L17937` → after: `L18037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R18037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L18037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L18037) · [Before (L17937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L17937)

```diff
-     return `/docs/${cx(xx)}/${Ex+1}.md`
+     return `/docs/${Bp(pp)}/${op+1}.md`
```

#### 1264. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L17958` → after: `L18058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R18058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L18058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L18058) · [Before (L17958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L17958)

```diff
-     return `/docsHtml/${cx(xx)}.html`
+     return `/docsHtml/${Bp(pp)}.html`
```

#### 1265. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L17960` → after: `L18060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R18060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L18060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L18060) · [Before (L17960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L17960)

```diff
- }, 7250: (xx, Ex, Hx) => {
+ }, 7513: (pp, op, gp) => {
```

#### 1266. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L17967` → after: `L18067`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R18067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L18067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L18067) · [Before (L17967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L17967)

```diff
-     b: () => fx,
+     d: () => ap,
```

#### 1267. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L17969-L17975` → after: `L18069-L18075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R18069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L18069-L18075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L18069-L18075) · [Before (L17969-L17975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L17969-L17975)

```diff
-     j: () => ox,
-     n: () => Kx,
-     p: () => rx,
-     r: () => vx,
-     u: () => Bx,
-     v: () => Tx,
-     w: () => px
+     g: () => Dp,
+     h: () => Zp,
+     l: () => Tp,
+     o: () => zp,
+     q: () => Op,
+     t: () => Ip,
+     v: () => lp
```

#### 1268. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L17989` → after: `L18089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R18089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L18089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L18089) · [Before (L17989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L17989)

```diff
-     return xx.index > 0 && new RegExp(`[${Ex}]`).test(xx.input[xx.index - 1])
+     return pp.index > 0 && new RegExp(`[${op}]`).test(pp.input[pp.index - 1])
```

#### 1269. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L17997` → after: `L18097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R18097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L18097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L18097) · [Before (L17997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L17997)

```diff
-         rx = new RegExp(`[^${Hx}](?:${Ex.source})`, `${Kx}g`),
+         Tp = new RegExp(`[^${gp}](?:${op.source})`, `${Zp}g`),
```

#### 1270. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L18003` → after: `L18103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R18103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L18103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L18103) · [Before (L18003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L18003)

```diff
-         ox = new RegExp(`(?:${Ex.source})`, `${Kx}y`).exec(xx);
+         Dp = new RegExp(`(?:${op.source})`, `${Zp}y`).exec(pp);
```

#### 1271. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L18015` → after: `L18115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R18115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L18115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L18115) · [Before (L18015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L18015)

```diff
-       const Kx = new RegExp(Ex.source, `${Ex.flags.replace(/[gy]/g,"")}g`),
+       const Zp = new RegExp(op.source, `${op.flags.replace(/[gy]/g,"")}g`),
```

#### 1272. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L18042` → after: `L18142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R18142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L18142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L18142) · [Before (L18042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L18042)

```diff
-     return Hx + (Ex.unicode && (null !== (Kx = xx.codePointAt(Hx)) && void 0 !== Kx ? Kx : 0) > 65535 ? 2 : 1)
+     return gp + (op.unicode && (null !== (Zp = pp.codePointAt(gp)) && void 0 !== Zp ? Zp : 0) > 65535 ? 2 : 1)
```

#### 1273. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L18044` → after: `L18144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R18144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L18144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L18144) · [Before (L18044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L18044)

```diff
- }, 53716: (xx, Ex, Hx) => {
+ }, 54884: (pp, op, gp) => {
```

#### 1274. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L18048` → after: `L18147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R18147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L18147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L18147) · [Before (L18048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L18048)

```diff
-     f: () => rx,
+     g: () => Dp,
```

#### 1275. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L18050` → after: `L18149-L18150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R18149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L18149-L18150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L18149-L18150) · [Before (L18050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L18050)

```diff
-     m: () => cx
+     k: () => Zp,
+     l: () => Bp
```

#### 1276. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L18061` → after: `L18161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R18161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L18161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L18161) · [Before (L18061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L18061)

```diff
-     return xx.messages.length > Bx || xx.messages.some((xx => xx.content.length > ox)) || (null !== (Ex = null === (Hx = xx.toolsJson) || void 0 === Hx ? void 0 : Hx.length) && void 0 !== Ex ? Ex : 0) > fx || (null !== (Kx = null === (rx = xx.request) || void 0 === rx ? void 0 :  … [truncated]
+     return pp.messages.length > Op || pp.messages.some((pp => pp.content.length > Dp)) || (null !== (op = null === (gp = pp.toolsJson) || void 0 === gp ? void 0 : gp.length) && void 0 !== op ? op : 0) > ap || (null !== (Zp = null === (Tp = pp.request) || void 0 === Tp ? void 0 :  … [truncated]
```

#### 1277. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L18064` → after: `L18164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R18164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L18164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/114.js#L18164) · [Before (L18064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/114.js#L18064)

```diff
- }, 53778: () => {}, 8855: () => {}
+ }, 54954: () => {}, 9080: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/115.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/115.js` (2813 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387)

#### 1. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L4)

```diff
-     8882: (xx, Ex, Hx) => {
+     9112: (pp, op, gp) => {
```

#### 2. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L6)

```diff
-         d: () => Gx
+         c: () => dp
```

#### 3. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L8-L16` → after: `L8-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L8-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L8-L16) · [Before (L8-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L8-L16)

```diff
-       var Kx = Hx(76),
-         rx = Hx(1772),
-         vx = Hx(1834),
-         Bx = Hx(2764),
-         ox = Hx(1326),
-         fx = Hx(1781),
-         cx = Hx(1670),
-         Tx = Hx(1700),
-         px = Hx(1311),
+       var Zp = gp(64),
+         Tp = gp(1954),
+         zp = gp(2011),
+         Op = gp(2958),
+         Dp = gp(1437),
+         ap = gp(1962),
+         Bp = gp(1847),
+         Ip = gp(1875),
+         lp = gp(1396),
```

#### 4. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L18-L19` → after: `L18-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L18-L19) · [Before (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L18-L19)

```diff
-         Px = Hx(8878),
-         Zx = Hx(1482);
+         jp = gp(9105),
+         qp = gp(1620);
```

#### 5. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L29` → after: `L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L29) · [Before (L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L29)

```diff
-         } = (0, Px.i)();
+         } = (0, jp.g)();
```

#### 6. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L34` → after: `L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L34) · [Before (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L34)

```diff
-             children: [(0, Zx.jsx)(Tx.c, {
+             children: [(0, qp.jsx)(Ip.e, {
```

#### 7. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L48` → after: `L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L48) · [Before (L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L48)

```diff
-                 children: [(0, Zx.jsx)(Tx.c, {
+                 children: [(0, qp.jsx)(Ip.e, {
```

#### 8. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L65-L67` → after: `L65-L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L65-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L65-L67) · [Before (L65-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L65-L67)

```diff
-       var Yx = Hx(1391),
-         Sx = Hx(1662),
-         dx = Hx(1505);
+       var ip = gp(1521),
+         Up = gp(1840),
+         rp = gp(1655);
```

#### 9. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L88` → after: `L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L88) · [Before (L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L88)

```diff
-         } = (0, Yx.J)(), {
+         } = (0, ip.D)(), {
```

#### 10. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L90` → after: `L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L90) · [Before (L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L90)

```diff
-         } = (0, ox.c)(), Sx = (0, Bx.b)(), [Gx, ux] = (0, Kx.useState)(null), [ax, Rx] = (0, Kx.useState)(null), [tx, Ax] = (0, Kx.useState)(!1), bx = (0, Kx.useCallback)((() => {
+         } = (0, Dp.d)(), Up = (0, Op.d)(), [dp, Vp] = (0, Zp.useState)(null), [vp, Sp] = (0, Zp.useState)(null), [Rp, Fp] = (0, Zp.useState)(!1), Ap = (0, Zp.useCallback)((() => {
```

#### 11. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L111` → after: `L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L111) · [Before (L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L111)

```diff
-           children: [(0, Zx.jsx)(dx.e, {
+           children: [(0, qp.jsx)(rp.b, {
```

#### 12. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L126` → after: `L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L126) · [Before (L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L126)

```diff
-               children: [!0 !== Gx.manualOverride && (0, Zx.jsx)(cx.g, {
+               children: [!0 !== dp.manualOverride && (0, qp.jsx)(Bp.d, {
```

#### 13. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L136` → after: `L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L136) · [Before (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L136)

```diff
-                   children: [(0, Zx.jsx)(Tx.c, {
+                   children: [(0, qp.jsx)(Ip.e, {
```

#### 14. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L140` → after: `L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L140) · [Before (L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L140)

```diff
-               }), !1 !== Gx.manualOverride && (0, Zx.jsx)(cx.g, {
+               }), !1 !== dp.manualOverride && (0, qp.jsx)(Bp.d, {
```

#### 15. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L144` → after: `L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L144) · [Before (L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L144)

```diff
-                 children: (0, Zx.jsxs)(rx.W, {
+                 children: (0, qp.jsxs)(Tp.T, {
```

#### 16. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L150` → after: `L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L150) · [Before (L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L150)

```diff
-                   children: [(0, Zx.jsx)(Tx.c, {
+                   children: [(0, qp.jsx)(Ip.e, {
```

#### 17. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L154` → after: `L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L154) · [Before (L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L154)

```diff
-               }), null !== Gx.manualOverride && (0, Zx.jsx)(cx.g, {
+               }), null !== dp.manualOverride && (0, qp.jsx)(Bp.d, {
```

#### 18. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L158` → after: `L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L158) · [Before (L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L158)

```diff
-                 children: (0, Zx.jsxs)(rx.f, {
+                 children: (0, qp.jsxs)(Tp.d, {
```

#### 19. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L164` → after: `L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L164) · [Before (L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L164)

```diff
-                   children: [(0, Zx.jsx)(Tx.c, {
+                   children: [(0, qp.jsx)(Ip.e, {
```

#### 20. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L174` → after: `L174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L174) · [Before (L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L174)

```diff
-     8878: (xx, Ex, Hx) => {
+     7537: (pp, op, gp) => {
```

#### 21. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L176-L177` → after: `L176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L176) · [Before (L176-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L176-L177)

```diff
-         e: () => ox,
-         i: () => Bx
+         e: () => bp
```

#### 22. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L179-L180` → after: `L178-L223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L178-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L178-L223) · [Before (L179-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L179-L180)

```diff
-       var Kx = Hx(468),
-         rx = Hx(1391);
+       var Zp = gp(1396),
+         Tp = gp.n(Zp),
+         zp = gp(1875),
+         Op = gp(1962),
+         Dp = gp(5043),
+         ap = gp(848),
+         Bp = gp(4986),
+         Ip = gp(6288),
+         lp = gp(1620);
+ 
+       function bp(pp) {
+         let {
+           game: op
+         } = pp;
+         const gp = (0, ap.is99NightsCrazyGamesBundle)() ? "large" : "small",
+           Zp = (0, Bp.f)(op, gp),
+ ... (30 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L194` → after: `L237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L237) · [Before (L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L194)

```diff
-         } = (0, rx.J)();
+         } = (0, Tp.D)();
```

#### 24. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L198-L199` → after: `L241-L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L241-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L241-L242) · [Before (L198-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L198-L199)

```diff
-             const vx = (xx, Hx) => (0, Kx.cb)((0, rx.r)(Ex.code, xx), 0, Hx),
-               Bx = (Ex, Hx) => null === Hx ? Ex : xx("studio:approvalWithMinDays", {
+             const zp = (pp, gp) => (0, Zp.bb)((0, Tp.o)(op.code, pp), 0, gp),
+               Op = (op, gp) => null === gp ? op : pp("studio:approvalWithMinDays", {
```

#### 25. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L256` → after: `L299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L299) · [Before (L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L256)

```diff
-     8858: (xx, Ex, Hx) => {
+     7631: (pp, op, gp) => {
```

#### 26. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L258-L260` → after: `L301-L442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L301-L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L301-L442) · [Before (L258-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L258-L260)

```diff
-         d: () => px,
-         h: () => Bx,
-         k: () => ox
+         d: () => ip
+       });
+       var Zp = gp(64),
+         Tp = gp(1396),
+         zp = gp.n(Tp),
+         Op = gp(7593),
+         Dp = gp(1962),
+         ap = gp(1521),
+         Bp = gp(5936),
+         Ip = gp(6059),
+         lp = gp(1875),
+         bp = gp(5942),
+         jp = gp(7634),
+         qp = gp(7642),
+         Cp = gp(1620);
+ 
+ ... (126 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L262-L265` → after: `L444-L670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L444-L670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L444-L670) · [Before (L262-L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L262-L265)

```diff
-       Hx(8855);
-       var Kx = Hx(76),
-         rx = Hx(7122),
-         vx = Hx(1482);
+       var Zp = gp(64),
+         Tp = gp(1954),
+         zp = gp(1521),
+         Op = gp(106),
+         Dp = gp(5889),
+         ap = gp(1620);
+ 
+       function Bp() {
+         return !(0, Op.isMobile)()
+       }
+ 
+       function Ip(pp) {
+         let {
+           disabled: op,
+           openFolderPicker: gp,
+           onFiles: Op
+ ... (211 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L269` → after: `L674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L674) · [Before (L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L269)

```diff
-         return xx === Ex ? xx : `${xx} (${Ex})`
+         return pp === op ? pp : `${pp} (${op})`
```

#### 29. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L279` → after: `L684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L684) · [Before (L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L279)

```diff
-             children: null !== fx && void 0 !== fx ? fx : cx
+             children: null !== ap && void 0 !== ap ? ap : Bp
```

#### 30. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L355` → after: `L760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L760) · [Before (L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L355)

```diff
-           children: (0, rx.v)(Ex).map(((xx, Ex) => {
+           children: (0, Tp.F)(op).map(((pp, op) => {
```

#### 31. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L365` → after: `L770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L770) · [Before (L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L365)

```diff
-     7291: (xx, Ex, Hx) => {
+     7550: (pp, op, gp) => {
```

#### 32. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L369-L371` → after: `L774-L776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L774-L776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L774-L776) · [Before (L369-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L369-L371)

```diff
-         var Kx = Hx(76),
-           rx = Hx(1857),
-           vx = Hx(1311),
+         var Zp = gp(64),
+           Tp = gp(2030),
+           zp = gp(1396),
```

#### 33. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L373-L395` → after: `L778-L800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L778-L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L778-L800) · [Before (L373-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L373-L395)

```diff
-           ox = Hx(1273),
-           fx = Hx(444),
-           cx = Hx(452),
-           Tx = Hx(742),
-           px = Hx(468),
-           hx = Hx(1873),
-           Px = Hx(1268),
-           Zx = Hx(1391),
-           jx = Hx(1326),
-           Yx = Hx(1834),
-           Sx = Hx(25),
-           dx = Hx(2437),
-           Gx = Hx(1772),
-           ux = Hx(1700),
-           ax = Hx(1781),
-           Rx = Hx(7273),
- ... (7 more removed lines; see GitHub link above)
+           Dp = gp(1362),
+           ap = gp(421),
+           Bp = gp(432),
+           Ip = gp(792),
+           lp = gp(441),
+           bp = gp(2056),
+           jp = gp(1355),
+           qp = gp(1521),
+           Cp = gp(1437),
+           ip = gp(2011),
+           Up = gp(18),
+           rp = gp(2611),
+           dp = gp(1954),
+           Vp = gp(1875),
+           vp = gp(1962),
+           Sp = gp(7537),
+ ... (7 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L404` → after: `L809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L809) · [Before (L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L404)

```diff
-           } = (0, Zx.J)(), {
+           } = (0, qp.D)(), {
```

#### 35. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L406` → after: `L811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L811) · [Before (L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L406)

```diff
-           } = (0, jx.c)(), [Bx, ox] = (0, Kx.useState)(function(xx) {
+           } = (0, Cp.d)(), [Op, Dp] = (0, Zp.useState)(function(pp) {
```

#### 36. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L417` → after: `L822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L822) · [Before (L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L417)

```diff
-             policyName: (0, wx.i)(rx, Hx.policyId)
+             policyName: (0, Jp.g)(Tp, gp.policyId)
```

#### 37. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L429` → after: `L834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L834) · [Before (L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L429)

```diff
-               children: (0, wx.e)(rx, Hx.policyId)
+               children: (0, Jp.c)(Tp, gp.policyId)
```

#### 38. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L436` → after: `L841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L841) · [Before (L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L436)

```diff
-             }), "closed" === Bx && (0, Dx.jsx)(Gx.f, {
+             }), "closed" === Op && (0, Lp.jsx)(dp.d, {
```

#### 39. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L447` → after: `L852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L852) · [Before (L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L447)

```diff
-                 maxLength: Qx.Q,
+                 maxLength: yp.S,
```

#### 40. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L450` → after: `L855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L855) · [Before (L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L450)

```diff
-               }), (0, Dx.jsx)(Gx.f, {
+               }), (0, Lp.jsx)(dp.d, {
```

#### 41. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L457` → after: `L862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L862) · [Before (L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L457)

```diff
-                     px(rx("creatorModeration:reviewUnavailable" === Ex ? Ex : "creatorModeration:reviewFailed")), ox("writing")
+                     lp(Tp("creatorModeration:reviewUnavailable" === op ? op : "creatorModeration:reviewFailed")), Dp("writing")
```

#### 42. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L471-L473` → after: `L876-L878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L876-L878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L876-L878) · [Before (L471-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L471-L473)

```diff
-         var Xx = Hx(1845),
-           qx = Hx(6455),
-           gx = Hx(4235);
+         var Mp = gp(2023),
+           np = gp(6694),
+           Xp = gp(4429);
```

#### 43. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L506-L521` → after: `L911-L926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L911-L926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L911-L926) · [Before (L506-L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L506-L521)

```diff
-         var Ux = Hx(6033),
-           kx = Hx(7425),
-           Mx = Hx(1670),
-           Jx = Hx(7437),
-           ex = Hx(7821),
-           mx = Hx(8768),
-           Lx = Hx(8750),
-           Ox = Hx(8759),
-           Wx = Hx(8338),
-           ix = Hx(8734),
-           zx = Hx(8741),
-           Nx = Hx(8677),
-           Cx = Hx(5038),
-           sx = Hx(8777),
-           xE = Hx(8623),
-           EE = Hx(8628);
+         var wp = gp(6313),
+           Pp = gp(7665),
+           Hp = gp(1847),
+           Yp = gp(7688),
+           xp = gp(8091),
+           Qp = gp(9004),
+           Ep = gp(8978),
+           hp = gp(8997),
+           tp = gp(8590),
+           ep = gp(8967),
+           fp = gp(8971),
+           Kp = gp(8920),
+           Np = gp(5319),
+           po = gp(9009),
+           oo = gp(8882),
+           go = gp(8890);
```

#### 44. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L535` → after: `L940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L940) · [Before (L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L535)

```diff
-         var rE = Hx(7433);
+         var zo = gp(7679);
```

#### 45. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L541-L542` → after: `L946-L947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L946-L947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L946-L947) · [Before (L541-L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L541-L542)

```diff
-           const Ex = vE.test(xx) ? `'${xx}` : xx;
-           return /[",\r\n]/.test(Ex) ? `"${Ex.replace(/"/g,'""')}"` : Ex
+           const op = Oo.test(pp) ? `'${pp}` : pp;
+           return /[",\r\n]/.test(op) ? `"${op.replace(/"/g,'""')}"` : op
```

#### 46. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L554` → after: `L959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L959) · [Before (L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L554)

```diff
-         var TE = Hx(2185);
+         var bo = gp(2348);
```

#### 47. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L565` → after: `L970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L970) · [Before (L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L565)

```diff
-           return (0, Dx.jsx)(Mx.g, {
+           return (0, Lp.jsx)(Hp.d, {
```

#### 48. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L569` → after: `L974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L974) · [Before (L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L569)

```diff
-             children: (0, Dx.jsxs)(Gx.ab, {
+             children: (0, Lp.jsxs)(dp.Y, {
```

#### 49. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L574` → after: `L979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L979) · [Before (L574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L574)

```diff
-               children: [(0, Dx.jsx)(ux.c, {
+               children: [(0, Lp.jsx)(Vp.e, {
```

#### 50. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L593` → after: `L998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L998) · [Before (L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L593)

```diff
-           } = (0, Zx.J)();
+           } = (0, qp.D)();
```

#### 51. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L601` → after: `L1006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R1006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L1006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L1006) · [Before (L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L601)

```diff
-               (0, TE.downloadBlob)(new Blob([`${hE}${xx}`], {
+               (0, bo.downloadBlob)(new Blob([`${qo}${pp}`], {
```

#### 52. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L605` → after: `L1010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R1010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L1010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L1010) · [Before (L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L605)

```diff
-                 return `${""===Ex?"export":Ex}.csv`
+                 return `${""===op?"export":op}.csv`
```

#### 53. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L628` → after: `L1033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R1033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L1033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L1033) · [Before (L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L628)

```diff
-         var SE = Hx(1475);
+         var Vo = gp(1607);
```

#### 54. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L632` → after: `L1037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R1037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L1037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L1037) · [Before (L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L632)

```diff
-           return "1d" === Ex ? jE(xx, !0) : `${jE(xx)}, ${YE(xx)}`
+           return "1d" === op ? Uo(pp, !0) : `${Uo(pp)}, ${ro(pp)}`
```
