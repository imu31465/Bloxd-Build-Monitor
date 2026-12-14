# Changed — Bundle Modifications Report (Part 095 / 098)

- **Updated at**: `2026-12-15T01:45 JST`
- **Part**: `95 / 98` (**435** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 094](part-094.md) · [Part 096 →](part-096.md)

## `bloxd.io` · `bundles/bloxd.io/main.js` (bvbs3a.145410a6 → wzxp2c.0107583b · continued)

- **File**: `bundles/bloxd.io/main.js` (2053 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6)

#### 509. `bundles/bloxd.io/main.js` (Changed code · before: `L12685` → after: `L12751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L12751) · [Before (L12685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L12685)

```diff
-             return rx.p.lobbyNameIsGuild(xx) ? Kx.d.DISCORD_GUILD : rx.l.lobbyNameIsDm(xx) ? Kx.d.DISCORD_DM : Kx.d.STANDARD
+             return Tp.o.lobbyNameIsGuild(pp) ? Zp.b.DISCORD_GUILD : Tp.k.lobbyNameIsDm(pp) ? Zp.b.DISCORD_DM : Zp.b.STANDARD
```

#### 510. `bundles/bloxd.io/main.js` (Changed code · before: `L12691` → after: `L12757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L12757) · [Before (L12691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L12691)

```diff
-               const rx = (0, Bx.Td)(xx);
+               const Tp = (0, Op.Ed)(pp);
```

#### 511. `bundles/bloxd.io/main.js` (Changed code · before: `L12695-L12696` → after: `L12761-L12762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12761-L12762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L12761-L12762) · [Before (L12695-L12696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L12695-L12696)

```diff
-                 const vx = (null !== (Ex = null === (Hx = xx.match(/^0+\d/)) || void 0 === Hx || null === (Kx = Hx[0]) || void 0 === Kx ? void 0 : Kx.length) && void 0 !== Ex ? Ex : 1) - 1;
-                 xx = `${"0".repeat(vx)}${rx}`
+                 const zp = (null !== (op = null === (gp = pp.match(/^0+\d/)) || void 0 === gp || null === (Zp = gp[0]) || void 0 === Zp ? void 0 : Zp.length) && void 0 !== op ? op : 1) - 1;
+                 pp = `${"0".repeat(zp)}${Tp}`
```

#### 512. `bundles/bloxd.io/main.js` (Changed code · before: `L12709` → after: `L12775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L12775) · [Before (L12709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L12709)

```diff
-             if (Ax(Kx) || Ex.push("Game name is not valid"), (0, vx.h)(Kx) || Ex.push("This game does not support creating custom lobbies"), xx.listedOptions.emojis && (rx = xx.listedOptions.emojis, /^[\p{Emoji}]{1,3}$/u.test(rx) || Ex.push("You can only choose up to 3 emojis")), … [truncated]
+             if (Fp(Zp) || op.push("Game name is not valid"), (0, zp.g)(Zp) || op.push("This game does not support creating custom lobbies"), pp.listedOptions.emojis && (Tp = pp.listedOptions.emojis, /^[\p{Emoji}]{1,3}$/u.test(Tp) || op.push("You can only choose up to 3 emojis")), … [truncated]
```

#### 513. `bundles/bloxd.io/main.js` (Changed code · before: `L12712` → after: `L12778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L12778) · [Before (L12712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L12712)

```diff
-               xx.worldOptions.voidDeathHeight && (Hx < Tx.H || Hx > Tx.C) && Ex.push(`Void Death Height must be between ${Tx.H} and ${Tx.C}`), xx.worldOptions.worldBorder && (Kx < Tx.I || Kx > Tx.E) && Ex.push(`World Border must be between ${Tx.I} and ${Tx.E}`), xx.worldOptions.w … [truncated]
+               pp.worldOptions.voidDeathHeight && (gp < Ip.I || gp > Ip.B) && op.push(`Void Death Height must be between ${Ip.I} and ${Ip.B}`), pp.worldOptions.worldBorder && (Zp < Ip.L || Zp > Ip.F) && op.push(`World Border must be between ${Ip.L} and ${Ip.F}`), pp.worldOptions.w … [truncated]
```

#### 514. `bundles/bloxd.io/main.js` (Changed code · before: `L12718` → after: `L12784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L12784) · [Before (L12718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L12718)

```diff
-             return xx !== Kx.l && (void 0 !== (0, Zx.b)(vx.d, xx) || (0, ox.l)(xx))
+             return pp !== Zp.g && (void 0 !== (0, qp.b)(zp.e, pp) || (0, Dp.l)(pp))
```

#### 515. `bundles/bloxd.io/main.js` (Changed code · before: `L12724` → after: `L12790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L12790) · [Before (L12724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L12724)

