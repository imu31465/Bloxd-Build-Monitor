# Changed — Bundle Modifications Report (Part 027 / 080)

- **Updated at**: `2026-12-16T01:15 JST`
- **Part**: `27 / 80` (**389** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 026](part-026.md) · [Part 028 →](part-028.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (wzxp2c.0107583b → f5x29.8b65fa83 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (1285 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169)

#### 271. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5028` → after: `L5028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R5028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L5028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5028) · [Before (L5028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5028)

```diff
-       return Math.ceil(MD(op, gp, Zp) * Oo.q)
+       return Math.ceil(md(JD, FD, kD) * UJ.r)
```

#### 272. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5042` → after: `L5042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R5042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L5042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5042) · [Before (L5042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5042)

```diff
-       if (op < 1e6) return `${op<1e5?(Math.floor(op/100)/10).toFixed(1):Math.floor(op/1e3)}k`;
+       if (JD < 1e6) return `${JD<1e5?(Math.floor(JD/100)/10).toFixed(1):Math.floor(JD/1e3)}k`;
```

#### 273. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5044` → after: `L5044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R5044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L5044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5044) · [Before (L5044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5044)

```diff
-       return `${gp<10?(Math.floor(100*gp)/100).toFixed(2):gp<100?(Math.floor(10*gp)/10).toFixed(1):Math.floor(gp)}M`
+       return `${FD<10?(Math.floor(100*FD)/100).toFixed(2):FD<100?(Math.floor(10*FD)/10).toFixed(1):Math.floor(FD)}M`
```

#### 274. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5060` → after: `L5060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R5060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L5060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5060) · [Before (L5060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5060)

```diff
-       qa = [`${ja}colNorth`, `${ja}colEast`, `${ja}colSouth`, `${ja}colWest`];
+       ru = [`${hu}colNorth`, `${hu}colEast`, `${hu}colSouth`, `${hu}colWest`];
```

#### 275. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5066` → after: `L5066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R5066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L5066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5066) · [Before (L5066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5066)

```diff
-         if (op < 60) return `${op}s`;
+         if (JD < 60) return `${JD}s`;
```

#### 276. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5068` → after: `L5068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R5068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L5068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5068) · [Before (L5068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5068)

```diff
-         return 0 === gp ? op / 60 + "m" : `${Math.floor(op/60)}m ${gp}s`
+         return 0 === FD ? JD / 60 + "m" : `${Math.floor(JD/60)}m ${FD}s`
```

#### 277. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5071` → after: `L5071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R5071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L5071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5071) · [Before (L5071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5071)

```diff
-         return op > 0 ? Ng.NOVA_FOCUS / op : 1 / 0
+         return JD > 0 ? XF.NOVA_FOCUS / JD : 1 / 0
```

#### 278. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5077` → after: `L5077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R5077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L5077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5077) · [Before (L5077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5077)

```diff
-       return op < 1e3 ? Math.round(pp).toLocaleString("en-US") : op < 1e6 ? `${op<1e5?(pp/1e3).toFixed(1).replace(/\.0$/,""):Math.round(pp/1e3)}k` : `${(pp/1e6).toFixed(op<1e7?2:1).replace(/\.?0+$/,"")}M`
+       return JD < 1e3 ? Math.round(DD).toLocaleString("en-US") : JD < 1e6 ? `${JD<1e5?(DD/1e3).toFixed(1).replace(/\.0$/,""):Math.round(DD/1e3)}k` : `${(DD/1e6).toFixed(JD<1e7?2:1).replace(/\.?0+$/,"")}M`
```

#### 279. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5106` → after: `L5106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R5106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L5106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5106) · [Before (L5106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5106)

```diff
-           key: `${ja}lookColNoLasers`
+           key: `${hu}lookColNoLasers`
```

#### 280. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5109` → after: `L5109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R5109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L5109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5109) · [Before (L5109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5109)

```diff
-           key: `${ja}lookColOff_blocked`
+           key: `${hu}lookColOff_blocked`
```

#### 281. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5112` → after: `L5112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R5112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L5112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5112) · [Before (L5112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5112)

```diff
-           key: `${ja}lookColOff_${op.state}`
+           key: `${hu}lookColOff_${JD.state}`
```

#### 282. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5115` → after: `L5115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R5115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L5115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5115) · [Before (L5115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5115)

```diff
-           key: `${ja}lookColLasersSome`,
+           key: `${hu}lookColLasersSome`,
```

#### 283. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5123` → after: `L5123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R5123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L5123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5123) · [Before (L5123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5123)

```diff
-           key: `${ja}lookColLasersSpots`,
+           key: `${hu}lookColLasersSpots`,
```

#### 284. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5130` → after: `L5130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R5130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L5130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5130) · [Before (L5130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5130)

```diff
-           key: `${ja}lookColLasers`,
+           key: `${hu}lookColLasers`,
```

#### 285. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5142` → after: `L5142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R5142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L5142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5142) · [Before (L5142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5142)

```diff
-           if (pp && pp.Wa === Ng.LASER_D && gp.lasers[pp.dir]) return {
+           if (DD && DD.Dp === XF.LASER_D && FD.lasers[DD.dir]) return {
```

#### 286. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5150` → after: `L5150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R5150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L5150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5150) · [Before (L5150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5150)

```diff
-         key: `${ja}lookLaserNoCollider`
+         key: `${hu}lookLaserNoCollider`
```

#### 287. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5157` → after: `L5157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R5157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L5157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5157) · [Before (L5157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5157)

```diff
-         key: zp.on ? `${ja}lookLaserFiring` : `${ja}lookLaserReady`
+         key: UD.on ? `${hu}lookLaserFiring` : `${hu}lookLaserReady`
```

#### 288. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5159` → after: `L5159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R5159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L5159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5159) · [Before (L5159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5159)

```diff
-         key: `${ja}lookLaserBlocked`
+         key: `${hu}lookLaserBlocked`
```

#### 289. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5161` → after: `L5161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R5161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L5161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5161) · [Before (L5161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5161)

```diff
-         key: `${ja}lookLaserClosed`
+         key: `${hu}lookLaserClosed`
```

#### 290. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5171-L5175` → after: `L5171-L5175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R5171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L5171-L5175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5171-L5175) · [Before (L5171-L5175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5171-L5175)

```diff
-       firing: `${ja}colSlotFiring`,
-       ready: `${ja}colSlotReady`,
-       blocked: `${ja}colSlotBlocked`,
-       empty: `${ja}colSlotEmpty`,
-       closed: `${ja}colSlotClosed`
+       firing: `${hu}colSlotFiring`,
+       ready: `${hu}colSlotReady`,
+       blocked: `${hu}colSlotBlocked`,
+       empty: `${hu}colSlotEmpty`,
+       closed: `${hu}colSlotClosed`
```

#### 291. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5190` → after: `L5190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R5190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L5190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5190) · [Before (L5190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5190)

```diff
-           key: `${ja}colSlotClear`
+           key: `${hu}colSlotClear`
```

#### 292. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5192` → after: `L5192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R5192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L5192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5192) · [Before (L5192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5192)

```diff
-           key: `${ja}colSlotAdd`,
+           key: `${hu}colSlotAdd`,
```

#### 293. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5201` → after: `L5201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R5201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L5201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5201) · [Before (L5201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5201)

```diff
-             key: "blocked" !== pp || zp[op] ? da[pp] : `${ja}colSlotGap`,
+             key: "blocked" !== DD || UD[JD] ? fu[DD] : `${hu}colSlotGap`,
```

#### 294. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5216` → after: `L5216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R5216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L5216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5216) · [Before (L5216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5216)

```diff
-         baf2RxHeat: null !== (op = pp.baf2ColRxHeat) && void 0 !== op ? op : 0
+         baf2RxHeat: null !== (JD = DD.baf2ColRxHeat) && void 0 !== JD ? JD : 0
```

#### 295. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5228` → after: `L5228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R5228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L5228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5228) · [Before (L5228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5228)

```diff
-         key: `${ja}colSubSome`,
+         key: `${hu}colSubSome`,
```

#### 296. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5234` → after: `L5234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R5234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L5234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5234) · [Before (L5234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5234)

```diff
-         key: `${ja}colSubSpots`,
+         key: `${hu}colSubSpots`,
```

#### 297. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5240` → after: `L5240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R5240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L5240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5240) · [Before (L5240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5240)

```diff
-         key: `${ja}colSub`,
+         key: `${hu}colSub`,
```

#### 298. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5250` → after: `L5250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R5250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L5250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5250) · [Before (L5250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5250)

```diff
-         key: `${ja}colState_noPowerIdle`
+         key: `${hu}colState_noPowerIdle`
```

#### 299. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5253` → after: `L5253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R5253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L5253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5253) · [Before (L5253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5253)

```diff
-         key: `${ja}colState_noPowerReactor`,
+         key: `${hu}colState_noPowerReactor`,
```

#### 300. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5259` → after: `L5259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R5259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L5259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5259) · [Before (L5259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5259)

```diff
-         key: `${ja}colState_${pp.baf2ColState}`
+         key: `${hu}colState_${DD.baf2ColState}`
```

#### 301. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5264` → after: `L5264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R5264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L5264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5264) · [Before (L5264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5264)

```diff
-         key: `${ja}colState_noInput`,
+         key: `${hu}colState_noInput`,
```

#### 302. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5270` → after: `L5270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R5270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L5270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5270) · [Before (L5270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5270)

```diff
-         key: `${ja}colState_noStarAlloy`,
+         key: `${hu}colState_noStarAlloy`,
```

#### 303. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5275` → after: `L5275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R5275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L5275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5275) · [Before (L5275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5275)

```diff
-         key: `${ja}colState_noGlowDust`,
+         key: `${hu}colState_noGlowDust`,
```

#### 304. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5280` → after: `L5280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R5280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L5280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5280) · [Before (L5280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5280)

```diff
-         key: `${ja}colState_running`
+         key: `${hu}colState_running`
```

#### 305. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5285` → after: `L5285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R5285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L5285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5285) · [Before (L5285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5285)

```diff
-       return pp.baf2ColP < 0 ? `${ja}colNext` : function(pp) {
+       return DD.baf2ColP < 0 ? `${hu}colNext` : function(DD) {
```

#### 306. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5288` → after: `L5288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R5288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L5288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5288) · [Before (L5288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5288)

```diff
-       }(pp) ? `${ja}colStalled` : null === Aa(pp) ? `${ja}colMaking` : `${ja}colNovaIn`
+       }(DD) ? `${hu}colStalled` : null === Zu(DD) ? `${hu}colMaking` : `${hu}colNovaIn`
```

#### 307. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5294` → after: `L5294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R5294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L5294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5294) · [Before (L5294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5294)

```diff
-       return op > 0 ? Math.max(0, Ng.NOVA_FOCUS - pp.baf2ColP) / op : null
+       return JD > 0 ? Math.max(0, XF.NOVA_FOCUS - DD.baf2ColP) / JD : null
```

#### 308. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5362` → after: `L5362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R5362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L5362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5362) · [Before (L5362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5362)

```diff
-       for (const [Tp, zp] of Object.entries(null !== (Zp = op.keys) && void 0 !== Zp ? Zp : {})) {
+       for (const [sD, UD] of Object.entries(null !== (kD = JD.keys) && void 0 !== kD ? kD : {})) {
```

#### 309. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5373` → after: `L5373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R5373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L5373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5373) · [Before (L5373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5373)

```diff
-       return pp(`${Wa}colFocusTip`, {
+       return DD(`${Nu}colFocusTip`, {
```

#### 310. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5412` → after: `L5412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R5412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L5412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5412) · [Before (L5412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5412)

```diff
-             Zp = pp + op > 0 ? 100 * (Ga + 1) / ca : 100 * (Ga - (Dp - 1)) / ca,
+             kD = DD + JD > 0 ? 100 * (Ru + 1) / au : 100 * (Ru - (dD - 1)) / au,
```

#### 311. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5416-L5419` → after: `L5416-L5419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R5416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L5416-L5419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5416-L5419) · [Before (L5416-L5419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5416-L5419)

```diff
-               left: `${Zp}%`,
-               width: `${gp}%`,
-               top: `${Tp}%`,
-               height: `${zp}%`
+               left: `${kD}%`,
+               width: `${FD}%`,
+               top: `${sD}%`,
+               height: `${UD}%`
```

#### 312. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5421-L5424` → after: `L5421-L5424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R5421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L5421-L5424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5421-L5424) · [Before (L5421-L5424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5421-L5424)

```diff
-               top: `${Zp}%`,
-               height: `${gp}%`,
-               left: `${Tp}%`,
-               width: `${zp}%`
+               top: `${kD}%`,
+               height: `${FD}%`,
+               left: `${sD}%`,
+               width: `${UD}%`
```

#### 313. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5431` → after: `L5431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R5431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L5431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5431) · [Before (L5431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5431)

```diff
-           }, `beam${jp}`))
+           }, `beam${eD}`))
```

#### 314. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5437` → after: `L5437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R5437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L5437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5437) · [Before (L5437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5437)

```diff
-         }, `spot${jp}`))
+         }, `spot${eD}`))
```

#### 315. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5442` → after: `L5442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R5442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L5442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5442) · [Before (L5442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5442)

```diff
-         for (const Zp of ra(null !== (Bp = op.baf2ColGaps) && void 0 !== Bp ? Bp : 0, jp)) {
+         for (const kD of Su(null !== (pD = JD.baf2ColGaps) && void 0 !== pD ? pD : 0, eD)) {
```

#### 316. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5447` → after: `L5447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R5447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L5447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5447) · [Before (L5447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5447)

```diff
-           }, `gap${jp},${Zp}`))
+           }, `gap${eD},${kD}`))
```

#### 317. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5450` → after: `L5450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R5450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L5450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5450) · [Before (L5450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5450)

```diff
-       for (const [jp, , qp] of null !== (Ip = null === gp || void 0 === gp ? void 0 : gp.blockers) && void 0 !== Ip ? Ip : []) {
+       for (const [eD, , yD] of null !== (zD = null === FD || void 0 === FD ? void 0 : FD.blockers) && void 0 !== zD ? zD : []) {
```

#### 318. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5452-L5453` → after: `L5452-L5453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R5452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L5452-L5453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5452-L5453) · [Before (L5452-L5453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5452-L5453)

```diff
-         const pp = jp - (null !== (lp = null === gp || void 0 === gp ? void 0 : gp.focus[0]) && void 0 !== lp ? lp : 0),
-           op = qp - (null !== (bp = null === gp || void 0 === gp ? void 0 : gp.focus[2]) && void 0 !== bp ? bp : 0);
+         const DD = eD - (null !== (jD = null === FD || void 0 === FD ? void 0 : FD.focus[0]) && void 0 !== jD ? jD : 0),
+           JD = yD - (null !== (tD = null === FD || void 0 === FD ? void 0 : FD.focus[2]) && void 0 !== tD ? tD : 0);
```

#### 319. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5457` → after: `L5457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R5457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L5457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5457) · [Before (L5457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5457)

```diff
-         }, `block${pp},${op}`))
+         }, `block${DD},${JD}`))
```

#### 320. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5474` → after: `L5474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R5474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L5474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5474) · [Before (L5474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5474)

```diff
-       } = (0, iT.D)(), Zp = Io(op.baf2ColLive).filter(Boolean).length;
+       } = (0, rs.I)(), kD = pJ(JD.baf2ColLive).filter(Boolean).length;
```

#### 321. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5480` → after: `L5480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R5480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L5480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5480) · [Before (L5480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5480)

```diff
-           children: gp(`${Wa}colLadder`)
+           children: FD(`${Nu}colLadder`)
```

#### 322. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5486` → after: `L5486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R5486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L5486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5486) · [Before (L5486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5486)

```diff
-             children: gp(`${Wa}colLadderChip`, {
+             children: FD(`${Nu}colLadderChip`, {
```

#### 323. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5504` → after: `L5504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R5504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L5504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5504) · [Before (L5504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5504)

```diff
-       } = (0, iT.D)(), Op = Math.min(gp, Zp);
+       } = (0, rs.I)(), xD = Math.min(FD, kD);
```

#### 324. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5513` → after: `L5513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R5513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L5513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5513) · [Before (L5513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5513)

```diff
-           children: zp(`${Wa}colOutOf`, {
+           children: UD(`${Nu}colOutOf`, {
```

#### 325. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5526` → after: `L5526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R5526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L5526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5526) · [Before (L5526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5526)

```diff
-           children: zp(`${Wa}colIntakeHeld`, {
+           children: UD(`${Nu}colIntakeHeld`, {
```

#### 326. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5540` → after: `L5540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R5540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L5540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5540) · [Before (L5540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5540)

```diff
-       } = (0, iT.D)();
+       } = (0, rs.I)();
```

#### 327. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5545` → after: `L5545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R5545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L5545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5545) · [Before (L5545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5545)

```diff
-           children: (0, lz.jsx)(rT.b, {
+           children: (0, jU.jsx)(Bs.c, {
```

#### 328. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5551` → after: `L5551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R5551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L5551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5551) · [Before (L5551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5551)

```diff
-           children: (0, QT.f)(gp, op)
+           children: (0, Ps.c)(FD, JD)
```

#### 329. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5575` → after: `L5575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R5575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L5575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5575) · [Before (L5575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5575)

```diff
-       } = (0, iT.D)(), ap = VO(), {
+       } = (0, rs.I)(), uD = Sx(), {
```

#### 330. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5591` → after: `L5591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R5591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L5591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5591) · [Before (L5591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5591)

```diff
-         Cp = null !== (op = null === Bp || void 0 === Bp ? void 0 : Bp.baf2ColP) && void 0 !== op ? op : -1;
+         hD = null !== (JD = null === pD || void 0 === pD ? void 0 : pD.baf2ColP) && void 0 !== JD ? JD : -1;
```

#### 331. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5596` → after: `L5596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R5596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L5596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5596) · [Before (L5596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5596)

```diff
-             key: `${ja}colBeltItIn`,
+             key: `${hu}colBeltItIn`,
```

#### 332. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5622` → after: `L5622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R5622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L5622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5622) · [Before (L5622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5622)

```diff
-       ip.current = Vp.draw > 0 ? Vp : null;
+       rD.current = SD.draw > 0 ? SD : null;
```

#### 333. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5625` → after: `L5625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R5625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L5625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5625) · [Before (L5625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5625)

```diff
-         Rp = null !== lp && void 0 !== lp ? lp : Bp.baf2ColHold,
+         qD = null !== jD && void 0 !== jD ? jD : pD.baf2ColHold,
```

#### 334. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5628` → after: `L5628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R5628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L5628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5628) · [Before (L5628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5628)

```diff
-           return "idle" === pp.baf2ColRxState ? null : null !== (op = null === (gp = va(pp)) || void 0 === gp ? void 0 : gp.fix) && void 0 !== op ? op : null
+           return "idle" === DD.baf2ColRxState ? null : null !== (JD = null === (FD = qu(DD)) || void 0 === FD ? void 0 : FD.fix) && void 0 !== JD ? JD : null
```

#### 335. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5634` → after: `L5634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R5634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L5634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5634) · [Before (L5634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5634)

```diff
-           const Zp = null !== (op = pp.baf2ColSentHeld) && void 0 !== op ? op : null;
+           const kD = null !== (JD = DD.baf2ColSentHeld) && void 0 !== JD ? JD : null;
```

#### 336. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5636` → after: `L5636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R5636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L5636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5636) · [Before (L5636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5636)

```diff
-             key: null === Zp ? `${ja}colNovaSentToMachine` : `${ja}colNovaSentTo`,
+             key: null === kD ? `${hu}colNovaSentToMachine` : `${hu}colNovaSentTo`,
```

#### 337. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5641` → after: `L5641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R5641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L5641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5641) · [Before (L5641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5641)

```diff
-         yp = dp ? Dp(`${Wa}colFocusOf`, {
+         CD = LD ? dD(`${Nu}colFocusOf`, {
```

#### 338. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5645` → after: `L5645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R5645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L5645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5645) · [Before (L5645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5645)

```diff
-       return (0, lz.jsx)(DO.c, {
+       return (0, jU.jsx)(dx.d, {
```

#### 339. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5660` → after: `L5660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R5660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L5660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5660) · [Before (L5660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5660)

```diff
-                 children: (0, lz.jsx)(rT.b, {
+                 children: (0, jU.jsx)(Bs.c, {
```

#### 340. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5667` → after: `L5667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R5667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L5667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5667) · [Before (L5667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5667)

```diff
-                   children: (0, QT.f)(Dp, pZ)
+                   children: (0, Ps.c)(dD, wF)
```

#### 341. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5672` → after: `L5672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R5672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L5672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5672) · [Before (L5672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5672)

```diff
-             }), (0, lz.jsx)(aO.i, {
+             }), (0, jU.jsx)(ux.m, {
```

#### 342. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5699` → after: `L5699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R5699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L5699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5699) · [Before (L5699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5699)

```diff
-                     }), " ", Dp(`${Wa}colFocusPerS`)]
+                     }), " ", dD(`${Nu}colFocusPerS`)]
```

#### 343. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5706` → after: `L5706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R5706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L5706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5706) · [Before (L5706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5706)

```diff
-                     }), vp ? Dp(`${Wa}colDrawOf`, {
+                     }), fD ? dD(`${Nu}colDrawOf`, {
```

#### 344. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5709` → after: `L5709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R5709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L5709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5709) · [Before (L5709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5709)

```diff
-                     }) : Dp(`${Wa}colPowerPerS`, {
+                     }) : dD(`${Nu}colPowerPerS`, {
```

#### 345. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5726` → after: `L5726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R5726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L5726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5726) · [Before (L5726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5726)

```diff
-                   item: (0, QT.f)(Dp, Up.item)
+                   item: (0, Ps.c)(dD, GD.item)
```

#### 346. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5731-L5732` → after: `L5731-L5732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R5731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L5731-L5732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5731-L5732) · [Before (L5731-L5732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5731-L5732)

```diff
-                   target: (0, QT.f)(Dp, Ap.target),
-                   amount: String(null !== (gp = Ap.held) && void 0 !== gp ? gp : 0)
+                   target: (0, Ps.c)(dD, cD.target),
+                   amount: String(null !== (FD = cD.held) && void 0 !== FD ? FD : 0)
```

#### 347. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5752` → after: `L5752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R5752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L5752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5752) · [Before (L5752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5752)

```diff
-                     children: Dp(`${Wa}colNovaHeld`, {
+                     children: dD(`${Nu}colNovaHeld`, {
```

#### 348. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5756` → after: `L5756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R5756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L5756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5756) · [Before (L5756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5756)

```diff
-                   }), rp && (0, lz.jsx)(aO.m, {
+                   }), BD && (0, jU.jsx)(ux.q, {
```

#### 349. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5765` → after: `L5765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R5765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L5765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5765) · [Before (L5765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5765)

```diff
-                     children: Dp(`${Wa}colTake`)
+                     children: dD(`${Nu}colTake`)
```

#### 350. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5787` → after: `L5787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R5787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L5787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5787) · [Before (L5787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5787)

```diff
-                     children: Dp(`${Wa}colHold`)
+                     children: dD(`${Nu}colHold`)
```

#### 351. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5789` → after: `L5789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R5789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L5789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5789) · [Before (L5789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5789)

```diff
-                     children: Dp(`${Wa}colHoldNote`)
+                     children: dD(`${Nu}colHoldNote`)
```

#### 352. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5800` → after: `L5800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R5800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L5800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5800) · [Before (L5800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5800)

```diff
-                 children: Va(Bp.baf2ColLasers, Bp.baf2ColSpots, Bp.baf2ColLive, Vp.beamsOn, null !== (Tp = Bp.baf2ColGaps) && void 0 !== Tp ? Tp : 0).map((pp => (0, lz.jsxs)("li", {
+                 children: nu(pD.baf2ColLasers, pD.baf2ColSpots, pD.baf2ColLive, SD.beamsOn, null !== (sD = pD.baf2ColGaps) && void 0 !== sD ? sD : 0).map((DD => (0, jU.jsxs)("li", {
```

#### 353. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5839` → after: `L5839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R5839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L5839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5839) · [Before (L5839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5839)

```diff
-         return `Island ${op+1}`
+         return `Island ${JD+1}`
```

#### 354. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5845` → after: `L5845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R5845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L5845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5845) · [Before (L5845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5845)

```diff
-         return `${ea}islandsBlocked${pp[0].toUpperCase()}${pp.slice(1)}`
+         return `${Wu}islandsBlocked${DD[0].toUpperCase()}${DD.slice(1)}`
```

#### 355. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5872` → after: `L5872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R5872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L5872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5872) · [Before (L5872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5872)

```diff
-     const aB = FT.b + 15e3;
+     const jp = Is.d + 15e3;
```

#### 356. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5879` → after: `L5879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R5879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L5879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5879) · [Before (L5879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5879)

```diff
-       return void 0 !== pp && gp - pp.atMs < FT.b && op.baf2IslandName === pp.from
+       return void 0 !== DD && FD - DD.atMs < Is.d && JD.baf2IslandName === DD.from
```

#### 357. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5887` → after: `L5887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R5887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L5887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5887) · [Before (L5887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5887)

```diff
-       return `\0${pp}\0`
+       return `\0${DD}\0`
```

#### 358. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5905-L5908` → after: `L5905-L5908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R5905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L5905-L5908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5905-L5908) · [Before (L5905-L5908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5905-L5908)

```diff
-       removed: `${ea}islandsCoopRemoved`,
-       deleted: `${ea}islandsCoopDeleted`,
-       notReady: `${ea}islandsCoopNotReady`,
-       gone: `${ea}islandsCoopGone`
+       removed: `${Wu}islandsCoopRemoved`,
+       deleted: `${Wu}islandsCoopDeleted`,
+       notReady: `${Wu}islandsCoopNotReady`,
+       gone: `${Wu}islandsCoopGone`
```

#### 359. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5947` → after: `L5947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R5947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L5947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5947) · [Before (L5947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5947)

```diff
-           key: `${ea}islandsCoopKeepOwn`
+           key: `${Wu}islandsCoopKeepOwn`
```

#### 360. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5972` → after: `L5972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R5972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L5972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5972) · [Before (L5972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5972)

```diff
-           key: `${ea}islandsCoopOwnLost`
+           key: `${Wu}islandsCoopOwnLost`
```

#### 361. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5975` → after: `L5975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R5975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L5975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5975) · [Before (L5975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5975)

```diff
-           key: `${ea}islandsCoopDeleteMembers`
+           key: `${Wu}islandsCoopDeleteMembers`
```

#### 362. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5977` → after: `L5977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R5977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L5977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5977) · [Before (L5977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5977)

```diff
-           key: `${ea}islandsCoopKeepOwn`
+           key: `${Wu}islandsCoopKeepOwn`
```

#### 363. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5997` → after: `L5997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R5997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L5997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5997) · [Before (L5997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5997)

```diff
-         key: `${ea}islandsCoopDeleteMembers`
+         key: `${Wu}islandsCoopDeleteMembers`
```

#### 364. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5999` → after: `L5999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R5999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L5999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5999) · [Before (L5999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5999)

```diff
-         key: `${ea}islandsCoopKeepOwn`
+         key: `${Wu}islandsCoopKeepOwn`
```

#### 365. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6001` → after: `L6001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R6001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L6001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6001) · [Before (L6001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6001)

```diff
-         key: null !== (rp = ap.baf2CoopLeft) && void 0 !== rp && rp.length ? `${ea}islandsCoopManageThereClaim` : `${ea}islandsCoopManageThere`
+         key: null !== (BD = uD.baf2CoopLeft) && void 0 !== BD && BD.length ? `${Wu}islandsCoopManageThereClaim` : `${Wu}islandsCoopManageThere`
```

#### 366. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6033` → after: `L6033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R6033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L6033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6033) · [Before (L6033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6033)

```diff
-       return void 0 !== pp && op < pp.answer && gp - pp.atMs < FT.b
+       return void 0 !== DD && JD < DD.answer && FD - DD.atMs < Is.d
```

#### 367. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6085` → after: `L6085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R6085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L6085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6085) · [Before (L6085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6085)

```diff
-           gp((pp => (null === pp || void 0 === pp ? void 0 : pp.marginTop) === (null === Dp || void 0 === Dp ? void 0 : Dp.marginTop) && (null === pp || void 0 === pp ? void 0 : pp.maxHeight) === (null === Dp || void 0 === Dp ? void 0 : Dp.maxHeight) ? pp : Dp))
+           FD((DD => (null === DD || void 0 === DD ? void 0 : DD.marginTop) === (null === dD || void 0 === dD ? void 0 : dD.marginTop) && (null === DD || void 0 === DD ? void 0 : DD.maxHeight) === (null === dD || void 0 === dD ? void 0 : dD.maxHeight) ? DD : dD))
```

#### 368. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6128` → after: `L6128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R6128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L6128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6128) · [Before (L6128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6128)

```diff
-       } = ip(op), zp = jp(op, qp), Op = gp(`${VB}${zp.key}`, {
+       } = rD(JD), UD = eD(JD, yD), xD = FD(`${qp}${UD.key}`, {
```

#### 369. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6130` → after: `L6130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R6130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L6130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6130) · [Before (L6130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6130)

```diff
-         name: gp(`${VB}${Up(op).nameKey}`)
+         name: FD(`${qp}${GD(JD).nameKey}`)
```

#### 370. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6167` → after: `L6167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R6167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L6167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6167) · [Before (L6167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6167)

```diff
-         } = (0, iT.D)(),
+         } = (0, rs.I)(),
```

#### 371. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6188` → after: `L6188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R6188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L6188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6188) · [Before (L6188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6188)

```diff
-       return (0, lz.jsx)(DO.c, {
+       return (0, jU.jsx)(dx.d, {
```

#### 372. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6204` → after: `L6204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R6204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L6204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6204) · [Before (L6204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6204)

```diff
-                 children: void 0 === ip ? bB(Dp, `${MB}islandsTransferOwn`, {
+                 children: void 0 === rD ? hp(dD, `${Ep}islandsTransferOwn`, {
```

#### 373. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6206` → after: `L6206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R6206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L6206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6206) · [Before (L6206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6206)

```diff
-                 }) : bB(Dp, `${MB}islandsTransfer`, {
+                 }) : hp(dD, `${Ep}islandsTransfer`, {
```

#### 374. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6211` → after: `L6211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R6211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L6211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6211) · [Before (L6211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6211)

```diff
-                 children: qp ? Dp(`${MB}islandsTransferNow`) : Dp(`${MB}islandsTransferIn`, {
+                 children: yD ? dD(`${Ep}islandsTransferNow`) : dD(`${Ep}islandsTransferIn`, {
```

#### 375. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6215-L6216` → after: `L6215-L6216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R6215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L6215-L6216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6215-L6216) · [Before (L6215-L6216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6215-L6216)

```diff
-             }), (0, lz.jsx)(aO.i, {
-               ariaLabel: Dp(`${MB}islandsClose`),
+             }), (0, jU.jsx)(ux.m, {
+               ariaLabel: dD(`${Ep}islandsClose`),
```

#### 376. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6223` → after: `L6223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R6223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L6223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6223) · [Before (L6223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6223)

```diff
-               children: Dp(`${MB}islandsTransferNote`)
+               children: dD(`${Ep}islandsTransferNote`)
```

#### 377. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6226` → after: `L6226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R6226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L6226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6226) · [Before (L6226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6226)

```diff
-               children: (0, lz.jsx)(aO.d, {
+               children: (0, jU.jsx)(ux.h, {
```

#### 378. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6232` → after: `L6232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R6232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L6232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6232) · [Before (L6232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6232)

```diff
-                 children: Dp(`${MB}islandsTransferStay`)
+                 children: dD(`${Ep}islandsTransferStay`)
```

#### 379. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6239-L6240` → after: `L6239-L6240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R6239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L6239-L6240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6239-L6240) · [Before (L6239-L6240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6239-L6240)

```diff
-     var XB = gp(1946),
-       mB = gp(1453),
+     var Mp = FD(1855),
+       Np = FD(1397),
```

#### 380. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6250` → after: `L6250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R6250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L6250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6250) · [Before (L6250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6250)

```diff
-       return void 0 === op ? gp : "string" === typeof op ? op : Array.isArray(op) ? op.map((op => "string" === typeof op ? op : "translationKey" in op ? pp(op.translationKey) : "")).join("") : pp(op.translationKey)
+       return void 0 === JD ? FD : "string" === typeof JD ? JD : Array.isArray(JD) ? JD.map((JD => "string" === typeof JD ? JD : "translationKey" in JD ? DD(JD.translationKey) : "")).join("") : DD(JD.translationKey)
```

#### 381. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6255` → after: `L6255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R6255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L6255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6255) · [Before (L6255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6255)

```diff
-       for (const [gp, Zp] of Object.entries(null !== pp && void 0 !== pp ? pp : {})) op[gp] = Zp < 0 ? az(Zp) : Zp.toLocaleString("en-US");
+       for (const [FD, kD] of Object.entries(null !== DD && void 0 !== DD ? DD : {})) JD[FD] = kD < 0 ? uU(kD) : kD.toLocaleString("en-US");
```

#### 382. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6262-L6263` → after: `L6262-L6263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R6262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L6262-L6263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6262-L6263) · [Before (L6262-L6263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6262-L6263)

```diff
-         use: pp(`${GB}lookUse_${gp}`),
-         Use: pp(`${GB}lookUseStart_${gp}`)
+         use: DD(`${Hp}lookUse_${FD}`),
+         Use: DD(`${Hp}lookUseStart_${FD}`)
```

#### 383. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6273` → after: `L6273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R6273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L6273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6273) · [Before (L6273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6273)

```diff
-         children: (0, lz.jsx)(rT.b, {
+         children: (0, jU.jsx)(Bs.c, {
```

#### 384. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6291` → after: `L6291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R6291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L6291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6291) · [Before (L6291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6291)

```diff
-           "aria-label": `${op}: ${Zp}`,
+           "aria-label": `${JD}: ${kD}`,
```

#### 385. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6298` → after: `L6298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R6298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L6298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6298) · [Before (L6298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6298)

```diff
-               width: `${gp}%`
+               width: `${FD}%`
```

#### 386. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6325` → after: `L6325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R6325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L6325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6325) · [Before (L6325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6325)

```diff
-               children: Tp ? `\u2713${Zp}` : `${gp}/${Zp}`
+               children: sD ? `\u2713${kD}` : `${FD}/${kD}`
```

#### 387. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6341` → after: `L6341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R6341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L6341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6341) · [Before (L6341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6341)

```diff
-       return pp(`${GB}${gp}`, {
+       return DD(`${Hp}${FD}`, {
```

#### 388. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6343` → after: `L6343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R6343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L6343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6343) · [Before (L6343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6343)

```diff
-         name: pp(`${GB}${Up(op).nameKey}`)
+         name: DD(`${Hp}${GD(JD).nameKey}`)
```

#### 389. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6356` → after: `L6356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R6356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L6356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6356) · [Before (L6356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6356)

```diff
-         "aria-label": gp(`${GB}questCoreLabel`, {
+         "aria-label": FD(`${Hp}questCoreLabel`, {
```

#### 390. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6365` → after: `L6365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R6365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L6365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6365) · [Before (L6365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6365)

```diff
-           children: gp(`${GB}questCore`, {
+           children: FD(`${Hp}questCore`, {
```

#### 391. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6373` → after: `L6373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R6373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L6373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6373) · [Before (L6373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6373)

```diff
-               width: `${zp}%`
+               width: `${UD}%`
```

#### 392. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6389` → after: `L6389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R6389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L6389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6389) · [Before (L6389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6389)

```diff
-         "aria-label": gp(`${GB}questStepsProgress`, {
+         "aria-label": FD(`${Hp}questStepsProgress`, {
```

#### 393. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6420` → after: `L6420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R6420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L6420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6420) · [Before (L6420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6420)

```diff
-       } = (0, DT.m)(["isTouchScreen"]), Op = op.item ? function(pp, op, gp) {
+       } = (0, xs.p)(["isTouchScreen"]), xD = JD.item ? function(DD, JD, FD) {
```

#### 394. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6424-L6425` → after: `L6424-L6425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R6424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L6424-L6425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6424-L6425) · [Before (L6424-L6425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6424-L6425)

```diff
-         return op.length < 2 ? null !== (gp = op[0]) && void 0 !== gp ? gp : "" : pp(`${GB}listAnd`, {
-           rest: op.slice(0, -1).join(pp(`${GB}listComma`)),
+         return JD.length < 2 ? null !== (FD = JD[0]) && void 0 !== FD ? FD : "" : DD(`${Hp}listAnd`, {
+           rest: JD.slice(0, -1).join(DD(`${Hp}listComma`)),
```

#### 395. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6428` → after: `L6428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R6428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L6428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6428) · [Before (L6428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6428)

```diff
-       }(Zp, [Dp, ...ap]), lp = Zp(`${GB}${op.key}`, {
+       }(kD, [dD, ...uD]), jD = kD(`${Hp}${JD.key}`, {
```

#### 396. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6464` → after: `L6464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R6464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L6464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6464) · [Before (L6464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6464)

```diff
-             progress: `${op.amount.toLocaleString("en-US")}/${op.total.toLocaleString("en-US")}`
+             progress: `${JD.amount.toLocaleString("en-US")}/${JD.total.toLocaleString("en-US")}`
```

#### 397. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6478-L6480` → after: `L6478-L6480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R6478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L6478-L6480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6478-L6480) · [Before (L6478-L6480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6478-L6480)

```diff
-         on: `${NB}tutorialButtonOn`,
-         hud: `${NB}tutorialButtonHud`,
-         off: `${NB}tutorialButtonOff`
+         on: `${Fz}tutorialButtonOn`,
+         hud: `${Fz}tutorialButtonHud`,
+         off: `${Fz}tutorialButtonOff`
```

#### 398. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6483-L6485` → after: `L6483-L6485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R6483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L6483-L6485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6483-L6485) · [Before (L6483-L6485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6483-L6485)

```diff
-         on: `${NB}tutorialPickedOn`,
-         hud: `${NB}tutorialPickedHud`,
-         off: `${NB}tutorialPickedOff`
+         on: `${Fz}tutorialPickedOn`,
+         hud: `${Fz}tutorialPickedHud`,
+         off: `${Fz}tutorialPickedOff`
```

#### 399. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6500` → after: `L6500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R6500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L6500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6500) · [Before (L6500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6500)

```diff
-           baf2ToastText: [(0, Yp.ud)({
+           baf2ToastText: [(0, oD.Bd)({
```

#### 400. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6502` → after: `L6502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R6502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L6502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6502) · [Before (L6502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6502)

```diff
-           }, Yp.E.whiteUiText)],
+           }, oD.F.whiteUiText)],
```

#### 401. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6511` → after: `L6511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R6511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L6511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6511) · [Before (L6511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6511)

```diff
-       return pp(`${GB}${gp}`, HB(Zp))
+       return DD(`${Hp}${FD}`, vp(kD))
```

#### 402. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6526` → after: `L6526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R6526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L6526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6526) · [Before (L6526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6526)

```diff
-         children: gp(`${GB}${op}`)
+         children: FD(`${Hp}${JD}`)
```

#### 403. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6541` → after: `L6541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R6541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L6541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6541) · [Before (L6541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6541)

```diff
-           children: gp(`${GB}currentQuest`)
+           children: FD(`${Hp}currentQuest`)
```

#### 404. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6560` → after: `L6560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R6560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L6560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6560) · [Before (L6560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6560)

```diff
-           children: [gp(`${GB}questReward`), (0, lz.jsx)(YB, {
+           children: [FD(`${Hp}questReward`), (0, jU.jsx)(lp, {
```

#### 405. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6602` → after: `L6602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R6602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L6602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6602) · [Before (L6602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6602)

```diff
-         zp = Zp(`${GB}questBookChapterProgress`, {
+         UD = kD(`${Hp}questBookChapterProgress`, {
```

#### 406. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6618` → after: `L6618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R6618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L6618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6618) · [Before (L6618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6618)

```diff
-               width: `${Tp}%`
+               width: `${sD}%`
```

#### 407. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6636-L6637` → after: `L6636-L6637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R6636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L6636-L6637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6636-L6637) · [Before (L6636-L6637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6636-L6637)

```diff
-         Op = (null !== Zp && void 0 !== Zp ? Zp : []).filter((pp => !pp[4])),
-         Dp = (null !== Zp && void 0 !== Zp ? Zp : []).filter((pp => pp[4])),
+         xD = (null !== kD && void 0 !== kD ? kD : []).filter((DD => !DD[4])),
+         dD = (null !== kD && void 0 !== kD ? kD : []).filter((DD => DD[4])),
```

#### 408. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6672` → after: `L6672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R6672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L6672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6672) · [Before (L6672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6672)

```diff
-             children: Tp(`${GB}questSide`)
+             children: sD(`${Hp}questSide`)
```

#### 409. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6690` → after: `L6690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R6690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L6690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6690) · [Before (L6690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6690)

```diff
-             children: Tp(`${GB}questBookSidesDone`)
+             children: sD(`${Hp}questBookSidesDone`)
```

#### 410. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6712` → after: `L6712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R6712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L6712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6712) · [Before (L6712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6712)

```diff
-       } = (0, iT.D)(), lp = (0, XB.h)(AT, Op.get()), bp = null !== (op = lp.tier) && void 0 !== op ? op : 1, [jp, qp] = (0, Zp.useState)(null), Up = (null === jp || void 0 === jp ? void 0 : jp.at) === bp ? jp.tier : bp, rp = (0, Zp.useRef)(null), dp = null !== lp.chapters;
+       } = (0, rs.I)(), jD = (0, Mp.i)(cs, xD.get()), tD = null !== (JD = jD.tier) && void 0 !== JD ? JD : 1, [eD, yD] = (0, kD.useState)(null), GD = (null === eD || void 0 === eD ? void 0 : eD.at) === tD ? eD.tier : tD, BD = (0, kD.useRef)(null), LD = null !== jD.chapters;
```

#### 411. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6726` → after: `L6726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R6726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L6726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6726) · [Before (L6726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6726)

```diff
-       return (0, lz.jsx)(DO.c, {
+       return (0, jU.jsx)(dx.d, {
```

#### 412. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6740-L6741` → after: `L6740-L6741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R6740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L6740-L6741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6740-L6741) · [Before (L6740-L6741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6740-L6741)

```diff
-               children: Bp(`${GB}questBookTitle`)
-             }), (0, lz.jsx)(aO.m, {
+               children: pD(`${Hp}questBookTitle`)
+             }), (0, jU.jsx)(ux.q, {
```

#### 413. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6752` → after: `L6752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R6752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L6752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6752) · [Before (L6752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6752)

```diff
-             }), (0, lz.jsx)(aO.i, {
+             }), (0, jU.jsx)(ux.m, {
```

#### 414. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6757` → after: `L6757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R6757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L6757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6757) · [Before (L6757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6757)

```diff
-             "aria-label": Bp(`${GB}questBookChapters`),
+             "aria-label": pD(`${Hp}questBookChapters`),
```

#### 415. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6766` → after: `L6766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R6766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L6766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6766) · [Before (L6766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6766)

```diff
-                 Op = zp ? Bp(`${GB}coreAtomicHidden`) : EB(Bp, gp);
+                 xD = UD ? pD(`${Hp}coreAtomicHidden`) : Xp(pD, FD);
```

#### 416. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6795` → after: `L6795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R6795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L6795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6795) · [Before (L6795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6795)

```diff
-               children: Bp(`${GB}questBookAllDone`)
+               children: pD(`${Hp}questBookAllDone`)
```

#### 417. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6799` → after: `L6799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R6799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L6799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6799) · [Before (L6799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6799)

```diff
-               quests: null !== (zp = null === Vp || void 0 === Vp ? void 0 : Vp[1]) && void 0 !== zp ? zp : null,
+               quests: null !== (UD = null === SD || void 0 === SD ? void 0 : SD[1]) && void 0 !== UD ? UD : null,
```

#### 418. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6814` → after: `L6814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R6814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L6814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6814) · [Before (L6814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6814)

```diff
-         hb: zp
+         pe: UD
```

#### 419. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6818` → after: `L6818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R6818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L6818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6818) · [Before (L6818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6818)

```diff
-       } = (0, iT.D)(), Dp = op.map(((pp, op) => {
+       } = (0, rs.I)(), dD = JD.map(((DD, JD) => {
```

#### 420. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6838-L6839` → after: `L6838-L6839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R6838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L6838-L6839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6838-L6839) · [Before (L6838-L6839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6838-L6839)

```diff
-             "aria-label": Ip ? Op(`${bI}coreAtomicHidden`) : void 0,
-             title: Ip ? void 0 : Op(`${bI}${pp.nameKey}`),
+             "aria-label": zD ? xD(`${hz}coreAtomicHidden`) : void 0,
+             title: zD ? void 0 : xD(`${hz}${DD.nameKey}`),
```

#### 421. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6880` → after: `L6880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R6880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L6880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6880) · [Before (L6880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6880)

```diff
-       } = (0, iT.D)(), gp = Tp.findIndex((pp => void 0 !== pp.stage)), Zp = Tp.findIndex((pp => void 0 !== pp.reactorTier)), zp = gp < 0 ? Tp : Tp.slice(0, gp), Op = gp < 0 ? [] : Tp.slice(gp, Zp < 0 ? void 0 : Zp), ap = Zp < 0 || !Dp() ? [] : Tp.slice(Zp);
+       } = (0, rs.I)(), FD = sD.findIndex((DD => void 0 !== DD.stage)), kD = sD.findIndex((DD => void 0 !== DD.reactorTier)), UD = FD < 0 ? sD : sD.slice(0, FD), xD = FD < 0 ? [] : sD.slice(FD, kD < 0 ? void 0 : kD), uD = kD < 0 || !dD() ? [] : sD.slice(kD);
```

#### 422. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6886` → after: `L6886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R6886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L6886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6886) · [Before (L6886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6886)

```diff
-           label: op(`${bI}coreTiersLabel`),
+           label: JD(`${hz}coreTiersLabel`),
```

#### 423. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6892` → after: `L6892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R6892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L6892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6892) · [Before (L6892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6892)

```diff
-           label: op(`${bI}coreStagesLabel`),
+           label: JD(`${hz}coreStagesLabel`),
```

#### 424. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6898` → after: `L6898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R6898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L6898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6898) · [Before (L6898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6898)

```diff
-           label: op(`${bI}coreAtomicLabel`),
+           label: JD(`${hz}coreAtomicLabel`),
```

#### 425. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6916` → after: `L6916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R6916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L6916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6916) · [Before (L6916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6916)

```diff
-           children: (0, lz.jsx)(rT.b, {
+           children: (0, jU.jsx)(Bs.c, {
```

#### 426. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6933` → after: `L6933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R6933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L6933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6933) · [Before (L6933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6933)

```diff
-         op.set(Zp, (null !== (gp = op.get(Zp)) && void 0 !== gp ? gp : 0) + 1)
+         JD.set(kD, (null !== (FD = JD.get(kD)) && void 0 !== FD ? FD : 0) + 1)
```

#### 427. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6962` → after: `L6962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R6962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L6962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6962) · [Before (L6962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6962)

```diff
-       } = (0, iT.D)(), [zp, Op] = (0, Zp.useState)(null), Dp = null !== zp && op.includes(zp) ? zp : null;
+       } = (0, rs.I)(), [UD, xD] = (0, kD.useState)(null), dD = null !== UD && JD.includes(UD) ? UD : null;
```

#### 428. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6967` → after: `L6967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R6967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L6967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6967) · [Before (L6967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6967)

```diff
-           children: Tp(`${iI}coreRewardUnlocks`)
+           children: sD(`${Lz}coreRewardUnlocks`)
```

#### 429. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6975-L6976` → after: `L6975-L6976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R6975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L6975-L6976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6975-L6976) · [Before (L6975-L6976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6975-L6976)

```diff
-               title: (0, QT.f)(Tp, pp),
-               "aria-label": (0, QT.f)(Tp, pp),
+               title: (0, Ps.c)(sD, DD),
+               "aria-label": (0, Ps.c)(sD, DD),
```

#### 430. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6981` → after: `L6981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R6981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L6981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6981) · [Before (L6981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6981)

```diff
-               children: (0, lz.jsx)(rT.b, {
+               children: (0, jU.jsx)(Bs.c, {
```

#### 431. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6995` → after: `L6995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R6995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L6995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6995) · [Before (L6995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6995)

```diff
-           }), null === Dp && Tp(`${iI}coreRecipeTap`)]
+           }), null === dD && sD(`${Lz}coreRecipeTap`)]
```

#### 432. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7009` → after: `L7009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R7009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L7009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7009) · [Before (L7009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7009)

```diff
-       } = (0, iT.D)(), Dp = Tp > 1 ? Up(Tp - 1) : void 0, ap = Math.round(2 * Zp.islandRadius), Bp = Dp ? Math.round(2 * Dp.islandRadius) : ap, Ip = Tp >= 3 ? qZ(Tp) : null;
+       } = (0, rs.I)(), dD = sD > 1 ? GD(sD - 1) : void 0, uD = Math.round(2 * kD.islandRadius), pD = dD ? Math.round(2 * dD.islandRadius) : uD, zD = sD >= 3 ? jk(sD) : null;
```

#### 433. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7017-L7018` → after: `L7017-L7018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R7017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L7017-L7018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7017-L7018) · [Before (L7017-L7018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7017-L7018)

```diff
-             value: `${ap}\xd7${ap}`,
-             label: Op(`${iI}coreStatIsland`),
+             value: `${uD}\xd7${uD}`,
+             label: xD(`${Lz}coreStatIsland`),
```

#### 434. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7022-L7023` → after: `L7022-L7023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R7022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L7022-L7023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7022-L7023) · [Before (L7022-L7023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7022-L7023)

```diff
-             label: Op(`${iI}coreStatMachines`),
-             more: Zp.machineAllowance - (null !== (op = null === Dp || void 0 === Dp ? void 0 : Dp.machineAllowance) && void 0 !== op ? op : Zp.machineAllowance)
+             label: xD(`${Lz}coreStatMachines`),
+             more: kD.machineAllowance - (null !== (JD = null === dD || void 0 === dD ? void 0 : dD.machineAllowance) && void 0 !== JD ? JD : kD.machineAllowance)
```

#### 435. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7026-L7027` → after: `L7026-L7027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R7026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L7026-L7027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7026-L7027) · [Before (L7026-L7027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7026-L7027)

```diff
-             label: Op(`${iI}coreStatBelts`),
-             more: Zp.beltAllowance - (null !== (gp = null === Dp || void 0 === Dp ? void 0 : Dp.beltAllowance) && void 0 !== gp ? gp : Zp.beltAllowance)
+             label: xD(`${Lz}coreStatBelts`),
+             more: kD.beltAllowance - (null !== (FD = null === dD || void 0 === dD ? void 0 : dD.beltAllowance) && void 0 !== FD ? FD : kD.beltAllowance)
```

#### 436. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7030` → after: `L7030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R7030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L7030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7030) · [Before (L7030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7030)

```diff
-             label: Op(`${iI}coreStatStorage`),
+             label: xD(`${Lz}coreStatStorage`),
```

#### 437. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7037` → after: `L7037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R7037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L7037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7037) · [Before (L7037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7037)

```diff
-             children: Op(`${iI}coreRewardItem`)
+             children: xD(`${Lz}coreRewardItem`)
```

#### 438. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7046` → after: `L7046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R7046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L7046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7046) · [Before (L7046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7046)

```diff
-             children: Op(Zp.newDeposits.length > 1 ? `${iI}coreRewardDeposits` : `${iI}coreRewardDeposit`)
+             children: xD(kD.newDeposits.length > 1 ? `${Lz}coreRewardDeposits` : `${Lz}coreRewardDeposit`)
```

#### 439. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7052` → after: `L7052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R7052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L7052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7052) · [Before (L7052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7052)

```diff
-               children: gp > 1 && ` \xd7${gp}`
+               children: FD > 1 && ` \xd7${FD}`
```

#### 440. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7070` → after: `L7070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R7070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L7070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7070) · [Before (L7070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7070)

```diff
-       } = (0, iT.D)(), Zp = ZT[op];
+       } = (0, rs.I)(), kD = Fs[JD];
```

#### 441. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7077` → after: `L7077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R7077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L7077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7077) · [Before (L7077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7077)

```diff
-           children: (0, lz.jsx)(rT.b, {
+           children: (0, jU.jsx)(Bs.c, {
```

#### 442. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7081-L7082` → after: `L7081-L7082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R7081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L7081-L7082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7081-L7082) · [Before (L7081-L7082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7081-L7082)

```diff
-         }), gp(`${iI}gearPerkLine`, {
-           perk: gp(`${iI}${Zp}`)
+         }), FD(`${Lz}gearPerkLine`, {
+           perk: FD(`${Lz}${kD}`)
```

#### 443. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7088` → after: `L7088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R7088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L7088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7088) · [Before (L7088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7088)

```diff
-       return null === pp ? op : pp.value
+       return null === DD ? JD : DD.value
```

#### 444. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7092` → after: `L7092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R7092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L7092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7092) · [Before (L7092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7092)

```diff
-       return null === pp || gp - pp.atMs >= Zp ? null : Object.is(pp.value, op) ? pp.armed ? null : pp : pp.armed ? pp : {
+       return null === DD || FD - DD.atMs >= kD ? null : Object.is(DD.value, JD) ? DD.armed ? null : DD : DD.armed ? DD : {
```

#### 445. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7116-L7117` → after: `L7116-L7117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R7116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L7116-L7117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7116-L7117) · [Before (L7116-L7117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7116-L7117)

```diff
-           return null !== (Tp = zp) && void 0 !== Tp ? Tp : pp
-         }(op, pp, Date.now(), FT.b)))
+           return null !== (sD = UD) && void 0 !== sD ? sD : DD
+         }(JD, DD, Date.now(), Is.d)))
```

#### 446. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7124` → after: `L7124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R7124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L7124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7124) · [Before (L7124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7124)

```diff
-           op = setTimeout(zp, Math.max(0, pp + FT.b - Date.now()) + 1);
+           JD = setTimeout(UD, Math.max(0, DD + Is.d - Date.now()) + 1);
```

#### 447. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7152` → after: `L7152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R7152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L7152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7152) · [Before (L7152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7152)

```diff
-         } = (0, iT.D)(),
+         } = (0, rs.I)(),
```

#### 448. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7175` → after: `L7175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R7175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L7175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7175) · [Before (L7175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7175)

```diff
-             children: zp(`${sI}coreBankedLater`)
+             children: UD(`${Tz}coreBankedLater`)
```

#### 449. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7185` → after: `L7185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R7185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L7185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7185) · [Before (L7185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7185)

```diff
-                 title: Zp ? zp(`${sI}coreBankPausedTag`) : void 0,
+                 title: kD ? UD(`${Tz}coreBankPausedTag`) : void 0,
```

#### 450. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7188` → after: `L7188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R7188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L7188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7188) · [Before (L7188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7188)

```diff
-                   children: (0, lz.jsx)(rT.b, {
+                   children: (0, jU.jsx)(Bs.c, {
```

#### 451. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7214` → after: `L7214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R7214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L7214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7214) · [Before (L7214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7214)

```diff
-                     children: zp(`${sI}coreBankPausedTag`)
+                     children: UD(`${Tz}coreBankPausedTag`)
```

#### 452. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7229` → after: `L7229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R7229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L7229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7229) · [Before (L7229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7229)

```diff
-                     children: zp(`${sI}coreTake`)
+                     children: UD(`${Tz}coreTake`)
```

#### 453. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7239` → after: `L7239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R7239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L7239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7239) · [Before (L7239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7239)

```diff
-                     children: zp(Op ? `${sI}coreBankResume` : `${sI}coreBankStop`)
+                     children: UD(xD ? `${Tz}coreBankResume` : `${Tz}coreBankStop`)
```

#### 454. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7246` → after: `L7246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R7246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L7246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7246) · [Before (L7246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7246)

```diff
-             children: zp(`${sI}coreBankNote`)
+             children: UD(`${Tz}coreBankNote`)
```

#### 455. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7255` → after: `L7255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R7255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L7255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7255) · [Before (L7255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7255)

```diff
-       return `${Math.floor(op/60)}:${String(op%60).padStart(2,"0")}`
+       return `${Math.floor(JD/60)}:${String(JD%60).padStart(2,"0")}`
```

#### 456. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7264` → after: `L7264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R7264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L7264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7264) · [Before (L7264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7264)

```diff
-         children: (0, lz.jsx)(rT.b, {
+         children: (0, jU.jsx)(Bs.c, {
```

#### 457. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7289` → after: `L7289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R7289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L7289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7289) · [Before (L7289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7289)

```diff
-         } = (0, iT.D)(),
+         } = (0, rs.I)(),
```

#### 458. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7294` → after: `L7294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R7294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L7294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7294) · [Before (L7294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7294)

```diff
-           return [RI(null !== (op = gp.get("")) && void 0 !== op ? op : null, pp), pp => {
+           return [Cz(null !== (JD = FD.get("")) && void 0 !== JD ? JD : null, DD), DD => {
```

#### 459. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7298` → after: `L7298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R7298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L7298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7298) · [Before (L7298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7298)

```diff
-         Cp = jp === bp ? lp : !jp,
+         hD = eD === tD ? jD : !eD,
```

#### 460. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7304` → after: `L7304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R7304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L7304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7304) · [Before (L7304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7304)

```diff
-       let rp = `${LI}coreChargeWaiting`,
+       let BD = `${mz}coreChargeWaiting`,
```

#### 461. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7306-L7310` → after: `L7306-L7310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R7306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L7306-L7310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7306-L7310) · [Before (L7306-L7310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7306-L7310)

```diff
-       return ip ? rp = `${LI}coreChargeDone` : jp ? rp = `${LI}coreChargeStopped` : Cp && gp ? (rp = `${LI}${gp[0]}`, Vp = {
-         item: (0, QT.f)(zp, gp[1])
-       }) : Cp && Up ? (rp = `${LI}coreChargeShort`, Vp = {
-         item: (0, QT.f)(zp, Up[0])
-       }) : Cp && Dp > 0 && !ap ? rp = `${LI}coreChargePower` : Cp && (rp = `${LI}coreChargeRunning`), (0, lz.jsxs)("div", {
+       return rD ? BD = `${mz}coreChargeDone` : eD ? BD = `${mz}coreChargeStopped` : hD && FD ? (BD = `${mz}${FD[0]}`, SD = {
+         item: (0, Ps.c)(UD, FD[1])
+       }) : hD && GD ? (BD = `${mz}coreChargeShort`, SD = {
+         item: (0, Ps.c)(UD, GD[0])
+       }) : hD && dD > 0 && !uD ? BD = `${mz}coreChargePower` : hD && (BD = `${mz}coreChargeRunning`), (0, jU.jsxs)("div", {
```

#### 462. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7316-L7317` → after: `L7316-L7317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R7316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L7316-L7317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7316-L7317) · [Before (L7316-L7317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7316-L7317)

```diff
-           children: [zp(`${LI}coreChargeTitle`), (0, lz.jsx)("span", {
-             children: zp(`${LI}coreChargeProgress`, {
+           children: [UD(`${mz}coreChargeTitle`), (0, jU.jsx)("span", {
+             children: UD(`${mz}coreChargeProgress`, {
```

#### 463. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7347` → after: `L7347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R7347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L7347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7347) · [Before (L7347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7347)

```diff
-                     text: null !== (op = Zp[gp]) && void 0 !== op ? op : gp
+                     text: null !== (JD = kD[FD]) && void 0 !== JD ? JD : FD
```

#### 464. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7349` → after: `L7349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R7349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L7349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7349) · [Before (L7349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7349)

```diff
-                     children: zp(`${LI}coreChargeItem`, {
+                     children: UD(`${mz}coreChargeItem`, {
```

#### 465. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7358` → after: `L7358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R7358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L7358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7358) · [Before (L7358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7358)

```diff
-                       width: `${Math.min(100,100*Op/Tp)}%`
+                       width: `${Math.min(100,100*xD/sD)}%`
```

#### 466. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7373` → after: `L7373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R7373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L7373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7373) · [Before (L7373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7373)

```diff
-                   children: zp(`${LI}coreChargePowerRow`, {
+                   children: UD(`${mz}coreChargePowerRow`, {
```

#### 467. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7393` → after: `L7393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R7393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L7393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7393) · [Before (L7393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7393)

```diff
-           children: zp(jp ? `${LI}coreChargeRestart` : `${LI}coreChargeStop`)
+           children: UD(eD ? `${mz}coreChargeRestart` : `${mz}coreChargeStop`)
```

#### 468. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7406` → after: `L7406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R7406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L7406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7406) · [Before (L7406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7406)

```diff
-       } = (0, iT.D)();
+       } = (0, rs.I)();
```

#### 469. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7412-L7413` → after: `L7412-L7413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R7412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L7412-L7413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7412-L7413) · [Before (L7412-L7413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7412-L7413)

```diff
-           children: [Tp(`${LI}coreChargeTitle`), (0, lz.jsx)("span", {
-             children: Tp(`${LI}coreChargeSpecTime`, {
+           children: [sD(`${mz}coreChargeTitle`), (0, jU.jsx)("span", {
+             children: sD(`${mz}coreChargeSpecTime`, {
```

#### 470. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7436` → after: `L7436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R7436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L7436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7436) · [Before (L7436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7436)

```diff
-                     text: null !== (op = Zp[zp]) && void 0 !== op ? op : zp
+                     text: null !== (JD = kD[UD]) && void 0 !== JD ? JD : UD
```

#### 471. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7438` → after: `L7438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R7438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L7438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7438) · [Before (L7438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7438)

```diff
-                     children: Tp(`${LI}coreChargeSpecItem`, {
+                     children: sD(`${mz}coreChargeSpecItem`, {
```

#### 472. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7452` → after: `L7452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R7452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L7452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7452) · [Before (L7452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7452)

```diff
-                   children: Tp(`${LI}coreChargePowerRow`, {
+                   children: sD(`${mz}coreChargePowerRow`, {
```

#### 473. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7473` → after: `L7473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R7473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L7473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7473) · [Before (L7473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7473)

```diff
-       } = (0, iT.D)();
+       } = (0, rs.I)();
```

#### 474. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7488` → after: `L7488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R7488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L7488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7488) · [Before (L7488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7488)

```diff
-                 children: Dp > 0 ? zp(`${WI}coreBankedFor`, {
+                 children: dD > 0 ? UD(`${az}coreBankedFor`, {
```

#### 475. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7491` → after: `L7491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R7491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L7491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7491) · [Before (L7491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7491)

```diff
-                 }) : `\xd7${Op}`
+                 }) : `\xd7${xD}`
```

#### 476. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7500` → after: `L7500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R7500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L7500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7500) · [Before (L7500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7500)

```diff
-       if (op >= Ip()) return pp(`${WI}coreMaxTier`);
+       if (JD >= zD()) return DD(`${az}coreMaxTier`);
```

#### 477. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7502-L7504` → after: `L7502-L7504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R7502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L7502-L7504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7502-L7504) · [Before (L7502-L7504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7502-L7504)

```diff
-       return gp && !gp.startsWith("upgradeCore") ? pp(`${WI}coreGateQuest`, {
-         quest: pp(`${WI}quest_${gp}`)
-       }) : pp(`${WI}coreGateClosed`)
+       return FD && !FD.startsWith("upgradeCore") ? DD(`${az}coreGateQuest`, {
+         quest: DD(`${az}quest_${FD}`)
+       }) : DD(`${az}coreGateClosed`)
```

#### 478. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7510` → after: `L7510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R7510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L7510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7510) · [Before (L7510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7510)

```diff
-       } = (0, iT.D)(), op = VO(), gp = (0, Zp.useRef)(null), Tp = (0, Zp.useRef)(Date.now());
+       } = (0, rs.I)(), JD = Sx(), FD = (0, kD.useRef)(null), sD = (0, kD.useRef)(Date.now());
```

#### 479. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7514` → after: `L7514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R7514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L7514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7514) · [Before (L7514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7514)

```diff
-         children: (0, lz.jsx)(aO.m, {
+         children: (0, jU.jsx)(ux.q, {
```

#### 480. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7521` → after: `L7521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R7521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L7521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7521) · [Before (L7521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7521)

```diff
-           children: pp(`${WI}coreGrow`)
+           children: DD(`${az}coreGrow`)
```

#### 481. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7535` → after: `L7535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R7535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L7535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7535) · [Before (L7535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7535)

```diff
-         } = (0, iT.D)(),
+         } = (0, rs.I)(),
```

#### 482. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7552` → after: `L7552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R7552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L7552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7552) · [Before (L7552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7552)

```diff
-             children: zp(`${WI}coreBring`)
+             children: UD(`${az}coreBring`)
```

#### 483. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7563` → after: `L7563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R7563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L7563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7563) · [Before (L7563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7563)

```diff
-                   children: (0, lz.jsx)(rT.b, {
+                   children: (0, jU.jsx)(Bs.c, {
```

#### 484. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7598` → after: `L7598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R7598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L7598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7598) · [Before (L7598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7598)

```diff
-                   children: zp(`${WI}coreDeposit`, {
+                   children: UD(`${az}coreDeposit`, {
```

#### 485. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7608` → after: `L7608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R7608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L7608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7608) · [Before (L7608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7608)

```diff
-           }), !Dp && ap.length > 1 && (0, lz.jsx)(aO.m, {
+           }), !dD && uD.length > 1 && (0, jU.jsx)(ux.q, {
```

#### 486. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7615` → after: `L7615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R7615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L7615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7615) · [Before (L7615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7615)

```diff
-             children: zp(`${WI}coreHandOver`)
+             children: UD(`${az}coreHandOver`)
```

#### 487. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7618-L7619` → after: `L7618-L7619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R7618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L7618-L7619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7618-L7619) · [Before (L7618-L7619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7618-L7619)

```diff
-             children: zp(`${WI}coreKeepRest`, {
-               item: (0, QT.f)(zp, Ip)
+             children: UD(`${az}coreKeepRest`, {
+               item: (0, Ps.c)(UD, zD)
```

#### 488. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7623` → after: `L7623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R7623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L7623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7623) · [Before (L7623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7623)

```diff
-             children: zp(`${WI}coreNothingHeld`)
+             children: UD(`${az}coreNothingHeld`)
```

#### 489. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7631` → after: `L7631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R7631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L7631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7631) · [Before (L7631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7631)

```diff
-             children: zp(`${WI}coreRewards`)
+             children: UD(`${az}coreRewards`)
```

#### 490. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7649` → after: `L7649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R7649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L7649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7649) · [Before (L7649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7649)

```diff
-       } = (0, iT.D)(), zp = op.baf2CoreTier, Op = Up(Zp), Dp = Zp <= zp, ap = new Map(op.baf2CoreBanked), Bp = !rp(zp, Vp(op)) && Zp === zp;
+       } = (0, rs.I)(), UD = JD.baf2CoreTier, xD = GD(kD), dD = kD <= UD, uD = new Map(JD.baf2CoreBanked), pD = !BD(UD, SD(JD)) && kD === UD;
```

#### 491. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7657` → after: `L7657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R7657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L7657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7657) · [Before (L7657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7657)

```diff
-             children: Tp(Dp ? `${WI}coreItTook` : `${WI}coreItNeeds`)
+             children: sD(dD ? `${az}coreItTook` : `${az}coreItNeeds`)
```

#### 492. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7660` → after: `L7660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R7660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L7660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7660) · [Before (L7660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7660)

```diff
-             children: Tp(`${WI}coreTierStart`)
+             children: sD(`${az}coreTierStart`)
```

#### 493. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7671` → after: `L7671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R7671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L7671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7671) · [Before (L7671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7671)

```diff
-                     op = Math.min(Tp, null !== (zp = null === pp || void 0 === pp ? void 0 : pp.amount) && void 0 !== zp ? zp : 0);
+                     JD = Math.min(sD, null !== (UD = null === DD || void 0 === DD ? void 0 : DD.amount) && void 0 !== UD ? UD : 0);
```

#### 494. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7676` → after: `L7676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R7676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L7676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7676) · [Before (L7676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7676)

```diff
-               }(null !== (op = ap.get(pp)) && void 0 !== op ? op : 0, zp, Zp, pp)
+               }(null !== (JD = uD.get(DD)) && void 0 !== JD ? JD : 0, UD, kD, DD)
```

#### 495. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7695` → after: `L7695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R7695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L7695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7695) · [Before (L7695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7695)

```diff
-             children: Tp(Dp ? `${WI}coreGave` : `${WI}coreLockedRewards`)
+             children: sD(dD ? `${az}coreGave` : `${az}coreLockedRewards`)
```

#### 496. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7714` → after: `L7714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R7714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L7714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7714) · [Before (L7714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7714)

```diff
-       return pp(`${WI}${gp}`, Zp)
+       return DD(`${az}${FD}`, kD)
```

#### 497. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7736` → after: `L7736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R7736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L7736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7736) · [Before (L7736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7736)

```diff
-       } = (0, iT.D)(), [Op, Dp] = (0, Zp.useState)(!1);
+       } = (0, rs.I)(), [xD, dD] = (0, kD.useState)(!1);
```

#### 498. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7741` → after: `L7741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R7741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L7741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7741) · [Before (L7741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7741)

```diff
-         }), FT.b);
+         }), Is.d);
```

#### 499. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7752-L7753` → after: `L7752-L7753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R7752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L7752-L7753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7752-L7753) · [Before (L7752-L7753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7752-L7753)

```diff
-       const Jp = zp(`${YI}${Up(yp).nameKey}`),
-         Lp = yp === Ip + 1 ? bp : null,
+       const VD = UD(`${lz}${GD(CD).nameKey}`),
+         bD = CD === zD + 1 ? tD : null,
```

#### 500. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7759` → after: `L7759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R7759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L7759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7759) · [Before (L7759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7759)

```diff
-         Mp = zp(`${YI}${kp.key}`, {
+         iD = UD(`${lz}${TD.key}`, {
```

#### 501. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7764` → after: `L7764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R7764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L7764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7764) · [Before (L7764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7764)

```diff
-         Xp = zp(`${YI}${np.key}`, {
+         KD = UD(`${lz}${mD.key}`, {
```

#### 502. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7766` → after: `L7766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R7766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L7766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7766) · [Before (L7766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7766)

```diff
-           name: zp(`${YI}${lp.nameKey}`)
+           name: UD(`${lz}${jD.nameKey}`)
```

#### 503. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7768` → after: `L7768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R7768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L7768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7768) · [Before (L7768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7768)

```diff
-       return (0, lz.jsx)(DO.c, {
+       return (0, jU.jsx)(dx.d, {
```

#### 504. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7782` → after: `L7782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R7782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L7782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7782) · [Before (L7782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7782)

```diff
-                 children: zp(`${YI}coreTitle`)
+                 children: UD(`${lz}coreTitle`)
```

#### 505. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7794` → after: `L7794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R7794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L7794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7794) · [Before (L7794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7794)

```diff
-                   children: zp(`${YI}coreMachineCount`, {
+                   children: UD(`${lz}coreMachineCount`, {
```

#### 506. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7802` → after: `L7802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R7802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L7802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7802) · [Before (L7802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7802)

```diff
-                   children: zp(`${YI}coreBeltCount`, {
+                   children: UD(`${lz}coreBeltCount`, {
```

#### 507. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7810` → after: `L7810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R7810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L7810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7810) · [Before (L7810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7810)

```diff
-                   children: zp(`${YI}coreStorageCount`, {
+                   children: UD(`${lz}coreStorageCount`, {
```

#### 508. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7818` → after: `L7818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R7818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L7818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7818) · [Before (L7818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7818)

```diff
-               children: [ap.baf2CoreIslands && (0, lz.jsx)(aO.d, {
+               children: [uD.baf2CoreIslands && (0, jU.jsx)(ux.h, {
```

#### 509. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7824-L7825` → after: `L7824-L7825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R7824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L7824-L7825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7824-L7825) · [Before (L7824-L7825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7824-L7825)

```diff
-                 children: zp(`${YI}islandsOpenButton`)
-               }), (0, lz.jsx)(aO.i, {
+                 children: UD(`${lz}islandsOpenButton`)
+               }), (0, jU.jsx)(ux.m, {
```

#### 510. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7832` → after: `L7832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R7832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L7832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7832) · [Before (L7832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7832)

```diff
-             hb: pp => {
+             pe: DD => {
```

#### 511. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7847` → after: `L7847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R7847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L7847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7847) · [Before (L7847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7847)

```diff
-             children: zp(`${YI}coreStagesNote`)
+             children: UD(`${lz}coreStagesNote`)
```

#### 512. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7850` → after: `L7850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R7850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L7850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7850) · [Before (L7850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7850)

```diff
-             children: zp(`${YI}coreAtomicNote`)
+             children: UD(`${lz}coreAtomicNote`)
```

#### 513. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7906-L7907` → after: `L7906-L7907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R7906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L7906-L7907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7906-L7907) · [Before (L7906-L7907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7906-L7907)

```diff
-         } = (0, iT.D)(),
-         ap = (0, XB.h)(AT, gp.get()),
+         } = (0, rs.I)(),
+         uD = (0, Mp.i)(cs, FD.get()),
```

#### 514. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7913` → after: `L7913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R7913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L7913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7913) · [Before (L7913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7913)

```diff
-           return null !== (op = null !== Zp && void 0 !== Zp ? Zp : pp.side ? hI[pp.side.row.key] : void 0) && void 0 !== op ? op : null
+           return null !== (JD = null !== kD && void 0 !== kD ? kD : DD.side ? wz[DD.side.row.key] : void 0) && void 0 !== JD ? JD : null
```

#### 515. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7916` → after: `L7916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R7916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L7916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7916) · [Before (L7916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7916)

```diff
-         lp = Ip ? tI : tI.filter((pp => {
+         jD = zD ? Wz : Wz.filter((DD => {
```

#### 516. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7923` → after: `L7923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R7923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L7923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7923) · [Before (L7923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7923)

```diff
-         qp = null !== bp && void 0 !== bp ? bp : !op.baf2DropFoundSalvage && Ip,
+         yD = null !== tD && void 0 !== tD ? tD : !JD.baf2DropFoundSalvage && zD,
```

#### 517. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7943` → after: `L7943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R7943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L7943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7943) · [Before (L7943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7943)

```diff
-         vp = `${Dp(`buildAFactory2Game:${pp}`,{distance:String(Cp)})} ${gp}`
+         fD = `${dD(`buildAFactory2Game:${DD}`,{distance:String(hD)})} ${FD}`
```

#### 518. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7973` → after: `L7973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R7973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L7973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7973) · [Before (L7973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7973)

```diff
-       return (0, lz.jsx)(DO.c, {
+       return (0, jU.jsx)(dx.d, {
```

#### 519. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7993` → after: `L7993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R7993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L7993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7993) · [Before (L7993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7993)

```diff
-             }), (0, lz.jsx)(aO.i, {
+             }), (0, jU.jsx)(ux.m, {
```

#### 520. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7998` → after: `L7998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R7998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L7998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7998) · [Before (L7998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7998)

```diff
-             children: [void 0 !== ip && (0, lz.jsxs)(aO.H, {
+             children: [void 0 !== rD && (0, jU.jsxs)(ux.F, {
```

#### 521. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8006` → after: `L8006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R8006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L8006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8006) · [Before (L8006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8006)

```diff
-                 children: Dp(`buildAFactory2Game:${eI(op)}`, {
+                 children: dD(`buildAFactory2Game:${Az(JD)}`, {
```

#### 522. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8010` → after: `L8010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R8010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L8010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8010) · [Before (L8010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8010)

```diff
-             }), op.baf2DropOwedComet && (0, lz.jsxs)(aO.H, {
+             }), JD.baf2DropOwedComet && (0, jU.jsxs)(ux.F, {
```

#### 523. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8020` → after: `L8020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R8020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L8020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8020) · [Before (L8020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8020)

```diff
-             }), void 0 !== op.baf2DropOwedWaitMinutes && (0, lz.jsxs)(aO.H, {
+             }), void 0 !== JD.baf2DropOwedWaitMinutes && (0, jU.jsxs)(ux.F, {
```

#### 524. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8031` → after: `L8031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R8031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L8031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8031) · [Before (L8031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8031)

```diff
-             }), (0, lz.jsxs)(aO.d, {
+             }), (0, jU.jsxs)(ux.h, {
```

#### 525. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8041` → after: `L8041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R8041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L8041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8041) · [Before (L8041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8041)

```diff
-             }), void 0 !== op.baf2DropDigDistance && (0, lz.jsxs)(aO.s, {
+             }), void 0 !== JD.baf2DropDigDistance && (0, jU.jsxs)(ux.v, {
```

#### 526. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8054` → after: `L8054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R8054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L8054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8054) · [Before (L8054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8054)

```diff
-             }), void 0 !== rp && (0, lz.jsxs)(aO.s, {
+             }), void 0 !== BD && (0, jU.jsxs)(ux.v, {
```

#### 527. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8062` → after: `L8062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R8062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L8062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8062) · [Before (L8062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8062)

```diff
-                 children: Dp(`buildAFactory2Game:${Rp}`, {
+                 children: dD(`buildAFactory2Game:${qD}`, {
```

#### 528. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8066` → after: `L8066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R8066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L8066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8066) · [Before (L8066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8066)

```diff
-             }), (0, lz.jsxs)(aO.m, {
+             }), (0, jU.jsxs)(ux.q, {
```

#### 529. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8077` → after: `L8077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R8077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L8077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8077) · [Before (L8077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8077)

```diff
-             }), void 0 !== Up && (0, lz.jsxs)(aO.T, {
+             }), void 0 !== GD && (0, jU.jsxs)(ux.S, {
```

#### 530. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8116` → after: `L8116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R8116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L8116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8116) · [Before (L8116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8116)

```diff
-                     children: (0, lz.jsx)(rT.b, {
+                     children: (0, jU.jsx)(Bs.c, {
```

#### 531. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8167` → after: `L8167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R8167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L8167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8167) · [Before (L8167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8167)

```diff
-           children: [zp(`${KI}islandsRenameLabel`), (0, lz.jsx)("input", {
+           children: [UD(`${Jj}islandsRenameLabel`), (0, jU.jsx)("input", {
```

#### 532. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8184` → after: `L8184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R8184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L8184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8184) · [Before (L8184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8184)

```diff
-           children: zp(`${KI}islandsRenameEmpty`)
+           children: UD(`${Jj}islandsRenameEmpty`)
```

#### 533. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8187` → after: `L8187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R8187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L8187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8187) · [Before (L8187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8187)

```diff
-           children: zp(`${KI}islandsNameReserved`)
+           children: UD(`${Jj}islandsNameReserved`)
```

#### 534. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8190` → after: `L8190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R8190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L8190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8190) · [Before (L8190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8190)

```diff
-           children: [(0, lz.jsx)(aO.s, {
+           children: [(0, jU.jsx)(ux.v, {
```

#### 535. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8193-L8194` → after: `L8193-L8194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R8193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L8193-L8194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8193-L8194) · [Before (L8193-L8194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8193-L8194)

```diff
-             children: zp(`${KI}islandsRenameSave`)
-           }), (0, lz.jsx)(aO.d, {
+             children: UD(`${Jj}islandsRenameSave`)
+           }), (0, jU.jsx)(ux.h, {
```

#### 536. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8196` → after: `L8196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R8196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L8196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8196) · [Before (L8196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8196)

```diff
-             children: zp(`${KI}islandsCancel`)
+             children: UD(`${Jj}islandsCancel`)
```

#### 537. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8224` → after: `L8224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R8224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L8224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8224) · [Before (L8224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8224)

```diff
-         [jp, qp = ""] = zp(`${KI}islandsDeleteConfirm`, {
+         [eD, yD = ""] = UD(`${Jj}islandsDeleteConfirm`, {
```

#### 538. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8253` → after: `L8253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R8253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L8253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8253) · [Before (L8253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8253)

```diff
-           children: zp(`${KI}islandsDeleteLeftBack`)
+           children: UD(`${Jj}islandsDeleteLeftBack`)
```

#### 539. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8256` → after: `L8256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R8256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L8256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8256) · [Before (L8256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8256)

```diff
-           children: [(0, lz.jsx)(aO.T, {
+           children: [(0, jU.jsx)(ux.S, {
```

#### 540. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8259-L8260` → after: `L8259-L8260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R8259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L8259-L8260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8259-L8260) · [Before (L8259-L8260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8259-L8260)

```diff
-             children: zp(`${KI}islandsDeleteForGood`)
-           }), (0, lz.jsx)(aO.d, {
+             children: UD(`${Jj}islandsDeleteForGood`)
+           }), (0, jU.jsx)(ux.h, {
```

#### 541. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8262` → after: `L8262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R8262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L8262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8262) · [Before (L8262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8262)

```diff
-             children: zp(`${KI}islandsCancel`)
+             children: UD(`${Jj}islandsCancel`)
```

#### 542. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8277` → after: `L8277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R8277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L8277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8277) · [Before (L8277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8277)

```diff
-           children: [1 === Zp ? gp(`${KI}islandsPlayersOne`) : gp(`${KI}islandsPlayers`, {
+           children: [1 === kD ? FD(`${Jj}islandsPlayersOne`) : FD(`${Jj}islandsPlayers`, {
```

#### 543. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8284` → after: `L8284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R8284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L8284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8284) · [Before (L8284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8284)

```diff
-           title: pp.baf2MemberHere ? gp(`${KI}islandsPlayerHere`) : void 0,
+           title: DD.baf2MemberHere ? FD(`${Jj}islandsPlayerHere`) : void 0,
```

#### 544. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8305` → after: `L8305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R8305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L8305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8305) · [Before (L8305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8305)

```diff
-           children: zp(`${KI}islandsLeftTitle`)
+           children: UD(`${Jj}islandsLeftTitle`)
```

#### 545. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8312` → after: `L8312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R8312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L8312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8312) · [Before (L8312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8312)

```diff
-                 return 1 === pp ? [`${ea}islandsLeftItemsOne`] : [`${ea}islandsLeftItems`, {
+                 return 1 === DD ? [`${Wu}islandsLeftItemsOne`] : [`${Wu}islandsLeftItems`, {
```

#### 546. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8328` → after: `L8328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R8328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L8328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8328) · [Before (L8328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8328)

```diff
-                 }), Bp.claim && (0, lz.jsx)(aO.s, {
+                 }), pD.claim && (0, jU.jsx)(ux.v, {
```

#### 547. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8344` → after: `L8344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R8344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L8344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8344) · [Before (L8344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8344)

```diff
-                   children: zp(`${KI}islandsClaim`)
+                   children: UD(`${Jj}islandsClaim`)
```

#### 548. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8351` → after: `L8351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R8351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L8351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8351) · [Before (L8351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8351)

```diff
-           children: zp(`${KI}islandsClaimGoThere`)
+           children: UD(`${Jj}islandsClaimGoThere`)
```

#### 549. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8376` → after: `L8376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R8376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L8376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8376) · [Before (L8376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8376)

```diff
-         vp = null !== Vp && void 0 !== Vp && Vp.baf2CoopMembers.some((pp => pp.baf2MemberKey === ip)) ? ip : null,
+         fD = null !== SD && void 0 !== SD && SD.baf2CoopMembers.some((DD => DD.baf2MemberKey === rD)) ? rD : null,
```

#### 550. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8384` → after: `L8384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R8384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L8384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8384) · [Before (L8384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8384)

```diff
-             key: `${ea}islandsCoopFull`,
+             key: `${Wu}islandsCoopFull`,
```

#### 551. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8389` → after: `L8389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R8389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L8389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8389) · [Before (L8389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8389)

```diff
-             key: `${ea}islandsInviteNotLoaded`
+             key: `${Wu}islandsInviteNotLoaded`
```

#### 552. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8393` → after: `L8393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R8393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L8393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8393) · [Before (L8393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8393)

```diff
-             key: `${ea}islandsInviteGoThere`
+             key: `${Wu}islandsInviteGoThere`
```

#### 553. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8395` → after: `L8395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R8395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L8395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8395) · [Before (L8395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8395)

```diff
-             key: `${ea}islandsInviteBusy`
+             key: `${Wu}islandsInviteBusy`
```

#### 554. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8406` → after: `L8406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R8406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L8406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8406) · [Before (L8406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8406)

```diff
-         ...SB(null === vp ? ap : Fp),
+         ...cp(null === fD ? uD : ID),
```

#### 555. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8410` → after: `L8410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R8410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L8410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8410) · [Before (L8410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8410)

```diff
-             children: Ip(`${KI}islandsPlayersTitle`, {
+             children: zD(`${Jj}islandsPlayersTitle`, {
```

#### 556. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8432` → after: `L8432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R8432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L8432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8432) · [Before (L8432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8432)

```diff
-                     children: Ip(`${KI}islandsPlayerHere`)
+                     children: zD(`${Jj}islandsPlayerHere`)
```

#### 557. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8435-L8436` → after: `L8435-L8436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R8435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L8435-L8436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8435-L8436) · [Before (L8435-L8436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8435-L8436)

```diff
-                     children: Ip(`${KI}islandsPlayerOwner`)
-                   }), gp.remove && op > 0 && !Tp && vp !== Zp && (0, lz.jsx)(aO.V, {
+                     children: zD(`${Jj}islandsPlayerOwner`)
+                   }), FD.remove && JD > 0 && !sD && fD !== kD && (0, jU.jsx)(ux.T, {
```

#### 558. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8442` → after: `L8442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R8442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L8442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8442) · [Before (L8442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8442)

```diff
-                     children: Ip(`${KI}islandsRemove`)
+                     children: zD(`${Jj}islandsRemove`)
```

#### 559. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8447` → after: `L8447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R8447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L8447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8447) · [Before (L8447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8447)

```diff
-                     children: bB(Ip, `${KI}islandsRemoveConfirm`, {
+                     children: hp(zD, `${Jj}islandsRemoveConfirm`, {
```

#### 560. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8452` → after: `L8452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R8452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L8452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8452) · [Before (L8452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8452)

```diff
-                     children: [(0, lz.jsx)(aO.T, {
+                     children: [(0, jU.jsx)(ux.S, {
```

#### 561. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8466-L8467` → after: `L8466-L8467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R8466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L8466-L8467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8466-L8467) · [Before (L8466-L8467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8466-L8467)

```diff
-                       children: Ip(`${KI}islandsRemoveYes`)
-                     }), (0, lz.jsx)(aO.d, {
+                       children: zD(`${Jj}islandsRemoveYes`)
+                     }), (0, jU.jsx)(ux.h, {
```

#### 562. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8469` → after: `L8469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R8469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L8469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8469) · [Before (L8469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8469)

```diff
-                       children: Ip(`${KI}islandsCancel`)
+                       children: zD(`${Jj}islandsCancel`)
```

#### 563. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8478` → after: `L8478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R8478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L8478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8478) · [Before (L8478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8478)

```diff
-           children: Ip(`${KI}islandsInviteTitle`)
+           children: zD(`${Jj}islandsInviteTitle`)
```

#### 564. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8481` → after: `L8481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R8481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L8481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8481) · [Before (L8481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8481)

```diff
-           children: Ip(`${KI}islandsInviteShareNote`)
+           children: zD(`${Jj}islandsInviteShareNote`)
```

#### 565. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8498` → after: `L8498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R8498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L8498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8498) · [Before (L8498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8498)

```diff
-                   children: Ip(`${KI}islandsInviteTheirFull`, {
+                   children: zD(`${Jj}islandsInviteTheirFull`, {
```

#### 566. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8501` → after: `L8501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R8501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L8501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8501) · [Before (L8501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8501)

```diff
-                 }), (op || !pp.baf2InvitableFull) && (0, lz.jsx)(aO.s, {
+                 }), (JD || !DD.baf2InvitableFull) && (0, jU.jsx)(ux.v, {
```

#### 567. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8517` → after: `L8517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R8517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L8517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8517) · [Before (L8517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8517)

```diff
-                   children: Ip(op ? `${KI}islandsInvited` : `${KI}islandsInvite`)
+                   children: zD(JD ? `${Jj}islandsInvited` : `${Jj}islandsInvite`)
```

#### 568. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8527` → after: `L8527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R8527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L8527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8527) · [Before (L8527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8527)

```diff
-           children: (0, lz.jsx)(aO.d, {
+           children: (0, jU.jsx)(ux.h, {
```

#### 569. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8529` → after: `L8529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R8529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L8529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8529) · [Before (L8529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8529)

```diff
-             children: Ip(`${KI}islandsDone`)
+             children: zD(`${Jj}islandsDone`)
```

#### 570. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8543` → after: `L8543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R8543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L8543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8543) · [Before (L8543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8543)

```diff
-           children: gp(op ? `${KI}islandsInviteNobody` : `${KI}islandsInviteNobodyGuest`)
+           children: FD(JD ? `${Jj}islandsInviteNobody` : `${Jj}islandsInviteNobodyGuest`)
```

#### 571. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8546` → after: `L8546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R8546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L8546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8546) · [Before (L8546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8546)

```diff
-           children: (0, lz.jsx)(aO.d, {
+           children: (0, jU.jsx)(ux.h, {
```

#### 572. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8586` → after: `L8586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R8586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L8586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8586) · [Before (L8586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8586)

```diff
-           }), (0, lz.jsx)(aO.d, {
+           }), (0, jU.jsx)(ux.h, {
```

#### 573. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8588` → after: `L8588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R8588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L8588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8588) · [Before (L8588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8588)

```diff
-             children: Bp(`${KI}islandsCancel`)
+             children: pD(`${Jj}islandsCancel`)
```

#### 574. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8626-L8627` → after: `L8626-L8627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R8626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L8626-L8627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8626-L8627) · [Before (L8626-L8627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8626-L8627)

```diff
-           if (gp < Tz) return [`${ea}islandsPlayedJustNow`];
-           if (gp < fa) return [`${ea}islandsPlayedMinutes`, {
+           if (FD < sU) return [`${Wu}islandsPlayedJustNow`];
+           if (FD < Au) return [`${Wu}islandsPlayedMinutes`, {
```

#### 575. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8630` → after: `L8630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R8630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L8630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8630) · [Before (L8630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8630)

```diff
-           if (gp < Ka) return [`${ea}islandsPlayedHours`, {
+           if (FD < Dp) return [`${Wu}islandsPlayedHours`, {
```

#### 576. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8634` → after: `L8634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R8634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L8634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8634) · [Before (L8634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8634)

```diff
-           return 1 === Zp ? [`${ea}islandsPlayedDay`] : [`${ea}islandsPlayedDays`, {
+           return 1 === kD ? [`${Wu}islandsPlayedDay`] : [`${Wu}islandsPlayedDays`, {
```

#### 577. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8638` → after: `L8638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R8638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L8638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8638) · [Before (L8638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8638)

```diff
-         yp = void 0 === (sp = Tp.baf2IslandItems) ? null : 0 === sp ? [`${ea}islandsItemsNone`] : 1 === sp ? [`${ea}islandsItemsOne`] : [`${ea}islandsItems`, {
+         CD = void 0 === (ZD = sD.baf2IslandItems) ? null : 0 === ZD ? [`${Wu}islandsItemsNone`] : 1 === ZD ? [`${Wu}islandsItemsOne`] : [`${Wu}islandsItems`, {
```

#### 578. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8643` → after: `L8643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R8643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L8643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8643) · [Before (L8643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8643)

```diff
-           return pp ? 1 === pp ? [`${ea}islandsWaitingOne`] : [`${ea}islandsWaiting`, {
+           return DD ? 1 === DD ? [`${Wu}islandsWaitingOne`] : [`${Wu}islandsWaiting`, {
```

#### 579. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8659` → after: `L8659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R8659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L8659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8659) · [Before (L8659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8659)

```diff
-         Wp = (pp, op) => Sp(`${KI}${pp}`, {
+         YD = (DD, JD) => nD(`${Jj}${DD}`, {
```

#### 580. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8677` → after: `L8677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R8677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L8677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8677) · [Before (L8677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8677)

```diff
-             children: Sp(`${KI}islandsOnThis`)
+             children: nD(`${Jj}islandsOnThis`)
```

#### 581. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8680` → after: `L8680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R8680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L8680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8680) · [Before (L8680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8680)

```diff
-             children: Sp(`${KI}islandsShared`)
+             children: nD(`${Jj}islandsShared`)
```

#### 582. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8684` → after: `L8684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R8684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L8684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8684) · [Before (L8684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8684)

```diff
-           children: bB(Sp, `${KI}islandsSharedBy`, {
+           children: hp(nD, `${Jj}islandsSharedBy`, {
```

#### 583. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8689` → after: `L8689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R8689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L8689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8689) · [Before (L8689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8689)

```diff
-           children: Sp("newer" === Lp ? `${KI}islandsUnreadable` : `${KI}islandsDamaged`)
+           children: nD("newer" === bD ? `${Jj}islandsUnreadable` : `${Jj}islandsDamaged`)
```

#### 584. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8692` → after: `L8692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R8692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L8692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8692) · [Before (L8692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8692)

```diff
-           children: Sp(`${KI}islandsDamagedFull`)
+           children: nD(`${Jj}islandsDamagedFull`)
```

#### 585. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8700` → after: `L8700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R8700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L8700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8700) · [Before (L8700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8700)

```diff
-               children: 1 === Tp.baf2IslandQuestsDone ? Sp(`${KI}islandsQuestsDoneOne`) : Sp(`${KI}islandsQuestsDone`, {
+               children: 1 === sD.baf2IslandQuestsDone ? nD(`${Jj}islandsQuestsDoneOne`) : nD(`${Jj}islandsQuestsDone`, {
```

#### 586. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8704` → after: `L8704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R8704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L8704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8704) · [Before (L8704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8704)

```diff
-               children: 1 === Tp.baf2IslandMachines ? Sp(`${KI}islandsMachinesOne`) : Sp(`${KI}islandsMachines`, {
+               children: 1 === sD.baf2IslandMachines ? nD(`${Jj}islandsMachinesOne`) : nD(`${Jj}islandsMachines`, {
```

#### 587. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8754` → after: `L8754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R8754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L8754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8754) · [Before (L8754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8754)

```diff
-           text: bB(Sp, `${KI}islandsLeaveConfirm`, {
+           text: hp(nD, `${Jj}islandsLeaveConfirm`, {
```

#### 588. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8756` → after: `L8756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R8756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L8756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8756) · [Before (L8756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8756)

```diff
-             owner: null !== (op = null === (gp = Tp.baf2IslandCoop) || void 0 === gp ? void 0 : gp.baf2CoopOwner) && void 0 !== op ? op : ""
+             owner: null !== (JD = null === (FD = sD.baf2IslandCoop) || void 0 === FD ? void 0 : FD.baf2CoopOwner) && void 0 !== JD ? JD : ""
```

#### 589. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8758-L8759` → after: `L8758-L8759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R8758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L8758-L8759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8758-L8759) · [Before (L8758-L8759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8758-L8759)

```diff
-           ConfirmButton: aO.T,
-           confirmLabel: Sp(`${KI}islandsLeaveYes`),
+           ConfirmButton: ux.S,
+           confirmLabel: nD(`${Jj}islandsLeaveYes`),
```

#### 590. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8768` → after: `L8768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R8768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L8768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8768) · [Before (L8768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8768)

```diff
-           text: bB(Sp, `${KI}islandsStopSharingConfirm`, {
+           text: hp(nD, `${Jj}islandsStopSharingConfirm`, {
```

#### 591. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8771-L8772` → after: `L8771-L8772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R8771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L8771-L8772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8771-L8772) · [Before (L8771-L8772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8771-L8772)

```diff
-           ConfirmButton: aO.s,
-           confirmLabel: Sp(`${KI}islandsStopSharing`),
+           ConfirmButton: ux.v,
+           confirmLabel: nD(`${Jj}islandsStopSharing`),
```

#### 592. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8786` → after: `L8786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R8786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L8786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8786) · [Before (L8786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8786)

```diff
-           children: [Dl(Mp.switch) && (0, lz.jsx)(aO.s, {
+           children: [zj(iD.switch) && (0, jU.jsx)(ux.v, {
```

#### 593. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8789-L8790` → after: `L8789-L8790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R8789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L8789-L8790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8789-L8790) · [Before (L8789-L8790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8789-L8790)

```diff
-             children: "tryAgain" === Mp.switchLabel ? Sp(`${KI}islandsTryAgain`) : bp.switch > 0 ? Wp("islandsSwitchIn", bp.switch) : Sp(`${KI}islandsSwitch`)
-           }), Dl(Mp.rename) && (0, lz.jsx)(aO.d, {
+             children: "tryAgain" === iD.switchLabel ? nD(`${Jj}islandsTryAgain`) : tD.switch > 0 ? YD("islandsSwitchIn", tD.switch) : nD(`${Jj}islandsSwitch`)
+           }), zj(iD.rename) && (0, jU.jsx)(ux.h, {
```

#### 594. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8795-L8796` → after: `L8795-L8796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R8795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L8795-L8796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8795-L8796) · [Before (L8795-L8796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8795-L8796)

```diff
-             children: Sp(`${KI}islandsRename`)
-           }), Dl(Mp.people) && (0, lz.jsx)(aO.d, {
+             children: nD(`${Jj}islandsRename`)
+           }), zj(iD.people) && (0, jU.jsx)(ux.h, {
```

#### 595. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8801-L8802` → after: `L8801-L8802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R8801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L8801-L8802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8801-L8802) · [Before (L8801-L8802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8801-L8802)

```diff
-             children: Sp("players" === Mp.peopleLabel ? `${KI}islandsPlayersButton` : `${KI}islandsInviteButton`)
-           }), Dl(Mp.unshare) && (0, lz.jsx)(aO.d, {
+             children: nD("players" === iD.peopleLabel ? `${Jj}islandsPlayersButton` : `${Jj}islandsInviteButton`)
+           }), zj(iD.unshare) && (0, jU.jsx)(ux.h, {
```

#### 596. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8807-L8808` → after: `L8807-L8808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R8807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L8807-L8808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8807-L8808) · [Before (L8807-L8808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8807-L8808)

```diff
-             children: Sp(`${KI}islandsStopSharing`)
-           }), Dl(Mp.dismiss) && (0, lz.jsx)(aO.d, {
+             children: nD(`${Jj}islandsStopSharing`)
+           }), zj(iD.dismiss) && (0, jU.jsx)(ux.h, {
```

#### 597. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8813-L8814` → after: `L8813-L8814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R8813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L8813-L8814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8813-L8814) · [Before (L8813-L8814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8813-L8814)

```diff
-             children: Sp(`${KI}islandsDismiss`)
-           }), Dl(Mp.leave) && (0, lz.jsx)(aO.V, {
+             children: nD(`${Jj}islandsDismiss`)
+           }), zj(iD.leave) && (0, jU.jsx)(ux.T, {
```

#### 598. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8820-L8821` → after: `L8820-L8821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R8820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L8820-L8821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8820-L8821) · [Before (L8820-L8821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8820-L8821)

```diff
-             children: Fp && bp.switch > 0 ? Wp("islandsLeaveIn", bp.switch) : Sp(`${KI}islandsLeave`)
-           }), Dl(Mp.delete) && (0, lz.jsx)(aO.V, {
+             children: ID && tD.switch > 0 ? YD("islandsLeaveIn", tD.switch) : nD(`${Jj}islandsLeave`)
+           }), zj(iD.delete) && (0, jU.jsx)(ux.T, {
```

#### 599. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8827` → after: `L8827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R8827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L8827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8827) · [Before (L8827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8827)

```diff
-             children: bp.change > 0 && Mp.deleteWaits ? Wp("islandsDeleteIn", bp.change) : Sp(`${KI}islandsDelete`)
+             children: tD.change > 0 && iD.deleteWaits ? YD("islandsDeleteIn", tD.change) : nD(`${Jj}islandsDelete`)
```

#### 600. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8856` → after: `L8856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R8856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L8856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8856) · [Before (L8856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8856)

```diff
-               key: `${ea}islandsJoinTooMany`,
+               key: `${Wu}islandsJoinTooMany`,
```

#### 601. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8864` → after: `L8864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R8864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L8864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8864) · [Before (L8864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8864)

```diff
-               key: `${ea}islandsJoinFull`
+               key: `${Wu}islandsJoinFull`
```

#### 602. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8877` → after: `L8877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R8877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L8877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8877) · [Before (L8877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8877)

```diff
-         dp = Op > 0 && null === Cp.note ? lp(`${Bl}islandsJoinIn`, {
+         LD = xD > 0 && null === hD.note ? jD(`${tj}islandsJoinIn`, {
```

#### 603. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8879` → after: `L8879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R8879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L8879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8879) · [Before (L8879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8879)

```diff
-         }) : lp(`${Bl}islandsJoin`);
+         }) : jD(`${tj}islandsJoin`);
```

#### 604. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8893` → after: `L8893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R8893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L8893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8893) · [Before (L8893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8893)

```diff
-           children: bB(lp, `${Bl}islandsInvitedBy`, {
+           children: hp(jD, `${tj}islandsInvitedBy`, {
```

#### 605. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8902` → after: `L8902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R8902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L8902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8902) · [Before (L8902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8902)

```diff
-             children: 1 === Up ? lp(`${Bl}islandsPlayersCountOne`) : lp(`${Bl}islandsPlayersCount`, {
+             children: 1 === GD ? jD(`${tj}islandsPlayersCountOne`) : jD(`${tj}islandsPlayersCount`, {
```

#### 606. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8911` → after: `L8911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R8911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L8911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8911) · [Before (L8911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8911)

```diff
-           children: bB(lp, `${Bl}islandsJoinConfirm`, {
+           children: hp(jD, `${tj}islandsJoinConfirm`, {
```

#### 607. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8918` → after: `L8918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R8918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L8918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8918) · [Before (L8918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8918)

```diff
-           children: [(0, lz.jsx)(aO.s, {
+           children: [(0, jU.jsx)(ux.v, {
```

#### 608. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8925` → after: `L8925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R8925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L8925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8925) · [Before (L8925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8925)

```diff
-           }), (0, lz.jsx)(aO.d, {
+           }), (0, jU.jsx)(ux.h, {
```

#### 609. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8927` → after: `L8927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R8927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L8927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8927) · [Before (L8927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8927)

```diff
-             children: lp(`${Bl}islandsDecline`)
+             children: jD(`${tj}islandsDecline`)
```

#### 610. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8931` → after: `L8931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R8931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L8931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8931) · [Before (L8931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8931)

```diff
-           children: [(0, lz.jsx)(aO.s, {
+           children: [(0, jU.jsx)(ux.v, {
```

#### 611. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8934-L8935` → after: `L8934-L8935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R8934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L8934-L8935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8934-L8935) · [Before (L8934-L8935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8934-L8935)

```diff
-             children: lp(`${Bl}islandsJoinYes`)
-           }), (0, lz.jsx)(aO.d, {
+             children: jD(`${tj}islandsJoinYes`)
+           }), (0, jU.jsx)(ux.h, {
```

#### 612. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8937` → after: `L8937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R8937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L8937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8937) · [Before (L8937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8937)

```diff
-             children: lp(`${Bl}islandsCancel`)
+             children: jD(`${tj}islandsCancel`)
```

#### 613. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8962` → after: `L8962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R8962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L8962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8962) · [Before (L8962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8962)

```diff
-           children: Ip(`${Bl}islandsInvitesTitle`)
+           children: zD(`${tj}islandsInvitesTitle`)
```

#### 614. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L9032` → after: `L9032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R9032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L9032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9032) · [Before (L9032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9032)

```diff
-           children: Dp(`${bl}islandsNewTitle`)
+           children: dD(`${hj}islandsNewTitle`)
```

#### 615. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L9035` → after: `L9035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R9035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L9035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9035) · [Before (L9035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9035)

```diff
-           children: Dp(`${bl}islandsNewNote`)
+           children: dD(`${hj}islandsNewNote`)
```

#### 616. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L9039` → after: `L9039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R9039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L9039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9039) · [Before (L9039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9039)

```diff
-             children: bB(Dp, `${bl}islandsNewConfirm`, {
+             children: hp(dD, `${hj}islandsNewConfirm`, {
```

#### 617. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L9044` → after: `L9044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R9044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L9044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9044) · [Before (L9044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9044)

```diff
-             children: [Dp(`${bl}islandsNewNameLabel`), (0, lz.jsx)("input", {
+             children: [dD(`${hj}islandsNewNameLabel`), (0, jU.jsx)("input", {
```

#### 618. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L9061` → after: `L9061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R9061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L9061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9061) · [Before (L9061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9061)

```diff
-             children: Dp(`${bl}islandsNameReserved`)
+             children: dD(`${hj}islandsNameReserved`)
```

#### 619. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L9067` → after: `L9067`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R9067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L9067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9067) · [Before (L9067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9067)

```diff
-           children: [(0, lz.jsx)(aO.s, {
+           children: [(0, jU.jsx)(ux.v, {
```

#### 620. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L9073` → after: `L9073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R9073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L9073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9073) · [Before (L9073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9073)

```diff
-             children: zp > 0 ? Dp(`${bl}islandsNewIn`, {
+             children: UD > 0 ? dD(`${hj}islandsNewIn`, {
```

#### 621. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L9075-L9076` → after: `L9075-L9076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R9075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L9075-L9076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9075-L9076) · [Before (L9075-L9076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9075-L9076)

```diff
-             }) : Dp(Bp ? `${bl}islandsNewConfirmButton` : `${bl}islandsNew`)
-           }), Bp && (0, lz.jsx)(aO.d, {
+             }) : dD(pD ? `${hj}islandsNewConfirmButton` : `${hj}islandsNew`)
+           }), pD && (0, jU.jsx)(ux.h, {
```

#### 622. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L9078` → after: `L9078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R9078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L9078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9078) · [Before (L9078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9078)

```diff
-             children: Dp(`${bl}islandsCancel`)
+             children: dD(`${hj}islandsCancel`)
```

#### 623. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L9096` → after: `L9096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R9096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L9096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9096) · [Before (L9096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9096)

```diff
-         } = (0, iT.D)(),
+         } = (0, rs.I)(),
```

#### 624. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L9103` → after: `L9103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R9103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L9103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9103) · [Before (L9103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9103)

```diff
-           return (null !== pp && void 0 !== pp ? pp : []).filter((pp => op + pp.baf2InviteLeftMs > gp && !Zp.has(pp.baf2InviteId)))
+           return (null !== DD && void 0 !== DD ? DD : []).filter((DD => JD + DD.baf2InviteLeftMs > FD && !kD.has(DD.baf2InviteId)))
```

#### 625. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L9118` → after: `L9118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R9118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L9118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9118) · [Before (L9118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9118)

```diff
-           return Tp.size === pp.size ? pp : Tp
+           return sD.size === DD.size ? DD : sD
```

#### 626. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L9127-L9128` → after: `L9127-L9128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R9127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L9127-L9128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9127-L9128) · [Before (L9127-L9128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9127-L9128)

```diff
-             switch: gp.switch ? op : 0,
-             change: gp.change ? op : 0
+             switch: FD.switch ? JD : 0,
+             change: FD.change ? JD : 0
```

#### 627. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L9136` → after: `L9136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R9136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L9136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9136) · [Before (L9136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9136)

```diff
-         kp = null !== (op = null === (gp = rp.find((pp => pp.baf2IslandActive))) || void 0 === gp ? void 0 : gp.baf2IslandName) && void 0 !== op ? op : "",
+         TD = null !== (JD = null === (FD = BD.find((DD => DD.baf2IslandActive))) || void 0 === FD ? void 0 : FD.baf2IslandName) && void 0 !== JD ? JD : "",
```

#### 628. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L9146` → after: `L9146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R9146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L9146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9146) · [Before (L9146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9146)

```diff
-             key: `${ea}islandsKeepOwnMember`,
+             key: `${Wu}islandsKeepOwnMember`,
```

#### 629. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L9152` → after: `L9152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R9152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L9152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9152) · [Before (L9152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9152)

```diff
-             key: op ? `${ea}islandsKeepOwn` : `${ea}islandsKeepOwnSolo`
+             key: JD ? `${Wu}islandsKeepOwn` : `${Wu}islandsKeepOwnSolo`
```

#### 630. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L9163-L9164` → after: `L9163-L9164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R9163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L9163-L9164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9163-L9164) · [Before (L9163-L9164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9163-L9164)

```diff
-         wp = bp && Gp && "hidden" !== iB(Gp, Ap, Mp, sp, np, Fp)[bp.mode] ? bp : null;
-       return (0, lz.jsx)(DO.c, {
+         aD = tD && ND && "hidden" !== Lp(ND, cD, iD, ZD, mD, ID)[tD.mode] ? tD : null;
+       return (0, jU.jsx)(dx.d, {
```

#### 631. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L9173-L9174` → after: `L9173-L9174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R9173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L9173-L9174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9173-L9174) · [Before (L9173-L9174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9173-L9174)

```diff
-             marginTop: `${Sp.marginTop}px`,
-             maxHeight: `${Sp.maxHeight}px`
+             marginTop: `${nD.marginTop}px`,
+             maxHeight: `${nD.maxHeight}px`
```

#### 632. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L9184` → after: `L9184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R9184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L9184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9184) · [Before (L9184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9184)

```diff
-                 children: Ip(`${bl}islandsTitle`)
+                 children: zD(`${hj}islandsTitle`)
```

#### 633. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L9186` → after: `L9186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R9186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L9186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9186) · [Before (L9186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9186)

```diff
-                 children: Ip(`${bl}islandsSubtitle`, {
+                 children: zD(`${hj}islandsSubtitle`, {
```

#### 634. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L9191-L9192` → after: `L9191-L9192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R9191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L9191-L9192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9191-L9192) · [Before (L9191-L9192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9191-L9192)

```diff
-             }), (0, lz.jsx)(aO.i, {
-               ariaLabel: Ip(`${bl}islandsClose`),
+             }), (0, jU.jsx)(ux.m, {
+               ariaLabel: zD(`${hj}islandsClose`),
```

#### 635. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L9218` → after: `L9218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R9218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L9218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9218) · [Before (L9218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9218)

```diff
-                 children: Ip(`${bl}islandsFull`, {
+                 children: zD(`${hj}islandsFull`, {
```

#### 636. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L9285` → after: `L9285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R9285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L9285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9285) · [Before (L9285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9285)

```diff
-     var Cl = gp(4904);
+     var Bj = FD(4850);
```

#### 637. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L9289` → after: `L9289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R9289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L9289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9289) · [Before (L9289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9289)

```diff
-         zT: "buildAFactory2Game:terminalChip_ores",
+         rJ: "buildAFactory2Game:terminalChip_ores",
```

#### 638. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L9318` → after: `L9318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R9318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L9318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9318) · [Before (L9318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9318)

```diff
-         "aria-label": `${gp}: ${Zp}`,
+         "aria-label": `${FD}: ${kD}`,
```

#### 639. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L9325` → after: `L9325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R9325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L9325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9325) · [Before (L9325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9325)

```diff
-           children: (0, lz.jsx)(rT.b, {
+           children: (0, jU.jsx)(Bs.c, {
```

#### 640. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L9347` → after: `L9347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R9347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L9347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9347) · [Before (L9347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9347)

```diff
-       } = (0, iT.D)(), {
+       } = (0, rs.I)(), {
```

#### 641. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L9349` → after: `L9349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R9349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L9349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9349) · [Before (L9349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9349)

```diff
-       } = (0, DT.m)(["isTouchScreen"]);
+       } = (0, xs.p)(["isTouchScreen"]);
```

#### 642. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L9376` → after: `L9376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R9376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L9376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9376) · [Before (L9376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9376)

```diff
-         }((0, QT.f)(zp, pp), ((pp, op) => zp("buildAFactory2Game:terminalTileKind", {
+         }((0, Ps.c)(UD, DD), ((DD, JD) => UD("buildAFactory2Game:terminalTileKind", {
```

#### 643. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L9380` → after: `L9380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R9380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L9380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9380) · [Before (L9380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9380)

```diff
-       }, Fp = op.isReadOnly(), Ap = Up && !Fp, yp = op.recent(), sp = op.items(), Jp = jp.trim().toLowerCase(), Lp = Ap ? op.heldItems(Cp) : ("recent" === Dp ? yp : sp).filter((pp => {
+       }, ID = JD.isReadOnly(), cD = GD && !ID, CD = JD.recent(), ZD = JD.items(), VD = eD.trim().toLowerCase(), bD = cD ? JD.heldItems(hD) : ("recent" === dD ? CD : ZD).filter((DD => {
```

#### 644. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L9383` → after: `L9383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R9383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L9383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9383) · [Before (L9383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9383)

```diff
-           return pz(pp) ? "farm" : dl.test(pp) ? "nuclear" : vl.test(pp) ? "bars" : Sl.test(pp) ? "farm" : Vl.test(pp) ? "zT" : rl.has(pp) ? "parts" : Rl.test(pp) ? "farm" : "other"
+           return DU(DD) ? "farm" : nj.test(DD) ? "nuclear" : Ij.test(DD) ? "bars" : cj.test(DD) ? "farm" : qj.test(DD) ? "rJ" : fj.has(DD) ? "parts" : Cj.test(DD) ? "farm" : "other"
```

#### 645. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L9386` → after: `L9386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R9386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L9386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9386) · [Before (L9386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9386)

```diff
-         return null !== pp && op.includes(pp) ? pp : null
+         return null !== DD && JD.includes(DD) ? DD : null
```

#### 646. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L9406` → after: `L9406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R9406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L9406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9406) · [Before (L9406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9406)

```diff
-       return (0, lz.jsx)(DO.c, {
+       return (0, jU.jsx)(dx.d, {
```

#### 647. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L9437` → after: `L9437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R9437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L9437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9437) · [Before (L9437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9437)

```diff
-             }), !Fp && (0, lz.jsx)(Cl.d, {
+             }), !ID && (0, jU.jsx)(Bj.c, {
```

#### 648. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L9451` → after: `L9451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R9451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L9451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9451) · [Before (L9451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9451)

```diff
-             }), (0, lz.jsx)(aO.i, {
+             }), (0, jU.jsx)(ux.m, {
```

#### 649. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L9567` → after: `L9567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R9567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L9567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9567) · [Before (L9567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9567)

```diff
-                 const zp = "fill" === gp ? aO.m : aO.d;
+                 const UD = "fill" === FD ? ux.q : ux.h;
```

#### 650. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L9636` → after: `L9636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R9636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L9636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9636) · [Before (L9636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9636)

```diff
-         className: bT()("NxPipe", op, `Step${gp}`, {
+         className: ts()("NxPipe", JD, `Step${FD}`, {
```

#### 651. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L9665` → after: `L9665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R9665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L9665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9665) · [Before (L9665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9665)

```diff
-               height: `calc(${ap(pp.upTo)} - ${ap(Bp)})`
+               height: `calc(${uD(DD.upTo)} - ${uD(pD)})`
```

#### 652. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L9717` → after: `L9717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R9717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L9717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9717) · [Before (L9717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9717)

```diff
-           const Zp = `${pp}:${op}`;
+           const kD = `${DD}:${JD}`;
```

#### 653. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L9741` → after: `L9741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R9741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L9741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9741) · [Before (L9741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9741)

```diff
-         className: bT()("NxStatus", null === Zp ? gp : "Explain"),
+         className: ts()("NxStatus", null === kD ? FD : "Explain"),
```

#### 654. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L9746` → after: `L9746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R9746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L9746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9746) · [Before (L9746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9746)

```diff
-         }), null !== Zp && void 0 !== Zp ? Zp : op]
+         }), null !== kD && void 0 !== kD ? kD : JD]
```

#### 655. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L9753` → after: `L9753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R9753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L9753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9753) · [Before (L9753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9753)

```diff
-       return 1 === gp || 2 === gp || 3 === gp ? gp : 0
+       return 1 === FD || 2 === FD || 3 === FD ? FD : 0
```

#### 656. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L9772` → after: `L9772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R9772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L9772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9772) · [Before (L9772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9772)

```diff
-       } = (0, iT.D)();
+       } = (0, rs.I)();
```

#### 657. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L9775` → after: `L9775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R9775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L9775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9775) · [Before (L9775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9775)

```diff
-       }(op) ? (0, lz.jsx)(aO.m, {
+       }(JD) ? (0, jU.jsx)(ux.q, {
```

#### 658. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L9782` → after: `L9782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R9782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L9782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9782) · [Before (L9782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9782)

```diff
-         children: Tp(void 0 !== op.baf2RxLayout ? `${ml}rxFillLayout` : `${ml}rxFill`)
+         children: sD(void 0 !== JD.baf2RxLayout ? `${Nj}rxFillLayout` : `${Nj}rxFill`)
```

#### 659. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L9795` → after: `L9795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R9795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L9795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9795) · [Before (L9795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9795)

```diff
-       } = (0, iT.D)(), Dp = op.baf2RxLayout, [ap, Bp, Ip] = op.baf2RxDims, lp = (0, Zp.useMemo)((() => {
+       } = (0, rs.I)(), dD = JD.baf2RxLayout, [uD, pD, zD] = JD.baf2RxDims, jD = (0, kD.useMemo)((() => {
```