```diff
-               const Hx = /^[a-z]+:\/\//i.test(xx) ? xx : `https://${xx}`;
+               const gp = /^[a-z]+:\/\//i.test(pp) ? pp : `https://${pp}`;
```

#### 516. `bundles/bloxd.io/main.js` (Changed code · before: `L12733` → after: `L12799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L12799) · [Before (L12733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L12733)

```diff
-             const Bx = Object.values(hx.e).find((xx => xx === `${rx}.${vx}`));
+             const Op = Object.values(bp.i).find((pp => pp === `${Tp}.${zp}`));
```

#### 517. `bundles/bloxd.io/main.js` (Changed code · before: `L12756` → after: `L12822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L12822) · [Before (L12756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L12756)

```diff
-             } : Ex && (0, fx.c)(xx).length < fx.u ? {
+             } : op && (0, ap.c)(pp).length < ap.w ? {
```

#### 518. `bundles/bloxd.io/main.js` (Changed code · before: `L12759` → after: `L12825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L12825) · [Before (L12759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L12759)

```diff
-                 min: String(fx.u)
+                 min: String(ap.w)
```

#### 519. `bundles/bloxd.io/main.js` (Changed code · before: `L12773` → after: `L12839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L12839) · [Before (L12773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L12773)

```diff
-                     if ("string" !== typeof Ex.type) throw new Error(`Unknown schema type. typeof schema.type: ${typeof Ex.type}. schema.type: ${Ex.type}`);
+                     if ("string" !== typeof op.type) throw new Error(`Unknown schema type. typeof schema.type: ${typeof op.type}. schema.type: ${op.type}`);
```

#### 520. `bundles/bloxd.io/main.js` (Changed code · before: `L12814` → after: `L12880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L12880) · [Before (L12814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L12814)

```diff
-           const zx = [1, 2, 0, "h", 3, "i", "g", "e", "f", "d", 8, 255, "length", "c", 181, "b", "undefined", void 0, 11, "a", 63, 6, "fromCodePoint", 7, 12, "push", 109, 30, 80, 5, !1, !0, 224, 91, 20, 172, 8191, 88, 13, 14, 4, 69, 78];
+           const fp = [2, 0, 1, 73, 3, "a", "i", 56, 5, 6, "d", 8, 255, "length", 199, 4, "undefined", void 0, 185, 63, "fromCodePoint", 7, 12, "push", 78, "b", 88, 33554432, 67108864, 20, "c", 248, "e"];
```

#### 521. `bundles/bloxd.io/main.js` (Changed code · before: `L12817-L12828` → after: `L12883-L12895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12883-L12895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L12883-L12895) · [Before (L12817-L12828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L12817-L12828)

```diff
-             return xx[zx[12]] = zx[0], typeof kx[xx[zx[2]]] === zx[16] ? kx[xx[zx[2]]] = function(...xx) {
-               for (xE(xx[zx[12]] = zx[0], xx[zx[0]] = 'szAi&omx<w:jhfBd$g!E|,IJ[R.nOb{#v?)>3Z2]/=ru94Mt5+lS8eC_~6y@0;7X*W}a^UQ1(p"%kN`DKGPLVHTFqYc', xx[zx[1]] = "" + (xx[zx[2]] || ""), xx[zx[4]] = xx[zx[1]].length, xx[zx[9]] = [], xx[zx[7]] = zx[2], xx[zx[8]] = zx[2], xx[zx[6]] = … [truncated]
-                 if (xx[zx[5]] = xx[zx[0]].indexOf(xx[zx[1]][xx[zx[3]]]), xx[zx[5]] !== -zx[0])
-                   if (xx[zx[6]] < zx[2]) xx[zx[6]] = xx[zx[5]];
-                   else {
-                     xE(xx[zx[6]] += xx[zx[5]] * zx[33], xx[zx[7]] |= xx[zx[6]] << xx[zx[8]], xx[zx[8]] += (xx[zx[6]] & zx[36]) > zx[37] ? zx[38] : zx[39]);
-                     do {
-                       xE(xx[zx[9]].push(xx[zx[7]] & zx[11]), xx[zx[7]] >>= zx[10], xx[zx[8]] -= zx[10])
-                     } while (xx[zx[8]] > zx[23]);
-                     xx[zx[6]] = -zx[0]
-                   } return xx[zx[6]] > -zx[0] && xx[zx[9]].push((xx[zx[7]] | xx[zx[6]] << xx[zx[8]]) & zx[11]), Cx(xx[zx[9]])
-             }(Mx[xx[zx[2]]]) : kx[xx[zx[2]]]
+             for (po(pp[fp[13]] = fp[2], pp[fp[5]] = 'aiNpbSfMsBrjTdPUEtXOqAJomDhFH0Kn<WV/geC5]wcl6`$u3}L2R4+?GQZIk@:!>=8{*~9y["#);&x1,^v(.%|7_zY', pp[fp[0]] = "" + (pp[fp[1]] || ""), pp[fp[4]] = pp[fp[0]].length, pp[fp[10]] = [], pp[fp[8]] = fp[1], pp[fp[9]] = fp[1], pp[fp[7]] =  … [truncated]
+               if (pp[fp[6]] = pp[fp[5]].indexOf(pp[fp[0]][pp[fp[3]]]), pp[fp[6]] !== -fp[2])
+                 if (pp[fp[7]] < fp[1]) pp[fp[7]] = pp[fp[6]];
+                 else {
+                   po(pp[fp[7]] += 91 * pp[fp[6]], pp[fp[8]] |= pp[fp[7]] << pp[fp[9]], pp[fp[9]] += (8191 & pp[fp[7]]) > fp[26] ? 13 : 14);
+                   do {
+                     po(pp[fp[10]].push(pp[fp[8]] & fp[12]), pp[fp[8]] >>= fp[11], pp[fp[9]] -= fp[11])
+                   } while (pp[fp[9]] > fp[21]);
+                   pp[fp[7]] = -fp[2]
+                 } return pp[fp[7]] > -fp[2] && pp[fp[10]].push((pp[fp[8]] | pp[fp[7]] << pp[fp[9]]) & fp[12]),
+               function(...pp) {
+                 return pp[fp[13]] = fp[2], typeof xp !== fp[16] && xp ? (new xp).decode(new Qp(pp[fp[1]])) : typeof Ep !== fp[16] && Ep ? Ep.from(pp[fp[1]]).toString("utf-8") : ep(pp[fp[1]])
+               }(pp[fp[10]])
```

#### 522. `bundles/bloxd.io/main.js` (Changed code · before: `L12832` → after: `L12899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L12899) · [Before (L12832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L12832)

```diff
-             return xx[zx[12]] = zx[0], typeof ex !== zx[16] && ex ? (new ex).decode(new mx(xx[zx[2]])) : typeof Lx !== zx[16] && Lx ? Lx.from(xx[zx[2]]).toString("utf-8") : ix(xx[zx[2]])
+             return pp[fp[13]] = fp[2], typeof Pp[pp[fp[1]]] === fp[16] ? Pp[pp[fp[1]]] = Kp(Hp[pp[fp[1]]]) : Pp[pp[fp[1]]]
```

#### 523. `bundles/bloxd.io/main.js` (Changed code · before: `L12846` → after: `L12911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L12911) · [Before (L12846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L12846)

```diff
-                 colour: Hx ? px.v[Hx] : void 0
+                 colour: gp ? lp.r[gp] : void 0
```

#### 524. `bundles/bloxd.io/main.js` (Changed code · before: `L12853` → after: `L12918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L12918) · [Before (L12853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L12853)

```diff
-             return xx > 999999 ? `${(xx/1e6).toFixed(Ex)}m` : xx > 999 ? `${(xx/1e3).toFixed(Ex)}k` : xx.toString()
+             return pp > 999999 ? `${(pp/1e6).toFixed(op)}m` : pp > 999 ? `${(pp/1e3).toFixed(op)}k` : pp.toString()
```

#### 525. `bundles/bloxd.io/main.js` (Changed code · before: `L12855-L12856` → after: `L12920-L12921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12920-L12921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L12920-L12921) · [Before (L12855-L12856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L12855-L12856)

```diff
-           xE(kx = {}, Mx = ["eSJmOH(8$Xl>2RRJ(~d`[kNx0B1}63]RXOKw", "c7(St]$8PXd_N&}ZI|/pW5,G@gA%Kdx2k|/CWD16mElKin}3Ss", "qp<`4~`h?}4g`UgnehU_cL0y%WVap3q$.wn(70EeVC~&nA", "X/N1GL:86WPQMQ.r7C)b@NwR<:yQ%dnrBv?%e(vA_y_p&dg|:z", "TW!vNl6f6y,_g5fn*m(w3;#E%@.Ujd0rc)WSMydR!E68o35/51twQ … [truncated]
-             xE(xx[zx[12]] = zx[2], xx[zx[15]] = [function() {
+           po(Pp = {}, Hp = ["*`c)7C+*X+)}|^bCF*&R|%U^=!jp[y+VN0tFnyhN", '"cnBF%ggxG#&"[E5`eI0nIOw]dp2N@*m+=,"i3~ogQ.019bnmi', 'O+(s|`xm`X&XUh{m/+]F#:]N)q3~tENn2f?H";m$$A2~"~P', "5f;LI2HXf>99pyBOaUURc,x]@PV~7/z0", '6l$?UgYRWT]?.pYHUlyb8:{iLU}A_IhH79j[f~wO&s%J%,<c79&R]"a', '3yC?b$9 … [truncated]
+             po(pp[fp[13]] = fp[1], pp[fp[5]] = [function() {
```

#### 526. `bundles/bloxd.io/main.js` (Changed code · before: `L12864` → after: `L12929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L12929) · [Before (L12864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L12864)

```diff
-             }], xx[zx[13]] = zx[17], xx[zx[9]] = []);
+             }], pp[fp[2]] = fp[17], pp[-fp[14]] = []);
```

#### 527. `bundles/bloxd.io/main.js` (Changed code · before: `L12866` → after: `L12931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L12931) · [Before (L12866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L12866)

```diff
-               xE(xx[zx[13]] = Object, xx[zx[9]][zx[25]]("".__proto__.constructor.name))
+               po(pp[fp[2]] = Object, pp[-fp[14]][fp[23]]("".__proto__.constructor.name))
```

#### 528. `bundles/bloxd.io/main.js` (Changed code · before: `L12868-L12871` → after: `L12933-L12936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12933-L12936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L12933-L12936) · [Before (L12868-L12871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L12868-L12871)

```diff
-             xx: for (xx[-zx[14]] = zx[2]; xx[-zx[14]] < xx[zx[15]][zx[12]]; xx[-zx[14]]++) try {
-               for (xx[zx[13]] = xx[zx[15]][xx[-zx[14]]](), xx[zx[8]] = zx[2]; xx[zx[8]] < xx[zx[9]][zx[12]]; xx[zx[8]]++)
-                 if (typeof xx[zx[13]][xx[zx[9]][xx[zx[8]]]] === zx[16]) continue xx;
-               return xx[zx[13]]
+             pp: for (pp[fp[10]] = fp[1]; pp[fp[10]] < pp[fp[5]][fp[13]]; pp[fp[10]]++) try {
+               for (pp[fp[2]] = pp[fp[5]][pp[fp[10]]](), pp[fp[15]] = fp[1]; pp[fp[15]] < pp[-fp[14]][fp[13]]; pp[fp[15]]++)
+                 if (typeof pp[fp[2]][pp[-fp[14]][pp[fp[15]]]] === fp[16]) continue pp;
+               return pp[fp[2]]
```

#### 529. `bundles/bloxd.io/main.js` (Changed code · before: `L12873-L12875` → after: `L12938-L12940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12938-L12940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L12938-L12940) · [Before (L12873-L12875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L12873-L12875)

```diff
-             return xx[zx[13]] || this
-           }() || {}, ex = Jx.TextDecoder, mx = Jx.Uint8Array, Lx = Jx.Rp, Ox = Jx.String || String, Wx = Jx.Array || Array, ix = function(...xx) {
-             return xE(xx[zx[12]] = zx[2], xx[-zx[26]] = new Wx(128), xx[-zx[27]] = Ox[zx[22]] || Ox.fromCharCode, xx[zx[1]] = []),
+             return pp[fp[2]] || this
+           }() || {}, xp = Yp.TextDecoder, Qp = Yp.Uint8Array, Ep = Yp.Tl, hp = Yp.String || String, tp = Yp.Array || Array, ep = function(...pp) {
+             return po(pp[fp[13]] = fp[1], pp[fp[24]] = new tp(128), pp[fp[25]] = hp[fp[20]] || hp.fromCharCode, pp[fp[0]] = []),
```

#### 530. `bundles/bloxd.io/main.js` (Changed code · before: `L12877-L12893` → after: `L12942-L12963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12942-L12963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L12942-L12963) · [Before (L12877-L12893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L12877-L12893)

```diff
-                 for (xE(Ex[zx[12]] = zx[0], Ex[zx[19]] = zx[17], Ex[zx[1]] = zx[17], Ex[zx[4]] = Ex[zx[2]][zx[12]], xx[zx[1]][zx[12]] = zx[2]), Ex[zx[18]] = zx[2]; Ex[zx[18]] < Ex[zx[4]];) xE(Ex[zx[1]] = Ex[zx[2]][Ex[zx[18]]++], Ex[zx[1]] <= 127 ? Ex[zx[19]] = Ex[zx[1]] : Ex[zx[1 … [truncated]
-                 return xx[zx[1]].join("")
-               }
-           }()), Nx(76) + "Z" in sx && function(...xx) {
-             xE(xx[zx[12]] = zx[2], xx[zx[19]] = function(...Ex) {
-               return Ex[zx[12]] = zx[1], xx[zx[28]]({}, Ex[zx[2]], Ex[zx[0]])
-             }, xx[zx[28]] = function(...Ex) {
-               if (xE(Ex[zx[12]] = zx[4], Ex[zx[19]] = {}), Ex[zx[2]][Ex[zx[0]] + Ex[zx[1]]] !== zx[17]) return Ex[zx[2]][Ex[zx[0]] + Ex[zx[1]]];
-               if (Ex[zx[0]] === Ex[zx[1]]) return zx[31];
-               for (Ex[zx[15]] = zx[2]; Ex[zx[15]] < Ex[zx[0]].length; Ex[zx[15]]++) Ex[zx[19]][Ex[zx[0]][Ex[zx[15]]]] === zx[17] && (Ex[zx[19]][Ex[zx[0]][Ex[zx[15]]]] = zx[2]), Ex[zx[19]][Ex[zx[1]][Ex[zx[15]]]] === zx[17] && (Ex[zx[19]][Ex[zx[1]][Ex[zx[15]]]] = zx[2]), xE(Ex[zx[1 … [truncated]
-               for (Ex[zx[29]] in Ex[zx[19]])
-                 if (Ex[zx[19]][Ex[zx[29]]] !== zx[2]) return Ex[zx[2]][Ex[zx[0]] + Ex[zx[1]]] = zx[30], zx[30];
-               for (Ex[zx[9]] = zx[0]; Ex[zx[9]] < Ex[zx[0]].length; Ex[zx[9]]++)
-                 if (xx[zx[28]](Ex[zx[2]], Ex[zx[0]].substr(zx[2], Ex[zx[9]]), Ex[zx[1]].substr(zx[2], Ex[zx[9]])) && xx[zx[28]](Ex[zx[2]], Ex[zx[0]].substr(Ex[zx[9]]), Ex[zx[1]].substr(Ex[zx[9]])) || xx[zx[28]](Ex[zx[2]], Ex[zx[0]].substr(zx[2], Ex[zx[9]]), Ex[zx[1]].substr(Ex[zx … [truncated]
-               return Ex[zx[2]][Ex[zx[0]] + Ex[zx[1]]] = zx[30], zx[30]
-             }, console.log(xx[zx[19]]))
- ... (1 more removed lines; see GitHub link above)
+                 for (po(op[fp[13]] = fp[2], op[fp[2]] = fp[17], op[fp[18]] = fp[17], op[fp[4]] = op[fp[1]][fp[13]], pp[fp[0]][fp[13]] = fp[1]), op[fp[10]] = fp[1]; op[fp[10]] < op[fp[4]];) po(op[fp[18]] = op[fp[1]][op[fp[10]]++], op[fp[18]] <= 127 ? op[fp[2]] = op[fp[18]] : op[fp … [truncated]
+                 return pp[fp[0]].join("")
+               }
+           }()), Np(fp[26]) + "Y" in function() {} && function(...pp) {
+             function op(...pp) {
+               return pp[fp[13]] = fp[2], pp[fp[1]][fp[2]] * fp[28] + (pp[fp[1]][fp[1]] < fp[1] ? fp[27] | pp[fp[1]][fp[1]] : pp[fp[1]][fp[1]])
+             }
+ 
+             function gp(...pp) {
+               switch (pp[fp[13]] = fp[2], ((pp[fp[1]] & fp[27]) !== fp[1]) * fp[2] + (pp[fp[1]] < fp[1]) * fp[0]) {
+                 case fp[1]:
+                   return [pp[fp[1]] % fp[27], Math.trunc(pp[fp[1]] / fp[28])];
+                 case fp[2]:
+                   return [pp[fp[1]] % fp[27] - fp[27], Math.trunc(pp[fp[1]] / fp[28]) + fp[2]];
+                 case fp[0]:
+                   return [((pp[fp[1]] + fp[27]) % fp[27] + fp[27]) % fp[27], Math.round(pp[fp[1]] / fp[28])];
+ ... (6 more added lines; see GitHub link above)
```

#### 531. `bundles/bloxd.io/main.js` (Changed code · before: `L12897` → after: `L12967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L12967) · [Before (L12897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L12897)

```diff
-         }, , , , , , (xx, Ex, Hx) => {
+         }, , , , , , , , , (pp, op, gp) => {
```

#### 532. `bundles/bloxd.io/main.js` (Changed code · before: `L12901-L12903` → after: `L12971-L12973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12971-L12973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L12971-L12973) · [Before (L12901-L12903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L12901-L12903)

```diff
-             l: () => Bx,
-             p: () => ox,
-             q: () => fx
+             k: () => Op,
+             o: () => Dp,
+             r: () => ap
```

#### 533. `bundles/bloxd.io/main.js` (Changed code · before: `L12905` → after: `L12975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L12975) · [Before (L12905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L12905)

```diff
-           var Kx = Hx(452);
+           var Zp = gp(432);
```

#### 534. `bundles/bloxd.io/main.js` (Changed code · before: `L12923` → after: `L12993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L12993) · [Before (L12923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L12923)

```diff
-               return `${xx}-${Ex=Ex.padStart(this.MIN_SNOWFLAKE_LENGTH,"0")}`
+               return `${pp}-${op=op.padStart(this.MIN_SNOWFLAKE_LENGTH,"0")}`
```

#### 535. `bundles/bloxd.io/main.js` (Changed code · before: `L12932` → after: `L13002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L13002) · [Before (L12932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L12932)

```diff
-                   throw new Error(`Failed to parse Discord-context parameters: ${JSON.stringify(xx)}`)
+                   throw new Error(`Failed to parse Discord-context parameters: ${JSON.stringify(pp)}`)
```

#### 536. `bundles/bloxd.io/main.js` (Changed code · before: `L12988-L12990` → after: `L13058-L13060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13058-L13060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L13058-L13060) · [Before (L12988-L12990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L12988-L12990)

```diff
-             [Kx.c.LOCAL]: "http://localhost:3000/auth-callback/discord",
-             [Kx.c.PREPROD]: "https://preprod.bloxd.io/auth-callback/discord",
-             [Kx.c.PRODUCTION]: "https://bloxd.io/auth-callback/discord"
+             [Zp.e.LOCAL]: "http://localhost:3000/auth-callback/discord",
+             [Zp.e.PREPROD]: "https://preprod.bloxd.io/auth-callback/discord",
+             [Zp.e.PRODUCTION]: "https://bloxd.io/auth-callback/discord"
```

#### 537. `bundles/bloxd.io/main.js` (Changed code · before: `L12996-L12997` → after: `L13066-L13070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13066-L13070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L13066-L13070) · [Before (L12996-L12997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L12996-L12997)

```diff
-             Db: () => ox,
-             G: () => vx,
+             Cb: () => Do,
+             D: () => Mp,
+             E: () => Qp,
+             Eb: () => Kp,
+             G: () => ao,
```

#### 538. `bundles/bloxd.io/main.js` (Changed code · before: `L13000-L13002` → after: `L13074-L13076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13074-L13076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L13074-L13076) · [Before (L13000-L13002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L13000-L13002)

```diff
-             K: () => Bx,
-             Lb: () => zx,
-             Mb: () => ix,
+             Kb: () => qp,
+             L: () => zp,
+             M: () => Op,
```

#### 539. `bundles/bloxd.io/main.js` (Changed code · before: `L13007-L13009` → after: `L13081-L13083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13081-L13083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L13081-L13083) · [Before (L13007-L13009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L13007-L13009)

```diff
-             Qb: () => rx,
-             S: () => ax,
-             T: () => Cx,
+             Q: () => Sp,
+             R: () => po,
+             Tb: () => jp,
```

#### 540. `bundles/bloxd.io/main.js` (Changed code · before: `L13011-L13014` → after: `L13085-L13088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13085-L13088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L13085-L13088) · [Before (L13011-L13014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L13011-L13014)

```diff
-             Ub: () => Px,
-             X: () => px,
-             Xb: () => HE,
-             Z: () => Rx,
+             V: () => lp,
+             W: () => Rp,
+             Wb: () => To,
+             Y: () => bp,
```

#### 541. `bundles/bloxd.io/main.js` (Changed code · before: `L13016-L13019` → after: `L13090-L13093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13090-L13093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L13090-L13093) · [Before (L13016-L13019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L13016-L13019)

```diff
-             _: () => hx,
-             _b: () => Xx,
-             bb: () => Ox,
-             c: () => Wx,
+             ab: () => tp,
+             ac: () => np,
+             bc: () => yp,
+             cb: () => Ip,
```

#### 542. `bundles/bloxd.io/main.js` (Changed code · before: `L13027-L13034` → after: `L13098-L13104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13098-L13104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L13098-L13104) · [Before (L13027-L13034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L13027-L13034)

```diff
-             h: () => Jx,
-             hc: () => Ix,
-             ib: () => wx,
-             kb: () => Sx,
-             kc: () => sx,
-             l: () => Dx,
-             n: () => oE,
-             nc: () => Nx,
+             i: () => Ep,
+             jb: () => Lp,
+             jc: () => oo,
+             k: () => Hp,
+             mb: () => rp,
+             mc: () => Np,
+             o: () => Yp,
```

#### 543. `bundles/bloxd.io/main.js` (Changed code · before: `L13036-L13038` → after: `L13106-L13107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13106-L13107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L13106-L13107) · [Before (L13036-L13038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L13036-L13038)

```diff
-             p: () => yx,
-             q: () => Ux,
-             qc: () => xE,
+             oc: () => go,
+             qb: () => Up,
```

#### 544. `bundles/bloxd.io/main.js` (Changed code · before: `L13044` → after: `L13115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L13115) · [Before (L13044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L13044)

```diff
-             zb: () => gx
+             yb: () => Dp
```

#### 545. `bundles/bloxd.io/main.js` (Changed code · before: `L13046` → after: `L13117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L13117) · [Before (L13046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L13046)

```diff
-           var Kx = Hx(461);
+           var Zp = gp(439);
```

#### 546. `bundles/bloxd.io/main.js` (Changed code · before: `L13128-L13130` → after: `L13203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L13203) · [Before (L13128-L13130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L13128-L13130)

```diff
-             return Ex * function(xx) {
-               return "customGames" === xx ? 2 : 1
-             }(xx)
+             return op * Cp(pp)
```

#### 547. `bundles/bloxd.io/main.js` (Changed code · before: `L13143` → after: `L13216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L13216) · [Before (L13143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L13143)

```diff
-             return Ex.endsWith("games") ? Ex : `${Ex} Games`
+             return op.endsWith("games") ? op : `${op} Games`
```

#### 548. `bundles/bloxd.io/main.js` (Changed code · before: `L13185` → after: `L13258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L13258) · [Before (L13185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L13185)

```diff
-             return null !== (Ex = tx[xx]) && void 0 !== Ex ? Ex : xx
+             return null !== (op = Fp[pp]) && void 0 !== op ? op : pp
```

#### 549. `bundles/bloxd.io/main.js` (Changed code · before: `L13214` → after: `L13287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L13287) · [Before (L13214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L13214)

```diff
-             return xx[xx.SETTINGS = 0] = "SETTINGS", xx[xx.CUSTOMISATION = 1] = "CUSTOMISATION", xx[xx.SHOP = 2] = "SHOP", xx[xx.LOBBY_LEADERBOARD = 3] = "LOBBY_LEADERBOARD", xx[xx.COSMETIC_SHOP = 4] = "COSMETIC_SHOP", xx[xx.SOCIAL = 5] = "SOCIAL", xx[xx.SEASON_PASS = 6] = "SEASO … [truncated]
+             return pp[pp.SETTINGS = 0] = "SETTINGS", pp[pp.CUSTOMISATION = 1] = "CUSTOMISATION", pp[pp.SHOP = 2] = "SHOP", pp[pp.LOBBY_LEADERBOARD = 3] = "LOBBY_LEADERBOARD", pp[pp.COSMETIC_SHOP = 4] = "COSMETIC_SHOP", pp[pp.SOCIAL = 5] = "SOCIAL", pp[pp.SEASON_PASS = 6] = "SEASO … [truncated]
```

#### 550. `bundles/bloxd.io/main.js` (Changed code · before: `L13220` → after: `L13293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L13293) · [Before (L13220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L13220)

```diff
-             return (0, Kx.g)(null !== (Ex = null === xx || void 0 === xx ? void 0 : xx.color) && void 0 !== Ex ? Ex : null === xx || void 0 === xx ? void 0 : xx.colour)
+             return (0, Zp.f)(null !== (op = null === pp || void 0 === pp ? void 0 : pp.color) && void 0 !== op ? op : null === pp || void 0 === pp ? void 0 : pp.colour)
```

#### 551. `bundles/bloxd.io/main.js` (Changed code · before: `L13244` → after: `L13317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L13317) · [Before (L13244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L13244)

```diff
-               return [Kx, `${Kx}s`, `${Kx}es`].some((xx => vx.endsWith(xx))) ? "" : Hx + Kx
+               return [Zp, `${Zp}s`, `${Zp}es`].some((pp => zp.endsWith(pp))) ? "" : gp + Zp
```

#### 552. `bundles/bloxd.io/main.js` (Changed code · before: `L13372` → after: `L13445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L13445) · [Before (L13372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L13372)

```diff
-         }, , , , , , , , , (xx, Ex, Hx) => {
+         }, , , , , , , (pp, op, gp) => {
```

#### 553. `bundles/bloxd.io/main.js` (Changed code · before: `L13374-L13375` → after: `L13447-L13448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13447-L13448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L13447-L13448) · [Before (L13374-L13375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L13374-L13375)

```diff
-             d: () => vx,
-             g: () => Bx
+             e: () => zp,
+             f: () => Op
```

#### 554. `bundles/bloxd.io/main.js` (Changed code · before: `L13385` → after: `L13458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L13458) · [Before (L13385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L13385)

```diff
-             return vx(xx) ? xx : void 0
+             return zp(pp) ? pp : void 0
```

#### 555. `bundles/bloxd.io/main.js` (Changed code · before: `L13387` → after: `L13460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L13460) · [Before (L13387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L13387)

```diff
-         }, , , , , , , (xx, Ex, Hx) => {
+         }, , (pp, op, gp) => {
```

#### 556. `bundles/bloxd.io/main.js` (Changed code · before: `L13390-L13392` → after: `L13463-L13464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13463-L13464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L13463-L13464) · [Before (L13390-L13392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L13390-L13392)

```diff
-             $c: () => bE,
-             $d: () => tx,
-             A: () => aE,
+             Ab: () => fo,
+             Ac: () => hp,
```

#### 557. `bundles/bloxd.io/main.js` (Changed code · before: `L13395-L13396` → after: `L13469-L13471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13469-L13471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L13469-L13471) · [Before (L13395-L13396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L13395-L13396)

```diff
-             Cb: () => rE,
-             Cc: () => kx,
+             Db: () => zo,
+             Dc: () => So,
+             Dd: () => Jp,
```

#### 558. `bundles/bloxd.io/main.js` (Changed code · before: `L13405-L13408` → after: `L13481-L13482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13481-L13482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L13481-L13482) · [Before (L13405-L13408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L13405-L13408)

```diff
-             J: () => gE,
-             Jc: () => Ox,
-             Jd: () => yx,
-             K: () => Zx,
+             Jb: () => gg,
+             Kc: () => Np,
```

#### 559. `bundles/bloxd.io/main.js` (Changed code · before: `L13410-L13411` → after: `L13484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L13484) · [Before (L13410-L13411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L13410-L13411)

```diff
-             Lc: () => GE,
-             Ld: () => xH,
+             Lb: () => Eo,
```

#### 560. `bundles/bloxd.io/main.js` (Changed code · before: `L13415-L13419` → after: `L13493-L13497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13493-L13497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L13493-L13497) · [Before (L13415-L13419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L13415-L13419)

```diff
-             Pc: () => nx,
-             Qb: () => eE,
-             R: () => qE,
-             Rb: () => ME,
-             Sd: () => wx,
+             Qc: () => Jo,
+             Rc: () => Mp,
+             S: () => Lo,
+             Sb: () => vp,
+             Tb: () => jo,
```

#### 561. `bundles/bloxd.io/main.js` (Changed code · before: `L13425-L13427` → after: `L13501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L13501) · [Before (L13425-L13427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L13425-L13427)

```diff
-             Vb: () => JE,
-             Wd: () => Rx,
-             X: () => HH,
+             Wb: () => bo,
```

#### 562. `bundles/bloxd.io/main.js` (Changed code · before: `L13430` → after: `L13505-L13507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13505-L13507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L13505-L13507) · [Before (L13430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L13430)

```diff
-             Zd: () => Gx,
+             Yc: () => go,
+             Z: () => zg,
+             Zc: () => Cp,
```

#### 563. `bundles/bloxd.io/main.js` (Changed code · before: `L13434-L13443` → after: `L13512-L13518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13512-L13518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L13512-L13518) · [Before (L13434-L13443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L13434-L13443)

```diff
-             ce: () => ux,
-             db: () => Px,
-             dc: () => TE,
-             e: () => PE,
-             eb: () => jE,
-             ed: () => Wx,
-             f: () => mE,
-             fb: () => lE,
-             fc: () => BE,
-             ib: () => IE,
+             d: () => Co,
+             ec: () => To,
+             fd: () => Lp,
+             gb: () => Uo,
+             h: () => ho,
+             hb: () => Po,
+             hd: () => Hp,
```

#### 564. `bundles/bloxd.io/main.js` (Changed code · before: `L13448-L13451` → after: `L13521-L13524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13521-L13524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L13521-L13524) · [Before (L13448-L13451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L13448-L13451)

```diff
-             lc: () => KE,
-             m: () => UE,
-             mb: () => VE,
-             nd: () => jx,
+             l: () => Yo,
+             lb: () => wo,
+             mc: () => vo,
+             md: () => Ro,
```

#### 565. `bundles/bloxd.io/main.js` (Changed code · before: `L13455-L13457` → after: `L13529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L13529) · [Before (L13455-L13457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L13455-L13457)

```diff
-             pd: () => gx,
-             q: () => yE,
-             r: () => iE,
+             qd: () => kp,
```

#### 566. `bundles/bloxd.io/main.js` (Changed code · before: `L13461-L13464` → after: `L13532-L13535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13532-L13535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L13532-L13535) · [Before (L13461-L13464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L13461-L13464)

```diff
-             tc: () => SE,
-             td: () => Dx,
-             u: () => dx,
-             wb: () => WE,
+             tb: () => np,
+             ud: () => Fp,
+             v: () => Ko,
+             vc: () => wp,
```

#### 567. `bundles/bloxd.io/main.js` (Changed code · before: `L13466` → after: `L13537-L13539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13537-L13539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L13537-L13539) · [Before (L13466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L13466)

```diff
-             xd: () => Mx,
+             wd: () => Ep,
+             xb: () => pg,
+             xc: () => Zo,
```

#### 568. `bundles/bloxd.io/main.js` (Changed code · before: `L13468-L13469` → after: `L13541-L13542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13541-L13542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L13541-L13542) · [Before (L13468-L13469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L13468-L13469)

```diff
-             yb: () => OE,
-             yc: () => Ux
+             yd: () => Gp,
+             z: () => rp
```

#### 569. `bundles/bloxd.io/main.js` (Changed code · before: `L13471-L13472` → after: `L13544-L13545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13544-L13545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L13544-L13545) · [Before (L13471-L13472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L13471-L13472)

```diff
-           var Kx = Hx(473),
-             rx = Hx(480),
+           var Zp = gp(448),
+             Tp = gp(455),
```

#### 570. `bundles/bloxd.io/main.js` (Changed code · before: `L13474-L13480` → after: `L13547-L13553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13547-L13553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L13547-L13553) · [Before (L13474-L13480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L13474-L13480)

```diff
-             Bx = Hx(707),
-             ox = Hx(712),
-             fx = Hx(735),
-             cx = Hx(720),
-             Tx = Hx(727),
-             px = Hx(730),
-             hx = Hx(452);
+             Op = gp(738),
+             Dp = gp(747),
+             ap = gp(776),
+             Bp = gp(756),
+             Ip = gp(762),
+             lp = gp(767),
+             bp = gp(432);
```

#### 571. `bundles/bloxd.io/main.js` (Changed code · before: `L13487` → after: `L13560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L13560) · [Before (L13487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L13487)

```diff
-             return Hx > 0 ? `${Hx}:${jx(Kx)}:${jx(rx)}` : `${Kx}:${jx(rx)}`
+             return gp > 0 ? `${gp}:${Cp(Zp)}:${Cp(Tp)}` : `${Zp}:${Cp(Tp)}`
```

#### 572. `bundles/bloxd.io/main.js` (Changed code · before: `L13532` → after: `L13605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L13605) · [Before (L13532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L13532)

```diff
-             return null !== (Hx = ux(Ex)) && void 0 !== Hx ? Hx : `item:${Gx(xx)}`
+             return null !== (gp = Vp(op)) && void 0 !== gp ? gp : `item:${dp(pp)}`
```

#### 573. `bundles/bloxd.io/main.js` (Changed code · before: `L13559` → after: `L13632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L13632) · [Before (L13559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L13559)

```diff
-           Qx.map((xx => `${xx} Torch`));
+           yp.map((pp => `${pp} Torch`));
```

#### 574. `bundles/bloxd.io/main.js` (Changed code · before: `L13563` → after: `L13636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L13636) · [Before (L13563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L13563)

```diff
-             return "rock" === xx.heldToolType ? xx.harvestLevel > (null !== (Ex = xx.heldToolLevel) && void 0 !== Ex ? Ex : 0) : "rock" === xx.blockHarvestType && 0 !== xx.blockHarvestLevel
+             return "rock" === pp.heldToolType ? pp.harvestLevel > (null !== (op = pp.heldToolLevel) && void 0 !== op ? op : 0) : "rock" === pp.blockHarvestType && 0 !== pp.blockHarvestLevel
```

#### 575. `bundles/bloxd.io/main.js` (Changed code · before: `L13565` → after: `L13638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L13638) · [Before (L13565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L13565)

```diff
-           const wx = ["Wood Spade", "Stone Spade", "Iron Spade", "Gold Spade", "Diamond Spade", ...Kx.i.map((xx => `${xx} Spade`))],
+           const Jp = ["Wood Spade", "Stone Spade", "Iron Spade", "Gold Spade", "Diamond Spade", ...Zp.l.map((pp => `${pp} Spade`))],
```

#### 576. `bundles/bloxd.io/main.js` (Changed code · before: `L13577` → after: `L13650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L13650) · [Before (L13577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L13577)

```diff
-           const yx = new ox.b({
+           const Gp = new Dp.d({
```

#### 577. `bundles/bloxd.io/main.js` (Changed code · before: `L13590` → after: `L13663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L13663) · [Before (L13590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L13590)

```diff
-             return xx === Ex ? 0 !== xx || 0 !== Ex || 1 / xx === 1 / Ex : xx !== xx && Ex !== Ex
+             return pp === op ? 0 !== pp || 0 !== op || 1 / pp === 1 / op : pp !== pp && op !== op
```

#### 578. `bundles/bloxd.io/main.js` (Changed code · before: `L13617` → after: `L13690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L13690) · [Before (L13617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L13617)

```diff
-             return Number.isInteger(Ex) && Ex >= 0 && Ex < 1e16 ? Ex : null
+             return Number.isInteger(op) && op >= 0 && op < 1e16 ? op : null
```

#### 579. `bundles/bloxd.io/main.js` (Changed code · before: `L13641` → after: `L13714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L13714) · [Before (L13641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L13641)

```diff
-               content: null !== xx && void 0 !== xx ? xx : "",
+               content: null !== pp && void 0 !== pp ? pp : "",
```

#### 580. `bundles/bloxd.io/main.js` (Changed code · before: `L13664` → after: `L13737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L13737) · [Before (L13664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L13664)

```diff
-             return `${xx} Spawn Orb`
+             return `${pp} Spawn Orb`
```

#### 581. `bundles/bloxd.io/main.js` (Changed code · before: `L13668` → after: `L13741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L13741) · [Before (L13668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L13668)

```diff
-             return `${xx} Spawner Block`
+             return `${pp} Spawner Block`
```

#### 582. `bundles/bloxd.io/main.js` (Changed code · before: `L13672` → after: `L13745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L13745) · [Before (L13672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L13672)

```diff
-             return `Caught Mob ${xx.replaceAll(" ","_")} ${Sx(Ex)}`
+             return `Caught Mob ${pp.replaceAll(" ","_")} ${Up(op)}`
```

#### 583. `bundles/bloxd.io/main.js` (Changed code · before: `L13686` → after: `L13759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L13759) · [Before (L13686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L13686)

```diff
-             return cE[xx] ? cE[xx] : `${xx} Painting`
+             return Io[pp] ? Io[pp] : `${pp} Painting`
```

#### 584. `bundles/bloxd.io/main.js` (Changed code · before: `L13719` → after: `L13792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L13792) · [Before (L13719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L13719)

```diff
-             return Hx % 24 === 0 ? Kx : new Intl.ListFormat(xx).format([Kx, YE(xx, "hour", Hx % 24)])
+             return gp % 24 === 0 ? Zp : new Intl.ListFormat(pp).format([Zp, ro(pp, "hour", gp % 24)])
```

#### 585. `bundles/bloxd.io/main.js` (Changed code · before: `L13746` → after: `L13819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L13819) · [Before (L13746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L13746)

```diff
-             return Ex in cx.v && (Ex === cx.b || (0, Bx.c)(xx))
+             return op in Bp.r && (op === Bp.c || (0, Op.e)(pp))
```

#### 586. `bundles/bloxd.io/main.js` (Changed code · before: `L13760` → after: `L13833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L13833) · [Before (L13760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L13760)

```diff
-               return xx > 0 && xx < Ex ? xx : (xx % Ex + Ex) % Ex
+               return pp > 0 && pp < op ? pp : (pp % op + op) % op
```

#### 587. `bundles/bloxd.io/main.js` (Changed code · before: `L13772` → after: `L13845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L13845) · [Before (L13772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L13772)

```diff
-               Kx.min = xx, Kx.max = "excludeMax" === Hx ? Ex : Ex + 1;
+               Zp.min = pp, Zp.max = "excludeMax" === gp ? op : op + 1;
```

#### 588. `bundles/bloxd.io/main.js` (Changed code · before: `L13841` → after: `L13914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L13914) · [Before (L13841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L13841)

```diff
-           Tx.j.CHAT_MSG, Tx.j.CHAT_MSG, Tx.j.PLAYER_JOIN, Tx.j.PLAYER_REPORT, Tx.j.PLAYER_NAME_CHANGE, Tx.j.ADMIN_ACTIVITY, Tx.j.MODERATION, Tx.j.LOBBY_INFO, Tx.j.TRIBE_NAME, Tx.j.TRIBE_INFO, Tx.j.FACTION_NAME, Tx.j.FACTION_INFO, Tx.j.NAME_TAG, Tx.j.BOOK, Tx.j.BOARD, Tx.j.MULTI_L … [truncated]
+           Ip.i.CHAT_MSG, Ip.i.CHAT_MSG, Ip.i.PLAYER_JOIN, Ip.i.PLAYER_REPORT, Ip.i.PLAYER_NAME_CHANGE, Ip.i.ADMIN_ACTIVITY, Ip.i.MODERATION, Ip.i.LOBBY_INFO, Ip.i.TRIBE_NAME, Ip.i.TRIBE_INFO, Ip.i.FACTION_NAME, Ip.i.FACTION_INFO, Ip.i.NAME_TAG, Ip.i.BOOK, Ip.i.BOARD, Ip.i.MULTI_L … [truncated]
```

#### 589. `bundles/bloxd.io/main.js` (Changed code · before: `L13939` → after: `L14012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L14012) · [Before (L13939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L13939)

```diff
-             return aE[`${Gx(xx)}Team`]
+             return Fo[`${dp(pp)}Team`]
```

#### 590. `bundles/bloxd.io/main.js` (Changed code · before: `L13949` → after: `L14022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L14022) · [Before (L13949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L13949)

```diff
-             const Ex = aE[`${xx}UiText`];
+             const op = Fo[`${pp}UiText`];
```

#### 591. `bundles/bloxd.io/main.js` (Changed code · before: `L13958` → after: `L14031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L14031) · [Before (L13958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L13958)

```diff
-             return null !== (Ex = XE[xx]) && void 0 !== Ex ? Ex : xx
+             return null !== (op = mo[pp]) && void 0 !== op ? op : pp
```

#### 592. `bundles/bloxd.io/main.js` (Changed code · before: `L13991` → after: `L14064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L14064) · [Before (L13991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L13991)

```diff
-             return void 0 === Ex ? xx : `${xx}_${Ex}`
+             return void 0 === op ? pp : `${pp}_${op}`
```

#### 593. `bundles/bloxd.io/main.js` (Changed code · before: `L14006` → after: `L14079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L14079) · [Before (L14006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L14006)

```diff
-             return null !== (Hx = null === xx || void 0 === xx || null === (Kx = xx.attributes) || void 0 === Kx || null === (rx = Kx.customAttributes) || void 0 === rx || null === (vx = rx.enchantments) || void 0 === vx ? void 0 : vx[Ex]) && void 0 !== Hx ? Hx : null
+             return null !== (gp = null === pp || void 0 === pp || null === (Zp = pp.attributes) || void 0 === Zp || null === (Tp = Zp.customAttributes) || void 0 === Tp || null === (zp = Tp.enchantments) || void 0 === zp ? void 0 : zp[op]) && void 0 !== gp ? gp : null
```

#### 594. `bundles/bloxd.io/main.js` (Changed code · before: `L14013` → after: `L14086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L14086) · [Before (L14013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L14013)

```diff
-               if (px.b.includes(xx)) return xx
+               if (lp.d.includes(pp)) return pp
```

#### 595. `bundles/bloxd.io/main.js` (Changed code · before: `L14019` → after: `L14092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L14092) · [Before (L14019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L14019)

```diff
-             return fx.q - px.b.length + px.b.indexOf(xx)
+             return ap.q - lp.d.length + lp.d.indexOf(pp)
```

#### 596. `bundles/bloxd.io/main.js` (Changed code · before: `L14053` → after: `L14126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L14126) · [Before (L14053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L14053)

```diff
-               return Hx <= Ex ? xx + Hx : Kx
+               return gp <= op ? pp + gp : Zp
```

#### 597. `bundles/bloxd.io/main.js` (Changed code · before: `L14088` → after: `L14161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L14161) · [Before (L14088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L14088)

```diff
-             }] : (0, hx.Ab)(xx) ? [xx] : [{
+             }] : (0, bp.wb)(pp) ? [pp] : [{
```

#### 598. `bundles/bloxd.io/main.js` (Changed code · before: `L14100` → after: `L14173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L14173) · [Before (L14100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L14100)

```diff
-             } = null !== Ex && void 0 !== Ex ? Ex : {};
+             } = null !== op && void 0 !== op ? op : {};
```

#### 599. `bundles/bloxd.io/main.js` (Changed code · before: `L14109` → after: `L14182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L14182) · [Before (L14109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L14109)

```diff
-             } = null !== xx && void 0 !== xx ? xx : {};
+             } = null !== pp && void 0 !== pp ? pp : {};
```

#### 600. `bundles/bloxd.io/main.js` (Changed code · before: `L14147` → after: `L14220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L14220) · [Before (L14147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L14147)

```diff
-         }, , , , , (xx, Ex, Hx) => {
+         }, , , , , , , (pp, op, gp) => {
```

#### 601. `bundles/bloxd.io/main.js` (Changed code · before: `L14153-L14154` → after: `L14223-L14227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14223-L14227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L14223-L14227) · [Before (L14153-L14154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L14153-L14154)

```diff
-             i: () => Kx,
-             l: () => ox
+             f: () => Op,
+             g: () => zp,
+             h: () => Tp,
+             l: () => Zp,
+             o: () => Dp
```

#### 602. `bundles/bloxd.io/main.js` (Changed code · before: `L14158` → after: `L14231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L14231) · [Before (L14158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L14158)

```diff
-             vx = Kx.map((xx => `${xx} Boomerang`)),
+             zp = Zp.map((pp => `${pp} Boomerang`)),
```

#### 603. `bundles/bloxd.io/main.js` (Changed code · before: `L14163` → after: `L14236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L14236) · [Before (L14163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L14163)

```diff
-           var Kx = Hx(484);
+           var Zp = gp(463);
```

#### 604. `bundles/bloxd.io/main.js` (Changed code · before: `L14165` → after: `L14238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L14238) · [Before (L14165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L14165)

```diff
-             EPSILON: Hx(493),
+             EPSILON: gp(469),
```

#### 605. `bundles/bloxd.io/main.js` (Changed code · before: `L14168-L14185` → after: `L14241-L14258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14241-L14258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L14241-L14258) · [Before (L14168-L14185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L14168-L14185)

```diff
-             clone: Hx(495),
-             angle: Hx(503),
-             KP: Hx(509),
-             copy: Hx(525),
-             set: Hx(534),
-             equals: Hx(540),
-             exactEquals: Hx(542),
-             add: Hx(546),
-             subtract: Hx(551),
-             sub: Hx(560),
-             multiply: Hx(563),
-             mul: Hx(572),
-             divide: Hx(578),
-             div: Hx(581),
-             min: Hx(583),
-             max: Hx(587),
- ... (2 more removed lines; see GitHub link above)
+             clone: gp(477),
+             angle: gp(480),
+             fb: gp(484),
+             copy: gp(500),
+             set: gp(504),
+             equals: gp(510),
+             exactEquals: gp(519),
+             add: gp(527),
+             subtract: gp(533),
+             sub: gp(541),
+             multiply: gp(545),
+             mul: gp(553),
+             divide: gp(561),
+             div: gp(563),
+             min: gp(572),
+             max: gp(575),
+ ... (2 more added lines; see GitHub link above)
```

#### 606. `bundles/bloxd.io/main.js` (Changed code · before: `L14187-L14210` → after: `L14260-L14283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14260-L14283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L14260-L14283) · [Before (L14187-L14210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L14187-L14210)

```diff
-             scale: Hx(600),
-             jP: Hx(604),
-             distance: Hx(611),
-             aB: Hx(618),
-             squaredDistance: Hx(623),
-             sqrDist: Hx(626),
-             length: Hx(633),
-             len: Hx(637),
-             squaredLength: Hx(643),
-             YP: Hx(648),
-             SP: Hx(653),
-             inverse: Hx(655),
-             normalize: Hx(515),
-             dot: Hx(522),
-             cross: Hx(662),
-             lerp: Hx(669),
- ... (8 more removed lines; see GitHub link above)
+             scale: gp(602),
+             Kb: gp(610),
+             distance: gp(615),
+             Wa: gp(623),
+             squaredDistance: gp(631),
+             sqrDist: gp(638),
+             length: gp(646),
+             len: gp(649),
+             squaredLength: gp(654),
+             Nb: gp(656),
+             pj: gp(664),
+             inverse: gp(669),
+             normalize: gp(486),
+             dot: gp(493),
+             cross: gp(676),
+             lerp: gp(684),
+ ... (8 more added lines; see GitHub link above)
```

#### 607. `bundles/bloxd.io/main.js` (Changed code · before: `L14212` → after: `L14285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L14285) · [Before (L14212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L14212)

```diff
-         }, , , , xx => {
+         }, , , , , , , , pp => {
```

#### 608. `bundles/bloxd.io/main.js` (Changed code · before: `L14217` → after: `L14290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L14290) · [Before (L14217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L14217)

```diff
-         }, , , , , , , , , xx => {
+         }, , , , , , pp => {
```

#### 609. `bundles/bloxd.io/main.js` (Changed code · before: `L14219` → after: `L14292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L14292) · [Before (L14219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L14219)

```diff
-         }, , xx => {
+         }, , , , , , , , pp => {
```

#### 610. `bundles/bloxd.io/main.js` (Changed code · before: `L14224` → after: `L14297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L14297) · [Before (L14224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L14224)

```diff
-         }, , , , , , , , (xx, Ex, Hx) => {
+         }, , , (pp, op, gp) => {
```

#### 611. `bundles/bloxd.io/main.js` (Changed code · before: `L14232-L14235` → after: `L14305-L14308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14305-L14308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L14305-L14308) · [Before (L14232-L14235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L14232-L14235)

```diff
-           var Kx = Hx(509),
-             rx = Hx(515),
-             vx = Hx(522)
-         }, , , , , , xx => {
+           var Zp = gp(484),
+             Tp = gp(486),
+             zp = gp(493)
+         }, , , , pp => {
```

#### 612. `bundles/bloxd.io/main.js` (Changed code · before: `L14240` → after: `L14313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L14313) · [Before (L14240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L14240)

```diff
-         }, , , , , , xx => {
+         }, , pp => {
```

#### 613. `bundles/bloxd.io/main.js` (Changed code · before: `L14253` → after: `L14326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L14326) · [Before (L14253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L14253)

```diff
-         }, , , xx => {
+         }, , , , , , , pp => {
```

#### 614. `bundles/bloxd.io/main.js` (Changed code · before: `L14257` → after: `L14330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L14330) · [Before (L14257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L14257)

```diff
-         }, , , , , , , , , xx => {
+         }, , , , pp => {
```

#### 615. `bundles/bloxd.io/main.js` (Changed code · before: `L14271-L14272` → after: `L14344-L14345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14344-L14345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L14344-L14345) · [Before (L14271-L14272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L14271-L14272)

```diff
-           var Kx = Hx(493)
-         }, , xx => {
+           var Zp = gp(469)
+         }, , , , , , , , , pp => {
```

#### 616. `bundles/bloxd.io/main.js` (Changed code · before: `L14276` → after: `L14349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L14349) · [Before (L14276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L14276)

```diff
-         }, , , , xx => {
+         }, , , , , , , , pp => {
```

#### 617. `bundles/bloxd.io/main.js` (Changed code · before: `L14280` → after: `L14353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L14353) · [Before (L14280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L14280)

```diff
-         }, , , , , xx => {
+         }, , , , , , pp => {
```

#### 618. `bundles/bloxd.io/main.js` (Changed code · before: `L14284-L14286` → after: `L14357-L14359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14357-L14359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L14357-L14359) · [Before (L14284-L14286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L14284-L14286)

```diff
-         }, , , , , , , , , (xx, Ex, Hx) => {
-           xx.exports = Hx(551)
-         }, , , xx => {
+         }, , , , , , , , (pp, op, gp) => {
+           pp.exports = gp(533)
+         }, , , , pp => {
```

#### 619. `bundles/bloxd.io/main.js` (Changed code · before: `L14290-L14292` → after: `L14363-L14365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14363-L14365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L14363-L14365) · [Before (L14290-L14292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L14290-L14292)

```diff
-         }, , , , , , , , , (xx, Ex, Hx) => {
-           xx.exports = Hx(563)
-         }, , , , , , xx => {
+         }, , , , , , , , (pp, op, gp) => {
+           pp.exports = gp(545)
+         }, , , , , , , , pp => {
```

#### 620. `bundles/bloxd.io/main.js` (Changed code · before: `L14296-L14298` → after: `L14369-L14371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14369-L14371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L14369-L14371) · [Before (L14296-L14298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L14296-L14298)

```diff
-         }, , , (xx, Ex, Hx) => {
-           xx.exports = Hx(578)
-         }, , xx => {
+         }, , (pp, op, gp) => {
+           pp.exports = gp(561)
+         }, , , , , , , , , pp => {
```

#### 621. `bundles/bloxd.io/main.js` (Changed code · before: `L14302` → after: `L14375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L14375) · [Before (L14302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L14302)

```diff
-         }, , , , xx => {
+         }, , , pp => {
```

#### 622. `bundles/bloxd.io/main.js` (Changed code · before: `L14306` → after: `L14379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L14379) · [Before (L14306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L14306)

```diff
-         }, , , xx => {
+         }, , , , , , , , pp => {
```

#### 623. `bundles/bloxd.io/main.js` (Changed code · before: `L14310` → after: `L14383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L14383) · [Before (L14310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L14310)

```diff
-         }, , , xx => {
+         }, , , , , , , , , pp => {
```

#### 624. `bundles/bloxd.io/main.js` (Changed code · before: `L14314` → after: `L14387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L14387) · [Before (L14314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L14314)

```diff
-         }, , , , , xx => {
+         }, , , , , , pp => {
```

#### 625. `bundles/bloxd.io/main.js` (Changed code · before: `L14318` → after: `L14391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L14391) · [Before (L14318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L14318)

```diff
-         }, , xx => {
+         }, , , , pp => {
```

#### 626. `bundles/bloxd.io/main.js` (Changed code · before: `L14322` → after: `L14395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L14395) · [Before (L14322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L14322)

```diff
-         }, , , , xx => {
+         }, , , , , , , , pp => {
```

#### 627. `bundles/bloxd.io/main.js` (Changed code · before: `L14326` → after: `L14399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L14399) · [Before (L14326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L14326)

```diff
-         }, , , , , , , xx => {
+         }, , , , , pp => {
```

#### 628. `bundles/bloxd.io/main.js` (Changed code · before: `L14333-L14335` → after: `L14406-L14408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14406-L14408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L14406-L14408) · [Before (L14333-L14335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L14333-L14335)

```diff
-         }, , , , , , , (xx, Ex, Hx) => {
-           xx.exports = Hx(611)
-         }, , , , , xx => {
+         }, , , , , , , , (pp, op, gp) => {
+           pp.exports = gp(615)
+         }, , , , , , , , pp => {
```

#### 629. `bundles/bloxd.io/main.js` (Changed code · before: `L14342-L14344` → after: `L14415-L14417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14415-L14417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L14415-L14417) · [Before (L14342-L14344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L14342-L14344)

```diff
-         }, , , (xx, Ex, Hx) => {
-           xx.exports = Hx(623)
-         }, , , , , , , xx => {
+         }, , , , , , , (pp, op, gp) => {
+           pp.exports = gp(631)
+         }, , , , , , , , pp => {
```

#### 630. `bundles/bloxd.io/main.js` (Changed code · before: `L14351-L14353` → after: `L14424-L14426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14424-L14426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L14424-L14426) · [Before (L14351-L14353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L14351-L14353)

```diff
-         }, , , , (xx, Ex, Hx) => {
-           xx.exports = Hx(633)
-         }, , , , , , xx => {
+         }, , , (pp, op, gp) => {
+           pp.exports = gp(646)
+         }, , , , , pp => {
```

#### 631. `bundles/bloxd.io/main.js` (Changed code · before: `L14360-L14362` → after: `L14433-L14435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14433-L14435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L14433-L14435) · [Before (L14360-L14362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L14360-L14362)

```diff
-         }, , , , , (xx, Ex, Hx) => {
-           xx.exports = Hx(643)
-         }, , , , , xx => {
+         }, , (pp, op, gp) => {
+           pp.exports = gp(654)
+         }, , , , , , , , pp => {
```

#### 632. `bundles/bloxd.io/main.js` (Changed code · before: `L14366` → after: `L14439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L14439) · [Before (L14366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L14366)

```diff
-         }, , xx => {
+         }, , , , , pp => {
```

#### 633. `bundles/bloxd.io/main.js` (Changed code · before: `L14380` → after: `L14453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L14453) · [Before (L14380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L14380)

```diff
-         }, , , , , , , xx => {
+         }, , , , , , , , pp => {
```

#### 634. `bundles/bloxd.io/main.js` (Changed code · before: `L14387` → after: `L14460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L14460) · [Before (L14387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L14387)

```diff
-         }, , , , , , , xx => {
+         }, , , , , , pp => {
```

#### 635. `bundles/bloxd.io/main.js` (Changed code · before: `L14395` → after: `L14468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L14468) · [Before (L14395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L14395)

```diff
-         }, , , xx => {
+         }, , , , , , , pp => {
```

#### 636. `bundles/bloxd.io/main.js` (Changed code · before: `L14403` → after: `L14476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L14476) · [Before (L14403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L14403)

```diff
-         }, , , , , xx => {
+         }, , , , , , pp => {
```

#### 637. `bundles/bloxd.io/main.js` (Changed code · before: `L14410` → after: `L14483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L14483) · [Before (L14410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L14410)

```diff
-         }, , , xx => {
+         }, , , , , , , pp => {
```

#### 638. `bundles/bloxd.io/main.js` (Changed code · before: `L14425` → after: `L14498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L14498) · [Before (L14425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L14425)

```diff
-         }, , xx => {
+         }, , , , , , , , pp => {
```

#### 639. `bundles/bloxd.io/main.js` (Changed code · before: `L14435` → after: `L14508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L14508) · [Before (L14435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L14435)

```diff
-         }, , xx => {
+         }, , , , , , pp => {
```

#### 640. `bundles/bloxd.io/main.js` (Changed code · before: `L14445` → after: `L14518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L14518) · [Before (L14445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L14445)

```diff
-         }, , , , , , xx => {
+         }, , , , pp => {
```

#### 641. `bundles/bloxd.io/main.js` (Changed code · before: `L14455` → after: `L14528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L14528) · [Before (L14455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L14455)

```diff
-         }, , , , , (xx, Ex, Hx) => {
+         }, , (pp, op, gp) => {
```

#### 642. `bundles/bloxd.io/main.js` (Changed code · before: `L14464-L14465` → after: `L14537-L14538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14537-L14538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L14537-L14538) · [Before (L14464-L14465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L14464-L14465)

```diff
-           var Kx = Hx(484)()
-         }, , , , , (xx, Ex, Hx) => {
+           var Zp = gp(463)()
+         }, , , , , , , , (pp, op, gp) => {
```

#### 643. `bundles/bloxd.io/main.js` (Changed code · before: `L14467` → after: `L14540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L14540) · [Before (L14467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L14467)

```diff
-             c: () => Tx,
+             e: () => Ip,
```

#### 644. `bundles/bloxd.io/main.js` (Changed code · before: `L14469-L14473` → after: `L14542-L14546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14542-L14546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L14542-L14546) · [Before (L14469-L14473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L14469-L14473)

```diff
-             i: () => ox,
-             l: () => cx,
-             n: () => Kx,
-             p: () => Bx,
-             r: () => rx
+             j: () => Dp,
+             m: () => Bp,
+             o: () => Zp,
+             r: () => Op,
+             t: () => Tp
```

#### 645. `bundles/bloxd.io/main.js` (Changed code · before: `L14507` → after: `L14580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L14580) · [Before (L14507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L14507)

```diff
-         }, , , , , (xx, Ex, Hx) => {
+         }, , , , , , , , , (pp, op, gp) => {
```

#### 646. `bundles/bloxd.io/main.js` (Changed code · before: `L14509` → after: `L14582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L14582) · [Before (L14509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L14509)

```diff
-             b: () => Kx
+             d: () => Zp
```

#### 647. `bundles/bloxd.io/main.js` (Changed code · before: `L14517-L14518` → after: `L14590-L14591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14590-L14591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L14590-L14591) · [Before (L14517-L14518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L14517-L14518)

```diff
-                 if (void 0 !== Hx[xx]) throw new Error(`Duplicate value found in bi-directional table: ${String(xx)}`);
-                 Hx[xx] = "string" === Ex ? Kx : Number(Kx)
+                 if (void 0 !== gp[pp]) throw new Error(`Duplicate value found in bi-directional table: ${String(pp)}`);
+                 gp[pp] = "string" === op ? Zp : Number(Zp)
```

#### 648. `bundles/bloxd.io/main.js` (Changed code · before: `L14529` → after: `L14602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L14602) · [Before (L14529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L14529)

```diff
-         }, , , , , , , , (xx, Ex, Hx) => {
+         }, , , , , , , , , (pp, op, gp) => {
```

#### 649. `bundles/bloxd.io/main.js` (Changed code · before: `L14531` → after: `L14604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L14604) · [Before (L14531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L14531)

```diff
-             b: () => Px,
+             c: () => jp,
```

#### 650. `bundles/bloxd.io/main.js` (Changed code · before: `L14535-L14536` → after: `L14607-L14610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14607-L14610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L14607-L14610) · [Before (L14535-L14536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L14535-L14536)

```diff
-             l: () => fx,
-             o: () => vx,
+             j: () => Bp,
+             k: () => ap,
+             m: () => zp,
+             n: () => Dp,
```

#### 651. `bundles/bloxd.io/main.js` (Changed code · before: `L14538-L14539` → after: `L14612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L14612) · [Before (L14538-L14539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L14538-L14539)

```diff
-             v: () => Zx,
-             x: () => Kx
+             s: () => Zp
```

#### 652. `bundles/bloxd.io/main.js` (Changed code · before: `L14714` → after: `L14787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L14787) · [Before (L14714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L14714)

```diff
-         }, , , , , , , (xx, Ex, Hx) => {
+         }, , , , , , (pp, op, gp) => {
```

#### 653. `bundles/bloxd.io/main.js` (Changed code · before: `L14731` → after: `L14801-L14802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14801-L14802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L14801-L14802) · [Before (L14731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L14731)

```diff
-             H: () => vx,
+             F: () => Zp,
+             J: () => Tp,
```

#### 654. `bundles/bloxd.io/main.js` (Changed code · before: `L14734` → after: `L14805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L14805) · [Before (L14734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L14734)

```diff
-             O: () => ox,
+             Q: () => jp,
```

#### 655. `bundles/bloxd.io/main.js` (Changed code · before: `L14736` → after: `L14807-L14808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14807-L14808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L14807-L14808) · [Before (L14736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L14736)

```diff
-             V: () => jx,
+             T: () => Bp,
+             X: () => Cp,
```

#### 656. `bundles/bloxd.io/main.js` (Changed code · before: `L14738` → after: `L14810-L14811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14810-L14811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L14810-L14811) · [Before (L14738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L14738)

```diff
-             c: () => Tx,
+             ab: () => rp,
+             b: () => Ip,
```

#### 657. `bundles/bloxd.io/main.js` (Changed code · before: `L14741-L14749` → after: `L14814-L14822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14814-L14822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L14814-L14822) · [Before (L14741-L14749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L14741-L14749)

```diff
-             j: () => Zx,
-             m: () => Rx,
-             q: () => px,
-             t: () => ax,
-             w: () => Yx,
-             x: () => Bx
-           });
-           const Bx = 3e5,
-             ox = 9e5,
+             i: () => qp,
+             k: () => Sp,
+             o: () => lp,
+             s: () => vp,
+             v: () => ip,
+             z: () => Op
+           });
+           const Op = 3e5,
+             Dp = 9e5,
```

#### 658. `bundles/bloxd.io/main.js` (Changed code · before: `L14801` → after: `L14874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L14874) · [Before (L14801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L14801)

```diff
-         }, , , (xx, Ex, Hx) => {
+         }, , , , , (pp, op, gp) => {
```

#### 659. `bundles/bloxd.io/main.js` (Changed code · before: `L14803-L14807` → after: `L14876-L14880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14876-L14880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L14876-L14880) · [Before (L14803-L14807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L14803-L14807)

```diff
-             b: () => fx,
-             e: () => ox,
-             h: () => cx,
-             l: () => vx,
-             n: () => Bx
+             d: () => ap,
+             f: () => Dp,
+             i: () => Bp,
+             m: () => zp,
+             p: () => Op
```

#### 660. `bundles/bloxd.io/main.js` (Changed code · before: `L14809-L14810` → after: `L14882-L14883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14882-L14883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L14882-L14883) · [Before (L14809-L14810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L14809-L14810)

```diff
-           var Kx = Hx(473),
-             rx = Hx(732);
+           var Zp = gp(448),
+             Tp = gp(773);
```

#### 661. `bundles/bloxd.io/main.js` (Changed code · before: `L14814` → after: `L14887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L14887) · [Before (L14814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L14814)

```diff
-             ox = ["Wood", "Iron", "Gold", "Diamond", "Fur", "Military", ...Kx.i, ...Kx.c, ...Kx.l, ...Kx.b],
+             Dp = ["Wood", "Iron", "Gold", "Diamond", "Fur", "Military", ...Zp.l, ...Zp.f, ...Zp.o, ...Zp.e],
```

#### 662. `bundles/bloxd.io/main.js` (Changed code · before: `L14816-L14817` → after: `L14889-L14890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14889-L14890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L14889-L14890) · [Before (L14816-L14817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L14816-L14817)

```diff
-             cx = ["Player", ...rx.n]
-         }, , (xx, Ex, Hx) => {
+             Bp = ["Player", ...Tp.r]
+         }, , , , , , (pp, op, gp) => {
```

#### 663. `bundles/bloxd.io/main.js` (Changed code · before: `L14819` → after: `L14892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L14892) · [Before (L14819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L14819)

```diff
-             c: () => Zx,
+             A: () => lp,
```

#### 664. `bundles/bloxd.io/main.js` (Changed code · before: `L14822-L14823` → after: `L14895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L14895) · [Before (L14822-L14823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L14822-L14823)

```diff
-             l: () => jx,
-             n: () => cx,
+             m: () => Ip,
```

#### 665. `bundles/bloxd.io/main.js` (Changed code · before: `L14826-L14827` → after: `L14898-L14900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14898-L14900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L14898-L14900) · [Before (L14826-L14827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L14826-L14827)

```diff
-             s: () => rx,
-             v: () => px
+             v: () => jp,
+             w: () => ap,
+             x: () => Tp
```

#### 666. `bundles/bloxd.io/main.js` (Changed code · before: `L14914` → after: `L14987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L14987) · [Before (L14914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L14914)

```diff
-             if (0 === Ex.size) throw new Error(`No visible variations for mob type: ${xx}.`);
+             if (0 === op.size) throw new Error(`No visible variations for mob type: ${pp}.`);
```

#### 667. `bundles/bloxd.io/main.js` (Changed code · before: `L14922-L14926` → after: `L14995-L14999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14995-L14999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L14995-L14999) · [Before (L14922-L14926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L14922-L14926)

```diff
-             L: () => hx,
-             O: () => Px,
-             S: () => Zx,
-             i: () => rx,
-             j: () => vx,
+             Q: () => bp,
+             R: () => jp,
+             T: () => qp,
+             g: () => Tp,
+             k: () => zp,
```

#### 668. `bundles/bloxd.io/main.js` (Changed code · before: `L14929-L14930` → after: `L15002-L15003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15002-L15003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L15002-L15003) · [Before (L14929-L14930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L14929-L14930)

```diff
-             u: () => cx,
-             y: () => jx
+             y: () => Bp,
+             z: () => Cp
```

#### 669. `bundles/bloxd.io/main.js` (Changed code · before: `L14932` → after: `L15005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L15005) · [Before (L14932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L14932)

```diff
-           var Kx = Hx(738);
+           var Zp = gp(784);
```

#### 670. `bundles/bloxd.io/main.js` (Changed code · before: `L14953` → after: `L15026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L15026) · [Before (L14953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L14953)

```diff
-             return `${px(xx[0])}|${px(xx[1])}|${px(xx[2])}`
+             return `${lp(pp[0])}|${lp(pp[1])}|${lp(pp[2])}`
```

#### 671. `bundles/bloxd.io/main.js` (Changed code · before: `L14964` → after: `L15037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L15037) · [Before (L14964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L14964)

```diff
-           const Yx = Kx.d * Number(atob("NQ==")) + Number(atob("MTM="));
+           const ip = Zp.e * Number(atob("NQ==")) + Number(atob("MTM="));
```

#### 672. `bundles/bloxd.io/main.js` (Changed code · before: `L14972` → after: `L15045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L15045) · [Before (L14972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L14972)

```diff
-         }, , , (xx, Ex, Hx) => {
+         }, , , , , , , , (pp, op, gp) => {
```

#### 673. `bundles/bloxd.io/main.js` (Changed code · before: `L14974` → after: `L15047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L15047) · [Before (L14974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L14974)

```diff
-             d: () => Kx
+             e: () => Zp
```

#### 674. `bundles/bloxd.io/main.js` (Changed code · before: `L14976-L14977` → after: `L15049-L15050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15049-L15050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L15049-L15050) · [Before (L14976-L14977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L14976-L14977)

```diff
-           const Kx = 888
-         }, , , , (xx, Ex, Hx) => {
+           const Zp = 889
+         }, , , , , , , , (pp, op, gp) => {
```

#### 675. `bundles/bloxd.io/main.js` (Changed code · before: `L14983-L14986` → after: `L15057-L15061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15057-L15061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L15057-L15061) · [Before (L14983-L14986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L14983-L14986)

```diff
-             m: () => jx,
-             p: () => Tx,
-             r: () => Zx,
-             t: () => Px
+             o: () => Dp,
+             q: () => Op,
+             s: () => Up,
+             t: () => bp,
+             x: () => ip
```

#### 676. `bundles/bloxd.io/main.js` (Changed code · before: `L14988-L14989` → after: `L15063-L15064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15063-L15064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L15063-L15064) · [Before (L14988-L14989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L14988-L14989)

```diff
-           var Kx = Hx(746),
-             rx = Hx(468);
+           var Zp = gp(798),
+             Tp = gp(441);
```

#### 677. `bundles/bloxd.io/main.js` (Changed code · before: `L14991` → after: `L15066-L15068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15066-L15068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L15066-L15068) · [Before (L14991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L14991)

```diff
-             Bx = /^[A-Za-z0-9_-]{1,32}$/;
+             Op = "#confirm-",
+             Dp = "#cancel-";
+           const ap = /^[A-Za-z0-9_-]{1,32}$/;
```

#### 678. `bundles/bloxd.io/main.js` (Changed code · before: `L14994` → after: `L15071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L15071) · [Before (L14994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L14994)

```diff
-             return fx((0, rx.Qb)(xx))
+             return Ip((0, Tp.Lb)(pp))
```

#### 679. `bundles/bloxd.io/main.js` (Changed code · before: `L14999` → after: `L15076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L15076) · [Before (L14999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L14999)

```diff
-             return null !== (Ex = null === xx || void 0 === xx ? void 0 : xx.startsWith(Kx.f)) && void 0 !== Ex && Ex
+             return null !== (op = null === pp || void 0 === pp ? void 0 : pp.startsWith(Zp.c)) && void 0 !== op && op
```

#### 680. `bundles/bloxd.io/main.js` (Changed code · before: `L15007` → after: `L15084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L15084) · [Before (L15007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L15007)

```diff
-             return cx((0, rx.Qb)(xx))
+             return lp((0, Tp.Lb)(pp))
```

#### 681. `bundles/bloxd.io/main.js` (Changed code · before: `L15011` → after: `L15088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L15088) · [Before (L15011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L15011)

```diff
-             return Ex && Ex !== vx ? `${Kx.f}|${xx}|${Ex}` : `${Kx.f}|${xx}`
+             return op && op !== zp ? `${Zp.c}|${pp}|${op}` : `${Zp.c}|${pp}`
```

#### 682. `bundles/bloxd.io/main.js` (Changed code · before: `L15015` → after: `L15092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L15092) · [Before (L15015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L15015)

```diff
-             return `classic_${px(xx,Ex)}`
+             return `classic_${jp(pp,op)}`
```

#### 683. `bundles/bloxd.io/main.js` (Changed code · before: `L15029` → after: `L15106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L15106) · [Before (L15029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L15029)

```diff
-               const Hx = (0, rx.Qb)(xx);
+               const gp = (0, Tp.Lb)(pp);
```

#### 684. `bundles/bloxd.io/main.js` (Changed code · before: `L15037` → after: `L15114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L15114) · [Before (L15037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L15037)

```diff
-             return Kx && Kx !== vx ? Kx : null
+             return Zp && Zp !== zp ? Zp : null
```

#### 685. `bundles/bloxd.io/main.js` (Changed code · before: `L15041` → after: `L15118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L15118) · [Before (L15041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L15041)

```diff
-             return `${xx}|${Ex&&Ex!==vx?Ex:vx}|${Hx}`
+             return `${pp}|${op&&op!==zp?op:zp}|${gp}`
```

#### 686. `bundles/bloxd.io/main.js` (Changed code · before: `L15043` → after: `L15120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L15120) · [Before (L15043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L15043)

```diff
-         }, , , , (xx, Ex, Hx) => {
+         }, , , , , , (pp, op, gp) => {
```

#### 687. `bundles/bloxd.io/main.js` (Changed code · before: `L15045` → after: `L15122-L15123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15122-L15123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L15122-L15123) · [Before (L15045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L15045)

```diff
-             d: () => Bx,
+             b: () => Op,
+             c: () => Zp,
```

#### 688. `bundles/bloxd.io/main.js` (Changed code · before: `L15047-L15048` → after: `L15125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L15125) · [Before (L15047-L15048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L15047-L15048)

```diff
-             j: () => vx,
-             l: () => rx
+             g: () => Tp
```

#### 689. `bundles/bloxd.io/main.js` (Changed code · before: `L15056` → after: `L15133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L15133) · [Before (L15056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L15056)

```diff
-         }, , , , , (xx, Ex, Hx) => {
+         }, , , , , , (pp, op, gp) => {
```

#### 690. `bundles/bloxd.io/main.js` (Changed code · before: `L15059-L15062` → after: `L15136-L15138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15136-L15138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L15136-L15138) · [Before (L15059-L15062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L15059-L15062)

```diff
-             g: () => Px,
-             h: () => Tx,
-             k: () => ox,
-             l: () => fx,
+             f: () => jp,
+             i: () => Ip,
+             m: () => Dp,
```

#### 691. `bundles/bloxd.io/main.js` (Changed code · before: `L15064-L15065` → after: `L15140-L15142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15140-L15142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L15140-L15142) · [Before (L15064-L15065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L15064-L15065)

```diff
-             t: () => rx,
-             u: () => vx
+             r: () => Bp,
+             v: () => Tp,
+             w: () => zp
```

#### 692. `bundles/bloxd.io/main.js` (Changed code · before: `L15080` → after: `L15157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L15157) · [Before (L15080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L15080)

```diff
-             return Ex.length >= vx ? Ex : null
+             return op.length >= zp ? op : null
```

#### 693. `bundles/bloxd.io/main.js` (Changed code · before: `L15084` → after: `L15161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L15161) · [Before (L15084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L15084)

```diff
-             return Hx ? `/${xx}/${Ex}/${encodeURIComponent(Hx)}` : `/${xx}/${Ex}`
+             return gp ? `/${pp}/${op}/${encodeURIComponent(gp)}` : `/${pp}/${op}`
```

#### 694. `bundles/bloxd.io/main.js` (Changed code · before: `L15093` → after: `L15170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L15170) · [Before (L15093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L15093)

```diff
-             return xx.urlId ? fx("player", xx.urlId, null !== (Ex = ox(xx.name)) && void 0 !== Ex ? Ex : xx.name) : `/player/${encodeURIComponent(xx.name)}`
+             return pp.urlId ? ap("player", pp.urlId, null !== (op = Dp(pp.name)) && void 0 !== op ? op : pp.name) : `/player/${encodeURIComponent(pp.name)}`
```

#### 695. `bundles/bloxd.io/main.js` (Changed code · before: `L15120-L15122` → after: `L15197-L15199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15197-L15199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L15197-L15199) · [Before (L15120-L15122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L15120-L15122)

```diff
-             C: () => Sx,
-             E: () => jx,
-             H: () => Yx,
+             A: () => lp,
+             B: () => Up,
+             F: () => Cp,
```

#### 696. `bundles/bloxd.io/main.js` (Changed code · before: `L15124-L15127` → after: `L15201-L15205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15201-L15205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L15201-L15205) · [Before (L15124-L15127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L15124-L15127)

```diff
-             M: () => fx,
-             P: () => vx,
-             c: () => Bx,
-             e: () => hx,
+             L: () => qp,
+             N: () => ap,
+             R: () => zp,
+             d: () => Op,
+             f: () => bp,
```

#### 697. `bundles/bloxd.io/main.js` (Changed code · before: `L15130-L15135` → after: `L15208-L15212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15208-L15212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L15208-L15212) · [Before (L15130-L15135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L15130-L15135)

```diff
-             o: () => Tx,
-             p: () => ox,
-             q: () => dx,
-             u: () => Kx,
-             w: () => rx,
-             y: () => px
+             l: () => Ip,
+             n: () => Dp,
+             r: () => rp,
+             v: () => Zp,
+             z: () => Tp
```

#### 698. `bundles/bloxd.io/main.js` (Changed code · before: `L15145` → after: `L15222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L15222) · [Before (L15145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L15145)

```diff
-               return null !== (Kx = null === xx || void 0 === xx ? void 0 : xx[Hx]) && void 0 !== Kx ? Kx : ""
+               return null !== (Zp = null === pp || void 0 === pp ? void 0 : pp[gp]) && void 0 !== Zp ? Zp : ""
```

#### 699. `bundles/bloxd.io/main.js` (Changed code · before: `L15166` → after: `L15243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L15243) · [Before (L15166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L15166)

```diff
-         }, , , , , (xx, Ex, Hx) => {
+         }, , , , , , , , , (pp, op, gp) => {
```

#### 700. `bundles/bloxd.io/main.js` (Changed code · before: `L15168` → after: `L15245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L15245) · [Before (L15168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L15168)

```diff
-             d: () => Kx
+             b: () => Zp
```

#### 701. `bundles/bloxd.io/main.js` (Changed code · before: `L15203` → after: `L15280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L15280) · [Before (L15203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L15203)

```diff
-         }, , , , , (xx, Ex, Hx) => {
+         }, , , , , , (pp, op, gp) => {
```

#### 702. `bundles/bloxd.io/main.js` (Changed code · before: `L15205-L15207` → after: `L15282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L15282) · [Before (L15205-L15207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L15205-L15207)

```diff
-             A: () => vx.n,
-             C: () => ux,
-             D: () => Yx,
+             B: () => zp.i,
```

#### 703. `bundles/bloxd.io/main.js` (Changed code · before: `L15209-L15210` → after: `L15284-L15287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15284-L15287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L15284-L15287) · [Before (L15209-L15210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L15209-L15210)

```diff
-             I: () => Sx,
-             M: () => jx,
+             G: () => ip,
+             J: () => rp,
+             K: () => Up,
+             L: () => Cp,
```

#### 704. `bundles/bloxd.io/main.js` (Changed code · before: `L15212-L15213` → after: `L15289-L15291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15289-L15291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L15289-L15291) · [Before (L15212-L15213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L15212-L15213)

```diff
-             R: () => Gx,
-             e: () => ox,
+             Q: () => dp,
+             c: () => Dp,
+             g: () => ap,
```

#### 705. `bundles/bloxd.io/main.js` (Changed code · before: `L15216-L15221` → after: `L15294-L15298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15294-L15298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L15294-L15298) · [Before (L15216-L15221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L15216-L15221)

```diff
-             p: () => Px,
-             q: () => hx,
-             t: () => Zx,
-             u: () => cx,
-             y: () => px,
-             z: () => Bx
+             m: () => bp,
+             o: () => qp,
+             s: () => Bp,
+             w: () => lp,
+             x: () => Op
```

#### 706. `bundles/bloxd.io/main.js` (Changed code · before: `L15223` → after: `L15300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L15300) · [Before (L15223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L15223)

```diff
-           var Kx = Hx(118),
+           var Zp = gp(115),
```

#### 707. `bundles/bloxd.io/main.js` (Changed code · before: `L15225` → after: `L15302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L15302) · [Before (L15225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L15225)

```diff
-             vx = Hx(784);
+             zp = gp(839);
```

#### 708. `bundles/bloxd.io/main.js` (Changed code · before: `L15229` → after: `L15306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L15306) · [Before (L15229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L15229)

```diff
-             return null !== (xx = navigator.gpu) && void 0 !== xx ? xx : null
+             return null !== (pp = navigator.gpu) && void 0 !== pp ? pp : null
```

#### 709. `bundles/bloxd.io/main.js` (Changed code · before: `L15233` → after: `L15310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L15310) · [Before (L15233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L15233)

```diff
-               return xx ? await (0, vx.j)(xx) : null
+               return pp ? await (0, zp.h)(pp) : null
```

#### 710. `bundles/bloxd.io/main.js` (Changed code · before: `L15235` → after: `L15312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L15312) · [Before (L15235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L15235)

```diff
-               return console.error(`Couldn't get a WebGPU adapter to ${Ex}.`, Hx), null
+               return console.error(`Couldn't get a WebGPU adapter to ${op}.`, gp), null
```

#### 711. `bundles/bloxd.io/main.js` (Changed code · before: `L15257` → after: `L15334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L15334) · [Before (L15257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L15257)

```diff
-             let Kx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null !== (Ex = null === (Hx = globalThis.navigator) || void 0 === Hx ? void 0 : Hx.userAgent) && void 0 !== Ex ? Ex : "";
+             let Zp = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null !== (op = null === (gp = globalThis.navigator) || void 0 === gp ? void 0 : gp.userAgent) && void 0 !== op ? op : "";
```

#### 712. `bundles/bloxd.io/main.js` (Changed code · before: `L15263` → after: `L15340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L15340) · [Before (L15263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L15263)

```diff
-             let Kx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null !== (Ex = null === (Hx = globalThis.navigator) || void 0 === Hx ? void 0 : Hx.userAgent) && void 0 !== Ex ? Ex : "";
+             let Zp = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null !== (op = null === (gp = globalThis.navigator) || void 0 === gp ? void 0 : gp.userAgent) && void 0 !== op ? op : "";
```

#### 713. `bundles/bloxd.io/main.js` (Changed code · before: `L15273` → after: `L15350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L15350) · [Before (L15273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L15273)

```diff
-             let Kx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null !== (Ex = null === (Hx = globalThis.navigator) || void 0 === Hx ? void 0 : Hx.userAgent) && void 0 !== Ex ? Ex : "";
+             let Zp = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null !== (op = null === (gp = globalThis.navigator) || void 0 === gp ? void 0 : gp.userAgent) && void 0 !== op ? op : "";
```

#### 714. `bundles/bloxd.io/main.js` (Changed code · before: `L15283` → after: `L15360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L15360) · [Before (L15283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L15283)

```diff
-         }, , , , , , , , (xx, Ex, Hx) => {
+         }, , , , , (pp, op, gp) => {
```

#### 715. `bundles/bloxd.io/main.js` (Changed code · before: `L15285` → after: `L15362-L15363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15362-L15363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L15362-L15363) · [Before (L15285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L15285)

```diff
-             c: () => Bx,
+             b: () => Op,
+             d: () => zp,
```

#### 716. `bundles/bloxd.io/main.js` (Changed code · before: `L15287-L15289` → after: `L15365-L15366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15365-L15366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L15365-L15366) · [Before (L15287-L15289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L15287-L15289)

```diff
-             f: () => ox,
-             j: () => cx,
-             n: () => rx
+             h: () => Bp,
+             i: () => Tp
```

#### 717. `bundles/bloxd.io/main.js` (Changed code · before: `L15291` → after: `L15368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L15368) · [Before (L15291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L15291)

```diff
-           var Kx = Hx(792);
+           var Zp = gp(843);
```

#### 718. `bundles/bloxd.io/main.js` (Changed code · before: `L15298` → after: `L15375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L15375) · [Before (L15298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L15298)

```diff
-               powerPreference: Kx.c
+               powerPreference: Zp.d
```

#### 719. `bundles/bloxd.io/main.js` (Changed code · before: `L15303` → after: `L15380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L15380) · [Before (L15303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L15303)

```diff
-                 powerPreference: Kx.c,
+                 powerPreference: Zp.d,
```

#### 720. `bundles/bloxd.io/main.js` (Changed code · before: `L15319` → after: `L15396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L15396) · [Before (L15319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L15319)

```diff
-               (0, Kx.z)(xx, Ex, Tx)
+               (0, Zp.H)(pp, op, Ip)
```

#### 721. `bundles/bloxd.io/main.js` (Changed code · before: `L15333-L15334` → after: `L15410-L15411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15410-L15411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L15410-L15411) · [Before (L15333-L15334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L15333-L15334)

```diff
-               vendor: null !== (Ex = null === (Hx = xx.info) || void 0 === Hx ? void 0 : Hx.vendor) && void 0 !== Ex ? Ex : "",
-               architecture: null !== (Kx = null === (rx = xx.info) || void 0 === rx ? void 0 : rx.architecture) && void 0 !== Kx ? Kx : ""
+               vendor: null !== (op = null === (gp = pp.info) || void 0 === gp ? void 0 : gp.vendor) && void 0 !== op ? op : "",
+               architecture: null !== (Zp = null === (Tp = pp.info) || void 0 === Tp ? void 0 : Tp.architecture) && void 0 !== Zp ? Zp : ""
```

#### 722. `bundles/bloxd.io/main.js` (Changed code · before: `L15340` → after: `L15417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L15417) · [Before (L15340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L15340)

```diff
-             return /swiftshader/i.test(`${null!==(Ex=null===(Hx=xx.info)||void 0===Hx?void 0:Hx.vendor)&&void 0!==Ex?Ex:""} ${null!==(Kx=null===(rx=xx.info)||void 0===rx?void 0:rx.architecture)&&void 0!==Kx?Kx:""}`)
+             return /swiftshader/i.test(`${null!==(op=null===(gp=pp.info)||void 0===gp?void 0:gp.vendor)&&void 0!==op?op:""} ${null!==(Zp=null===(Tp=pp.info)||void 0===Tp?void 0:Tp.architecture)&&void 0!==Zp?Zp:""}`)
```

#### 723. `bundles/bloxd.io/main.js` (Changed code · before: `L15345` → after: `L15422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L15422) · [Before (L15345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L15345)

```diff
-             return null !== (Ex = null !== (Hx = null === (Kx = xx.info) || void 0 === Kx ? void 0 : Kx.isFallbackAdapter) && void 0 !== Hx ? Hx : xx.isFallbackAdapter) && void 0 !== Ex && Ex
+             return null !== (op = null !== (gp = null === (Zp = pp.info) || void 0 === Zp ? void 0 : Zp.isFallbackAdapter) && void 0 !== gp ? gp : pp.isFallbackAdapter) && void 0 !== op && op
```

#### 724. `bundles/bloxd.io/main.js` (Changed code · before: `L15351` → after: `L15428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L15428) · [Before (L15351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L15351)

```diff
-         }, , , , , , , , (xx, Ex, Hx) => {
+         }, , , , (pp, op, gp) => {
```

#### 725. `bundles/bloxd.io/main.js` (Changed code · before: `L15353-L15358` → after: `L15430-L15437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15430-L15437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L15430-L15437) · [Before (L15353-L15358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L15353-L15358)

```diff
-             D: () => Yx,
-             c: () => Ax,
-             e: () => tx,
-             h: () => ax,
-             i: () => ux,
-             k: () => dx,
+             A: () => dp,
+             E: () => ap,
+             G: () => Sp,
+             H: () => Up,
+             J: () => ip,
+             d: () => Fp,
+             f: () => Rp,
+             j: () => vp,
```

#### 726. `bundles/bloxd.io/main.js` (Changed code · before: `L15362-L15365` → after: `L15441-L15442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15441-L15442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L15441-L15442) · [Before (L15362-L15365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L15362-L15365)

```diff
-             t: () => Gx,
-             w: () => fx,
-             x: () => Rx,
-             z: () => Sx
+             s: () => lp,
+             w: () => Ip
```

#### 727. `bundles/bloxd.io/main.js` (Changed code · before: `L15389` → after: `L15466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L15466) · [Before (L15389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L15389)

```diff
-                     vendor: null !== (Hx = xx.getParameter(null !== (Kx = null === fx || void 0 === fx ? void 0 : fx.UNMASKED_VENDOR_WEBGL) && void 0 !== Kx ? Kx : xx.VENDOR)) && void 0 !== Hx ? Hx : "",
+                     vendor: null !== (gp = pp.getParameter(null !== (Zp = null === ap || void 0 === ap ? void 0 : ap.UNMASKED_VENDOR_WEBGL) && void 0 !== Zp ? Zp : pp.VENDOR)) && void 0 !== gp ? gp : "",
```

#### 728. `bundles/bloxd.io/main.js` (Changed code · before: `L15416` → after: `L15493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L15493) · [Before (L15416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L15416)

```diff
-             return rx ? Kx : void 0
+             return Tp ? Zp : void 0
```

#### 729. `bundles/bloxd.io/main.js` (Changed code · before: `L15443` → after: `L15520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L15520) · [Before (L15443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L15443)

```diff
-             return rx && null !== (xx = Kx) && void 0 !== xx && xx.renderer ? Kx : hx
+             return Tp && null !== (pp = Zp) && void 0 !== pp && pp.renderer ? Zp : bp
```

#### 730. `bundles/bloxd.io/main.js` (Changed code · before: `L15460` → after: `L15537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L15537) · [Before (L15460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L15460)

```diff
-             jx ??= null !== (Ex = null === (Hx = xx.getSupportedExtensions()) || void 0 === Hx ? void 0 : Hx.includes("KHR_parallel_shader_compile")) && void 0 !== Ex ? Ex : null
+             Cp ??= null !== (op = null === (gp = pp.getSupportedExtensions()) || void 0 === gp ? void 0 : gp.includes("KHR_parallel_shader_compile")) && void 0 !== op ? op : null
```

#### 731. `bundles/bloxd.io/main.js` (Changed code · before: `L15480` → after: `L15557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L15557) · [Before (L15480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L15480)

```diff
-         }, , , , , , , (xx, Ex, Hx) => {
+         }, , , , , (pp, op, gp) => {
```

#### 732. `bundles/bloxd.io/main.js` (Changed code · before: `L15498-L15503` → after: `L15575-L15580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15575-L15580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L15575-L15580) · [Before (L15498-L15503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L15498-L15503)

```diff
-           var Kx = Hx(836),
-             rx = Hx(727),
-             vx = Hx(42),
-             Bx = Hx(127),
-             ox = Hx(803),
-             fx = Hx(829);
+           var Zp = gp(886),
+             Tp = gp(762),
+             zp = gp(33),
+             Op = gp(120),
+             Dp = gp(855),
+             ap = gp(878);
```

#### 733. `bundles/bloxd.io/main.js` (Changed code · before: `L15684-L15685` → after: `L15761-L15762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15761-L15762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L15761-L15762) · [Before (L15684-L15685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L15684-L15685)

```diff
-             Zx = rx.V.filter((xx => hx[xx].enabled)),
-             jx = rx.$.filter((xx => Px[xx].enabled)),
+             qp = Tp.X.filter((pp => bp[pp].enabled)),
+             Cp = Tp.ab.filter((pp => jp[pp].enabled)),
```

#### 734. `bundles/bloxd.io/main.js` (Changed code · before: `L15691` → after: `L15768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L15768) · [Before (L15691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L15691)

```diff
-             return rx.w.includes(xx) && hx[xx].enabled
+             return Tp.v.includes(pp) && bp[pp].enabled
```

#### 735. `bundles/bloxd.io/main.js` (Changed code · before: `L15695` → after: `L15772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L15772) · [Before (L15695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L15695)

```diff
-               const Ex = (0, ox.b)();
+               const op = (0, Dp.e)();
```

#### 736. `bundles/bloxd.io/main.js` (Changed code · before: `L15699` → after: `L15776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L15776) · [Before (L15699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L15699)

```diff
-                 return vx.m.setItem(dx, xx), xx
+                 return zp.n.setItem(rp, pp), pp
```

#### 737. `bundles/bloxd.io/main.js` (Changed code · before: `L15705` → after: `L15782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L15782) · [Before (L15705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L15705)

```diff
-                 if (null !== (Hx = null === (Kx = hx[xx]) || void 0 === Kx ? void 0 : Kx.enabled) && void 0 !== Hx && Hx) return Gx(xx) ? vx.m.setItem(dx, xx) : vx.m.removeItem(dx), xx;
+                 if (null !== (gp = null === (Zp = bp[pp]) || void 0 === Zp ? void 0 : Zp.enabled) && void 0 !== gp && gp) return dp(pp) ? zp.n.setItem(rp, pp) : zp.n.removeItem(rp), pp;
```

#### 738. `bundles/bloxd.io/main.js` (Changed code · before: `L15708-L15709` → after: `L15785-L15786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15785-L15786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L15785-L15786) · [Before (L15708-L15709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L15708-L15709)

```diff
-               const rx = vx.m.getItem(dx);
-               if (Gx(rx)) return console.info(`Site used is ${rx}, kept from this tab's entry URL`), rx;
+               const Tp = zp.n.getItem(rp);
+               if (dp(Tp)) return console.info(`Site used is ${Tp}, kept from this tab's entry URL`), Tp;
```

#### 739. `bundles/bloxd.io/main.js` (Changed code · before: `L15715` → after: `L15792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L15792) · [Before (L15715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L15715)

```diff
-               return cx().includes("discord") && !cx().includes("/auth-callback/discord") && (xx = "discord"), (cx().includes("coolmathgames") || Bx.currentUrl.hasSearchParam("coolmath")) && (xx = "coolmathgames"), cx().includes("gx.games") && (xx = "gxGames"), console.info(`Site … [truncated]
+               return Bp().includes("discord") && !Bp().includes("/auth-callback/discord") && (pp = "discord"), (Bp().includes("coolmathgames") || Op.currentUrl.hasSearchParam("coolmath")) && (pp = "coolmathgames"), Bp().includes("gx.games") && (pp = "gxGames"), console.info(`Site … [truncated]
```

#### 740. `bundles/bloxd.io/main.js` (Changed code · before: `L15737` → after: `L15814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L15814) · [Before (L15737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L15737)

```diff
-               return !(px(xx) || -1 !== xx.indexOf("localhost:") || -1 !== xx.indexOf("https://bloxdhop") || -1 !== xx.indexOf("https://www.bloxdhop") || -1 !== xx.indexOf("bloxd.io") || -1 !== xx.indexOf("192.168") || !(0, fx.f)() && (0, Kx.k)(function(xx) {
+               return !(lp(pp) || -1 !== pp.indexOf("localhost:") || -1 !== pp.indexOf("https://bloxdhop") || -1 !== pp.indexOf("https://www.bloxdhop") || -1 !== pp.indexOf("bloxd.io") || -1 !== pp.indexOf("192.168") || !(0, ap.f)() && (0, Zp.o)(function(pp) {
```

#### 741. `bundles/bloxd.io/main.js` (Changed code · before: `L15761` → after: `L15838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L15838) · [Before (L15761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L15761)

```diff
-         }, , , , (xx, Ex, Hx) => {
+         }, , , , , , , (pp, op, gp) => {
```

#### 742. `bundles/bloxd.io/main.js` (Changed code · before: `L15763-L15765` → after: `L15840-L15842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15840-L15842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L15840-L15842) · [Before (L15763-L15765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L15763-L15765)

```diff
-             b: () => fx,
-             c: () => Tx,
-             f: () => cx
+             e: () => ap,
+             h: () => Ip,
+             i: () => Bp
```

#### 743. `bundles/bloxd.io/main.js` (Changed code · before: `L15767-L15768` → after: `L15844-L15845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15844-L15845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L15844-L15845) · [Before (L15767-L15768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L15767-L15768)

```diff
-           var Kx = Hx(808),
-             rx = Hx(816);
+           var Zp = gp(859),
+             Tp = gp(866);
```

#### 744. `bundles/bloxd.io/main.js` (Changed code · before: `L15781-L15783` → after: `L15858-L15860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15858-L15860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L15858-L15860) · [Before (L15781-L15783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L15781-L15783)

```diff
-                 if ("object" !== typeof Ex || null === Ex || !Object.prototype.hasOwnProperty.call(Ex, rx.e)) return null;
-                 const Hx = rx.l.safeParse(Ex[rx.e]);
-                 return Hx.success ? Hx.data : (console.warn(`App bridge: the app's injected hello is invalid: ${Kx.R(Hx.error)}`), null)
+                 if ("object" !== typeof op || null === op || !Object.prototype.hasOwnProperty.call(op, Tp.b)) return null;
+                 const gp = Tp.e.safeParse(op[Tp.b]);
+                 return gp.success ? gp.data : (console.warn(`App bridge: the app's injected hello is invalid: ${Zp.$(gp.error)}`), null)
```

#### 745. `bundles/bloxd.io/main.js` (Changed code · before: `L15810` → after: `L15887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L15887) · [Before (L15810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L15810)

```diff
-         }, , , , , (xx, Ex, Hx) => {
+         }, , , , (pp, op, gp) => {
```

#### 746. `bundles/bloxd.io/main.js` (Changed code · before: `L15812-L15816` → after: `L15889-L15890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15889-L15890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L15889-L15890) · [Before (L15812-L15816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L15812-L15816)

```diff
-             b: () => jH,
-             c: () => LE,
-             e: () => UE,
-             i: () => SH,
-             k: () => xH,
+             d: () => rg,
+             h: () => to,
```

#### 747. `bundles/bloxd.io/main.js` (Changed code · before: `L15818-L15819` → after: `L15892-L15893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15892-L15893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L15892-L15893) · [Before (L15818-L15819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L15818-L15819)

```diff
-             p: () => zE,
-             s: () => oH,
+             o: () => Vg,
+             r: () => Zg,
```

#### 748. `bundles/bloxd.io/main.js` (Changed code · before: `L15821-L15822` → after: `L15895-L15896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15895-L15896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L15895-L15896) · [Before (L15821-L15822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L15821-L15822)

```diff
-             v: () => FE,
-             y: () => PH,
+             w: () => No,
+             A: () => Ig,
```

#### 749. `bundles/bloxd.io/main.js` (Changed code · before: `L15824-L15826` → after: `L15898-L15901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15898-L15901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L15898-L15901) · [Before (L15824-L15826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L15824-L15826)

```diff
-             F: () => WE,
-             I: () => pH,
-             M: () => KH,
+             G: () => Xo,
+             H: () => ig,
+             J: () => Po,
+             N: () => fo,
```

#### 750. `bundles/bloxd.io/main.js` (Changed code · before: `L15828-L15830` → after: `L15903-L15904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15903-L15904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L15903-L15904) · [Before (L15828-L15830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L15828-L15830)

```diff
-             R: () => gx,
-             V: () => HH,
-             Z: () => aH,
+             U: () => Og,
+             X: () => Sg,
```

#### 751. `bundles/bloxd.io/main.js` (Changed code · before: `L15832` → after: `L15906-L15907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15906-L15907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L15906-L15907) · [Before (L15832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L15832)

```diff
-             db: () => iE,
+             ab: () => zg,
+             eb: () => Fg,
```

#### 752. `bundles/bloxd.io/main.js` (Changed code · before: `L15835-L15836` → after: `L15910-L15913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15910-L15913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L15910-L15913) · [Before (L15835-L15836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L15835-L15836)

```diff
-             nb: () => CE,
-             ob: () => ME
+             mb: () => Go,
+             qb: () => bg,
+             sb: () => og,
+             wb: () => xo
```

#### 753. `bundles/bloxd.io/main.js` (Changed code · before: `L15865` → after: `L15942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L15942) · [Before (L15865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L15865)

```diff
-               const rx = Hx?.Parent ? new vx : this;
+               const Tp = gp?.Parent ? new zp : this;
```

#### 754. `bundles/bloxd.io/main.js` (Changed code · before: `L15888` → after: `L15965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L15965) · [Before (L15888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L15888)

```diff
-               super(`Encountered unidirectional transform during encode: ${xx}`), this.name = "ZodEncodeError"
+               super(`Encountered unidirectional transform during encode: ${pp}`), this.name = "ZodEncodeError"
```

#### 755. `bundles/bloxd.io/main.js` (Changed code · before: `L16036` → after: `L16113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L16113) · [Before (L16036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L16036)

```diff
-             return "string" === typeof xx ? xx : xx?.message
+             return "string" === typeof pp ? pp : pp?.message
```

#### 756. `bundles/bloxd.io/main.js` (Changed code · before: `L16074` → after: `L16151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L16151) · [Before (L16074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L16074)

```diff
-             for (const Kx of Hx) "number" === typeof Kx ? Ex.push(`[${Kx}]`) : "symbol" === typeof Kx ? Ex.push(`[${JSON.stringify(String(Kx))}]`) : /[^\w$]/.test(Kx) ? Ex.push(`[${JSON.stringify(Kx)}]`) : (Ex.length && Ex.push("."), Ex.push(Kx));
+             for (const Zp of gp) "number" === typeof Zp ? op.push(`[${Zp}]`) : "symbol" === typeof Zp ? op.push(`[${JSON.stringify(String(Zp))}]`) : /[^\w$]/.test(Zp) ? op.push(`[${JSON.stringify(Zp)}]`) : (op.length && op.push("."), op.push(Zp));
```

#### 757. `bundles/bloxd.io/main.js` (Changed code · before: `L16081` → after: `L16158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L16158) · [Before (L16081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L16081)

```diff
-             for (const Kx of Hx) Ex.push(`\u2716 ${Kx.message}`), Kx.path?.length && Ex.push(`  \u2192 at ${qx(Kx.path)}`);
+             for (const Zp of gp) op.push(`\u2716 ${Zp.message}`), Zp.path?.length && op.push(`  \u2192 at ${np(Zp.path)}`);
```

#### 758. `bundles/bloxd.io/main.js` (Changed code · before: `L16326` → after: `L16403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L16403) · [Before (L16326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L16326)

```diff
-               Cx.init(xx, Ex), xx._zod.pattern = [...xx?._zod.bag?.patterns ?? []].pop() ?? (Hx = xx._zod.bag, new RegExp(`^${Hx?`[\\s\\S]{${Hx?.minimum??0},${Hx?.maximum??""}}`:"[\\s\\S]*"}$`)), xx._zod.parse = (Hx, Kx) => {
+               Np.init(pp, op), pp._zod.pattern = [...pp?._zod.bag?.patterns ?? []].pop() ?? (gp = pp._zod.bag, new RegExp(`^${gp?`[\\s\\S]{${gp?.minimum??0},${gp?.maximum??""}}`:"[\\s\\S]*"}$`)), pp._zod.parse = (gp, Zp) => {
```

#### 759. `bundles/bloxd.io/main.js` (Changed code · before: `L16420` → after: `L16497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L16497) · [Before (L16420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L16420)

```diff
-               if (!xx.shape?.[rx]?._zod?.traits?.has("$ZodType")) throw new Error(`Invalid element at key "${rx}": expected a Zod schema`);
+               if (!pp.shape?.[Tp]?._zod?.traits?.has("$ZodType")) throw new Error(`Invalid element at key "${Tp}": expected a Zod schema`);
```

#### 760. `bundles/bloxd.io/main.js` (Changed code · before: `L16531` → after: `L16608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L16608) · [Before (L16531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L16531)

```diff
-                 return new RegExp(`^(${xx.map((xx=>hx(xx.source))).join("|")})$`)
+                 return new RegExp(`^(${pp.map((pp=>bp(pp.source))).join("|")})$`)
```

#### 761. `bundles/bloxd.io/main.js` (Changed code · before: `L16561` → after: `L16638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L16638) · [Before (L16561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L16561)

```diff
-                 if (!Kx || 0 === Object.keys(Kx).length) throw new Error(`Invalid discriminated union option at index "${Ex.options.indexOf(Hx)}"`);
+                 if (!Zp || 0 === Object.keys(Zp).length) throw new Error(`Invalid discriminated union option at index "${op.options.indexOf(gp)}"`);
```

#### 762. `bundles/bloxd.io/main.js` (Changed code · before: `L16574` → after: `L16651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L16651) · [Before (L16574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L16574)

```diff
-                 if (!xx || 0 === xx.size) throw new Error(`Invalid discriminated union option at index "${Ex.options.indexOf(Kx)}"`);
+                 if (!pp || 0 === pp.size) throw new Error(`Invalid discriminated union option at index "${op.options.indexOf(Zp)}"`);
```

#### 763. `bundles/bloxd.io/main.js` (Changed code · before: `L16576` → after: `L16653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L16653) · [Before (L16576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L16576)

```diff
-                   if (Hx.has(Ex)) throw new Error(`Duplicate discriminator value "${String(Ex)}"`);
+                   if (gp.has(op)) throw new Error(`Duplicate discriminator value "${String(op)}"`);
```

#### 764. `bundles/bloxd.io/main.js` (Changed code · before: `L16678` → after: `L16755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L16755) · [Before (L16678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L16678)

```diff
-               xx._zod.values = Kx, xx._zod.pattern = new RegExp(`^(${Hx.filter((xx=>ux.has(typeof xx))).map((xx=>"string"===typeof xx?ax(xx):xx.toString())).join("|")})$`), xx._zod.parse = (Ex, rx) => {
+               pp._zod.values = Zp, pp._zod.pattern = new RegExp(`^(${gp.filter((pp=>Vp.has(typeof pp))).map((pp=>"string"===typeof pp?vp(pp):pp.toString())).join("|")})$`), pp._zod.parse = (op, Tp) => {
```

#### 765. `bundles/bloxd.io/main.js` (Changed code · before: `L16691` → after: `L16768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L16768) · [Before (L16691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L16691)

```diff
-               xx._zod.values = Hx, xx._zod.pattern = new RegExp(`^(${Ex.values.map((xx=>"string"===typeof xx?ax(xx):xx?ax(xx.toString()):String(xx))).join("|")})$`), xx._zod.parse = (Kx, rx) => {
+               pp._zod.values = gp, pp._zod.pattern = new RegExp(`^(${op.values.map((pp=>"string"===typeof pp?vp(pp):pp?vp(pp.toString()):String(pp))).join("|")})$`), pp._zod.parse = (Zp, Tp) => {
```

#### 766. `bundles/bloxd.io/main.js` (Changed code · before: `L16706` → after: `L16783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L16783) · [Before (L16706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L16706)

```diff
-                   return (Bx instanceof Promise ? Bx : Promise.resolve(Bx)).then((xx => (Hx.value = xx, Hx)))
+                   return (Op instanceof Promise ? Op : Promise.resolve(Op)).then((pp => (gp.value = pp, gp)))
```

#### 767. `bundles/bloxd.io/main.js` (Changed code · before: `L16722` → after: `L16799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L16799) · [Before (L16722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L16722)

```diff
-                 return xx ? new RegExp(`^(${hx(xx.source)})?$`) : void 0
+                 return pp ? new RegExp(`^(${bp(pp.source)})?$`) : void 0
```

#### 768. `bundles/bloxd.io/main.js` (Changed code · before: `L16728` → after: `L16805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L16805) · [Before (L16728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L16728)

```diff
-                 return void 0 === xx.value ? xx : Ex.innerType._zod.run(xx, Hx)
+                 return void 0 === pp.value ? pp : op.innerType._zod.run(pp, gp)
```

#### 769. `bundles/bloxd.io/main.js` (Changed code · before: `L16734-L16735` → after: `L16811-L16812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16811-L16812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L16811-L16812) · [Before (L16734-L16735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L16734-L16735)

```diff
-                 return xx ? new RegExp(`^(${hx(xx.source)}|null)$`) : void 0
-               })), Zx(xx._zod, "values", (() => Ex.innerType._zod.values ? new Set([...Ex.innerType._zod.values, null]) : void 0)), xx._zod.parse = (xx, Hx) => null === xx.value ? xx : Ex.innerType._zod.run(xx, Hx)
+                 return pp ? new RegExp(`^(${bp(pp.source)}|null)$`) : void 0
+               })), qp(pp._zod, "values", (() => op.innerType._zod.values ? new Set([...op.innerType._zod.values, null]) : void 0)), pp._zod.parse = (pp, gp) => null === pp.value ? pp : op.innerType._zod.run(pp, gp)
```

#### 770. `bundles/bloxd.io/main.js` (Changed code · before: `L16788` → after: `L16865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L16865) · [Before (L16788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L16788)

```diff
-                 rx = Ex.wp(Kx);
+                 Tp = op.Il(Zp);
```

#### 771. `bundles/bloxd.io/main.js` (Changed code · before: `L16845` → after: `L16922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L16922) · [Before (L16845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L16845)

```diff
-                 return Object.keys(Kx).length ? Kx : void 0
+                 return Object.keys(Zp).length ? Zp : void 0
```

#### 772. `bundles/bloxd.io/main.js` (Changed code · before: `L17081` → after: `L17158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L17158) · [Before (L17081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L17081)

```diff
-               values: Array.isArray(xx) ? xx : [xx],
+               values: Array.isArray(pp) ? pp : [pp],
```

#### 773. `bundles/bloxd.io/main.js` (Changed code · before: `L17139` → after: `L17216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L17216) · [Before (L17139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L17139)

```diff
-               catchValue: "function" === typeof Ex ? Ex : () => Ex
+               catchValue: "function" === typeof op ? op : () => op
```

#### 774. `bundles/bloxd.io/main.js` (Changed code · before: `L17162` → after: `L17239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L17239) · [Before (L17162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L17162)

```diff
-                 wp: Ex,
+                 Il: op,
```

#### 775. `bundles/bloxd.io/main.js` (Changed code · before: `L17167` → after: `L17244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L17244) · [Before (L17167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L17167)

```diff
-         }, , , , , , , , (xx, Ex, Hx) => {
+         }, , , , , , , (pp, op, gp) => {
```

#### 776. `bundles/bloxd.io/main.js` (Changed code · before: `L17171-L17173` → after: `L17250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L17250) · [Before (L17171-L17173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L17171-L17173)

```diff
-             l: () => cx,
-             m: () => Px,
-             n: () => px
+             l: () => lp
```

#### 777. `bundles/bloxd.io/main.js` (Changed code · before: `L17175-L17182` → after: `L17252-L17259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17252-L17259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L17252-L17259) · [Before (L17175-L17182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L17175-L17182)

```diff
-           var Kx = Hx(808),
-             rx = Hx(818),
-             vx = Hx(826);
-           const Bx = Kx.F({
-               safeArea: rx.i,
-               notificationCanAsk: Kx.e(),
-               pushToken: Kx.y(Kx.gb()),
-               privacyOptionsRequired: Kx.y(Kx.e())
+           var Zp = gp(859),
+             Tp = gp(870),
+             zp = gp(873);
+           const Op = Zp.N({
+               safeArea: Tp.j,
+               notificationCanAsk: Zp.l(),
+               pushToken: Zp.H(Zp.mb()),
+               privacyOptionsRequired: Zp.H(Zp.l())
```

#### 778. `bundles/bloxd.io/main.js` (Changed code · before: `L17184-L17189` → after: `L17261-L17266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17261-L17266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L17261-L17266) · [Before (L17184-L17189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L17184-L17189)

```diff
-             ox = Kx.F({
-               protocol: Kx.C(),
-               platform: Kx.l(["ios", "android"]),
-               appVersion: Kx.gb(),
-               build: Kx.gb(),
-               capabilities: Kx.V(Kx.gb(), Kx.C())
+             Dp = Zp.N({
+               protocol: Zp.J(),
+               platform: Zp.u(["ios", "android"]),
+               appVersion: Zp.mb(),
+               build: Zp.mb(),
+               capabilities: Zp.ab(Zp.mb(), Zp.J())
```

#### 779. `bundles/bloxd.io/main.js` (Changed code · before: `L17191-L17192` → after: `L17268-L17269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17268-L17269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L17268-L17269) · [Before (L17191-L17192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L17191-L17192)

```diff
-             fx = Kx.I(Kx.y(vx.f)),
-             cx = Kx.p(ox, {
+             ap = Zp.Q(Zp.H(zp.f)),
+             Bp = Zp.w(Dp, {
```

#### 780. `bundles/bloxd.io/main.js` (Changed code · before: `L17195` → after: `L17272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L17272) · [Before (L17195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L17195)

```diff
-             Tx = Kx.p(ox, {
+             Ip = Zp.w(Dp, {
```

#### 781. `bundles/bloxd.io/main.js` (Changed code · before: `L17199-L17201` → after: `L17276-L17278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17276-L17278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L17276-L17278) · [Before (L17199-L17201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L17199-L17201)

```diff
-             px = Kx.F({
-               protocols: Kx.c(Kx.C()),
-               webVersion: Kx.gb()
+             lp = Zp.N({
+               protocols: Zp.h(Zp.J()),
+               webVersion: Zp.mb()
```

#### 782. `bundles/bloxd.io/main.js` (Changed code · before: `L17209` → after: `L17286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L17286) · [Before (L17209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L17209)

```diff
-         }, , (xx, Ex, Hx) => {
+         }, , , , (pp, op, gp) => {
```

#### 783. `bundles/bloxd.io/main.js` (Changed code · before: `L17211-L17213` → after: `L17288-L17290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17288-L17290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L17288-L17290) · [Before (L17211-L17213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L17211-L17213)

```diff
-             e: () => Bx,
-             g: () => vx,
-             i: () => rx
+             d: () => Op,
+             f: () => zp,
+             j: () => Tp
```

#### 784. `bundles/bloxd.io/main.js` (Changed code · before: `L17215-L17220` → after: `L17292-L17297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17292-L17297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L17292-L17297) · [Before (L17215-L17220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L17215-L17220)

```diff
-           var Kx = Hx(808);
-           const rx = Kx.F({
-               top: Kx.C(),
-               right: Kx.C(),
-               bottom: Kx.C(),
-               left: Kx.C()
+           var Zp = gp(859);
+           const Tp = Zp.N({
+               top: Zp.J(),
+               right: Zp.J(),
+               bottom: Zp.J(),
+               left: Zp.J()
```

#### 785. `bundles/bloxd.io/main.js` (Changed code · before: `L17223-L17224` → after: `L17300-L17301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17300-L17301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L17300-L17301) · [Before (L17223-L17224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L17223-L17224)

```diff
-               setOrientation: Kx.F({
-                 orientation: Kx.l(["portrait", "landscape", "default"])
+               setOrientation: Zp.N({
+                 orientation: Zp.u(["portrait", "landscape", "default"])
```

#### 786. `bundles/bloxd.io/main.js` (Changed code · before: `L17230` → after: `L17307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L17307) · [Before (L17230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L17230)

```diff
-         }, , , , , , , , (xx, Ex, Hx) => {
+         }, , , (pp, op, gp) => {
```

#### 787. `bundles/bloxd.io/main.js` (Changed code · before: `L17232` → after: `L17309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L17309) · [Before (L17232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L17232)

```diff
-             d: () => vx,
+             b: () => zp,
```

#### 788. `bundles/bloxd.io/main.js` (Changed code · before: `L17235-L17239` → after: `L17312-L17316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17312-L17316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L17312-L17316) · [Before (L17235-L17239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L17235-L17239)

```diff
-           var Kx = Hx(808);
-           const rx = Kx.F({
-               token: Kx.gb(),
-               fromRecovery: Kx.e(),
-               accountId: Kx.I(Kx.gb())
+           var Zp = gp(859);
+           const Tp = Zp.N({
+               token: Zp.mb(),
+               fromRecovery: Zp.l(),
+               accountId: Zp.Q(Zp.mb())
```

#### 789. `bundles/bloxd.io/main.js` (Changed code · before: `L17243-L17246` → after: `L17320-L17323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17320-L17323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L17320-L17323) · [Before (L17243-L17246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L17243-L17246)

```diff
-                 params: Kx.F({
-                   token: Kx.y(Kx.gb()),
-                   fromRecovery: Kx.e(),
-                   accountId: Kx.I(Kx.gb())
+                 params: Zp.N({
+                   token: Zp.H(Zp.mb()),
+                   fromRecovery: Zp.l(),
+                   accountId: Zp.Q(Zp.mb())
```

#### 790. `bundles/bloxd.io/main.js` (Changed code · before: `L17248` → after: `L17325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L17325) · [Before (L17248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L17248)

```diff
-                 result: Kx.F({}),
+                 result: Zp.N({}),
```

#### 791. `bundles/bloxd.io/main.js` (Changed code · before: `L17252` → after: `L17329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L17329) · [Before (L17252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L17252)

```diff
-         }, , , (xx, Ex, Hx) => {
+         }, , , , , (pp, op, gp) => {
```

#### 792. `bundles/bloxd.io/main.js` (Changed code · before: `L17272` → after: `L17349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L17349) · [Before (L17272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L17272)

```diff
-         }, , , , , , , (xx, Ex, Hx) => {
+         }, , , , , , , , (pp, op, gp) => {
```

#### 793. `bundles/bloxd.io/main.js` (Changed code · before: `L17274` → after: `L17351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L17351) · [Before (L17274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L17274)

```diff
-             b: () => rx,
+             d: () => Tp,
```

#### 794. `bundles/bloxd.io/main.js` (Changed code · before: `L17278` → after: `L17354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L17354) · [Before (L17278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L17278)

```diff
-             k: () => px,
+             n: () => Ip,
```

#### 795. `bundles/bloxd.io/main.js` (Changed code · before: `L17280-L17285` → after: `L17356-L17362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17356-L17362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L17356-L17362) · [Before (L17280-L17285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L17280-L17285)

```diff
-             q: () => Zx,
-             s: () => fx,
-             w: () => cx
-           });
-           var Kx = Hx(412);
-           const rx = "/__dev/lan-address",
+             r: () => jp,
+             v: () => qp,
+             w: () => ap,
+             x: () => Bp
+           });
+           var Zp = gp(397);
+           const Tp = "/__dev/lan-address",
```

#### 796. `bundles/bloxd.io/main.js` (Changed code · before: `L17293-L17294` → after: `L17370-L17371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17370-L17371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L17370-L17371) · [Before (L17293-L17294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L17293-L17294)

```diff
-               cx = null !== (Ex = null === (Hx = fx.get(vx)) || void 0 === Hx ? void 0 : Hx.trim()) && void 0 !== Ex ? Ex : "",
-               Tx = null !== (Kx = null === (rx = fx.get(Bx)) || void 0 === rx ? void 0 : rx.trim()) && void 0 !== Kx ? Kx : "";
+               Bp = null !== (op = null === (gp = ap.get(zp)) || void 0 === gp ? void 0 : gp.trim()) && void 0 !== op ? op : "",
+               Ip = null !== (Zp = null === (Tp = ap.get(Op)) || void 0 === Tp ? void 0 : Tp.trim()) && void 0 !== Zp ? Zp : "";
```

#### 797. `bundles/bloxd.io/main.js` (Changed code · before: `L17302` → after: `L17379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L17379) · [Before (L17302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L17302)

```diff
-             return `?${new URLSearchParams({[vx]:xx.host,[Bx]:xx.key}).toString()}`
+             return `?${new URLSearchParams({[zp]:pp.host,[Op]:pp.key}).toString()}`
```

#### 798. `bundles/bloxd.io/main.js` (Changed code · before: `L17322` → after: `L17399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L17399) · [Before (L17322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L17322)

```diff
-             let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Kx.b.localDomain,
+             let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Zp.d.localDomain,
```

#### 799. `bundles/bloxd.io/main.js` (Changed code · before: `L17324` → after: `L17401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L17401) · [Before (L17324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L17324)

```diff
-             return null !== Ex && Tx(xx) && px(Ex) ? Ex : xx
+             return null !== op && Ip(pp) && lp(op) ? op : pp
```

#### 800. `bundles/bloxd.io/main.js` (Changed code · before: `L17328` → after: `L17405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L17405) · [Before (L17328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L17328)

```diff
-             let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Kx.b.localDomain,
+             let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Zp.d.localDomain,
```

#### 801. `bundles/bloxd.io/main.js` (Changed code · before: `L17332` → after: `L17409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L17409) · [Before (L17332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L17332)

```diff
-             return Tx(vx) ? `${Px(Ex,Hx)}${xx.slice(vx.length)}` : xx
+             return Ip(zp) ? `${jp(op,gp)}${pp.slice(zp.length)}` : pp
```

#### 802. `bundles/bloxd.io/main.js` (Changed code · before: `L17335-L17336` → after: `L17412-L17413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17412-L17413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L17412-L17413) · [Before (L17335-L17336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L17335-L17336)

```diff
-           String.raw`(?:10(?:\.${jx}){3}|172\.(?:1[6-9]|2\d|3[01])(?:\.${jx}){2}|192\.168(?:\.${jx}){2})`
-         }, , , , (xx, Ex, Hx) => {
+           String.raw`(?:10(?:\.${Cp}){3}|172\.(?:1[6-9]|2\d|3[01])(?:\.${Cp}){2}|192\.168(?:\.${Cp}){2})`
+         }, , (pp, op, gp) => {
```

#### 803. `bundles/bloxd.io/main.js` (Changed code · before: `L17340-L17343` → after: `L17417-L17420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17417-L17420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L17417-L17420) · [Before (L17340-L17343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L17340-L17343)

```diff
-           var Kx = Hx(816),
-             rx = Hx(803),
-             vx = Hx(42),
-             Bx = Hx(127);
+           var Zp = gp(866),
+             Tp = gp(855),
+             zp = gp(33),
+             Op = gp(120);
```

#### 804. `bundles/bloxd.io/main.js` (Changed code · before: `L17348` → after: `L17425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L17425) · [Before (L17348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L17348)

```diff
-               Bx.currentUrl.removeSearchParam(ox), xx ? vx.m.setItem(ox, "1") : vx.m.removeItem(ox)
+               Op.currentUrl.removeSearchParam(Dp), pp ? zp.n.setItem(Dp, "1") : zp.n.removeItem(Dp)
```

#### 805. `bundles/bloxd.io/main.js` (Changed code · before: `L17350-L17351` → after: `L17427-L17428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17427-L17428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L17427-L17428) · [Before (L17350-L17351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L17350-L17351)

```diff
-             const xx = (0, rx.b)();
-             return null !== xx ? (0, Kx.m)(xx, "appCheck") : !!(0, rx.c)() || "1" === vx.m.getItem(ox) && void 0 !== window.ReactNativeWebView
+             const pp = (0, Tp.e)();
+             return null !== pp ? (0, Zp.i)(pp, "appCheck") : !!(0, Tp.h)() || "1" === zp.n.getItem(Dp) && void 0 !== window.ReactNativeWebView
```

#### 806. `bundles/bloxd.io/main.js` (Changed code · before: `L17353` → after: `L17430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L17430) · [Before (L17353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L17353)

```diff
-         }, , , , , , , , , (xx, Ex, Hx) => {
+         }, , (pp, op, gp) => {
```

#### 807. `bundles/bloxd.io/main.js` (Changed code · before: `L17356` → after: `L17434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L17434) · [Before (L17356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L17356)

```diff
-             f: () => cx,
+             g: () => Ip,
```

#### 808. `bundles/bloxd.io/main.js` (Changed code · before: `L17359-L17361` → after: `L17437-L17438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17437-L17438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L17437-L17438) · [Before (L17359-L17361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L17359-L17361)

```diff
-             q: () => Zx,
-             s: () => jx,
-             v: () => Px
+             o: () => Cp,
+             s: () => jp
```

#### 809. `bundles/bloxd.io/main.js` (Changed code · before: `L17363` → after: `L17440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L17440) · [Before (L17363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L17363)

```diff
-           var Kx = Hx(852);
+           var Zp = gp(897);
```

#### 810. `bundles/bloxd.io/main.js` (Changed code · before: `L17380` → after: `L17457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L17457) · [Before (L17380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L17380)

```diff
-             const Ex = `${xx.vendor} ${xx.renderer}`;
+             const op = `${pp.vendor} ${pp.renderer}`;
```

#### 811. `bundles/bloxd.io/main.js` (Changed code · before: `L17385` → after: `L17462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L17462) · [Before (L17385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L17385)

```diff
-             return "vm" === xx || Kx.g.includes(xx)
+             return "vm" === pp || Zp.i.includes(pp)
```

#### 812. `bundles/bloxd.io/main.js` (Changed code · before: `L17395-L17396` → after: `L17472-L17473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17472-L17473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L17472-L17473) · [Before (L17395-L17396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L17395-L17396)

```diff
-             (null !== (Hx = xx.antiAliasing) && void 0 !== Hx ? Hx : Ex.antiAliasing) && Ex.antiAliasing && (rx.antiAliasing = xx.antiAliasing);
-             const vx = null !== (Kx = xx.pixelScale) && void 0 !== Kx ? Kx : Ex.pixelScale;
+             (null !== (gp = pp.antiAliasing) && void 0 !== gp ? gp : op.antiAliasing) && op.antiAliasing && (Tp.antiAliasing = pp.antiAliasing);
+             const zp = null !== (Zp = pp.pixelScale) && void 0 !== Zp ? Zp : op.pixelScale;
```

#### 813. `bundles/bloxd.io/main.js` (Changed code · before: `L17403-L17404` → after: `L17480-L17481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17480-L17481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L17480-L17481) · [Before (L17403-L17404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L17403-L17404)

```diff
-             void 0 !== Ex.antiAliasing && xx.antiAliasing === Px.antiAliasing && (Kx.antiAliasing = null !== (rx = Ex.antiAliasing) && void 0 !== rx ? rx : Hx.antiAliasing);
-             void 0 !== Ex.pixelScale && xx.pixelScale === Px.pixelScale && (Kx.pixelScale = null !== (vx = Ex.pixelScale) && void 0 !== vx ? vx : Hx.pixelScale);
+             void 0 !== op.antiAliasing && pp.antiAliasing === jp.antiAliasing && (Zp.antiAliasing = null !== (Tp = op.antiAliasing) && void 0 !== Tp ? Tp : gp.antiAliasing);
+             void 0 !== op.pixelScale && pp.pixelScale === jp.pixelScale && (Zp.pixelScale = null !== (zp = op.pixelScale) && void 0 !== zp ? zp : gp.pixelScale);
```

#### 814. `bundles/bloxd.io/main.js` (Changed code · before: `L17407` → after: `L17484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L17484) · [Before (L17407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L17407)

```diff
-         }, , , (xx, Ex, Hx) => {
+         }, , , , , , , (pp, op, gp) => {
```

#### 815. `bundles/bloxd.io/main.js` (Changed code · before: `L17413-L17415` → after: `L17492-L17493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17492-L17493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L17492-L17493) · [Before (L17413-L17415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L17413-L17415)

```diff
-             d: () => px,
-             g: () => Sx,
-             k: () => fx,
+             e: () => lp,
+             i: () => Up,
```

#### 816. `bundles/bloxd.io/main.js` (Changed code · before: `L17417-L17418` → after: `L17495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L17495) · [Before (L17417-L17418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L17417-L17418)

```diff
-             o: () => Tx,
-             r: () => Kx,
+             p: () => Bp,
```

#### 817. `bundles/bloxd.io/main.js` (Changed code · before: `L17420` → after: `L17497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L17497) · [Before (L17420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L17420)

```diff
-             v: () => Px,
+             u: () => Zp,
```

#### 818. `bundles/bloxd.io/main.js` (Changed code · before: `L17422` → after: `L17499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L17499) · [Before (L17422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L17422)

```diff
-             z: () => rx
+             x: () => jp
```

#### 819. `bundles/bloxd.io/main.js` (Changed code · before: `L17442` → after: `L17519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L17519) · [Before (L17442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L17442)

```diff
-         }, , (xx, Ex, Hx) => {
+         }, , , , , , , , (pp, op, gp) => {
```

#### 820. `bundles/bloxd.io/main.js` (Changed code · before: `L17445-L17446` → after: `L17522-L17523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17522-L17523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L17522-L17523) · [Before (L17445-L17446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L17445-L17446)

```diff
-             d: () => Kx,
-             g: () => vx
+             g: () => Zp,
+             k: () => zp
```

#### 821. `bundles/bloxd.io/main.js` (Changed code · before: `L17454-L17455` → after: `L17531-L17532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17531-L17532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L17531-L17532) · [Before (L17454-L17455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L17454-L17455)

```diff
-               return Kx.includes(xx) ? xx : null
-             }(xx)) && void 0 !== Ex ? Ex : "all"
+               return Zp.includes(pp) ? pp : null
+             }(pp)) && void 0 !== op ? op : "all"
```

#### 822. `bundles/bloxd.io/main.js` (Changed code · before: `L17457` → after: `L17534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L17534) · [Before (L17457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L17457)

```diff
-         }, , , , , , , , (xx, Ex, Hx) => {
+         }, , , , , , , , , (pp, op, gp) => {
```

#### 823. `bundles/bloxd.io/main.js` (Changed code · before: `L17461` → after: `L17538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L17538) · [Before (L17461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L17461)

```diff
-             D: () => hx,
+             F: () => ap,
```

#### 824. `bundles/bloxd.io/main.js` (Changed code · before: `L17463-L17471` → after: `L17540-L17548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17540-L17548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L17540-L17548) · [Before (L17463-L17471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L17463-L17471)

```diff
-             H: () => px,
-             L: () => Bx,
-             M: () => Yx,
-             N: () => cx,
-             b: () => Gx,
-             e: () => Px,
-             h: () => vx,
-             k: () => Zx,
-             o: () => Tx,
+             J: () => Op,
+             K: () => ip,
+             O: () => Bp,
+             d: () => dp,
+             g: () => jp,
+             j: () => zp,
+             l: () => qp,
+             m: () => Ip,
+             q: () => Cp,
```

#### 825. `bundles/bloxd.io/main.js` (Changed code · before: `L17473-L17474` → after: `L17550-L17551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17550-L17551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L17550-L17551) · [Before (L17473-L17474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L17473-L17474)

```diff
-             w: () => ox,
-             y: () => Sx
+             v: () => Up,
+             z: () => Vp
```

#### 826. `bundles/bloxd.io/main.js` (Changed code · before: `L17476-L17477` → after: `L17553-L17554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17553-L17554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L17553-L17554) · [Before (L17476-L17477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L17476-L17477)

```diff
-           var Kx = Hx(854),
-             rx = Hx(864);
+           var Zp = gp(905),
+             Tp = gp(923);
```

#### 827. `bundles/bloxd.io/main.js` (Changed code · before: `L17479` → after: `L17556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L17556) · [Before (L17479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L17479)

```diff
-             Bx = [...Kx.d, "_unloaded"],
+             Op = [...Zp.g, "_unloaded"],
```

#### 828. `bundles/bloxd.io/main.js` (Changed code · before: `L17495` → after: `L17572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L17572) · [Before (L17495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L17495)

```diff
-             return rx.D.some((Ex => Ex === xx))
+             return Tp.M.some((op => op === pp))
```

#### 829. `bundles/bloxd.io/main.js` (Changed code · before: `L17497` → after: `L17574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L17574) · [Before (L17497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L17497)

```diff
-         }, , (xx, Ex, Hx) => {
+         }, , , , , , , , , (pp, op, gp) => {
```

#### 830. `bundles/bloxd.io/main.js` (Changed code · before: `L17499` → after: `L17576-L17578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17576-L17578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L17576-L17578) · [Before (L17499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L17499)

```diff
-             B: () => HE,
+             $: () => Io,
+             Bb: () => yo,
+             C: () => So,
```

#### 831. `bundles/bloxd.io/main.js` (Changed code · before: `L17501-L17506` → after: `L17580-L17582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17580-L17582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L17580-L17582) · [Before (L17501-L17506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L17501-L17506)

```diff
-             D: () => fx,
-             Db: () => yx,
-             Eb: () => Bx,
-             Fb: () => Dx,
-             G: () => EE,
-             H: () => xE,
+             F: () => ro,
+             Gb: () => ao,
+             Hb: () => tp,
```

#### 832. `bundles/bloxd.io/main.js` (Changed code · before: `L17508-L17510` → after: `L17584-L17588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17584-L17588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L17584-L17588) · [Before (L17508-L17510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L17508-L17510)

```diff
-             K: () => Ux,
-             N: () => Cx,
-             R: () => Nx,
+             Kb: () => hp,
+             Lb: () => vp,
+             M: () => ap,
+             P: () => qo,
+             Pb: () => Up,
```

#### 833. `bundles/bloxd.io/main.js` (Changed code · before: `L17512-L17513` → after: `L17590-L17594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17590-L17594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L17590-L17594) · [Before (L17512-L17513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L17512-L17513)

```diff
-             W: () => BE,
-             X: () => cE,
+             Sb: () => Vp,
+             V: () => Uo,
+             Vb: () => yp,
+             Wb: () => rp,
+             Yb: () => Sp,
```

#### 834. `bundles/bloxd.io/main.js` (Changed code · before: `L17515-L17523` → after: `L17596-L17607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17596-L17607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L17596-L17607) · [Before (L17515-L17523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L17515-L17523)

```diff
-             _: () => ZE,
-             ab: () => hE,
-             e: () => gx,
-             eb: () => sx,
-             f: () => KE,
-             i: () => TE,
-             ib: () => zx,
-             lb: () => Sx,
-             m: () => pE,
+             _b: () => Yp,
+             bb: () => bp,
+             c: () => Kp,
+             cc: () => Op,
+             ec: () => Xp,
+             fb: () => Ip,
+             g: () => Gp,
+             j: () => io,
+             jb: () => Bo,
+             kb: () => so,
+             l: () => lp,
+             n: () => Bp,
```

#### 835. `bundles/bloxd.io/main.js` (Changed code · before: `L17525` → after: `L17609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L17609) · [Before (L17525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L17525)

```diff
-             pb: () => Px,
+             ob: () => Vo,
```

#### 836. `bundles/bloxd.io/main.js` (Changed code · before: `L17527-L17532` → after: `L17611-L17616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17611-L17616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L17611-L17616) · [Before (L17527-L17532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L17527-L17532)

```diff
-             tb: () => Yx,
-             u: () => oE,
-             w: () => fE,
-             wb: () => Rx,
-             y: () => vE,
-             yb: () => Zx
+             qb: () => Ro,
+             t: () => jp,
+             ub: () => Do,
+             v: () => Dp,
+             xb: () => Jo,
+             z: () => vo
```

#### 837. `bundles/bloxd.io/main.js` (Changed code · before: `L17534-L17536` → after: `L17618-L17620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17618-L17620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L17618-L17620) · [Before (L17534-L17536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L17534-L17536)

```diff
-           var Kx = Hx(727),
-             rx = Hx(852),
-             vx = Hx(870);
+           var Zp = gp(762),
+             Tp = gp(897),
+             zp = gp(930);
```

#### 838. `bundles/bloxd.io/main.js` (Changed code · before: `L17538` → after: `L17622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L17622) · [Before (L17538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L17538)

```diff
-               clientArm: "HT",
+               clientArm: "KI",
```

#### 839. `bundles/bloxd.io/main.js` (Changed code · before: `L17549-L17550` → after: `L17633-L17638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17633-L17638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L17633-L17638) · [Before (L17549-L17550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L17549-L17550)

```diff
-             cx = ["shop.buy_pack", "shop.gift_pack", "shop.buy_premium_currency", "checkout.popups_blocked", "auth.login_provider", "auth.login_done", "auth.login_failed", "auth.sign_out", "purchase_protect.dismiss", "account_recovery.open", "restore.log_in", "home.create_game_ct … [truncated]
-             Tx = ["cached", "a", "b", "a_b", "a_retry_a", "a_retry_b", "appCheck", "appCheck_b", ...["failed", "error", "timeout", "late", "refused"].map((xx => `appCheck_b_${xx}`))],
+             Bp = /^[a-z0-9_]{0,32}$/,
+             Ip = 64,
+             lp = (new RegExp(`^[A-Za-z0-9_.-]{0,${Ip}}$`), /^[a-z0-9.-]{0,253}$/),
+             bp = 1e4,
+             jp = ["shop.buy_pack", "shop.gift_pack", "shop.buy_premium_currency", "checkout.popups_blocked", "auth.login_provider", "auth.login_done", "auth.login_failed", "auth.sign_out", "purchase_protect.dismiss", "account_recovery.open", "restore.log_in", "home.create_game_ct … [truncated]
+             qp = ["cached", "a", "b", "a_b", "a_retry_a", "a_retry_b", "appCheck", "appCheck_b", ...["failed", "error", "timeout", "late", "refused"].map((pp => `appCheck_b_${pp}`))],
```

#### 840. `bundles/bloxd.io/main.js` (Changed code · before: `L17563` → after: `L17651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L17651) · [Before (L17563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L17563)

```diff
-             tx = [...hx.flatMap((xx => [`${Px}:${xx}:popup`, `${Px}:${xx}:click`, `${Zx}:${xx}`, ...px.map((Ex => `${Zx}:${xx}:${Ex}`))])), ...jx.map((xx => `${Yx}:${xx}`)), Sx, ...jx.flatMap((xx => Gx.flatMap((Ex => ux.map((Hx => `${dx}:${xx}:${Ex}:${Hx}`)))))), ...ax.flatMap((x … [truncated]
+             sp = [...ip.flatMap((pp => [`${Up}:${pp}:popup`, `${Up}:${pp}:click`, `${rp}:${pp}`, ...Cp.map((op => `${rp}:${pp}:${op}`))])), ...dp.map((pp => `${Vp}:${pp}`)), vp, ...dp.flatMap((pp => Rp.flatMap((op => Fp.map((gp => `${Sp}:${pp}:${op}:${gp}`)))))), ...Ap.flatMap((p … [truncated]
```

#### 841. `bundles/bloxd.io/main.js` (Changed code · before: `L17566` → after: `L17654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L17654) · [Before (L17566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L17566)

```diff
-             Qx = Ax.flatMap((xx => bx.map((Ex => `${xx}:${Ex}`)))),
+             kp = Jp.flatMap((pp => Lp.map((op => `${pp}:${op}`)))),
```

#### 842. `bundles/bloxd.io/main.js` (Changed code · before: `L17570` → after: `L17658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L17658) · [Before (L17570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L17570)

```diff
-             }, ((xx, Ex) => `queued_${Ex}`));
+             }, ((pp, op) => `queued_${op}`));
```

#### 843. `bundles/bloxd.io/main.js` (Changed code · before: `L17573` → after: `L17661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L17661) · [Before (L17573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L17573)

```diff
-             return `queued_${Math.min(xx,nx)}`
+             return `queued_${Math.min(pp,Mp)}`
```

#### 844. `bundles/bloxd.io/main.js` (Changed code · before: `L17586-L17588` → after: `L17674-L17676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17674-L17676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L17674-L17676) · [Before (L17586-L17588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L17586-L17588)

```diff
-             Vx = ["ok", "fetch", "timeout", "integrity", "compile", "call", ...gx.flatMap((xx => [`instantiate_${xx}`, `core_${xx}`]))],
-             Ix = Xx.flatMap((xx => qx.flatMap((Ex => Fx.map((Hx => `${xx}:${Ex}:${Hx}`)))))),
-             lx = Vx.flatMap((xx => Fx.map((Ex => `${xx}:${Ex}`)))),
+             wp = ["ok", "fetch", "timeout", "integrity", "compile", "call", ...Gp.flatMap((pp => [`instantiate_${pp}`, `core_${pp}`]))],
+             Pp = Wp.flatMap((pp => cp.flatMap((op => mp.map((gp => `${pp}:${op}:${gp}`)))))),
+             Hp = wp.flatMap((pp => mp.map((op => `${pp}:${op}`)))),
```

#### 845. `bundles/bloxd.io/main.js` (Changed code · before: `L17592` → after: `L17680-L17687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17680-L17687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L17680-L17687) · [Before (L17592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L17592)

```diff
-             Mx = ["blocked", "blocked_ipv6", "direct_reachable", "cf_unreachable", "cf_join", "cf_join_failed", ...kx.map((xx => `cf_join_failed:${xx}`)), "cf_join_refused", "cf_join_left", "alias_recovery_on", "alias_recovery_holdout", "cf_failed_since_route", "cf_retry_joined", … [truncated]
+             Ep = ["blocked", "blocked_ipv6", "direct_reachable", "cf_unreachable", "cf_join", "cf_join_failed", ...Qp.map((pp => `cf_join_failed:${pp}`)), "cf_join_refused", "cf_join_left", "alias_recovery_on", "alias_recovery_holdout", "cf_failed_since_route", "cf_retry_joined", … [truncated]
+             hp = ["over50_0", "over50_1", "over50_2_4", "over50_5_plus"],
+             tp = ["over100_0", "over100_1", "over100_2_4", "over100_5_plus"],
+             ep = ["leaderboard_1", "leaderboard_4", "leaderboard_5", "skyscraper_1", "skyscraper_2", "square_1"],
+             fp = ["load", "refresh", "hidden", "late"],
+             Kp = ["no_fill", "network_error", "internal_error", "invalid_request", "timeout", "server_error", "mediation_data_error", "mediation_adapter_error", "mediation_invalid_ad_size", "invalid_argument", "received_invalid_ad_string", "ad_already_used", "application_identifi … [truncated]
+             Np = ["filled", ...Kp, "kept_dropped", "closed", "superseded", "other"],
+             po = ep.flatMap((pp => fp.flatMap((op => Np.map((gp => `${pp}:${op}:${gp}`)))))),
```

#### 846. `bundles/bloxd.io/main.js` (Changed code · before: `L17597-L17599` → after: `L17692-L17694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17692-L17694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L17692-L17694) · [Before (L17597-L17599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L17597-L17599)

```diff
-             Ox = Jx.flatMap((xx => ex.flatMap((Ex => mx.flatMap((Hx => Lx.map((Kx => `${xx}:${Ex}:${Hx}:${Kx}`)))))))),
-             Wx = [...new Set([...Tx, ...tx, ...Mx, "direct", "cf", "direct_failed", "cf_failed", ...Ax, ...Qx, ...wx, ...yx, ...Ux, ...Ix, ...lx, "hidden", "left", "played", "long_0", "long_lt10", "long_lt30", "long_ge30", "over50_0", "over50_1", "over50_2_4", "over50_5_plus", "v … [truncated]
-             ix = (vx.g, vx.j, Kx.$, rx.z, 20),
+             zo = oo.flatMap((pp => go.flatMap((op => Zo.flatMap((gp => To.map((Zp => `${pp}:${op}:${gp}:${Zp}`)))))))),
+             Oo = [...new Set([...qp, ...sp, ...Ep, "direct", "cf", "direct_failed", "cf_failed", ...Jp, ...kp, ...np, ...Yp, ...xp, ...Pp, ...Hp, "hidden", "left", "played", "long_0", "long_lt10", "long_lt30", "long_ge30", ...hp, ...tp, "video_start", "video_respawn", "video_rewa … [truncated]
+             Do = (zp.h, zp.j, Zp.ab, Tp.E, 20),
```

#### 847. `bundles/bloxd.io/main.js` (Changed code · before: `L17611` → after: `L17706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L17706) · [Before (L17611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L17611)

```diff
-             oE = new RegExp(`^[A-Za-z0-9_.:-]{0,${BE}}$`),
+             vo = new RegExp(`^[A-Za-z0-9_.:-]{0,${Vo}}$`),
```

#### 848. `bundles/bloxd.io/main.js` (Changed code · before: `L17619` → after: `L17714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L17714) · [Before (L17619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L17619)

```diff
-         }, , , , , , (xx, Ex, Hx) => {
+         }, , , , , , , (pp, op, gp) => {
```

#### 849. `bundles/bloxd.io/main.js` (Changed code · before: `L17622` → after: `L17717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L17717) · [Before (L17622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L17622)

```diff
-             g: () => Kx,
+             h: () => Zp,
```

#### 850. `bundles/bloxd.io/main.js` (Changed code · before: `L17624` → after: `L17719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L17719) · [Before (L17624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L17624)

```diff
-             n: () => Bx,
+             m: () => Op,
```

#### 851. `bundles/bloxd.io/main.js` (Changed code · before: `L17628` → after: `L17722-L17723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17722-L17723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L17722-L17723) · [Before (L17628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L17628)

```diff
-             v: () => vx
+             w: () => Ip,
+             y: () => zp
```

#### 852. `bundles/bloxd.io/main.js` (Changed code · before: `L17634-L17648` → after: `L17729-L17743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17729-L17743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L17729-L17743) · [Before (L17634-L17648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L17634-L17648)

```diff
-               operatingSystem: "Rc",
-               platformType: "Sc",
-               gpuVendor: "dc",
-               gpuFamily: "nc",
-               softwareRenderer: "Jc",
-               iosDeviceClass: "Cc",
-               deviceMemory: "Wc",
-               screenResolutionBand: "xT",
-               refreshHzBand: "Nc",
-               renderBackend: "Gc",
-               webgpuFallbackReason: "yc",
-               antiAliasing: "sc",
-               shaderPackActive: "Vc",
-               shaderPackShadows: "Lc",
-               gpuClass: "Qc"
+               operatingSystem: "dI",
+               platformType: "CI",
+               gpuVendor: "iI",
+               gpuFamily: "FI",
+               softwareRenderer: "wI",
+               iosDeviceClass: "hI",
+               deviceMemory: "xI",
+               screenResolutionBand: "eI",
+               refreshHzBand: "EI",
+               renderBackend: "UI",
+               webgpuFallbackReason: "mI",
+               antiAliasing: "tI",
+               shaderPackActive: "MI",
+               shaderPackShadows: "uI",
+               gpuClass: "RI"
```

#### 853. `bundles/bloxd.io/main.js` (Changed code · before: `L17654` → after: `L17749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L17749) · [Before (L17654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L17654)

```diff
-         }, , , (xx, Ex, Hx) => {
+         }, , , , , , , (pp, op, gp) => {
```

#### 854. `bundles/bloxd.io/main.js` (Changed code · before: `L17657-L17658` → after: `L17753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L17753) · [Before (L17657-L17658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L17657-L17658)

```diff
-             f: () => vx,
-             i: () => ox,
+             h: () => Dp,
```

#### 855. `bundles/bloxd.io/main.js` (Changed code · before: `L17661-L17662` → after: `L17756-L17757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17756-L17757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L17756-L17757) · [Before (L17661-L17662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L17661-L17662)

```diff
-           var Kx = Hx(412),
-             rx = Hx(425);
+           var Zp = gp(397),
+             Tp = gp(402);
```

#### 856. `bundles/bloxd.io/main.js` (Changed code · before: `L17665-L17666` → after: `L17760-L17761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17760-L17761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L17760-L17761) · [Before (L17665-L17666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L17665-L17666)

```diff
-               BP: .5,
-               oP: 1.8,
+               Pb: .5,
+               Hb: 1.8,
```

#### 857. `bundles/bloxd.io/main.js` (Changed code · before: `L17676` → after: `L17771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L17771) · [Before (L17676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L17676)

```diff
-               lp: 32,
+               dl: 32,
```

#### 858. `bundles/bloxd.io/main.js` (Changed code · before: `L17683` → after: `L17778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L17778) · [Before (L17683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L17683)

```diff
-               fP: !0,
+               ub: !0,
```

#### 859. `bundles/bloxd.io/main.js` (Changed code · before: `L17687` → after: `L17782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L17782) · [Before (L17687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L17687)

```diff
-               cP: 6,
+               Yb: 6,
```

#### 860. `bundles/bloxd.io/main.js` (Changed code · before: `L17722` → after: `L17817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L17817) · [Before (L17722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L17722)

```diff
-               TP: 3,
+               xb: 3,
```

#### 861. `bundles/bloxd.io/main.js` (Changed code · before: `L17724-L17725` → after: `L17819-L17820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17819-L17820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L17819-L17820) · [Before (L17724-L17725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L17724-L17725)

```diff
-               discordProductionId: rx.g,
-               discordPreprodId: rx.c,
+               discordProductionId: Tp.h,
+               discordPreprodId: Tp.d,
```

#### 862. `bundles/bloxd.io/main.js` (Changed code · before: `L17727-L17728` → after: `L17822-L17823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17822-L17823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L17822-L17823) · [Before (L17727-L17728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L17727-L17728)

```diff
-               turnstileDisabled: !1 === Kx.b.greenlightChecksEnabled,
-               recaptchaDisabled: !1 === Kx.b.greenlightChecksEnabled,
+               turnstileDisabled: !1 === Zp.d.greenlightChecksEnabled,
+               recaptchaDisabled: !1 === Zp.d.greenlightChecksEnabled,
```

#### 863. `bundles/bloxd.io/main.js` (Changed code · before: `L18129` → after: `L18224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L18224) · [Before (L18129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L18129)

```diff
-             if (cx.has(xx)) throw new Error(`Duplicate leave code: ${xx}`);
+             if (Bp.has(pp)) throw new Error(`Duplicate leave code: ${pp}`);
```

#### 864. `bundles/bloxd.io/main.js` (Changed code · before: `L18132` → after: `L18227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L18227) · [Before (L18132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L18132)

```diff
-         }, , (xx, Ex, Hx) => {
+         }, , , , , (pp, op, gp) => {
```

#### 865. `bundles/bloxd.io/main.js` (Changed code · before: `L18140` → after: `L18235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L18235) · [Before (L18140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L18140)

```diff
-           var Kx = Hx(878),
+           var Zp = gp(947),
```

#### 866. `bundles/bloxd.io/main.js` (Changed code · before: `L18142` → after: `L18237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L18237) · [Before (L18142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L18142)

```diff
-             vx = Hx(882),
+             zp = gp(951),
```

#### 867. `bundles/bloxd.io/main.js` (Changed code · before: `L18144` → after: `L18239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L18239) · [Before (L18144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L18144)

```diff
-             ox = Hx(887),
+             Dp = gp(954),
```

#### 868. `bundles/bloxd.io/main.js` (Changed code · before: `L18146` → after: `L18241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L18241) · [Before (L18146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L18146)

```diff
-             cx = Hx(891);
+             Bp = gp(961);
```

#### 869. `bundles/bloxd.io/main.js` (Changed code · before: `L18250` → after: `L18345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L18345) · [Before (L18250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L18250)

```diff
-             return void 0 === Hx && (Hx = hx(Ex), null === Hx && console.error(`LocationDetection: "${Ex}" (listed for ${xx}) is not a timezone this browser recognises`), Zx.set(Ex, Hx)), Hx
+             return void 0 === gp && (gp = bp(op), null === gp && console.error(`LocationDetection: "${op}" (listed for ${pp}) is not a timezone this browser recognises`), qp.set(op, gp)), gp
```

#### 870. `bundles/bloxd.io/main.js` (Changed code · before: `L18255` → after: `L18350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L18350) · [Before (L18255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L18255)

```diff
-             return (null !== (Hx = Px[xx]) && void 0 !== Hx ? Hx : []).some((Hx => jx(xx, Hx) === Ex))
+             return (null !== (gp = jp[pp]) && void 0 !== gp ? gp : []).some((gp => Cp(pp, gp) === op))
```

#### 871. `bundles/bloxd.io/main.js` (Changed code · before: `L18265` → after: `L18360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L18360) · [Before (L18265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L18265)

```diff
-               return (null !== (Ex = Px[xx]) && void 0 !== Ex ? Ex : []).map((Ex => ({
+               return (null !== (op = jp[pp]) && void 0 !== op ? op : []).map((op => ({
```

#### 872. `bundles/bloxd.io/main.js` (Changed code · before: `L18274` → after: `L18369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L18369) · [Before (L18274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L18274)

```diff
-               Hx < Ex.length && (0, cx.e)(Kx)
+               gp < op.length && (0, Bp.d)(Zp)
```

#### 873. `bundles/bloxd.io/main.js` (Changed code · before: `L18276` → after: `L18371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L18371) · [Before (L18276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L18276)

```diff
-             (0, cx.e)(Kx)
+             (0, Bp.d)(Zp)
```

#### 874. `bundles/bloxd.io/main.js` (Changed code · before: `L18289` → after: `L18384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L18384) · [Before (L18289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L18289)

```diff
-         }, , , function(xx) {
+         }, , , , , function(pp) {
```

#### 875. `bundles/bloxd.io/main.js` (Changed code · before: `L18319` → after: `L18414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L18414) · [Before (L18319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L18319)

```diff
-                 return !Kx || Kx.length >= Ex ? xx : "" + Array(Ex + 1 - Kx.length).join(Hx) + xx
+                 return !Zp || Zp.length >= op ? pp : "" + Array(op + 1 - Zp.length).join(gp) + pp
```

#### 876. `bundles/bloxd.io/main.js` (Changed code · before: `L18336` → after: `L18431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L18431) · [Before (L18336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L18336)

```diff
-                   return +(-(Kx + (Hx - rx) / (vx ? rx - Bx : Bx - rx)) || 0)
+                   return +(-(Zp + (gp - Tp) / (zp ? Tp - Op : Op - Tp)) || 0)
```

#### 877. `bundles/bloxd.io/main.js` (Changed code · before: `L18382` → after: `L18477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L18477) · [Before (L18382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L18382)

```diff
-                 var Hx = "object" == typeof Ex ? Ex : {};
+                 var gp = "object" == typeof op ? op : {};
```

#### 878. `bundles/bloxd.io/main.js` (Changed code · before: `L18442` → after: `L18537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L18537) · [Before (L18442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L18442)

```diff
-                       return Kx ? rx : rx.endOf(ox)
+                       return Zp ? Tp : Tp.endOf(Dp)
```

#### 879. `bundles/bloxd.io/main.js` (Changed code · before: `L18452` → after: `L18547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L18547) · [Before (L18452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L18452)

```diff
-                     case px:
+                     case lp:
```

#### 880. `bundles/bloxd.io/main.js` (Changed code · before: `L18454` → after: `L18549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L18549) · [Before (L18454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L18454)

```diff
-                     case cx:
+                     case Bp:
```

#### 881. `bundles/bloxd.io/main.js` (Changed code · before: `L18456` → after: `L18551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L18551) · [Before (L18456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L18456)

```diff
-                     case fx:
+                     case ap:
```

#### 882. `bundles/bloxd.io/main.js` (Changed code · before: `L18459-L18461` → after: `L18554-L18556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18554-L18556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L18554-L18556) · [Before (L18459-L18461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L18459-L18461)

```diff
-                       return Px(Kx ? Sx - ux : Sx + (6 - ux), Yx);
-                     case ox:
-                     case hx:
+                       return jp(Zp ? Up - Vp : Up + (6 - Vp), ip);
+                     case Dp:
+                     case bp:
```

#### 883. `bundles/bloxd.io/main.js` (Changed code · before: `L18463` → after: `L18558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L18558) · [Before (L18463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L18463)

```diff
-                     case Bx:
+                     case Op:
```

#### 884. `bundles/bloxd.io/main.js` (Changed code · before: `L18465` → after: `L18560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L18560) · [Before (L18465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L18465)

```diff
-                     case vx:
+                     case zp:
```

#### 885. `bundles/bloxd.io/main.js` (Changed code · before: `L18467` → after: `L18562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L18562) · [Before (L18467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L18467)

```diff
-                     case rx:
+                     case Tp:
```

#### 886. `bundles/bloxd.io/main.js` (Changed code · before: `L18594` → after: `L18689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L18689) · [Before (L18594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L18594)

```diff
-                     case px:
+                     case lp:
```

#### 887. `bundles/bloxd.io/main.js` (Changed code · before: `L18597` → after: `L18692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L18692) · [Before (L18597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L18597)

```diff
-                     case cx:
+                     case Bp:
```

#### 888. `bundles/bloxd.io/main.js` (Changed code · before: `L18600` → after: `L18695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L18695) · [Before (L18600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L18600)

```diff
-                     case Tx:
+                     case Ip:
```

#### 889. `bundles/bloxd.io/main.js` (Changed code · before: `L18603` → after: `L18698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L18698) · [Before (L18603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L18603)

```diff
-                     case fx:
+                     case ap:
```

#### 890. `bundles/bloxd.io/main.js` (Changed code · before: `L18606` → after: `L18701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L18701) · [Before (L18606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L18606)

```diff
-                     case ox:
+                     case Dp:
```

#### 891. `bundles/bloxd.io/main.js` (Changed code · before: `L18609` → after: `L18704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L18704) · [Before (L18609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L18609)

```diff
-                     case Bx:
+                     case Op:
```

#### 892. `bundles/bloxd.io/main.js` (Changed code · before: `L18612` → after: `L18707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L18707) · [Before (L18612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L18612)

```diff
-                     case vx:
+                     case zp:
```

#### 893. `bundles/bloxd.io/main.js` (Changed code · before: `L18615` → after: `L18710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L18710) · [Before (L18615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L18615)

```diff
-                     case rx:
+                     case Tp:
```

#### 894. `bundles/bloxd.io/main.js` (Changed code · before: `L18621` → after: `L18716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L18716) · [Before (L18621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L18621)

```diff
-                   return Px ? Zx : bx.a(Zx)
+                   return jp ? qp : Ap.a(qp)
```

#### 895. `bundles/bloxd.io/main.js` (Changed code · before: `L18710` → after: `L18805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L18805) · [Before (L18710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L18710)

```diff
-                     return 0 === Bx ? 0 : "+" === vx ? Bx : -Bx
+                     return 0 === Op ? 0 : "+" === zp ? Op : -Op
```

#### 896. `bundles/bloxd.io/main.js` (Changed code · before: `L18712` → after: `L18807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L18807) · [Before (L18712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L18712)

```diff
-                 var Bx = Math.abs(Kx) <= 16 ? 60 * Kx : Kx,
+                 var Op = Math.abs(Zp) <= 16 ? 60 * Zp : Zp,
```

#### 897. `bundles/bloxd.io/main.js` (Changed code · before: `L18748` → after: `L18843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L18843) · [Before (L18748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L18748)

```diff
-         }, , , , , function(xx) {
+         }, , , function(pp) {
```

#### 898. `bundles/bloxd.io/main.js` (Changed code · before: `L18854` → after: `L18949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L18949) · [Before (L18854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L18854)

```diff
-         }, , , , (xx, Ex, Hx) => {
+         }, , , , , , , (pp, op, gp) => {
```

#### 899. `bundles/bloxd.io/main.js` (Changed code · before: `L18856` → after: `L18951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L18951) · [Before (L18856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L18856)

```diff
-             e: () => rx
+             d: () => Tp
```

#### 900. `bundles/bloxd.io/main.js` (Changed code · before: `L18867` → after: `L18962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L18962) · [Before (L18867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L18867)

```diff
-                 vx = null !== (Ex = rx.nativeRequestIdleCallback) && void 0 !== Ex ? Ex : rx.requestIdleCallback,
+                 zp = null !== (op = Tp.nativeRequestIdleCallback) && void 0 !== op ? op : Tp.requestIdleCallback,
```

#### 901. `bundles/bloxd.io/main.js` (Changed code · before: `L18887-L18888` → after: `L18982-L18983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18982-L18983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L18982-L18983) · [Before (L18887-L18888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L18887-L18888)

```diff
-             f: () => hx,
-             j: () => cx
+             d: () => bp,
+             f: () => Bp
```

#### 902. `bundles/bloxd.io/main.js` (Changed code · before: `L18890-L18894` → after: `L18985-L18989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18985-L18989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L18985-L18989) · [Before (L18890-L18894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L18890-L18894)

```diff
-           var Kx = Hx(908),
-             rx = Hx(911),
-             vx = Hx(113),
-             Bx = Hx(915),
-             ox = Hx(792);
+           var Zp = gp(973),
+             Tp = gp(976),
+             zp = gp(106),
+             Op = gp(983),
+             Dp = gp(843);
```

#### 903. `bundles/bloxd.io/main.js` (Changed code · before: `L18899` → after: `L18994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L18994) · [Before (L18899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L18899)

```diff
-             if ((0, Bx.d)()) return !1;
+             if ((0, Op.e)()) return !1;
```

#### 904. `bundles/bloxd.io/main.js` (Changed code · before: `L18902-L18903` → after: `L18997-L18998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18997-L18998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L18997-L18998) · [Before (L18902-L18903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L18902-L18903)

```diff
-             const cx = null !== (xx = null !== (Ex = null === (Hx = (0, ox.k)()) || void 0 === Hx ? void 0 : Hx.renderer) && void 0 !== Ex ? Ex : null === (rx = (0, ox.w)()) || void 0 === rx ? void 0 : rx.renderer) && void 0 !== xx ? xx : "";
-             return Px((0, Kx.l)(cx).family)
+             const Bp = null !== (pp = null !== (op = null === (gp = (0, Dp.n)()) || void 0 === gp ? void 0 : gp.renderer) && void 0 !== op ? op : null === (Tp = (0, Dp.E)()) || void 0 === Tp ? void 0 : Tp.renderer) && void 0 !== pp ? pp : "";
+             return jp((0, Zp.o)(Bp).family)
```

#### 905. `bundles/bloxd.io/main.js` (Changed code · before: `L18907` → after: `L19002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L19002) · [Before (L18907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L18907)

```diff
-             return !(0, Bx.d)() && px(xx)
+             return !(0, Op.e)() && lp(pp)
```

#### 906. `bundles/bloxd.io/main.js` (Changed code · before: `L18913` → after: `L19008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L19008) · [Before (L18913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L18913)

```diff
-             const Ex = (0, rx.h)(xx.vendor, xx.architecture);
+             const op = (0, Tp.l)(pp.vendor, pp.architecture);
```

#### 907. `bundles/bloxd.io/main.js` (Changed code · before: `L18924` → after: `L19019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L19019) · [Before (L18924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L18924)

```diff
-         }, , , , , , , , , (xx, Ex, Hx) => {
+         }, , , , (pp, op, gp) => {
```

#### 908. `bundles/bloxd.io/main.js` (Changed code · before: `L18927-L18931` → after: `L19022-L19026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19022-L19026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L19022-L19026) · [Before (L18927-L18931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L18927-L18931)

```diff
-             g: () => fx,
-             h: () => Zx,
-             l: () => px,
-             p: () => Tx,
-             t: () => jx
+             i: () => ap,
+             m: () => qp,
+             o: () => lp,
+             r: () => Ip,
+             v: () => Cp
```

#### 909. `bundles/bloxd.io/main.js` (Changed code · before: `L18933-L18934` → after: `L19028-L19029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19028-L19029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L19028-L19029) · [Before (L18933-L18934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L18933-L18934)

```diff
-           var Kx = Hx(113),
-             rx = Hx(792);
+           var Zp = gp(106),
+             Tp = gp(843);
```

#### 910. `bundles/bloxd.io/main.js` (Changed code · before: `L18939` → after: `L19034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L19034) · [Before (L18939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L18939)

```diff
-                 return "intel" === Ex ? `windows_intel_${Hx()}` : "nvidia" === Ex || "amd" === Ex ? `windows_${Ex}` : "other";
+                 return "intel" === op ? `windows_intel_${gp()}` : "nvidia" === op || "amd" === op ? `windows_${op}` : "other";
```

#### 911. `bundles/bloxd.io/main.js` (Changed code · before: `L18945` → after: `L19040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L19040) · [Before (L18945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L18945)

```diff
-                 return "qualcomm" === Ex || "arm" === Ex ? `android_${Ex}` : "android_other";
+                 return "qualcomm" === op || "arm" === op ? `android_${op}` : "android_other";
```

#### 912. `bundles/bloxd.io/main.js` (Changed code · before: `L19045` → after: `L19140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L19140) · [Before (L19045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L19045)

```diff
-               const Ex = (0, rx.w)();
+               const op = (0, Tp.E)();
```

#### 913. `bundles/bloxd.io/main.js` (Changed code · before: `L19047` → after: `L19142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L19142) · [Before (L19047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L19047)

```diff
-             }(), null !== (xx = Px) && void 0 !== xx ? xx : "other"
+             }(), null !== (pp = jp) && void 0 !== pp ? pp : "other"
```

#### 914. `bundles/bloxd.io/main.js` (Changed code · before: `L19053` → after: `L19148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L19148) · [Before (L19053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L19053)

```diff
-               Hx = (0, rx.q)();
+               gp = (0, Tp.w)();
```

#### 915. `bundles/bloxd.io/main.js` (Changed code · before: `L19055` → after: `L19150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L19150) · [Before (L19055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L19055)

```diff
-               const xx = null === Hx ? (0, rx.t)() : Hx;
+               const pp = null === gp ? (0, Tp.A)() : gp;
```

#### 916. `bundles/bloxd.io/main.js` (Changed code · before: `L19076` → after: `L19171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L19171) · [Before (L19076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L19076)

```diff
-             c: () => Dx,
+             B: () => Sp,
```

#### 917. `bundles/bloxd.io/main.js` (Changed code · before: `L19078-L19082` → after: `L19173-L19176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19173-L19176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L19173-L19176) · [Before (L19078-L19082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L19078-L19082)

```diff
-             h: () => Gx,
-             k: () => dx,
-             m: () => Fx,
-             q: () => ux,
-             s: () => Ax,
+             i: () => yp,
+             l: () => dp,
+             p: () => rp,
+             t: () => Vp,
```

#### 918. `bundles/bloxd.io/main.js` (Changed code · before: `L19086-L19091` → after: `L19181-L19186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19181-L19186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L19181-L19186) · [Before (L19086-L19091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L19086-L19091)

```diff
-           var Kx = Hx(852),
-             rx = Hx(113),
-             vx = Hx(792),
-             Bx = Hx(849),
-             ox = Hx(42),
-             fx = Hx(908);
+           var Zp = gp(897),
+             Tp = gp(106),
+             zp = gp(843),
+             Op = gp(890),
+             Dp = gp(33),
+             ap = gp(973);
```

#### 919. `bundles/bloxd.io/main.js` (Changed code · before: `L19203-L19204` → after: `L19298-L19299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19298-L19299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L19298-L19299) · [Before (L19203-L19204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L19203-L19204)

```diff
-             if ((0, Bx.f)(Ex)) return "unknown";
-             if ((0, Bx.j)(Ex)) return "other";
+             if ((0, Op.e)(op)) return "unknown";
+             if ((0, Op.g)(op)) return "other";
```

#### 920. `bundles/bloxd.io/main.js` (Changed code · before: `L19207` → after: `L19302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L19302) · [Before (L19207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L19207)

```diff
-             if (/\b(mali|immortalis)\b/.test(vx)) return null !== (ox = Sx(cx, vx)) && void 0 !== ox ? ox : "other_arm";
+             if (/\b(mali|immortalis)\b/.test(zp)) return null !== (Dp = Up(Bp, zp)) && void 0 !== Dp ? Dp : "other_arm";
```

#### 921. `bundles/bloxd.io/main.js` (Changed code · before: `L19210` → after: `L19305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L19305) · [Before (L19210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L19210)

```diff
-             if (Yx) return null !== (dx = Tx[Yx[1]]) && void 0 !== dx ? dx : "other_qualcomm";
+             if (ip) return null !== (rp = Ip[ip[1]]) && void 0 !== rp ? rp : "other_qualcomm";
```

#### 922. `bundles/bloxd.io/main.js` (Changed code · before: `L19214-L19215` → after: `L19309-L19310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19309-L19310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L19309-L19310) · [Before (L19214-L19215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L19214-L19215)

```diff
-             const Gx = null !== (Hx = Sx(Zx, vx)) && void 0 !== Hx ? Hx : (0, rx.normaliseGpuVendor)(xx),
-               ux = fx.g.test(vx) ? void 0 : function(xx, Ex) {
+             const dp = null !== (gp = Up(qp, zp)) && void 0 !== gp ? gp : (0, Tp.normaliseGpuVendor)(pp),
+               Vp = ap.i.test(zp) ? void 0 : function(pp, op) {
```

#### 923. `bundles/bloxd.io/main.js` (Changed code · before: `L19218` → after: `L19313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L19313) · [Before (L19218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L19218)

```diff
-                     return (0, fx.l)(Ex).family;
+                     return (0, ap.o)(op).family;
```

#### 924. `bundles/bloxd.io/main.js` (Changed code · before: `L19221` → after: `L19316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L19316) · [Before (L19221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L19221)

```diff
-                     const xx = (0, fx.p)(Ex);
+                     const pp = (0, ap.r)(op);
```

#### 925. `bundles/bloxd.io/main.js` (Changed code · before: `L19235` → after: `L19330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L19330) · [Before (L19235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L19235)

```diff
-             return null !== (Kx = null !== ux && void 0 !== ux ? ux : jx[Gx]) && void 0 !== Kx ? Kx : "other"
+             return null !== (Zp = null !== Vp && void 0 !== Vp ? Vp : Cp[dp]) && void 0 !== Zp ? Zp : "other"
```

#### 926. `bundles/bloxd.io/main.js` (Changed code · before: `L19242` → after: `L19337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L19337) · [Before (L19242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L19242)

```diff
-             return null !== (Hx = null !== (Kx = null === (vx = Yx[Bx]) || void 0 === vx ? void 0 : vx[ox]) && void 0 !== Kx ? Kx : jx[Bx]) && void 0 !== Hx ? Hx : "other"
+             return null !== (gp = null !== (Zp = null === (zp = ip[Op]) || void 0 === zp ? void 0 : zp[Dp]) && void 0 !== Zp ? Zp : Cp[Op]) && void 0 !== gp ? gp : "other"
```

#### 927. `bundles/bloxd.io/main.js` (Changed code · before: `L19259` → after: `L19354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L19354) · [Before (L19259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L19259)

```diff
-             return null !== (xx = Kx.o.find((xx => xx === Ex && "_unloaded" !== xx))) && void 0 !== xx ? xx : null
+             return null !== (pp = Zp.s.find((pp => pp === op && "_unloaded" !== pp))) && void 0 !== pp ? pp : null
```

#### 928. `bundles/bloxd.io/main.js` (Changed code · before: `L19263` → after: `L19358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L19358) · [Before (L19263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L19263)

```diff
-             const xx = (0, vx.k)();
+             const pp = (0, zp.n)();
```

#### 929. `bundles/bloxd.io/main.js` (Changed code · before: `L19274` → after: `L19369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L19369) · [Before (L19274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L19274)

```diff
-             return null !== (xx = bx) && void 0 !== xx ? xx : wx()
+             return null !== (pp = Ap) && void 0 !== pp ? pp : Jp()
```

#### 930. `bundles/bloxd.io/main.js` (Changed code · before: `L19279-L19280` → after: `L19374-L19375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19374-L19375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L19374-L19375) · [Before (L19279-L19280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L19279-L19280)

```diff
-             const Ex = (0, vx.i)();
-             return null !== (xx = Dx()) && void 0 !== xx ? xx : null === Ex ? null : Gx(Ex.vendor, Ex.architecture)
+             const op = (0, zp.m)();
+             return null !== (pp = Lp()) && void 0 !== pp ? pp : null === op ? null : dp(op.vendor, op.architecture)
```

#### 931. `bundles/bloxd.io/main.js` (Changed code · before: `L19284` → after: `L19379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L19379) · [Before (L19284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L19284)

```diff
-             const xx = (0, vx.k)();
+             const pp = (0, zp.n)();
```

#### 932. `bundles/bloxd.io/main.js` (Changed code · before: `L19286` → after: `L19381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L19381) · [Before (L19286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L19286)

```diff
-             const Ex = (0, vx.i)();
+             const op = (0, zp.m)();
```

#### 933. `bundles/bloxd.io/main.js` (Changed code · before: `L19288` → after: `L19383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L19383) · [Before (L19288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L19288)

```diff
-             if ("" === Ex.architecture || (0, vx.h)()) {
+             if ("" === op.architecture || (0, zp.j)()) {
```

#### 934. `bundles/bloxd.io/main.js` (Changed code · before: `L19290` → after: `L19385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L19385) · [Before (L19290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L19290)

```diff
-               return null !== xx && ux(Ex.vendor, xx) ? xx : null
+               return null !== pp && Vp(op.vendor, pp) ? pp : null
```

#### 935. `bundles/bloxd.io/main.js` (Changed code · before: `L19295-L19315` → after: `L19390-L19413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19390-L19413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L19390-L19413) · [Before (L19295-L19315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L19295-L19315)

```diff
-           function Fx(xx, Ex) {
-             if (xx) {
-               const Ex = xx.trim(),
-                 Hx = fx.g.test(Ex),
-                 Kx = function(xx) {
-                   var Ex, Hx, Kx;
-                   const rx = /^angle \((.*)\)$/i.exec(xx);
-                   if (!rx) return xx;
-                   const vx = rx[1].split(", "),
-                     Bx = null !== (Ex = vx[1]) && void 0 !== Ex ? Ex : vx[0];
-                   return null !== (Hx = null === (Kx = /^vulkan [\d.]+ \((.*)\)$/i.exec(Bx)) || void 0 === Kx ? void 0 : Kx[1]) && void 0 !== Hx ? Hx : Bx.replace(/^angle metal renderer:\s*/i, "")
-                 }(Ex.replace(fx.g, "")).replace(/\s+(direct3d\d*|d3d\d+|opengl|vulkan|metal)\b.*$/i, ""),
-                 rx = (0, fx.p)(Kx),
-                 vx = `${void 0===rx?"":`:${rx}`}${Hx?":similar":""}`;
-               return `${Kx.replace(/\(0x[0-9a-f]+\)/gi,"").replace(/\((r|tm)\)|[\xae\u2122]/gi,"").toLowerCase().replace(/[^a-z0-9.-]+/g,"_").replace(/^_+|_+$/g,"").slice(0,64-vx.length)}${vx}`
-             }
- ... (5 more removed lines; see GitHub link above)
+           function kp() {
+             var pp, op;
+             return function(pp, op) {
+               if (pp) {
+                 const op = pp.trim(),
+                   gp = ap.i.test(op),
+                   Zp = function(pp) {
+                     var op, gp, Zp;
+                     const Tp = /^angle \((.*)\)$/i.exec(pp);
+                     if (!Tp) return pp;
+                     const zp = Tp[1].split(", "),
+                       Op = null !== (op = zp[1]) && void 0 !== op ? op : zp[0];
+                     return null !== (gp = null === (Zp = /^vulkan [\d.]+ \((.*)\)$/i.exec(Op)) || void 0 === Zp ? void 0 : Zp[1]) && void 0 !== gp ? gp : Op.replace(/^angle metal renderer:\s*/i, "")
+                   }(op.replace(ap.i, "")).replace(/\s+(direct3d\d*|d3d\d+|opengl|vulkan|metal)\b.*$/i, ""),
+                   Tp = (0, ap.r)(Zp),
+                   zp = `${void 0===Tp?"":`:${Tp}`}${gp?":similar":""}`;
+ ... (8 more added lines; see GitHub link above)
```

#### 936. `bundles/bloxd.io/main.js` (Changed code · before: `L19317` → after: `L19415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L19415) · [Before (L19317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L19317)

```diff
-         }, , , , (xx, Ex, Hx) => {
+         }, , , , , , , (pp, op, gp) => {
```

#### 937. `bundles/bloxd.io/main.js` (Changed code · before: `L19320-L19322` → after: `L19418-L19420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19418-L19420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L19418-L19420) · [Before (L19320-L19322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L19320-L19322)

```diff
-             d: () => Gx,
-             f: () => Px,
-             j: () => ux
+             e: () => dp,
+             i: () => jp,
+             k: () => Vp
```

#### 938. `bundles/bloxd.io/main.js` (Changed code · before: `L19324-L19329` → after: `L19422-L19427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19422-L19427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L19422-L19427) · [Before (L19324-L19329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L19324-L19329)

```diff
-           var Kx = Hx(948),
-             rx = Hx(960),
-             vx = Hx(917),
-             Bx = Hx(113),
-             ox = Hx(937),
-             fx = Hx(954);
+           var Zp = gp(1025),
+             Tp = gp(1036),
+             zp = gp(988),
+             Op = gp(106),
+             Dp = gp(1008),
+             ap = gp(1031);
```

#### 939. `bundles/bloxd.io/main.js` (Changed code · before: `L19331` → after: `L19429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L19429) · [Before (L19331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L19331)

```diff
-             Tx = new Set(Object.values(Kx.b).flatMap((xx => xx.filter((xx => {
+             Ip = new Set(Object.values(Zp.c).flatMap((pp => pp.filter((pp => {
```

#### 940. `bundles/bloxd.io/main.js` (Changed code · before: `L19338` → after: `L19436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L19436) · [Before (L19338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L19338)

```diff
-             px = new fx.d(rx.j, "iosLowMemMsaaFlagOnAt"),
+             lp = new ap.b(Tp.k, "iosLowMemMsaaFlagOnAt"),
```

#### 941. `bundles/bloxd.io/main.js` (Changed code · before: `L19347` → after: `L19445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L19445) · [Before (L19347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L19347)

```diff
-             } = (0, ox.l)();
+             } = (0, Dp.j)();
```

#### 942. `bundles/bloxd.io/main.js` (Changed code · before: `L19364` → after: `L19462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L19462) · [Before (L19364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L19364)

```diff
-             return void 0 === jx && (jx = Px() && "msaa_off" === vx.d.ios_lowmem_msaa_v1), jx
+             return void 0 === Cp && (Cp = jp() && "msaa_off" === zp.c.ios_lowmem_msaa_v1), Cp
```

#### 943. `bundles/bloxd.io/main.js` (Changed code · before: `L19369` → after: `L19467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/main.js#L19467) · [Before (L19369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/main.js#L19369)

```diff
-             return !!hx && (null !== (xx = Yx()) && void 0 !== xx ? xx : dx() && px.on())
+             return !!bp && (null !== (pp = ip()) && void 0 !== pp ? pp : rp() && lp.on())
```
