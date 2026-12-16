# Changed — Bundle Modifications Report (Part 079 / 080)

- **Updated at**: `2026-12-17T01:00 JST`
- **Part**: `79 / 80` (**398** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 078](part-078.md) · [Part 080 →](part-080.md)

## `bloxd.io` · `bundles/bloxd.io/main.js` (f5x29.8b65fa83 → kqlyxh.90a31328 · continued)

- **File**: `bundles/bloxd.io/main.js` (2220 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6)

#### 1646. `bundles/bloxd.io/main.js` (Changed code · before: `L26987` → after: `L27229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L27229) · [Before (L26987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L26987)

```diff
-               (0, wD.k)("a");
+               (0, vI.g)("a");
```

#### 1647. `bundles/bloxd.io/main.js` (Changed code · before: `L26999-L27005` → after: `L27241-L27247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27241-L27247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L27241-L27247) · [Before (L26999-L27005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L26999-L27005)

```diff
-                 kD = (0, TD.w)(),
-                 UD = () => iD.l.whenTurnstileLoaded().then((() => kD ? iD.l.getTurnstileToken(DD.whamm, JD, void 0, mD.d) : iD.l.getTurnstileToken(DD.whamm, JD)));
-               sD.x.a = await (null !== FD && void 0 !== FD ? FD : UD()).catch((FD => {
-                 if (!(0, mD.j)(FD)) throw FD;
-                 if ((0, TD.s)(), kD) throw FD;
-                 return console.error("Turnstile errored, checking with a new widget:", FD), dD = !0, iD.l.getTurnstileToken(DD.whamm, JD, void 0, mD.d)
-               })).catch((DD => (console.error("Failed to get token via method A:", DD), (0, iD.i)(DD) || (0, TD.u)(), null)))
+                 pI = (0, VI.z)(),
+                 mI = () => bI.k.whenTurnstileLoaded().then((() => pI ? bI.k.getTurnstileToken(II.whamm, JI, void 0, WI.d) : bI.k.getTurnstileToken(II.whamm, JI)));
+               rI.x.a = await (null !== iI && void 0 !== iI ? iI : mI()).catch((iI => {
+                 if (!(0, WI.f)(iI)) throw iI;
+                 if ((0, VI.p)(), pI) throw iI;
+                 return console.error("Turnstile errored, checking with a new widget:", iI), gI = !0, bI.k.getTurnstileToken(II.whamm, JI, void 0, WI.d)
+               })).catch((II => (console.error("Failed to get token via method A:", II), (0, bI.d)(II) || (0, VI.s)(), null)))
```

#### 1648. `bundles/bloxd.io/main.js` (Changed code · before: `L27008` → after: `L27250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L27250) · [Before (L27008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L27008)

```diff
-             null !== sD.x.a ? sD.x.w = null !== (uD = null === (pD = (0, KD.c)()) || void 0 === pD ? void 0 : pD.id) && void 0 !== uD ? uD : null : ((0, wD.k)(UD ? "a_b" : "b"), await SF(DD), sD.x.b = await fF());
+             null !== rI.x.a ? rI.x.w = null !== (wI = null === (MI = (0, GI.b)()) || void 0 === MI ? void 0 : MI.id) && void 0 !== wI ? wI : null : ((0, vI.g)(mI ? "a_b" : "b"), await Ki(II), rI.x.b = await yi());
```

#### 1649. `bundles/bloxd.io/main.js` (Changed code · before: `L27010-L27012` → after: `L27252-L27254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27252-L27254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L27252-L27254) · [Before (L27010-L27012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L27010-L27012)

```diff
-               jD = null !== sD.x.a ? dD ? "a_retry_a" : "a" : UD ? zD : "b";
-             for (const xD in sD.x)(0, aD.B)(sD.x[xD]) && delete sD.x[xD];
-             if (0 === Object.keys(sD.x).length) throw new bJ.e("No anti-bot token, as both methods failed");
+               xI = null !== rI.x.a ? gI ? "a_retry_a" : "a" : mI ? uI : "b";
+             for (const EI in rI.x)(0, tI.G)(rI.x[EI]) && delete rI.x[EI];
+             if (0 === Object.keys(rI.x).length) throw new AJ.d("No anti-bot token, as both methods failed");
```

#### 1650. `bundles/bloxd.io/main.js` (Changed code · before: `L27017-L27018` → after: `L27259-L27260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27259-L27260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L27259-L27260) · [Before (L27017-L27018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L27017-L27018)

```diff
-               if ((0, aD.B)(sD.x.w) || !(eD instanceof xD.c) || 400 !== eD.httpCode) throw eD;
-               console.error("The index refused a code for the page's extra Turnstile widget's token:", eD), (0, wD.k)("a_b"), await SF(DD);
+               if ((0, tI.G)(rI.x.w) || !(eI instanceof EI.b) || 400 !== eI.httpCode) throw eI;
+               console.error("The index refused a code for the page's extra Turnstile widget's token:", eI), (0, vI.g)("a_b"), await Ki(II);
```

#### 1651. `bundles/bloxd.io/main.js` (Changed code · before: `L27020` → after: `L27262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L27262) · [Before (L27020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L27020)

```diff
-               if (null === JD) throw new bJ.e("No anti-bot token, as the index refused the Turnstile widget and method B failed");
+               if (null === JI) throw new AJ.d("No anti-bot token, as the index refused the Turnstile widget and method B failed");
```

#### 1652. `bundles/bloxd.io/main.js` (Changed code · before: `L27023` → after: `L27265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L27265) · [Before (L27023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L27023)

```diff
-               }, kD), (0, hJ.p)(zD), tD
+               }, pI), (0, DJ.o)(uI), kI
```

#### 1653. `bundles/bloxd.io/main.js` (Changed code · before: `L27025` → after: `L27267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L27267) · [Before (L27025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L27025)

```diff
-             return (0, hJ.p)(jD), tD
+             return (0, DJ.o)(xI), kI
```

#### 1654. `bundles/bloxd.io/main.js` (Changed code · before: `L27054` → after: `L27296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L27296) · [Before (L27054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L27054)

```diff
-               return this.prom.then((DD => (this.isStored && (0, hJ.p)("cached"), DD.trafficCode)))
+               return this.prom.then((II => (this.isStored && (0, DJ.o)("cached"), II.trafficCode)))
```

#### 1655. `bundles/bloxd.io/main.js` (Changed code · before: `L27073` → after: `L27315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L27315) · [Before (L27073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L27073)

```diff
-                 const FD = JSON.parse(null !== (JD = VD.h.getItem(this.storageKey)) && void 0 !== JD ? JD : "{}");
+                 const iI = JSON.parse(null !== (JI = NI.g.getItem(this.storageKey)) && void 0 !== JI ? JI : "{}");
```

#### 1656. `bundles/bloxd.io/main.js` (Changed code · before: `L27084` → after: `L27326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L27326) · [Before (L27084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L27084)

```diff
-               this.hadFreshCodeAtBoot = !(0, TD.g)(DD, Date.now()), this.hadAccountCodeAtBoot = (0, TD.e)(DD), jJ.d || (0, TD.o)() && this.hadFreshCodeAtBoot || bD.d.preload()
+               this.hadFreshCodeAtBoot = !(0, VI.g)(II, Date.now()), this.hadAccountCodeAtBoot = (0, VI.c)(II), xJ.e || (0, VI.l)() && this.hadFreshCodeAtBoot || AI.e.preload()
```

#### 1657. `bundles/bloxd.io/main.js` (Changed code · before: `L27089` → after: `L27331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L27331) · [Before (L27089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L27089)

```diff
-               let sD = null !== (FD = this.cache[kD]) && void 0 !== FD ? FD : null;
+               let rI = null !== (iI = this.cache[pI]) && void 0 !== iI ? iI : null;
```

#### 1658. `bundles/bloxd.io/main.js` (Changed code · before: `L27123` → after: `L27365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L27365) · [Before (L27123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L27123)

```diff
-               return null === DD.whamm ? null : (0, TD.v)(DD.whamm, DD.type)
+               return null === II.whamm ? null : (0, VI.w)(II.whamm, II.type)
```

#### 1659. `bundles/bloxd.io/main.js` (Changed code · before: `L27131` → after: `L27373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L27373) · [Before (L27131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L27131)

```diff
-               VD.h.setItem(this.storageKey, JSON.stringify(DD))
+               NI.g.setItem(this.storageKey, JSON.stringify(II))
```

#### 1660. `bundles/bloxd.io/main.js` (Changed code · before: `L27136` → after: `L27378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L27378) · [Before (L27136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L27136)

```diff
-               null !== (null !== (JD = this.cache[FD]) && void 0 !== JD ? JD : null) && (delete this.cache[FD], this.onCacheUpdated())
+               null !== (null !== (JI = this.cache[iI]) && void 0 !== JI ? JI : null) && (delete this.cache[iI], this.onCacheUpdated())
```

#### 1661. `bundles/bloxd.io/main.js` (Changed code · before: `L27143` → after: `L27390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L27390) · [Before (L27143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L27143)

```diff
-             const JD = VD.h.getItem("pendingRecentlyPlayedJoin");
+             const JI = NI.g.getItem("pendingRecentlyPlayedJoin");
```

#### 1662. `bundles/bloxd.io/main.js` (Changed code · before: `L27146-L27147` → after: `L27393-L27394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27393-L27394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L27393-L27394) · [Before (L27146-L27147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L27146-L27147)

```diff
-               kD = [JD[0], JD[1], JD[2], DD ? FD : null, FD];
-             VD.h.setItem("pendingRecentlyPlayedJoin", kD)
+               pI = [JI[0], JI[1], JI[2], II ? iI : null, iI];
+             NI.g.setItem("pendingRecentlyPlayedJoin", pI)
```

#### 1663. `bundles/bloxd.io/main.js` (Changed code · before: `L27151` → after: `L27398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L27398) · [Before (L27151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L27151)

```diff
-           }), 6e4), BD.h.subscribe("leaveGame", (() => {
+           }), 6e4), HI.p.subscribe("leaveGame", (() => {
```

#### 1664. `bundles/bloxd.io/main.js` (Changed code · before: `L27160` → after: `L27407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L27407) · [Before (L27160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L27160)

```diff
-                 }, this._newPlayerDeal = LD, this._gifting = fD, this.whamm = null !== dD && void 0 !== dD ? dD : function(DD) {
+                 }, this._newPlayerDeal = qI, this._gifting = ZI, this.whamm = null !== gI && void 0 !== gI ? gI : function(II) {
```

#### 1665. `bundles/bloxd.io/main.js` (Changed code · before: `L27167` → after: `L27414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L27414) · [Before (L27167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L27167)

```diff
-                 pJ.appBridge.ready.then(DD).then((() => gJ.d)).then(DD)
+                 MJ.appBridge.ready.then(II).then((() => aJ.b)).then(II)
```

#### 1666. `bundles/bloxd.io/main.js` (Changed code · before: `L27192` → after: `L27439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L27439) · [Before (L27192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L27192)

```diff
-               this.recentlyPlayedGames = DD, VD.h.setItem("recentlyPlayedGames", DD), this.publishUpdateIfCurrent()
+               this.recentlyPlayedGames = II, NI.g.setItem("recentlyPlayedGames", II), this.publishUpdateIfCurrent()
```

#### 1667. `bundles/bloxd.io/main.js` (Changed code · before: `L27195` → after: `L27442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L27442) · [Before (L27195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L27195)

```diff
-               cF = [this.playerName, DD, JD, null, Date.now()], VD.h.setItem("pendingRecentlyPlayedJoin", cF), this.setRecentlyPlayedGames(GD(this.recentlyPlayedGames, DD, JD))
+               Fi = [this.playerName, II, JI, null, Date.now()], NI.g.setItem("pendingRecentlyPlayedJoin", Fi), this.setRecentlyPlayedGames(XI(this.recentlyPlayedGames, II, JI))
```

#### 1668. `bundles/bloxd.io/main.js` (Changed code · before: `L27198` → after: `L27445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L27445) · [Before (L27198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L27198)

```diff
-               const DD = VD.h.getItem("pendingRecentlyPlayedJoin");
+               const II = NI.g.getItem("pendingRecentlyPlayedJoin");
```

#### 1669. `bundles/bloxd.io/main.js` (Changed code · before: `L27201` → after: `L27448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L27448) · [Before (L27201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L27201)

```diff
-               Date.now() - (null !== kD && void 0 !== kD ? kD : sD) >= 3e5 || UD()(xD, this.recentlyPlayedGames) ? VD.h.removeItem("pendingRecentlyPlayedJoin") : this.recentlyPlayedGames = xD
+               Date.now() - (null !== pI && void 0 !== pI ? pI : rI) >= 3e5 || mI()(EI, this.recentlyPlayedGames) ? NI.g.removeItem("pendingRecentlyPlayedJoin") : this.recentlyPlayedGames = EI
```

#### 1670. `bundles/bloxd.io/main.js` (Changed code · before: `L27205` → after: `L27452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L27452) · [Before (L27205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L27205)

```diff
-                 DD === this && BD.h.zj("userContextUpdated", DD)
+                 II === this && HI.p.Mx("userContextUpdated", II)
```

#### 1671. `bundles/bloxd.io/main.js` (Changed code · before: `L27214` → after: `L27461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L27461) · [Before (L27214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L27214)

```diff
-               return this.isLoggedIn() && (0, TJ.c)(DD), DD
+               return this.isLoggedIn() && (0, VJ.e)(II), II
```

#### 1672. `bundles/bloxd.io/main.js` (Changed code · before: `L27217` → after: `L27464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L27464) · [Before (L27217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L27217)

```diff
-               return jJ.d && this.appTrafficCodeOn && pJ.appBridge.supports("appCheck")
+               return xJ.e && this.appTrafficCodeOn && MJ.appBridge.supports("appCheck")
```

#### 1673. `bundles/bloxd.io/main.js` (Changed code · before: `L27239` → after: `L27486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L27486) · [Before (L27239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L27239)

```diff
-               return this.availableUserContextTypes.some((JD => JD !== uD.b.ANONYMOUS && JD !== DD))
+               return this.availableUserContextTypes.some((JI => JI !== wI.c.ANONYMOUS && JI !== II))
```

#### 1674. `bundles/bloxd.io/main.js` (Changed code · before: `L27242` → after: `L27489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L27489) · [Before (L27242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L27242)

```diff
-               return null === this.type || this.type === uD.b.ANONYMOUS ? null : this.whamm
+               return null === this.type || this.type === wI.c.ANONYMOUS ? null : this.whamm
```

#### 1675. `bundles/bloxd.io/main.js` (Changed code · before: `L27291` → after: `L27538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L27538) · [Before (L27291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L27291)

```diff
-               return (0, rD.s)(this.ranks, this.getPlayerName(), zD.e)
+               return (0, LI.n)(this.ranks, this.getPlayerName(), uI.e)
```

#### 1676. `bundles/bloxd.io/main.js` (Changed code · before: `L27303` → after: `L27550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L27550) · [Before (L27303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L27303)

```diff
-               return iD.l.showWidgetPopupWhile(DD), (0, hJ.n)(DD),
+               return bI.k.showWidgetPopupWhile(II), (0, DJ.k)(II),
```

#### 1677. `bundles/bloxd.io/main.js` (Changed code · before: `L27309` → after: `L27556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L27556) · [Before (L27309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L27309)

```diff
-                     oJ(`${EJ.Jb}:${(0,wD.G)()}`, performance.now() - JD)
+                     dJ(`${jJ.Rb}:${(0,vI.C)()}`, performance.now() - JI)
```

#### 1678. `bundles/bloxd.io/main.js` (Changed code · before: `L27316` → after: `L27563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L27563) · [Before (L27316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L27316)

```diff
-                 (0, JJ.h)(DD) && IF.getTrafficCode(this, "refetch").catch((() => {}))
+                 (0, JJ.j)(II) && Ci.getTrafficCode(this, "refetch").catch((() => {}))
```

#### 1679. `bundles/bloxd.io/main.js` (Changed code · before: `L27350` → after: `L27597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L27597) · [Before (L27350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L27350)

```diff
-               console.error("Failed to sign out of Firebase:", DD), (0, KJ.zB)(new Error("Failed to sign out of Firebase"), {
+               console.error("Failed to sign out of Firebase:", II), (0, GJ.Aq)(new Error("Failed to sign out of Firebase"), {
```

#### 1680. `bundles/bloxd.io/main.js` (Changed code · before: `L27356-L27357` → after: `L27603-L27604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27603-L27604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L27603-L27604) · [Before (L27356-L27357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L27356-L27357)

```diff
-               [uD.b.GOOGLE]: () => {
-                 mF(uD.b.GOOGLE)
+               [wI.c.GOOGLE]: () => {
+                 oi(wI.c.GOOGLE)
```

#### 1681. `bundles/bloxd.io/main.js` (Changed code · before: `L27359` → after: `L27606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L27606) · [Before (L27359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L27359)

```diff
-               [uD.b.DISCORD]: () => {
+               [wI.c.DISCORD]: () => {
```

#### 1682. `bundles/bloxd.io/main.js` (Changed code · before: `L27364-L27366` → after: `L27611-L27613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27611-L27613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L27611-L27613) · [Before (L27364-L27366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L27364-L27366)

```diff
-               [uD.b.CRAZY_GAMES]: () => {},
-               [uD.b.APPLE]: () => {
-                 mF(uD.b.APPLE)
+               [wI.c.CRAZY_GAMES]: () => {},
+               [wI.c.APPLE]: () => {
+                 oi(wI.c.APPLE)
```

#### 1683. `bundles/bloxd.io/main.js` (Changed code · before: `L27368-L27369` → after: `L27615-L27616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27615-L27616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L27615-L27616) · [Before (L27368-L27369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L27368-L27369)

```diff
-               [uD.b.MICROSOFT]: () => {
-                 mF(uD.b.MICROSOFT)
+               [wI.c.MICROSOFT]: () => {
+                 oi(wI.c.MICROSOFT)
```

#### 1684. `bundles/bloxd.io/main.js` (Changed code · before: `L27371-L27373` → after: `L27618-L27620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27618-L27620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L27618-L27620) · [Before (L27371-L27373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L27371-L27373)

```diff
-               [uD.b.MSN]: () => {},
-               [uD.b.PLAY_GAMES]: () => {
-                 NF().signOut(uD.b.PLAY_GAMES)
+               [wI.c.MSN]: () => {},
+               [wI.c.PLAY_GAMES]: () => {
+                 Ti().signOut(wI.c.PLAY_GAMES)
```

#### 1685. `bundles/bloxd.io/main.js` (Changed code · before: `L27375-L27376` → after: `L27622-L27623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27622-L27623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L27622-L27623) · [Before (L27375-L27376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L27375-L27376)

```diff
-               [uD.b.GAME_CENTER]: () => {
-                 NF().signOut(uD.b.GAME_CENTER)
+               [wI.c.GAME_CENTER]: () => {
+                 Ti().signOut(wI.c.GAME_CENTER)
```

#### 1686. `bundles/bloxd.io/main.js` (Changed code · before: `L27380-L27384` → after: `L27627-L27631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27627-L27631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L27627-L27631) · [Before (L27380-L27384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L27380-L27384)

```diff
-               [uD.b.GOOGLE]: "/index/google/login",
-               [uD.b.APPLE]: "/index/apple/login",
-               [uD.b.MICROSOFT]: "/index/microsoft/login",
-               [uD.b.GAME_CENTER]: "/index/game-center/login",
-               [uD.b.PLAY_GAMES]: "/index/play-games/login"
+               [wI.c.GOOGLE]: "/index/google/login",
+               [wI.c.APPLE]: "/index/apple/login",
+               [wI.c.MICROSOFT]: "/index/microsoft/login",
+               [wI.c.GAME_CENTER]: "/index/game-center/login",
+               [wI.c.PLAY_GAMES]: "/index/play-games/login"
```

#### 1687. `bundles/bloxd.io/main.js` (Changed code · before: `L27399-L27400` → after: `L27646-L27647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27646-L27647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L27646-L27647) · [Before (L27399-L27400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L27399-L27400)

```diff
-                   const FD = null !== (DD = this.userContexts.get(this.currentUserContextType)) && void 0 !== DD ? DD : VF;
-                   FD.prefetchDeferredTrafficCode(), (0, MJ.setClientAnalyticsUserContext)(null !== (JD = this.userContexts.get(this.currentUserContextType)) && void 0 !== JD ? JD : null), BD.h.zj("userContextUpdated", FD), this.isCurrentUserContextUpdating = !1, this.shouldPublis … [truncated]
+                   const iI = null !== (II = this.userContexts.get(this.currentUserContextType)) && void 0 !== II ? II : bi;
+                   iI.prefetchDeferredTrafficCode(), (0, fJ.setClientAnalyticsUserContext)(null !== (JI = this.userContexts.get(this.currentUserContextType)) && void 0 !== JI ? JI : null), HI.p.Mx("userContextUpdated", iI), this.isCurrentUserContextUpdating = !1, this.shouldPublis … [truncated]
```

#### 1688. `bundles/bloxd.io/main.js` (Changed code · before: `L27410` → after: `L27657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L27657) · [Before (L27410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L27410)

```diff
-                   return null !== (DD = this.userContexts.get(this.currentUserContextType)) && void 0 !== DD ? DD : null
+                   return null !== (II = this.userContexts.get(this.currentUserContextType)) && void 0 !== II ? II : null
```

#### 1689. `bundles/bloxd.io/main.js` (Changed code · before: `L27412` → after: `L27659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L27659) · [Before (L27412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L27412)

```diff
-                 loadGuest: () => this.getOrCreateUserContext(uD.b.ANONYMOUS, BF.LOGIN),
+                 loadGuest: () => this.getOrCreateUserContext(wI.c.ANONYMOUS, qi.LOGIN),
```

#### 1690. `bundles/bloxd.io/main.js` (Changed code · before: `L27417` → after: `L27664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L27664) · [Before (L27417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L27417)

```diff
-                   const kD = await this.getOrCreateUserContext(uD.b.ANONYMOUS, BF.LOGIN);
+                   const pI = await this.getOrCreateUserContext(wI.c.ANONYMOUS, qi.LOGIN);
```

#### 1691. `bundles/bloxd.io/main.js` (Changed code · before: `L27431` → after: `L27678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L27678) · [Before (L27431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L27431)

```diff
-                   this.userContexts.set(DD.type, DD), this.onFirstUserContext(DD), VD.h.setItem("recentlyPlayedGames", DD.getRecentlyPlayedGames()), this.updateCurrentUserContext(DD.type)
+                   this.userContexts.set(II.type, II), this.onFirstUserContext(II), NI.g.setItem("recentlyPlayedGames", II.getRecentlyPlayedGames()), this.updateCurrentUserContext(II.type)
```

#### 1692. `bundles/bloxd.io/main.js` (Changed code · before: `L27445` → after: `L27692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L27692) · [Before (L27445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L27445)

```diff
-               this.isCurrentUserContextUpdating || (this.isCurrentUserContextUpdating = !0, BD.h.zj("userContextIsUpdating"))
+               this.isCurrentUserContextUpdating || (this.isCurrentUserContextUpdating = !0, HI.p.Mx("userContextIsUpdating"))
```

#### 1693. `bundles/bloxd.io/main.js` (Changed code · before: `L27464` → after: `L27711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L27711) · [Before (L27464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L27464)

```diff
-               return await this.synchronize((async () => this.currentUserContextType !== uD.b.ANONYMOUS ? (console.log("CrazyGames login on CrazyGames ignored: the player is", this.currentUserContextType), "ignored") : this.hadCrazyGamesUser ? (console.log("CrazyGames login on Cr … [truncated]
+               return await this.synchronize((async () => this.currentUserContextType !== wI.c.ANONYMOUS ? (console.log("CrazyGames login on CrazyGames ignored: the player is", this.currentUserContextType), "ignored") : this.hadCrazyGamesUser ? (console.log("CrazyGames login on Cr … [truncated]
```

#### 1694. `bundles/bloxd.io/main.js` (Changed code · before: `L27470` → after: `L27717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L27717) · [Before (L27470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L27470)

```diff
-                 throw console.error(`Failed to set current user context to ${DD}:`, JD.message), FD !== BF.LINK && HD.d.reloadIfScheduled(), this.currentUserContextType === DD ? this.updateCurrentUserContext(null) : this.updateCurrentUserContext(this.currentUserContextType), JD
+                 throw console.error(`Failed to set current user context to ${II}:`, JI.message), iI !== qi.LINK && TI.d.reloadIfScheduled(), this.currentUserContextType === II ? this.updateCurrentUserContext(null) : this.updateCurrentUserContext(this.currentUserContextType), JI
```

#### 1695. `bundles/bloxd.io/main.js` (Changed code · before: `L27480` → after: `L27727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L27727) · [Before (L27480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L27480)

```diff
-                 null === this.tryGetUserContext(uD.b.ANONYMOUS) && await this.createUserContext(uD.b.ANONYMOUS, BF.LOGIN, !1, !1, !0)
+                 null === this.tryGetUserContext(wI.c.ANONYMOUS) && await this.createUserContext(wI.c.ANONYMOUS, qi.LOGIN, !1, !1, !0)
```

#### 1696. `bundles/bloxd.io/main.js` (Changed code · before: `L27489-L27490` → after: `L27736-L27737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27736-L27737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L27736-L27737) · [Before (L27489-L27490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L27489-L27490)

```diff
-                 if (kD && this.onCurrentUserContextIsUpdating(), JD || (0, vD.b)() !== DD || await (0, lD.r)(), !kD) return console.log("Sign Out pressed on an account the page has since left: keeping the page where it is"), void((null === (sD = this.userContexts.get(uD.b.ANONYMO … [truncated]
-                 await this.setCurrentUserContextNow(uD.b.ANONYMOUS, !0, BF.LOGIN, !1), this.userContexts.get(uD.b.ANONYMOUS).hasLogin() && (await (0, lD.r)(), await this.setCurrentUserContextNow(uD.b.ANONYMOUS, !0, BF.LOGIN, !1))
+                 if (pI && this.onCurrentUserContextIsUpdating(), JI || (0, OI.c)() !== II || await (0, RI.z)(), !pI) return console.log("Sign Out pressed on an account the page has since left: keeping the page where it is"), void((null === (rI = this.userContexts.get(wI.c.ANONYMO … [truncated]
+                 await this.setCurrentUserContextNow(wI.c.ANONYMOUS, !0, qi.LOGIN, !1), this.userContexts.get(wI.c.ANONYMOUS).hasLogin() && (await (0, RI.z)(), await this.setCurrentUserContextNow(wI.c.ANONYMOUS, !0, qi.LOGIN, !1))
```

#### 1697. `bundles/bloxd.io/main.js` (Changed code · before: `L27494-L27495` → after: `L27741-L27742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27741-L27742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L27741-L27742) · [Before (L27494-L27495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L27494-L27495)

```diff
-               const DD = this.userContexts.get(uD.b.ANONYMOUS);
-               return (null === DD || void 0 === DD ? void 0 : DD.whamm) === (0, vD.b)() && DD.whamm !== this.currentAccountId() && !DD.hasLogin()
+               const II = this.userContexts.get(wI.c.ANONYMOUS);
+               return (null === II || void 0 === II ? void 0 : II.whamm) === (0, OI.c)() && II.whamm !== this.currentAccountId() && !II.hasLogin()
```

#### 1698. `bundles/bloxd.io/main.js` (Changed code · before: `L27499` → after: `L27746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L27746) · [Before (L27499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L27499)

```diff
-               return null !== (DD = null === (JD = this.userContexts.get(this.currentUserContextType)) || void 0 === JD ? void 0 : JD.whamm) && void 0 !== DD ? DD : null
+               return null !== (II = null === (JI = this.userContexts.get(this.currentUserContextType)) || void 0 === JI ? void 0 : JI.whamm) && void 0 !== II ? II : null
```

#### 1699. `bundles/bloxd.io/main.js` (Changed code · before: `L27505` → after: `L27752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L27752) · [Before (L27505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L27505)

```diff
-               null !== JD && (0, pD.c)(JD) && await NF().refresh.refreshIfDue(JD, this.userContexts.get(JD));
+               null !== JI && (0, MI.d)(JI) && await Ti().refresh.refreshIfDue(JI, this.userContexts.get(JI));
```

#### 1700. `bundles/bloxd.io/main.js` (Changed code · before: `L27508` → after: `L27755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L27755) · [Before (L27508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L27508)

```diff
-                 if ((0, pD.c)(this.currentUserContextType)) return this.userContexts.get(this.currentUserContextType);
+                 if ((0, MI.d)(this.currentUserContextType)) return this.userContexts.get(this.currentUserContextType);
```

#### 1701. `bundles/bloxd.io/main.js` (Changed code · before: `L27535` → after: `L27782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L27782) · [Before (L27535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L27535)

```diff
-               return null !== (DD = this.peekCurrentUserContext()) && void 0 !== DD ? DD : FD
+               return null !== (II = this.peekCurrentUserContext()) && void 0 !== II ? II : iI
```

#### 1702. `bundles/bloxd.io/main.js` (Changed code · before: `L27542` → after: `L27789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L27789) · [Before (L27542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L27542)

```diff
-               return this.isCurrentUserContextUpdating || null === this.currentUserContextType ? null : null !== (DD = this.userContexts.get(this.currentUserContextType)) && void 0 !== DD ? DD : null
+               return this.isCurrentUserContextUpdating || null === this.currentUserContextType ? null : null !== (II = this.userContexts.get(this.currentUserContextType)) && void 0 !== II ? II : null
```

#### 1703. `bundles/bloxd.io/main.js` (Changed code · before: `L27554` → after: `L27801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L27801) · [Before (L27554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L27554)

```diff
-               return null !== (FD = this.tryGetUserContext(DD)) && void 0 !== FD ? FD : await this.createUserContext(DD, JD, kD)
+               return null !== (iI = this.tryGetUserContext(II)) && void 0 !== iI ? iI : await this.createUserContext(II, JI, pI)
```

#### 1704. `bundles/bloxd.io/main.js` (Changed code · before: `L27558` → after: `L27805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L27805) · [Before (L27558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L27558)

```diff
-               return JD && !((0, pD.c)(DD) ? JD.isPastHardExpiry() : JD.hasExpired()) ? JD : null
+               return JI && !((0, MI.d)(II) ? JI.isPastHardExpiry() : JI.hasExpired()) ? JI : null
```

#### 1705. `bundles/bloxd.io/main.js` (Changed code · before: `L27564-L27565` → after: `L27811-L27812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27811-L27812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L27811-L27812) · [Before (L27564-L27565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L27564-L27565)

```diff
-               if (JD === BF.LINK && DD === this.currentUserContextType) throw new Error(`Cannot link to the same user context type: ${DD}`);
-               if ((0, pD.c)(DD)) throw new Error(`${DD} logs in only through GameAccountLogin`);
+               if (JI === qi.LINK && II === this.currentUserContextType) throw new Error(`Cannot link to the same user context type: ${II}`);
+               if ((0, MI.d)(II)) throw new Error(`${II} logs in only through GameAccountLogin`);
```

#### 1706. `bundles/bloxd.io/main.js` (Changed code · before: `L27569` → after: `L27816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L27816) · [Before (L27569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L27569)

```diff
-                       return this.getOrCreateUserContext(uD.b.ANONYMOUS, JD);
+                       return this.getOrCreateUserContext(wI.c.ANONYMOUS, JI);
```

#### 1707. `bundles/bloxd.io/main.js` (Changed code · before: `L27574` → after: `L27821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L27821) · [Before (L27574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L27574)

```diff
-                 xD = DD === uD.b.CRAZY_GAMES;
+                 EI = II === wI.c.CRAZY_GAMES;
```

#### 1708. `bundles/bloxd.io/main.js` (Changed code · before: `L27577` → after: `L27824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L27824) · [Before (L27577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L27577)

```diff
-                   case uD.b.ANONYMOUS:
+                   case wI.c.ANONYMOUS:
```

#### 1709. `bundles/bloxd.io/main.js` (Changed code · before: `L27580` → after: `L27827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L27827) · [Before (L27580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L27580)

```diff
-                       trafficCodeWaitsForLogin: jJ.d && IF.hadAccountCodeAtBoot
+                       trafficCodeWaitsForLogin: xJ.e && Ci.hadAccountCodeAtBoot
```

#### 1710. `bundles/bloxd.io/main.js` (Changed code · before: `L27582-L27584` → after: `L27829-L27831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27829-L27831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L27829-L27831) · [Before (L27582-L27584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L27582-L27584)

```diff
-                   case uD.b.GOOGLE:
-                   case uD.b.APPLE:
-                   case uD.b.MICROSOFT: {
+                   case wI.c.GOOGLE:
+                   case wI.c.APPLE:
+                   case wI.c.MICROSOFT: {
```

#### 1711. `bundles/bloxd.io/main.js` (Changed code · before: `L27605` → after: `L27852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L27852) · [Before (L27605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L27605)

```diff
-                           return kD ? "auth/popup-closed-by-user" === FD.code || "auth/cancelled-popup-request" === FD.code ? (xD = !1, sD = FD.code, dD = "sign_in_closed") : (sD = (0, iJ.u)(FD.code.replace("auth/", "").replaceAll("-", " ")), "auth/popup-blocked" === FD.code ? dD … [truncated]
+                           return pI ? "auth/popup-closed-by-user" === iI.code || "auth/cancelled-popup-request" === iI.code ? (EI = !1, rI = iI.code, gI = "sign_in_closed") : (rI = (0, bJ.s)(iI.code.replace("auth/", "").replaceAll("-", " ")), "auth/popup-blocked" === iI.code ? gI … [truncated]
```

#### 1712. `bundles/bloxd.io/main.js` (Changed code · before: `L27620` → after: `L27867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L27867) · [Before (L27620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L27620)

```diff
-                     return await Fk(DD, new yF.c(dD), xD, JD)
+                     return await mp(II, new Di.b(gI), EI, JI)
```

#### 1713. `bundles/bloxd.io/main.js` (Changed code · before: `L27622` → after: `L27869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L27869) · [Before (L27622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L27622)

```diff
-                   case uD.b.DISCORD: {
+                   case wI.c.DISCORD: {
```

#### 1714. `bundles/bloxd.io/main.js` (Changed code · before: `L27641` → after: `L27888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L27888) · [Before (L27641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L27641)

```diff
-                           if ((0, PJ.c)(DD)) throw new wF(uD.b.DISCORD, uD.c, {
+                           if ((0, YJ.b)(II)) throw new Ip(wI.c.DISCORD, wI.f, {
```

#### 1715. `bundles/bloxd.io/main.js` (Changed code · before: `L27658-L27659` → after: `L27905-L27906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27905-L27906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L27905-L27906) · [Before (L27658-L27659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L27658-L27659)

```diff
-                           JD = (0, PJ.c)(xD);
-                         throw new wF(uD.b.DISCORD, JD ? uD.c : null !== (UD = null === xD || void 0 === xD ? void 0 : xD.error) && void 0 !== UD ? UD : null === xD || void 0 === xD ? void 0 : xD.message, {
+                           JI = (0, YJ.b)(EI);
+                         throw new Ip(wI.c.DISCORD, JI ? wI.f : null !== (mI = null === EI || void 0 === EI ? void 0 : EI.error) && void 0 !== mI ? mI : null === EI || void 0 === EI ? void 0 : EI.message, {
```

#### 1716. `bundles/bloxd.io/main.js` (Changed code · before: `L27672` → after: `L27919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L27919) · [Before (L27672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L27672)

```diff
-                   case uD.b.CRAZY_GAMES: {
+                   case wI.c.CRAZY_GAMES: {
```

#### 1717. `bundles/bloxd.io/main.js` (Changed code · before: `L27676` → after: `L27923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L27923) · [Before (L27676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L27676)

```diff
-                     if (null === FD) throw (0, QJ.m)(null !== (xD = ED.bloxdSdkManager.crazyGamesUnavailableReason()) && void 0 !== xD ? xD : "unknown", !DD);
+                     if (null === iI) throw (0, UJ.p)(null !== (EI = jI.bloxdSdkManager.crazyGamesUnavailableReason()) && void 0 !== EI ? EI : "unknown", !II);
```

#### 1718. `bundles/bloxd.io/main.js` (Changed code · before: `L27680-L27681` → after: `L27927-L27928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27927-L27928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L27927-L27928) · [Before (L27680-L27681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L27680-L27681)

```diff
-                       if (!DD) throw new wF(uD.b.CRAZY_GAMES, "No CrazyGames token");
-                       return await xk(uD.b.CRAZY_GAMES, "/index/crazy-games/context", {
+                       if (!II) throw new Ip(wI.c.CRAZY_GAMES, "No CrazyGames token");
+                       return await Mp(wI.c.CRAZY_GAMES, "/index/crazy-games/context", {
```

#### 1719. `bundles/bloxd.io/main.js` (Changed code · before: `L27684` → after: `L27931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L27931) · [Before (L27684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L27684)

```diff
-                     }(sD, dD), zD = pD.includes(uD.b.ANONYMOUS), jD = dD.availableUserContextTypes.includes(uD.b.CRAZY_GAMES), tD = kD ? null === (0, lD.h)() : await lD.k;
+                     }(rI, gI), uI = MI.includes(wI.c.ANONYMOUS), xI = gI.availableUserContextTypes.includes(wI.c.CRAZY_GAMES), kI = pI ? null === (0, RI.i)() : await RI.q;
```

#### 1720. `bundles/bloxd.io/main.js` (Changed code · before: `L27686` → after: `L27933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L27933) · [Before (L27686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L27686)

```diff
-                     if (tD ? (console.log("CrazyGames user type: first time"), eD = !0) : zD || jD ? (console.log("CrazyGames user type: automatic tie required"), eD = !0) : (console.log("CrazyGames user type: account not yet tied and requires prompt"), eD = await FD.doesUserWant … [truncated]
+                     if (kI ? (console.log("CrazyGames user type: first time"), eI = !0) : uI || xI ? (console.log("CrazyGames user type: automatic tie required"), eI = !0) : (console.log("CrazyGames user type: account not yet tied and requires prompt"), eI = await iI.doesUserWant … [truncated]
```

#### 1721. `bundles/bloxd.io/main.js` (Changed code · before: `L27691-L27692` → after: `L27938-L27939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27938-L27939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L27938-L27939) · [Before (L27691-L27692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L27691-L27692)

```diff
-                       if (!DD) throw new wF(uD.b.CRAZY_GAMES, "No CrazyGames token");
-                       return await dk(uD.b.CRAZY_GAMES, "/index/crazy-games/login", {
+                       if (!II) throw new Ip(wI.c.CRAZY_GAMES, "No CrazyGames token");
+                       return await xp(wI.c.CRAZY_GAMES, "/index/crazy-games/login", {
```

#### 1722. `bundles/bloxd.io/main.js` (Changed code · before: `L27699` → after: `L27946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L27946) · [Before (L27699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L27699)

```diff
-                   case uD.b.MSN: {
+                   case wI.c.MSN: {
```

#### 1723. `bundles/bloxd.io/main.js` (Changed code · before: `L27703-L27704` → after: `L27950-L27951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27950-L27951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L27950-L27951) · [Before (L27703-L27704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L27703-L27704)

```diff
-                     }, xD = (await xk(uD.b.MSN, "/index/msn/context", sD, kD)).includes(uD.b.ANONYMOUS);
-                     return await dk(uD.b.MSN, "/index/msn/login", {
+                     }, EI = (await Mp(wI.c.MSN, "/index/msn/context", rI, pI)).includes(wI.c.ANONYMOUS);
+                     return await xp(wI.c.MSN, "/index/msn/login", {
```

#### 1724. `bundles/bloxd.io/main.js` (Changed code · before: `L27706` → after: `L27953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L27953) · [Before (L27706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L27706)

```diff
-                       preferMsnName: await lD.k && !xD,
+                       preferMsnName: await RI.q && !EI,
```

#### 1725. `bundles/bloxd.io/main.js` (Changed code · before: `L27711` → after: `L27958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L27958) · [Before (L27711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L27711)

```diff
-                     throw new Error(`Unknown user context type: ${DD}`)
+                     throw new Error(`Unknown user context type: ${II}`)
```

#### 1726. `bundles/bloxd.io/main.js` (Changed code · before: `L27715-L27716` → after: `L27962-L27963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27962-L27963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L27962-L27963) · [Before (L27715-L27716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L27715-L27716)

```diff
-               })).then((JD => (this.userContexts.set(DD, JD), VD.h.setItem("recentlyPlayedGames", JD.getRecentlyPlayedGames()), this.onFirstUserContext(JD), JD))).catch((JD => {
-                 throw this.userContexts.delete(DD), new Error(`Failed to create ${DD} user context: ${JD.message}`, {
+               })).then((JI => (this.userContexts.set(II, JI), NI.g.setItem("recentlyPlayedGames", JI.getRecentlyPlayedGames()), this.onFirstUserContext(JI), JI))).catch((JI => {
+                 throw this.userContexts.delete(II), new Error(`Failed to create ${II} user context: ${JI.message}`, {
```

#### 1727. `bundles/bloxd.io/main.js` (Changed code · before: `L27724` → after: `L27971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L27971) · [Before (L27724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L27724)

```diff
-             return YF ??= new tF((DD => MF.runLoginJob(DD)), pJ.appBridge, gJ.d, (0, JF.d)(JF.i)), YF
+             return ti ??= new ei((II => Si.runLoginJob(II)), MJ.appBridge, aJ.b, (0, Ji.d)(Ji.k)), ti
```

#### 1728. `bundles/bloxd.io/main.js` (Changed code · before: `L27729-L27730` → after: `L27976-L27977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27976-L27977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L27976-L27977) · [Before (L27729-L27730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L27729-L27730)

```diff
-             const DD = BD.h.subscribe("userContextUpdated", (JD => {
-               null !== JD.type && (BD.h.unsubscribe(DD), console.log(`Boot login: ${JD.type}, set ${Math.round(performance.now())} ms after page start`))
+             const II = HI.p.subscribe("userContextUpdated", (JI => {
+               null !== JI.type && (HI.p.unsubscribe(II), console.log(`Boot login: ${JI.type}, set ${Math.round(performance.now())} ms after page start`))
```

#### 1729. `bundles/bloxd.io/main.js` (Changed code · before: `L27735-L27736` → after: `L27982-L27983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27982-L27983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L27982-L27983) · [Before (L27735-L27736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L27735-L27736)

```diff
-               if (null !== WD || DD || (0, PD.isMobileApp)() || (0, gD.isDiscordClient)() || !(0, TD.o)()) return;
-               const JD = (0, lD.j)((0, lD.m)());
+               if (null !== zI || II || (0, YI.isMobileApp)() || (0, aI.isDiscordClient)() || !(0, VI.l)()) return;
+               const JI = (0, RI.m)((0, RI.u)());
```

#### 1730. `bundles/bloxd.io/main.js` (Changed code · before: `L27742` → after: `L27989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L27989) · [Before (L27742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L27742)

```diff
-                   token: iD.l.whenTurnstileLoaded().then((() => (0, TD.w)() ? iD.l.getTurnstileToken(JD, "boot", FD.signal, mD.d) : iD.l.getTurnstileToken(JD, "boot", FD.signal))).then((DD => (kD.issuedAt = Date.now(), DD))),
+                   token: bI.k.whenTurnstileLoaded().then((() => (0, VI.z)() ? bI.k.getTurnstileToken(JI, "boot", iI.signal, WI.d) : bI.k.getTurnstileToken(JI, "boot", iI.signal))).then((II => (pI.issuedAt = Date.now(), II))),
```

#### 1731. `bundles/bloxd.io/main.js` (Changed code · before: `L27747-L27748` → after: `L27994-L27995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27994-L27995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L27994-L27995) · [Before (L27747-L27748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L27747-L27748)

```diff
-                 kD.timedOut = (0, iD.i)(DD)
-               })), (0, wD.k)("a"), WD = kD
+                 pI.timedOut = (0, bI.d)(II)
+               })), (0, vI.g)("a"), zI = pI
```

#### 1732. `bundles/bloxd.io/main.js` (Changed code · before: `L27756-L27758` → after: `L28003-L28005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28003-L28005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L28003-L28005) · [Before (L27756-L27758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L27756-L27758)

```diff
-             null !== (null !== (DD = await (null === xD || void 0 === xD ? void 0 : xD.getCurrentUser(uD.b.GOOGLE))) && void 0 !== DD ? DD : null) && UD.push(uD.b.GOOGLE);
-             null !== (null !== (JD = await (null === xD || void 0 === xD ? void 0 : xD.getCurrentUser(uD.b.APPLE))) && void 0 !== JD ? JD : null) && UD.push(uD.b.APPLE);
-             null !== (null !== (FD = await (null === xD || void 0 === xD ? void 0 : xD.getCurrentUser(uD.b.MICROSOFT))) && void 0 !== FD ? FD : null) && UD.push(uD.b.MICROSOFT);
+             null !== (null !== (II = await (null === EI || void 0 === EI ? void 0 : EI.getCurrentUser(wI.c.GOOGLE))) && void 0 !== II ? II : null) && mI.push(wI.c.GOOGLE);
+             null !== (null !== (JI = await (null === EI || void 0 === EI ? void 0 : EI.getCurrentUser(wI.c.APPLE))) && void 0 !== JI ? JI : null) && mI.push(wI.c.APPLE);
+             null !== (null !== (iI = await (null === EI || void 0 === EI ? void 0 : EI.getCurrentUser(wI.c.MICROSOFT))) && void 0 !== iI ? iI : null) && mI.push(wI.c.MICROSOFT);
```

#### 1733. `bundles/bloxd.io/main.js` (Changed code · before: `L27761` → after: `L28008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L28008) · [Before (L27761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L27761)

```diff
-             null !== (null !== (kD = await (null === dD || void 0 === dD ? void 0 : dD.getCurrentUser().catch((DD => (console.error("Failed to get the current CrazyGames user:", DD), null))))) && void 0 !== kD ? kD : null) && UD.push(uD.b.CRAZY_GAMES);
+             null !== (null !== (pI = await (null === gI || void 0 === gI ? void 0 : gI.getCurrentUser().catch((II => (console.error("Failed to get the current CrazyGames user:", II), null))))) && void 0 !== pI ? pI : null) && mI.push(wI.c.CRAZY_GAMES);
```

#### 1734. `bundles/bloxd.io/main.js` (Changed code · before: `L27765` → after: `L28012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L28012) · [Before (L27765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L27765)

```diff
-               }(pD), UD.push(uD.b.DISCORD),
+               }(MI), mI.push(wI.c.DISCORD),
```

#### 1735. `bundles/bloxd.io/main.js` (Changed code · before: `L27768` → after: `L28015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L28015) · [Before (L27768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L27768)

```diff
-                 BD.h.subscribe("userContextUpdated", (FD => {
+                 HI.p.subscribe("userContextUpdated", (iI => {
```

#### 1736. `bundles/bloxd.io/main.js` (Changed code · before: `L27770` → after: `L28017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L28017) · [Before (L27770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L27770)

```diff
-                     null !== DD && BD.h.zj("discordContextUpdated", DD)
+                     null !== II && HI.p.Mx("discordContextUpdated", II)
```

#### 1737. `bundles/bloxd.io/main.js` (Changed code · before: `L27777` → after: `L28024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L28024) · [Before (L27777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L27777)

```diff
-               (await ED.bloxdSdkManager.discord()).hasCurrentUser() && UD.push(uD.b.DISCORD)
+               (await jI.bloxdSdkManager.discord()).hasCurrentUser() && mI.push(wI.c.DISCORD)
```

#### 1738. `bundles/bloxd.io/main.js` (Changed code · before: `L27780` → after: `L28027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L28027) · [Before (L27780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L27780)

```diff
-             null !== (null !== (sD = await (null === zD || void 0 === zD ? void 0 : zD.getSignedInUser())) && void 0 !== sD ? sD : null) && UD.push(uD.b.MSN);
+             null !== (null !== (rI = await (null === uI || void 0 === uI ? void 0 : uI.getSignedInUser())) && void 0 !== rI ? rI : null) && mI.push(wI.c.MSN);
```

#### 1739. `bundles/bloxd.io/main.js` (Changed code · before: `L27787` → after: `L28034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L28034) · [Before (L27787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L27787)

```diff
-               console.error(`Failed to set initial user context to ${uD}:`, jD)
+               console.error(`Failed to set initial user context to ${wI}:`, xI)
```

#### 1740. `bundles/bloxd.io/main.js` (Changed code · before: `L27793` → after: `L28040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L28040) · [Before (L27793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L27793)

```diff
-           const HF = BD.h.rG("bloxdRequiresUpdate", (() => {
+           const Oi = HI.p.cX("bloxdRequiresUpdate", (() => {
```

#### 1741. `bundles/bloxd.io/main.js` (Changed code · before: `L27801` → after: `L28048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L28048) · [Before (L27801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L27801)

```diff
-               BD.h.rG("updateBloxd", (() => {
+               HI.p.cX("updateBloxd", (() => {
```

#### 1742. `bundles/bloxd.io/main.js` (Changed code · before: `L27809` → after: `L28056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L28056) · [Before (L27809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L27809)

```diff
-               [xD.K]: gD.subsiteUsed
+               [EI._]: aI.subsiteUsed
```

#### 1743. `bundles/bloxd.io/main.js` (Changed code · before: `L27818` → after: `L28065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L28065) · [Before (L27818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L27818)

```diff
-             const UD = await (0, lD.t)(),
+             const mI = await (0, RI.A)(),
```

#### 1744. `bundles/bloxd.io/main.js` (Changed code · before: `L27822` → after: `L28069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L28069) · [Before (L27822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L27822)

```diff
-                 return (0, VD.s)(JD) ? JD : xD[DD.replaceAll("_", "").replace("Secure-", "")]
+                 return (0, NI.s)(JI) ? JI : EI[II.replaceAll("_", "").replace("Secure-", "")]
```

#### 1745. `bundles/bloxd.io/main.js` (Changed code · before: `L27833` → after: `L28080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L28080) · [Before (L27833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L27833)

```diff
-             zD["3PSIDMCSP"] === xD["3PSIDMCSP"] && (zD["3PSIDMCSP"] = (0, kD.g)((0, YD.j)(dD.e))), (0, lD.B)(zD["3PSIDMC"], {
+             uI["3PSIDMCSP"] === EI["3PSIDMCSP"] && (uI["3PSIDMCSP"] = (0, pI.f)((0, oI.j)(gI.c))), (0, RI.G)(uI["3PSIDMC"], {
```

#### 1746. `bundles/bloxd.io/main.js` (Changed code · before: `L27835-L27836` → after: `L28082-L28083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28082-L28083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L28082-L28083) · [Before (L27835-L27836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L27835-L27836)

```diff
-             }), JD || mJ.b.markHomepageLoadEnd(), RF && (await gF, RF = !1), BD.h.unsubscribe(HF);
-             const tD = await UJ((() => QD.post(zD["3PSIDMC"], ((DD, FD) => (zD["3PSIDMC"] = DD, ek(`${ND.clientSideServerUrls.indexUrl}/index/metrics/cookies`, null === vF ? {} : {
+             }), JI || WJ.b.markHomepageLoadEnd(), ai && (await Ri, ai = !1), HI.p.unsubscribe(Oi);
+             const kI = await mJ((() => UI.post(uI["3PSIDMC"], ((II, iI) => (uI["3PSIDMC"] = II, Xp(`${sI.clientSideServerUrls.indexUrl}/index/metrics/cookies`, null === Qi ? {} : {
```

#### 1747. `bundles/bloxd.io/main.js` (Changed code · before: `L27842` → after: `L28089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L28089) · [Before (L27842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L27842)

```diff
-                 zD["3PSIDMC"] = (0, lD.E)()
+                 uI["3PSIDMC"] = (0, RI.J)()
```

#### 1748. `bundles/bloxd.io/main.js` (Changed code · before: `L27866` → after: `L28113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L28113) · [Before (L27866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L27866)

```diff
-             return zD["3PSIDMCPP"] = GD, (0, XD.h)(!0 === iD), new ZF(uD.b.ANONYMOUS, null, eD, yD, hD, zD, null, rD, DD, LD, null !== fD && void 0 !== fD ? fD : [], null !== nD && void 0 !== nD ? nD : null, null !== cD && void 0 !== cD ? cD : null, null !== CD && void 0 !== CD ? … [truncated]
+             return uI["3PSIDMCPP"] = XI, (0, lI.h)(!0 === bI), new Vi(wI.c.ANONYMOUS, null, eI, PI, DI, uI, null, LI, II, qI, null !== ZI && void 0 !== ZI ? ZI : [], null !== KI && void 0 !== KI ? KI : null, null !== nI && void 0 !== nI ? nI : null, null !== CI && void 0 !== CI ? … [truncated]
```

#### 1749. `bundles/bloxd.io/main.js` (Changed code · before: `L27877` → after: `L28124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L28124) · [Before (L27877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L27877)

```diff
-           class wF extends QJ.e {
+           class Ip extends UJ.g {
```

#### 1750. `bundles/bloxd.io/main.js` (Changed code · before: `L27883` → after: `L28130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L28130) · [Before (L27883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L27883)

```diff
-               super(`Failed to log in with ${DD}: ${JD}`, null !== (FD = kD.failure) && void 0 !== FD ? FD : "failed", JD, kD.providerCode), this.told = sD
+               super(`Failed to log in with ${II}: ${JI}`, null !== (iI = pI.failure) && void 0 !== iI ? iI : "failed", JI, pI.providerCode), this.told = rI
```

#### 1751. `bundles/bloxd.io/main.js` (Changed code · before: `L27889-L27890` → after: `L28136-L28137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28136-L28137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L28136-L28137) · [Before (L27889-L27890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L27889-L27890)

```diff
-             if (kD === BF.LINK && FD.type === uD.b.ANONYMOUS && "linkedElsewhere" === (null === (sD = (0, vJ.k)(JD)) || void 0 === sD ? void 0 : sD.errorCode)) throw new wF(DD, "its login is on another account", {
-               forceSignOut: !(0, pD.c)(DD),
+             if (pI === qi.LINK && iI.type === wI.c.ANONYMOUS && "linkedElsewhere" === (null === (rI = (0, OJ.r)(JI)) || void 0 === rI ? void 0 : rI.errorCode)) throw new Ip(II, "its login is on another account", {
+               forceSignOut: !(0, MI.d)(II),
```

#### 1752. `bundles/bloxd.io/main.js` (Changed code · before: `L27900` → after: `L28147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L28147) · [Before (L27900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L27900)

```diff
-             const FD = uD.f[DD];
+             const iI = wI.h[II];
```

#### 1753. `bundles/bloxd.io/main.js` (Changed code · before: `L27917` → after: `L28164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L28164) · [Before (L27917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L27917)

```diff
-             const UD = (0, pD.c)(DD);
+             const mI = (0, MI.d)(II);
```

#### 1754. `bundles/bloxd.io/main.js` (Changed code · before: `L27919` → after: `L28166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L28166) · [Before (L27919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L27919)

```diff
-             const dD = await UJ((() => ek(`${ND.clientSideServerUrls.indexUrl}${EF[DD]}`, (async () => ({
+             const gI = await mJ((() => Xp(`${sI.clientSideServerUrls.indexUrl}${si[II]}`, (async () => ({
```

#### 1755. `bundles/bloxd.io/main.js` (Changed code · before: `L27921` → after: `L28168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L28168) · [Before (L27921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L27921)

```diff
-                 throw xD = new(ZD().AbortError)(DD instanceof Error ? DD : String(DD)), xD
+                 throw EI = new(FI().AbortError)(II instanceof Error ? II : String(II)), EI
```

#### 1756. `bundles/bloxd.io/main.js` (Changed code · before: `L27928` → after: `L28175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L28175) · [Before (L27928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L27928)

```diff
-                 if (DD === uD.b.GAME_CENTER && (0, vJ.h)(JD)) throw JD
+                 if (II === wI.c.GAME_CENTER && (0, OJ.m)(JI)) throw JI
```

#### 1757. `bundles/bloxd.io/main.js` (Changed code · before: `L27931` → after: `L28178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L28178) · [Before (L27931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L27931)

```diff
-               if (DD !== uD.b.GAME_CENTER) throw KF[DD](), new QJ.d(DD)
+               if (II !== wI.c.GAME_CENTER) throw fi[II](), new UJ.e(II)
```

#### 1758. `bundles/bloxd.io/main.js` (Changed code · before: `L27934-L27936` → after: `L28181-L28183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28181-L28183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L28181-L28183) · [Before (L27934-L27936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L27934-L27936)

```diff
-               if (WF(DD, JD, FD, kD), UD || JD === (null === (sD = xD) || void 0 === sD ? void 0 : sD.originalError) || JD instanceof QJ.e) throw JD;
-               return console.error(`Bad response from the server when trying to login with ${DD} Firebase:`, JD), {
-                 error: (0, vJ.j)(JD, `An error occurred on ${DD} login! Please report on discord what steps you took to get this error message.`)
+               if (Jp(II, JI, iI, pI), mI || JI === (null === (rI = EI) || void 0 === rI ? void 0 : rI.originalError) || JI instanceof UJ.g) throw JI;
+               return console.error(`Bad response from the server when trying to login with ${II} Firebase:`, JI), {
+                 error: (0, OJ.n)(JI, `An error occurred on ${II} login! Please report on discord what steps you took to get this error message.`)
```

#### 1759. `bundles/bloxd.io/main.js` (Changed code · before: `L27939` → after: `L28186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L28186) · [Before (L27939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L27939)

```diff
-             if (dD.error && UD) throw new vJ.e(`The index server refused the ${DD} credential: ${dD.error}`);
+             if (gI.error && mI) throw new OJ.f(`The index server refused the ${II} credential: ${gI.error}`);
```

#### 1760. `bundles/bloxd.io/main.js` (Changed code · before: `L27969` → after: `L28216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L28216) · [Before (L27969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L27969)

```diff
-             console.log(`Successfully logged in with ${DD}:`, JD.accountId);
+             console.log(`Successfully logged in with ${II}:`, JI.accountId);
```

#### 1761. `bundles/bloxd.io/main.js` (Changed code · before: `L27971-L27973` → after: `L28218-L28220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28218-L28220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L28218-L28220) · [Before (L27971-L27973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L27971-L27973)

```diff
-             return cD["3PSIDMCPP"] = pD, (0, eF.e)(zD, !0 === BD), new ZF(DD, {
-               authProvider: uD.f[DD]
-             }, UD, xD, tD, cD, zD, dD, !0, eD, null !== hD && void 0 !== hD ? hD : [], null !== rD && void 0 !== rD ? rD : null, null !== SD && void 0 !== SD ? SD : null, null !== fD && void 0 !== fD ? fD : [], null !== nD && void 0 !== nD ? nD : 0, null !== qD && void 0 !== qD ? … [truncated]
+             return nI["3PSIDMCPP"] = MI, (0, Pi.d)(uI, !0 === HI), new Vi(II, {
+               authProvider: wI.h[II]
+             }, mI, EI, kI, nI, uI, gI, !0, eI, null !== DI && void 0 !== DI ? DI : [], null !== LI && void 0 !== LI ? LI : null, null !== hI && void 0 !== hI ? hI : null, null !== ZI && void 0 !== ZI ? ZI : [], null !== KI && void 0 !== KI ? KI : 0, null !== yI && void 0 !== yI ? … [truncated]
```

#### 1762. `bundles/bloxd.io/main.js` (Changed code · before: `L27976` → after: `L28223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L28223) · [Before (L27976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L27976)

```diff
-             if (!DD) throw new wF(uD.b.DISCORD, "No Discord token");
+             if (!II) throw new Ip(wI.c.DISCORD, "No Discord token");
```

#### 1763. `bundles/bloxd.io/main.js` (Changed code · before: `L28001` → after: `L28248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L28248) · [Before (L28001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L28001)

```diff
-             } = await UJ((() => ek(`${ND.clientSideServerUrls.indexUrl}/index/discord/login`, {
+             } = await mJ((() => Xp(`${sI.clientSideServerUrls.indexUrl}/index/discord/login`, {
```

#### 1764. `bundles/bloxd.io/main.js` (Changed code · before: `L28010-L28011` → after: `L28257-L28258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28257-L28258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L28257-L28258) · [Before (L28010-L28011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L28010-L28011)

```diff
-               WF(uD.b.DISCORD, DD, JD, kD), console.error("Bad response from the server when trying to login with Discord:", DD), dD = DD instanceof xD.c && 401 === DD.httpCode;
-               const sD = null === (FD = (0, vJ.k)(DD)) || void 0 === FD ? void 0 : FD.errorCode;
+               Jp(wI.c.DISCORD, II, JI, pI), console.error("Bad response from the server when trying to login with Discord:", II), gI = II instanceof EI.b && 401 === II.httpCode;
+               const rI = null === (iI = (0, OJ.r)(II)) || void 0 === iI ? void 0 : iI.errorCode;
```

#### 1765. `bundles/bloxd.io/main.js` (Changed code · before: `L28015` → after: `L28262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L28262) · [Before (L28015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L28015)

```diff
-                 error: (0, vJ.j)(DD, (0, gD.isDiscordClient)() ? "auth:discordLoginFailedRetry" : "auth:gameAccountLoginFailed")
+                 error: (0, OJ.n)(II, (0, aI.isDiscordClient)() ? "auth:discordLoginFailedRetry" : "auth:gameAccountLoginFailed")
```

#### 1766. `bundles/bloxd.io/main.js` (Changed code · before: `L28018` → after: `L28265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L28265) · [Before (L28018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L28018)

```diff
-             if (BD) throw new wF(uD.b.DISCORD, BD, {
+             if (HI) throw new Ip(wI.c.DISCORD, HI, {
```

#### 1767. `bundles/bloxd.io/main.js` (Changed code · before: `L28023-L28025` → after: `L28270-L28272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28270-L28272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L28270-L28272) · [Before (L28023-L28025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L28023-L28025)

```diff
-             return (0, gD.isDiscordClient)() && (await DF(DD, hD), zJ.e.holdWebGpuForAccountLoss(bD)), console.log("Successfully logged in with Discord!"), UD["3PSIDMCPP"] = rD, (0, eF.e)(GD, !0 === ID), new ZF(uD.b.DISCORD, {
-               authProvider: uD.f.DISCORD
-             }, zD, tD, eD, UD, GD, yD, !(0, gD.isDiscordClient)(), LD, null !== fD && void 0 !== fD ? fD : [], null !== nD && void 0 !== nD ? nD : null, null !== CD && void 0 !== CD ? CD : null, null !== ZD && void 0 !== ZD ? ZD : [], null !== VD && void 0 !== VD ? VD : 0, null ! … [truncated]
+             return (0, aI.isDiscordClient)() && (await Ii(II, DI), uJ.d.holdWebGpuForAccountLoss(AI)), console.log("Successfully logged in with Discord!"), mI["3PSIDMCPP"] = LI, (0, Pi.d)(XI, !0 === cI), new Vi(wI.c.DISCORD, {
+               authProvider: wI.h.DISCORD
+             }, uI, kI, eI, mI, XI, PI, !(0, aI.isDiscordClient)(), qI, null !== ZI && void 0 !== ZI ? ZI : [], null !== KI && void 0 !== KI ? KI : null, null !== CI && void 0 !== CI ? CI : null, null !== FI && void 0 !== FI ? FI : [], null !== NI && void 0 !== NI ? NI : 0, null ! … [truncated]
```

#### 1768. `bundles/bloxd.io/main.js` (Changed code · before: `L28030` → after: `L28277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L28277) · [Before (L28030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L28030)

```diff
-                 return new QJ.e(String(null !== (FD = null === JD || void 0 === JD ? void 0 : JD.message) && void 0 !== FD ? FD : JD), "failed", void 0, (0, QJ.i)(DD, JD), {
+                 return new UJ.g(String(null !== (iI = null === JI || void 0 === JI ? void 0 : JI.message) && void 0 !== iI ? iI : JI), "failed", void 0, (0, UJ.m)(II, JI), {
```

#### 1769. `bundles/bloxd.io/main.js` (Changed code · before: `L28040-L28042` → after: `L28287-L28289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28287-L28289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L28287-L28289) · [Before (L28040-L28042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L28040-L28042)

```diff
-                   if ((0, QJ.q)(JD)) return console.log("CrazyGames says the player is logged in already: asking for their token"), "already";
-                   const DD = (0, QJ.D)(JD);
-                   throw new wF(uD.b.CRAZY_GAMES, null !== DD ? JD.message : "Unknown error. Please report on Discord what steps you took to get this error message.", {
+                   if ((0, UJ.t)(JI)) return console.log("CrazyGames says the player is logged in already: asking for their token"), "already";
+                   const II = (0, UJ.K)(JI);
+                   throw new Ip(wI.c.CRAZY_GAMES, null !== II ? JI.message : "Unknown error. Please report on Discord what steps you took to get this error message.", {
```

#### 1770. `bundles/bloxd.io/main.js` (Changed code · before: `L28045-L28046` → after: `L28292-L28293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28292-L28293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L28292-L28293) · [Before (L28045-L28046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L28045-L28046)

```diff
-                     failure: null !== DD && void 0 !== DD ? DD : "failed",
-                     providerCode: (0, QJ.i)("prompt", JD)
+                     failure: null !== II && void 0 !== II ? II : "failed",
+                     providerCode: (0, UJ.m)("prompt", JI)
```

#### 1771. `bundles/bloxd.io/main.js` (Changed code · before: `L28054-L28056` → after: `L28301-L28303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28301-L28303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L28301-L28303) · [Before (L28054-L28056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L28054-L28056)

```diff
-             if (!sD) throw new wF(uD.b.CRAZY_GAMES, "No CrazyGames token", {
-               providerCode: (0, QJ.i)(kD, {
-                 code: QJ.f
+             if (!rI) throw new Ip(wI.c.CRAZY_GAMES, "No CrazyGames token", {
+               providerCode: (0, UJ.m)(pI, {
+                 code: UJ.j
```

#### 1772. `bundles/bloxd.io/main.js` (Changed code · before: `L28066` → after: `L28313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L28313) · [Before (L28066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L28066)

```diff
-             if (!DD) throw new wF(uD.b.MSN, "Not signed in to MSN Play");
+             if (!II) throw new Ip(wI.c.MSN, "Not signed in to MSN Play");
```

#### 1773. `bundles/bloxd.io/main.js` (Changed code · before: `L28072` → after: `L28319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L28319) · [Before (L28072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L28072)

```diff
-               throw new wF(uD.b.MSN, DD ? "MSN Play couldn't sign you in. Please try again later." : String(null !== (kD = null === sD || void 0 === sD ? void 0 : sD.message) && void 0 !== kD ? kD : sD), {
+               throw new Ip(wI.c.MSN, II ? "MSN Play couldn't sign you in. Please try again later." : String(null !== (pI = null === rI || void 0 === rI ? void 0 : rI.message) && void 0 !== pI ? pI : rI), {
```

#### 1774. `bundles/bloxd.io/main.js` (Changed code · before: `L28079` → after: `L28326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L28326) · [Before (L28079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L28079)

```diff
-             const sD = uD.f[DD],
+             const rI = wI.h[II],
```

#### 1775. `bundles/bloxd.io/main.js` (Changed code · before: `L28084` → after: `L28331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L28331) · [Before (L28084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L28084)

```diff
-               } = await ek(`${ND.clientSideServerUrls.indexUrl}${JD}`, FD, {
+               } = await Xp(`${sI.clientSideServerUrls.indexUrl}${JI}`, iI, {
```

#### 1776. `bundles/bloxd.io/main.js` (Changed code · before: `L28086-L28087` → after: `L28333-L28334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28333-L28334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L28333-L28334) · [Before (L28086-L28087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L28086-L28087)

```diff
-               }, UD).catch((DD => (console.error(`Bad response from the server when trying to get ${sD} context:`, DD), {
-                 error: `An error occurred when logging in with ${sD}! Please report on discord what steps you took to get this error message.`
+               }, mI).catch((II => (console.error(`Bad response from the server when trying to get ${rI} context:`, II), {
+                 error: `An error occurred when logging in with ${rI}! Please report on discord what steps you took to get this error message.`
```

#### 1777. `bundles/bloxd.io/main.js` (Changed code · before: `L28096` → after: `L28343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L28343) · [Before (L28096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L28096)

```diff
-             const UD = uD.f[DD],
+             const mI = wI.h[II],
```

#### 1778. `bundles/bloxd.io/main.js` (Changed code · before: `L28118` → after: `L28365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L28365) · [Before (L28118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L28118)

```diff
-               } = await UJ((() => ek(`${ND.clientSideServerUrls.indexUrl}${JD}`, FD, {
+               } = await mJ((() => Xp(`${sI.clientSideServerUrls.indexUrl}${JI}`, iI, {
```

#### 1779. `bundles/bloxd.io/main.js` (Changed code · before: `L28120-L28121` → after: `L28367-L28368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28367-L28368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L28367-L28368) · [Before (L28120-L28121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L28120-L28121)

```diff
-               }, xD, PF()))).catch((JD => (WF(DD, JD, kD, sD), console.error(`Bad response from the server when trying to login with ${UD}:`, JD), {
-                 error: (0, vJ.j)(JD, `An error occurred when logging in with ${UD}! Please report on discord what steps you took to get this error message.`)
+               }, EI, Ui()))).catch((JI => (Jp(II, JI, pI, rI), console.error(`Bad response from the server when trying to login with ${mI}:`, JI), {
+                 error: (0, OJ.n)(JI, `An error occurred when logging in with ${mI}! Please report on discord what steps you took to get this error message.`)
```

#### 1780. `bundles/bloxd.io/main.js` (Changed code · before: `L28128` → after: `L28375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L28375) · [Before (L28128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L28128)

```diff
-             return console.log(`Successfully logged in with ${UD}!`), void 0 !== CD && zJ.e.holdWebGpuForAccountLoss(CD), xD["3PSIDMCPP"] = eD, (0, eF.e)(yD, !0 === fD), new ZF(DD, {
+             return console.log(`Successfully logged in with ${mI}!`), void 0 !== CI && uJ.d.holdWebGpuForAccountLoss(CI), EI["3PSIDMCPP"] = eI, (0, Pi.d)(PI, !0 === ZI), new Vi(II, {
```

#### 1781. `bundles/bloxd.io/main.js` (Changed code · before: `L28130` → after: `L28377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L28377) · [Before (L28130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L28130)

```diff
-             }, dD, pD, zD, xD, yD, tD, !0, rD, null !== BD && void 0 !== BD ? BD : [], null !== LD && void 0 !== LD ? LD : null, null !== qD && void 0 !== qD ? qD : null, null !== ID && void 0 !== ID ? ID : [], null !== cD && void 0 !== cD ? cD : 0, null !== ZD && void 0 !== ZD ? … [truncated]
+             }, gI, MI, uI, EI, PI, kI, !0, LI, null !== HI && void 0 !== HI ? HI : [], null !== qI && void 0 !== qI ? qI : null, null !== yI && void 0 !== yI ? yI : null, null !== cI && void 0 !== cI ? cI : [], null !== nI && void 0 !== nI ? nI : 0, null !== FI && void 0 !== FI ? … [truncated]
```

#### 1782. `bundles/bloxd.io/main.js` (Changed code · before: `L28134` → after: `L28381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L28381) · [Before (L28134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L28134)

```diff
-             return MF.setCurrentUserContext(uD.b.ANONYMOUS, DD, BF.LOGIN).catch(zk)
+             return Si.setCurrentUserContext(wI.c.ANONYMOUS, II, qi.LOGIN).catch(Pp)
```

#### 1783. `bundles/bloxd.io/main.js` (Changed code · before: `L28142` → after: `L28389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L28389) · [Before (L28142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L28142)

```diff
-               if (!JD || !(0, pD.c)(kD)) try {
+               if (!JI || !(0, MI.d)(pI)) try {
```

#### 1784. `bundles/bloxd.io/main.js` (Changed code · before: `L28150` → after: `L28397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L28397) · [Before (L28150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L28150)

```diff
-             console.error("Failed to set current user context to anonymous:", DD.message), HD.d.isReloading || BD.h.zj("unrecoverableError", "Can't connect to Bloxd!\n\nThis might be the server restarting.\n\nIf this happens repeatedly, please report on Discord what steps you too … [truncated]
+             console.error("Failed to set current user context to anonymous:", II.message), TI.d.isReloading || HI.p.Mx("unrecoverableError", "Can't connect to Bloxd!\n\nThis might be the server restarting.\n\nIf this happens repeatedly, please report on Discord what steps you too … [truncated]
```

#### 1785. `bundles/bloxd.io/main.js` (Changed code · before: `L28165` → after: `L28412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L28412) · [Before (L28165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L28165)

```diff
-               tD = new FJ.b,
+               kI = new iJ.c,
```

#### 1786. `bundles/bloxd.io/main.js` (Changed code · before: `L28170` → after: `L28417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L28417) · [Before (L28170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L28170)

```diff
-                     FD = (0, TJ.g)(dD);
+                     iI = (0, VJ.i)(gI);
```

#### 1787. `bundles/bloxd.io/main.js` (Changed code · before: `L28179` → after: `L28426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L28426) · [Before (L28179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L28179)

```diff
-                 if (sD === jk.json) eD = async () => (0, DJ.d)(DD, await pD(), uD, kD);
+                 if (rI === Dp.json) eI = async () => (0, IJ.f)(II, await MI(), wI, pI);
```

#### 1788. `bundles/bloxd.io/main.js` (Changed code · before: `L28183` → after: `L28430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L28430) · [Before (L28183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L28183)

```diff
-                   } = await FD.e(194).then((() => FD(9586))), kD = JD(await pD()).toString("base64");
+                   } = await iI.e(199).then((() => iI(9956))), pI = JI(await MI()).toString("base64");
```

#### 1789. `bundles/bloxd.io/main.js` (Changed code · before: `L28195-L28196` → after: `L28442-L28443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28442-L28443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L28442-L28443) · [Before (L28195-L28196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L28195-L28196)

```diff
-                     const DD = (0, oD.B)(RD.g.get().getCurrentLanguageCode(), "general:updatedReloading");
-                     return new xD.c(yD.status, DD, DD, null)
+                     const II = (0, dI.x)(SI.i.get().getCurrentLanguageCode(), "general:updatedReloading");
+                     return new EI.b(PI.status, II, II, null)
```

#### 1790. `bundles/bloxd.io/main.js` (Changed code · before: `L28201` → after: `L28448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L28448) · [Before (L28201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L28201)

```diff
-                     return new xD.c(yD.status, yD.status.toString(), null !== (hD = DD.errorMessageForUser) && void 0 !== hD ? hD : null, null !== (rD = DD.errorMessageTranslationParams) && void 0 !== rD ? rD : null, DD)
+                     return new EI.b(PI.status, PI.status.toString(), null !== (DI = II.errorMessageForUser) && void 0 !== DI ? DI : null, null !== (LI = II.errorMessageTranslationParams) && void 0 !== LI ? LI : null, II)
```

#### 1791. `bundles/bloxd.io/main.js` (Changed code · before: `L28204` → after: `L28451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L28451) · [Before (L28204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L28204)

```diff
-                 throw new xD.c(yD.status, `${yD.status} ${new URL(DD,location.href).pathname}`, null, null, null, (0, FJ.d)(yD))
+                 throw new EI.b(PI.status, `${PI.status} ${new URL(II,location.href).pathname}`, null, null, null, (0, iJ.f)(PI))
```

#### 1792. `bundles/bloxd.io/main.js` (Changed code · before: `L28206` → after: `L28453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L28453) · [Before (L28206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L28206)

```diff
-             if (eD instanceof xD.c) throw eD;
+             if (eI instanceof EI.b) throw eI;
```

#### 1793. `bundles/bloxd.io/main.js` (Changed code · before: `L28224` → after: `L28471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L28471) · [Before (L28224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L28224)

```diff
-         }, , , , DD => {
+         }, , , , , , , , , II => {
```

#### 1794. `bundles/bloxd.io/main.js` (Changed code · before: `L28250` → after: `L28497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L28497) · [Before (L28250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L28250)

```diff
-         }, , , , , , , , , DD => {
+         }, , , , , , , , II => {
```

#### 1795. `bundles/bloxd.io/main.js` (Changed code · before: `L28257` → after: `L28504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L28504) · [Before (L28257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L28257)

```diff
-             this.Gj = DD, this.context = JD, this.once = FD || !1
+             this.Hx = II, this.context = JI, this.once = iI || !1
```

#### 1796. `bundles/bloxd.io/main.js` (Changed code · before: `L28263-L28264` → after: `L28510-L28511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28510-L28511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L28510-L28511) · [Before (L28263-L28264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L28263-L28264)

```diff
-               uD = FD ? FD + JD : JD;
-             return DD._events[uD] ? DD._events[uD].Gj ? DD._events[uD] = [DD._events[uD], dD] : DD._events[uD].push(dD) : (DD._events[uD] = dD, DD._eventsCount++), DD
+               wI = iI ? iI + JI : JI;
+             return II._events[wI] ? II._events[wI].Hx ? II._events[wI] = [II._events[wI], gI] : II._events[wI].push(gI) : (II._events[wI] = gI, II._eventsCount++), II
```

#### 1797. `bundles/bloxd.io/main.js` (Changed code · before: `L28268` → after: `L28515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L28515) · [Before (L28268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L28268)

```diff
-             0 === --DD._eventsCount ? DD._events = new kD : delete DD._events[JD]
+             0 === --II._eventsCount ? II._events = new pI : delete II._events[JI]
```

#### 1798. `bundles/bloxd.io/main.js` (Changed code · before: `L28280` → after: `L28527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L28527) · [Before (L28280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L28280)

```diff
-             var JD = FD ? FD + DD : DD,
+             var JI = iI ? iI + II : II,
```

#### 1799. `bundles/bloxd.io/main.js` (Changed code · before: `L28283-L28284` → after: `L28530-L28531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28530-L28531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L28530-L28531) · [Before (L28283-L28284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L28283-L28284)

```diff
-             if (kD.Gj) return [kD.Gj];
-             for (var sD = 0, UD = kD.length, xD = new Array(UD); sD < UD; sD++) xD[sD] = kD[sD].Gj;
+             if (pI.Hx) return [pI.Hx];
+             for (var rI = 0, mI = pI.length, EI = new Array(mI); rI < mI; rI++) EI[rI] = pI[rI].Hx;
```

#### 1800. `bundles/bloxd.io/main.js` (Changed code · before: `L28287` → after: `L28534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L28534) · [Before (L28287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L28287)

```diff
-             var JD = FD ? FD + DD : DD,
+             var JI = iI ? iI + II : II,
```

#### 1801. `bundles/bloxd.io/main.js` (Changed code · before: `L28289` → after: `L28536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L28536) · [Before (L28289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L28289)

```diff
-             return kD ? kD.Gj ? 1 : kD.length : 0
+             return pI ? pI.Hx ? 1 : pI.length : 0
```

#### 1802. `bundles/bloxd.io/main.js` (Changed code · before: `L28291` → after: `L28538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L28538) · [Before (L28291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L28291)

```diff
-             var dD = FD ? FD + DD : DD;
+             var gI = iI ? iI + II : II;
```

#### 1803. `bundles/bloxd.io/main.js` (Changed code · before: `L28295-L28296` → after: `L28542-L28543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28542-L28543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L28542-L28543) · [Before (L28295-L28296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L28295-L28296)

```diff
-             if (zD.Gj) {
-               switch (zD.once && this.removeListener(DD, zD.Gj, void 0, !0), jD) {
+             if (uI.Hx) {
+               switch (uI.once && this.removeListener(II, uI.Hx, void 0, !0), xI) {
```

#### 1804. `bundles/bloxd.io/main.js` (Changed code · before: `L28298` → after: `L28545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L28545) · [Before (L28298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L28298)

```diff
-                   return zD.Gj.call(zD.context), !0;
+                   return uI.Hx.call(uI.context), !0;
```

#### 1805. `bundles/bloxd.io/main.js` (Changed code · before: `L28300` → after: `L28547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L28547) · [Before (L28300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L28300)

```diff
-                   return zD.Gj.call(zD.context, JD), !0;
+                   return uI.Hx.call(uI.context, JI), !0;
```

#### 1806. `bundles/bloxd.io/main.js` (Changed code · before: `L28302` → after: `L28549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L28549) · [Before (L28302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L28302)

```diff
-                   return zD.Gj.call(zD.context, JD, kD), !0;
+                   return uI.Hx.call(uI.context, JI, pI), !0;
```

#### 1807. `bundles/bloxd.io/main.js` (Changed code · before: `L28304` → after: `L28551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L28551) · [Before (L28304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L28304)

```diff
-                   return zD.Gj.call(zD.context, JD, kD, sD), !0;
+                   return uI.Hx.call(uI.context, JI, pI, rI), !0;
```

#### 1808. `bundles/bloxd.io/main.js` (Changed code · before: `L28306` → after: `L28553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L28553) · [Before (L28306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L28306)

```diff
-                   return zD.Gj.call(zD.context, JD, kD, sD, UD), !0;
+                   return uI.Hx.call(uI.context, JI, pI, rI, mI), !0;
```

#### 1809. `bundles/bloxd.io/main.js` (Changed code · before: `L28308` → after: `L28555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L28555) · [Before (L28308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L28308)

```diff
-                   return zD.Gj.call(zD.context, JD, kD, sD, UD, xD), !0
+                   return uI.Hx.call(uI.context, JI, pI, rI, mI, EI), !0
```

#### 1810. `bundles/bloxd.io/main.js` (Changed code · before: `L28311` → after: `L28558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L28558) · [Before (L28311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L28311)

```diff
-               zD.Gj.apply(zD.context, uD)
+               uI.Hx.apply(uI.context, wI)
```

#### 1811. `bundles/bloxd.io/main.js` (Changed code · before: `L28314` → after: `L28561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L28561) · [Before (L28314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L28314)

```diff
-               for (pD = 0; pD < eD; pD++) switch (zD[pD].once && this.removeListener(DD, zD[pD].Gj, void 0, !0), jD) {
+               for (MI = 0; MI < eI; MI++) switch (uI[MI].once && this.removeListener(II, uI[MI].Hx, void 0, !0), xI) {
```

#### 1812. `bundles/bloxd.io/main.js` (Changed code · before: `L28316` → after: `L28563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L28563) · [Before (L28316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L28316)

```diff
-                   zD[pD].Gj.call(zD[pD].context);
+                   uI[MI].Hx.call(uI[MI].context);
```

#### 1813. `bundles/bloxd.io/main.js` (Changed code · before: `L28319` → after: `L28566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L28566) · [Before (L28319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L28319)

```diff
-                   zD[pD].Gj.call(zD[pD].context, JD);
+                   uI[MI].Hx.call(uI[MI].context, JI);
```

#### 1814. `bundles/bloxd.io/main.js` (Changed code · before: `L28322` → after: `L28569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L28569) · [Before (L28322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L28322)

```diff
-                   zD[pD].Gj.call(zD[pD].context, JD, kD);
+                   uI[MI].Hx.call(uI[MI].context, JI, pI);
```

#### 1815. `bundles/bloxd.io/main.js` (Changed code · before: `L28325` → after: `L28572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L28572) · [Before (L28325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L28325)

```diff
-                   zD[pD].Gj.call(zD[pD].context, JD, kD, sD);
+                   uI[MI].Hx.call(uI[MI].context, JI, pI, rI);
```

#### 1816. `bundles/bloxd.io/main.js` (Changed code · before: `L28330` → after: `L28577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L28577) · [Before (L28330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L28330)

```diff
-                   zD[pD].Gj.apply(zD[pD].context, uD)
+                   uI[MI].Hx.apply(uI[MI].context, wI)
```

#### 1817. `bundles/bloxd.io/main.js` (Changed code · before: `L28339` → after: `L28586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L28586) · [Before (L28339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L28339)

```diff
-             var UD = FD ? FD + DD : DD;
+             var mI = iI ? iI + II : II;
```

#### 1818. `bundles/bloxd.io/main.js` (Changed code · before: `L28343` → after: `L28590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L28590) · [Before (L28343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L28343)

```diff
-             if (dD.Gj) dD.Gj !== JD || sD && !dD.once || kD && dD.context !== kD || xD(this, UD);
+             if (gI.Hx) gI.Hx !== JI || rI && !gI.once || pI && gI.context !== pI || EI(this, mI);
```

#### 1819. `bundles/bloxd.io/main.js` (Changed code · before: `L28345-L28346` → after: `L28592-L28593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28592-L28593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L28592-L28593) · [Before (L28345-L28346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L28345-L28346)

```diff
-               for (var uD = 0, pD = [], zD = dD.length; uD < zD; uD++)(dD[uD].Gj !== JD || sD && !dD[uD].once || kD && dD[uD].context !== kD) && pD.push(dD[uD]);
-               pD.length ? this._events[UD] = 1 === pD.length ? pD[0] : pD : xD(this, UD)
+               for (var wI = 0, MI = [], uI = gI.length; wI < uI; wI++)(gI[wI].Hx !== JI || rI && !gI[wI].once || pI && gI[wI].context !== pI) && MI.push(gI[wI]);
+               MI.length ? this._events[mI] = 1 === MI.length ? MI[0] : MI : EI(this, mI)
```

#### 1820. `bundles/bloxd.io/main.js` (Changed code · before: `L28349` → after: `L28596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L28596) · [Before (L28349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L28349)

```diff
-           }, dD.prototype.dt = function(DD) {
+           }, gI.prototype.Xk = function(II) {
```

#### 1821. `bundles/bloxd.io/main.js` (Changed code · before: `L28351` → after: `L28598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L28598) · [Before (L28351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L28351)

```diff
-             return DD ? (JD = FD ? FD + DD : DD, this._events[JD] && xD(this, JD)) : (this._events = new kD, this._eventsCount = 0), this
+             return II ? (JI = iI ? iI + II : II, this._events[JI] && EI(this, JI)) : (this._events = new pI, this._eventsCount = 0), this
```

#### 1822. `bundles/bloxd.io/main.js` (Changed code · before: `L28353-L28354` → after: `L28600-L28601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28600-L28601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L28600-L28601) · [Before (L28353-L28354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L28353-L28354)

```diff
-         }, , , , , (DD, JD, FD) => {
-           const kD = FD(1415),
+         }, , , (II, JI, iI) => {
+           const pI = iI(1514),
```

#### 1823. `bundles/bloxd.io/main.js` (Changed code · before: `L28374` → after: `L28621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L28621) · [Before (L28374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L28374)

```diff
-                 if (!(pD instanceof Error)) return void xD(new TypeError(`Non-error was thrown: "${pD}". You should only throw errors.`));
+                 if (!(MI instanceof Error)) return void EI(new TypeError(`Non-error was thrown: "${MI}". You should only throw errors.`));
```

#### 1824. `bundles/bloxd.io/main.js` (Changed code · before: `L28397` → after: `L28642-L28644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28642-L28644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L28642-L28644) · [Before (L28397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L28397)

```diff
-           var kD = FD(1423);
+           II.exports = iI(1520)
+         }, , , , , , (II, JI, iI) => {
+           var pI = iI(1528);
```

#### 1825. `bundles/bloxd.io/main.js` (Changed code · before: `L28442` → after: `L28689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L28689) · [Before (L28442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L28442)

```diff
-         }, , DD => {
+         }, , , , , , , , II => {
```

#### 1826. `bundles/bloxd.io/main.js` (Changed code · before: `L28492` → after: `L28739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L28739) · [Before (L28492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L28492)

```diff
-         }, , (DD, JD, FD) => {
+         }, , , , , , , , (II, JI, iI) => {
```

#### 1827. `bundles/bloxd.io/main.js` (Changed code · before: `L28496` → after: `L28743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L28743) · [Before (L28496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L28496)

```diff
-           var kD = FD(27);
+           var pI = iI(32);
```

#### 1828. `bundles/bloxd.io/main.js` (Changed code · before: `L28509` → after: `L28756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L28756) · [Before (L28509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L28509)

```diff
-                 xD - dD >= 1e3 && (dD = xD, uD = 0), (uD < 2 || 32 * (UD === FD.length && (JD(FD), UD = 0), FD[UD++] / 2 ** 32) * (uD / 2) ** 2 < 1) && ((0, kD.q)() && (sD = "2 "), uD += DD() - xD)
+                 EI - gI >= 1e3 && (gI = EI, wI = 0), (wI < 2 || 32 * (mI === iI.length && (JI(iI), mI = 0), iI[mI++] / 2 ** 32) * (wI / 2) ** 2 < 1) && ((0, pI.p)() && (rI = "2 "), wI += II() - EI)
```

#### 1829. `bundles/bloxd.io/main.js` (Changed code · before: `L28514` → after: `L28761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L28761) · [Before (L28514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L28514)

```diff
-         }, , , , (DD, JD, FD) => {
+         }, , , , , , , , , (II, JI, iI) => {
```

#### 1830. `bundles/bloxd.io/main.js` (Changed code · before: `L28516` → after: `L28763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L28763) · [Before (L28516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L28516)

```diff
-             d: () => rD
+             e: () => LI
```

#### 1831. `bundles/bloxd.io/main.js` (Changed code · before: `L28518-L28519` → after: `L28765-L28766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28765-L28766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L28765-L28766) · [Before (L28518-L28519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L28518-L28519)

```diff
-           var kD = FD(105),
-             sD = FD(1438);
+           var pI = iI(114),
+             rI = iI(1553);
```

#### 1832. `bundles/bloxd.io/main.js` (Changed code · before: `L28541` → after: `L28788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L28788) · [Before (L28541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L28541)

```diff
-                   of DD.reverse()) FD.insertBefore(JD, null !== kD && kD.parentNode === FD ? kD : null);
+                   of II.reverse()) iI.insertBefore(JI, null !== pI && pI.parentNode === iI ? pI : null);
```

#### 1833. `bundles/bloxd.io/main.js` (Changed code · before: `L28552` → after: `L28799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L28799) · [Before (L28552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L28552)

```diff
-             const FD = null !== (DD = (new Error).stack) && void 0 !== DD ? DD : "";
+             const iI = null !== (II = (new Error).stack) && void 0 !== II ? II : "";
```

#### 1834. `bundles/bloxd.io/main.js` (Changed code · before: `L28628` → after: `L28875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L28875) · [Before (L28628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L28628)

```diff
-                   }), 0)))), rD.call(this, DD, null !== (sD = UD) && void 0 !== sD ? sD : JD, FD)
+                   }), 0)))), LI.call(this, II, null !== (rI = mI) && void 0 !== rI ? rI : JI, iI)
```

#### 1835. `bundles/bloxd.io/main.js` (Changed code · before: `L28633` → after: `L28880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L28880) · [Before (L28633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L28633)

```diff
-                   }(DD, JD)) && void 0 !== kD ? kD : JD, FD)
+                   }(II, JI)) && void 0 !== pI ? pI : JI, iI)
```

#### 1836. `bundles/bloxd.io/main.js` (Changed code · before: `L28704` → after: `L28951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L28951) · [Before (L28704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L28704)

```diff
-                 window.onRecaptchaLoaded = DD, (0, sD.d)(`https://www.recaptcha.net/recaptcha/api.js?onload=onRecaptchaLoaded&render=${zD}`, {}, !1).catch((DD => {
+                 window.onRecaptchaLoaded = II, (0, rI.d)(`https://www.recaptcha.net/recaptcha/api.js?onload=onRecaptchaLoaded&render=${uI}`, {}, !1).catch((II => {
```

#### 1837. `bundles/bloxd.io/main.js` (Changed code · before: `L28717` → after: `L28964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L28964) · [Before (L28717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L28717)

```diff
-                 sD(new Error(`Recaptcha didn't ${FD} within ${JD} ms`))
+                 rI(new Error(`Recaptcha didn't ${iI} within ${JI} ms`))
```

#### 1838. `bundles/bloxd.io/main.js` (Changed code · before: `L28742` → after: `L28989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L28989) · [Before (L28742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L28742)

```diff
-             rD = kD.featureFlags.useRecaptcha ? hD : {
+             LI = pI.featureFlags.useRecaptcha ? DI : {
```

#### 1839. `bundles/bloxd.io/main.js` (Changed code · before: `L28747` → after: `L28994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L28994) · [Before (L28747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L28747)

```diff
-         }, , , , , , , , , (DD, JD, FD) => {
+         }, , , , , , , , (II, JI, iI) => {
```

#### 1840. `bundles/bloxd.io/main.js` (Changed code · before: `L28751-L28752` → after: `L28998-L28999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28998-L28999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L28998-L28999) · [Before (L28751-L28752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L28751-L28752)

```diff
-           var kD = FD(22),
-             sD = FD(18);
+           var pI = iI(19),
+             rI = iI(12);
```

#### 1841. `bundles/bloxd.io/main.js` (Changed code · before: `L28761` → after: `L29008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L29008) · [Before (L28761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L28761)

```diff
-                   xD(new Error(`Failed to load script ${DD}`, {
+                   EI(new Error(`Failed to load script ${II}`, {
```

#### 1842. `bundles/bloxd.io/main.js` (Changed code · before: `L28768` → after: `L29015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L29015) · [Before (L28768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L28768)

```diff
-               !FD || sD.e.get("requiredLibrariesLoaded") ? dD() : kD.h.subscribe("requiredLibrariesLoaded", (() => {
+               !iI || rI.d.get("requiredLibrariesLoaded") ? gI() : pI.p.subscribe("requiredLibrariesLoaded", (() => {
```

#### 1843. `bundles/bloxd.io/main.js` (Changed code · before: `L28773` → after: `L29020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L29020) · [Before (L28773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L28773)

```diff
-         }, , (DD, JD, FD) => {
+         }, , , , , , , (II, JI, iI) => {
```

#### 1844. `bundles/bloxd.io/main.js` (Changed code · before: `L28775` → after: `L29022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L29022) · [Before (L28775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L28775)

```diff
-             e: () => tD,
+             c: () => kI,
```

#### 1845. `bundles/bloxd.io/main.js` (Changed code · before: `L28778` → after: `L29025-L29026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29025-L29026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L29025-L29026) · [Before (L28778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L28778)

```diff
-             o: () => LD,
+             l: () => qI,
+             p: () => HI,
```

#### 1846. `bundles/bloxd.io/main.js` (Changed code · before: `L28780-L28782` → after: `L29028-L29029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29028-L29029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L29028-L29029) · [Before (L28780-L28782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L28780-L28782)

```diff
-             u: () => hD,
-             v: () => jD,
-             w: () => GD
+             w: () => xI,
+             z: () => XI
```

#### 1847. `bundles/bloxd.io/main.js` (Changed code · before: `L28784-L28786` → after: `L29031-L29033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29031-L29033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L29031-L29033) · [Before (L28784-L28786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L28784-L28786)

```diff
-           var kD = FD(1158),
-             sD = FD(27),
-             UD = FD(105);
+           var pI = iI(1222),
+             rI = iI(32),
+             mI = iI(114);
```

#### 1848. `bundles/bloxd.io/main.js` (Changed code · before: `L28799` → after: `L29046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L29046) · [Before (L28799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L28799)

```diff
-             return `_${btoa(DD)}`
+             return `_${btoa(II)}`
```

#### 1849. `bundles/bloxd.io/main.js` (Changed code · before: `L28803` → after: `L29050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L29050) · [Before (L28803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L28803)

```diff
-             return `${pD}${btoa(DD)}${zD(JD)}`
+             return `${MI}${btoa(II)}${uI(JI)}`
```

#### 1850. `bundles/bloxd.io/main.js` (Changed code · before: `L28808` → after: `L29055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L29055) · [Before (L28808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L28808)

```diff
-             const JD = zD(kD.b.ANONYMOUS);
+             const JI = uI(pI.c.ANONYMOUS);
```

#### 1851. `bundles/bloxd.io/main.js` (Changed code · before: `L28815` → after: `L29062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L29062) · [Before (L28815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L28815)

```diff
-             sD.h.setItem(eD, (Date.now() + yD).toString())
+             rI.g.setItem(eI, (Date.now() + PI).toString())
```

#### 1852. `bundles/bloxd.io/main.js` (Changed code · before: `L28821` → after: `L29068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L29068) · [Before (L28821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L28821)

```diff
-               JD = Number(sD.h.getItem(rD));
+               JI = Number(rI.g.getItem(LI));
```

#### 1853. `bundles/bloxd.io/main.js` (Changed code · before: `L28826` → after: `L29073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L29073) · [Before (L28826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L28826)

```diff
-             sD.h.setItem(rD, Date.now().toString())
+             rI.g.setItem(LI, Date.now().toString())
```

#### 1854. `bundles/bloxd.io/main.js` (Changed code · before: `L28831` → after: `L29078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L29078) · [Before (L28831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L28831)

```diff
-             const DD = sD.h.getItem(eD);
+             const II = rI.g.getItem(eI);
```

#### 1855. `bundles/bloxd.io/main.js` (Changed code · before: `L28840-L28843` → after: `L29087-L29090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29087-L29090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L29087-L29090) · [Before (L28840-L28843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L28840-L28843)

```diff
-             e: () => FJ,
-             i: () => MD,
-             l: () => lD,
-             k: () => VD
+             b: () => iJ,
+             d: () => fI,
+             k: () => RI,
+             h: () => NI
```

#### 1856. `bundles/bloxd.io/main.js` (Changed code · before: `L28846-L28864` → after: `L29093-L29111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29093-L29111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L29093-L29111) · [Before (L28846-L28864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L28846-L28864)

```diff
-             sD = FD(105),
-             UD = FD(1447),
-             xD = FD(1707),
-             dD = FD(953),
-             uD = FD(1694),
-             pD = FD(1523),
-             zD = FD(1558),
-             jD = FD(1564),
-             tD = FD(1438),
-             eD = FD(1585),
-             yD = FD(1662),
-             hD = FD(1667),
-             rD = FD(1676),
-             GD = FD(1440),
-             BD = FD(1682),
-             LD = FD(1689),
- ... (3 more removed lines; see GitHub link above)
+             rI = iI(114),
+             mI = iI(1566),
+             EI = iI(1813),
+             gI = iI(1015),
+             wI = iI(1805),
+             MI = iI(1634),
+             uI = iI(1674),
+             xI = iI(1680),
+             kI = iI(1553),
+             eI = iI(1696),
+             PI = iI(1774),
+             DI = iI(1776),
+             LI = iI(1784),
+             XI = iI(1560),
+             HI = iI(1791),
+             qI = iI(1795),
+ ... (3 more added lines; see GitHub link above)
```

#### 1857. `bundles/bloxd.io/main.js` (Changed code · before: `L28881` → after: `L29128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L29128) · [Before (L28881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L28881)

```diff
-                 const sD = null !== (JD = null === (FD = DD.attribution) || void 0 === FD || null === (kD = FD[0]) || void 0 === kD ? void 0 : kD.containerSrc) && void 0 !== JD ? JD : "";
+                 const rI = null !== (JI = null === (iI = II.attribution) || void 0 === iI || null === (pI = iI[0]) || void 0 === pI ? void 0 : pI.containerSrc) && void 0 !== JI ? JI : "";
```

#### 1858. `bundles/bloxd.io/main.js` (Changed code · before: `L28899` → after: `L29146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L29146) · [Before (L28899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L28899)

```diff
-               return (0, fD.e)(DD, JD)
+               return (0, ZI.d)(II, JI)
```

#### 1859. `bundles/bloxd.io/main.js` (Changed code · before: `L28904` → after: `L29151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L29151) · [Before (L28904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L28904)

```diff
-           var ZD = FD(1349);
+           var FI = iI(1453);
```

#### 1860. `bundles/bloxd.io/main.js` (Changed code · before: `L28921` → after: `L29168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L29168) · [Before (L28921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L28921)

```diff
-           const TD = new xD.d;
+           const VI = new EI.e;
```

#### 1861. `bundles/bloxd.io/main.js` (Changed code · before: `L28969` → after: `L29216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L29216) · [Before (L28969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L28969)

```diff
-             return (0, LD.i)(dD.S).then((kD => {
+             return (0, qI.j)(gI.bb).then((pI => {
```

#### 1862. `bundles/bloxd.io/main.js` (Changed code · before: `L28978` → after: `L29225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L29225) · [Before (L28978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L28978)

```diff
-             }), eD.zB), () => {
+             }), eI.Aq), () => {
```

#### 1863. `bundles/bloxd.io/main.js` (Changed code · before: `L29010` → after: `L29257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L29257) · [Before (L29010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L29010)

```diff
-                     console.error(DD), (0, eD.zB)(DD), FD && kD && (0, GD.u)(), sD(DD)
+                     console.error(II), (0, eI.Aq)(II), iI && pI && (0, XI.s)(), rI(II)
```

#### 1864. `bundles/bloxd.io/main.js` (Changed code · before: `L29017` → after: `L29264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L29264) · [Before (L29017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L29017)

```diff
-                     console.error(JD), (0, eD.zB)(JD), (0, yD.l)(DD), UD(JD)
+                     console.error(JI), (0, eI.Aq)(JI), (0, PI.h)(II), mI(JI)
```

#### 1865. `bundles/bloxd.io/main.js` (Changed code · before: `L29027` → after: `L29274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L29274) · [Before (L29027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L29027)

```diff
-                 whenTurnstileLoaded: () => JD ? sD : (kD = !0, UD),
+                 whenTurnstileLoaded: () => JI ? rI : (pI = !0, mI),
```

#### 1866. `bundles/bloxd.io/main.js` (Changed code · before: `L29030` → after: `L29277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L29277) · [Before (L29030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L29030)

```diff
-                   const xD = new bD(sD, UD, DD, JD, null !== kD && void 0 !== kD ? kD : null);
+                   const EI = new AI(rI, mI, II, JI, null !== pI && void 0 !== pI ? pI : null);
```

#### 1867. `bundles/bloxd.io/main.js` (Changed code · before: `L29050` → after: `L29297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L29297) · [Before (L29050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L29050)

```diff
-             iD ? arguments.length > 0 && void 0 !== arguments[0] && arguments[0] && "shown" === XD ? JD = "silent" : "shown" !== XD ? DD ? JD = ED ? "shown" : "silent" : "hidden" === XD && (0, rD.f)() && (JD = "silent") : !DD && RD && (JD = "silent") : JD = "hidden", JD !== XD && … [truncated]
+             bI ? arguments.length > 0 && void 0 !== arguments[0] && arguments[0] && "shown" === lI ? JI = "silent" : "shown" !== lI ? II ? JI = jI ? "shown" : "silent" : "hidden" === lI && (0, LI.d)() && (JI = "silent") : !II && SI && (JI = "silent") : JI = "hidden", JI !== lI && … [truncated]
```

#### 1868. `bundles/bloxd.io/main.js` (Changed code · before: `L29062` → after: `L29309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L29309) · [Before (L29062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L29062)

```diff
-                   }(DD, (0, rD.f)());
+                   }(II, (0, LI.d)());
```

#### 1869. `bundles/bloxd.io/main.js` (Changed code · before: `L29064` → after: `L29311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L29311) · [Before (L29064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L29064)

```diff
-                   "silent" === DD ? JD.setAttribute("inert", "") : JD.removeAttribute("inert"), "shown" === DD && (0, yD.h)()
+                   "silent" === II ? JI.setAttribute("inert", "") : JI.removeAttribute("inert"), "shown" === II && (0, PI.f)()
```

#### 1870. `bundles/bloxd.io/main.js` (Changed code · before: `L29066` → after: `L29313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L29313) · [Before (L29066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L29066)

```diff
-                 "shown" === DD ? (0, jD.A)(VD) : (0, jD.z)(VD)
+                 "shown" === II ? (0, xI.u)(NI) : (0, xI.r)(NI)
```

#### 1871. `bundles/bloxd.io/main.js` (Changed code · before: `L29070` → after: `L29317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L29317) · [Before (L29070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L29070)

```diff
-                 DD && (DD.style.visibility = "silent" === XD && (0, rD.f)() && !ED ? "visible" : "")
+                 II && (II.style.visibility = "silent" === lI && (0, LI.d)() && !jI ? "visible" : "")
```

#### 1872. `bundles/bloxd.io/main.js` (Changed code · before: `L29089` → after: `L29336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L29336) · [Before (L29089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L29089)

```diff
-               } = (0, UD.I)(), JD = async () => {
+               } = (0, mI.D)(), JI = async () => {
```

#### 1873. `bundles/bloxd.io/main.js` (Changed code · before: `L29097` → after: `L29344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L29344) · [Before (L29097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L29097)

```diff
-                   sitekey: null !== (DD = null === (JD = (0, SD.c)()) || void 0 === JD ? void 0 : JD.siteKey) && void 0 !== DD ? DD : uD.g,
+                   sitekey: null !== (II = null === (JI = (0, hI.b)()) || void 0 === JI ? void 0 : JI.siteKey) && void 0 !== II ? II : wI.f,
```

#### 1874. `bundles/bloxd.io/main.js` (Changed code · before: `L29103` → after: `L29350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L29350) · [Before (L29103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L29103)

```diff
-                   ...(0, rD.f)() ? {
+                   ...(0, LI.d)() ? {
```

#### 1875. `bundles/bloxd.io/main.js` (Changed code · before: `L29113` → after: `L29360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L29360) · [Before (L29113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L29113)

```diff
-                     (0, yD.o)(DD), FD.reject(new BD.g(String(DD), Math.round(performance.now() - sD)))
+                     (0, PI.i)(II), iI.reject(new HI.e(String(II), Math.round(performance.now() - rI)))
```

#### 1876. `bundles/bloxd.io/main.js` (Changed code · before: `L29116` → after: `L29363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L29363) · [Before (L29116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L29116)

```diff
-                 (0, rD.e)();
+                 (0, LI.c)();
```

#### 1877. `bundles/bloxd.io/main.js` (Changed code · before: `L29137` → after: `L29384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L29384) · [Before (L29137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L29137)

```diff
-                       null === sD || void 0 === sD || sD.takeRecords().forEach(FD), null === sD || void 0 === sD || sD.disconnect(), null === UD || void 0 === UD || UD.takeRecords().forEach(kD), null === UD || void 0 === UD || UD.disconnect(), (0, yD.p)({
+                       null === rI || void 0 === rI || rI.takeRecords().forEach(iI), null === rI || void 0 === rI || rI.disconnect(), null === mI || void 0 === mI || mI.takeRecords().forEach(pI), null === mI || void 0 === mI || mI.disconnect(), (0, PI.l)({
```

#### 1878. `bundles/bloxd.io/main.js` (Changed code · before: `L29142` → after: `L29389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L29389) · [Before (L29142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L29142)

```diff
-                         frames: null !== (uD = null === (jD = JD) || void 0 === jD ? void 0 : jD.read()) && void 0 !== uD ? uD : null
+                         frames: null !== (wI = null === (xI = JI) || void 0 === xI ? void 0 : xI.read()) && void 0 !== wI ? wI : null
```

#### 1879. `bundles/bloxd.io/main.js` (Changed code · before: `L29149` → after: `L29396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L29396) · [Before (L29149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L29149)

```diff
-                   sD = performance.now(), WD = window.turnstile.render(`#${QD}`, UD), (0, yD.s)(FD.trigger), null !== FD.deadlineMs && (dD = setTimeout((() => {
+                   rI = performance.now(), zI = window.turnstile.render(`#${UI}`, mI), (0, PI.o)(iI.trigger), null !== iI.deadlineMs && (gI = setTimeout((() => {
```

#### 1880. `bundles/bloxd.io/main.js` (Changed code · before: `L29153` → after: `L29400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L29400) · [Before (L29153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L29153)

```diff
-                   (0, eD.zB)(pD), FD.reject(pD instanceof Error ? pD : new Error(String(pD)))
+                   (0, eI.Aq)(MI), iI.reject(MI instanceof Error ? MI : new Error(String(MI)))
```

#### 1881. `bundles/bloxd.io/main.js` (Changed code · before: `L29176` → after: `L29423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L29423) · [Before (L29176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L29176)

```diff
-                   children: [(0, ZD.jsx)(zD.c, {
+                   children: [(0, FI.jsx)(uI.b, {
```

#### 1882. `bundles/bloxd.io/main.js` (Changed code · before: `L29188` → after: `L29435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L29435) · [Before (L29188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L29188)

```diff
-         }, , , , , (DD, JD, FD) => {
+         }, , , , (II, JI, iI) => {
```

#### 1883. `bundles/bloxd.io/main.js` (Changed code · before: `L29191` → after: `L29439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L29439) · [Before (L29191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L29191)

```diff
-             i: () => fD,
+             g: () => qI,
```

#### 1884. `bundles/bloxd.io/main.js` (Changed code · before: `L29193-L29194` → after: `L29441-L29444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29441-L29444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L29441-L29444) · [Before (L29193-L29194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L29193-L29194)

```diff
-             o: () => hD,
-             q: () => GD,
+             l: () => XI,
+             m: () => hI,
+             o: () => PI.g,
+             A: () => LI,
```

#### 1885. `bundles/bloxd.io/main.js` (Changed code · before: `L29196-L29197` → after: `L29446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L29446) · [Before (L29196-L29197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L29196-L29197)

```diff
-             u: () => yD.h,
-             E: () => rD,
+             t: () => yI,
```

#### 1886. `bundles/bloxd.io/main.js` (Changed code · before: `L29199-L29201` → after: `L29448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L29448) · [Before (L29199-L29201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L29199-L29201)

```diff
-             A: () => qD,
-             B: () => BD,
-             I: () => MD
+             D: () => fI
```

#### 1887. `bundles/bloxd.io/main.js` (Changed code · before: `L29204-L29206` → after: `L29451-L29453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29451-L29453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L29451-L29453) · [Before (L29204-L29206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L29204-L29206)

```diff
-             sD = FD(84);
-           const UD = JSON.parse('{"general":{"autoPickupInventoryFull":"Inventory full!","submit":"Submit","chooseFolder":"Choose Folder","chooseZip":"Choose .zip","resume":"Resume","create":"Create","play":"Play","copy":"Copy","copied":"Copied","playerJoined":"{{name}} joined"," … [truncated]
-           var xD = FD(1449);
+             rI = iI(88);
+           const mI = JSON.parse('{"general":{"autoPickupInventoryFull":"Inventory full!","submit":"Submit","chooseFolder":"Choose Folder","chooseZip":"Choose .zip","resume":"Resume","create":"Create","play":"Play","copy":"Copy","copied":"Copied","playerJoined":"{{name}} joined"," … [truncated]
+           var EI = iI(1569);
```

#### 1888. `bundles/bloxd.io/main.js` (Changed code · before: `L29209-L29214` → after: `L29456-L29461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29456-L29461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L29456-L29461) · [Before (L29209-L29214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L29209-L29214)

```diff
-           var pD = FD(1455),
-             zD = FD(1495),
-             jD = FD(723),
-             tD = FD(414),
-             eD = FD(424),
-             yD = FD(1508);
+           var MI = iI(1574),
+             uI = iI(1612),
+             xI = iI(784),
+             kI = iI(453),
+             eI = iI(468),
+             PI = iI(1622);
```

#### 1889. `bundles/bloxd.io/main.js` (Changed code · before: `L29218` → after: `L29465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L29465) · [Before (L29218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L29218)

```diff
-               translationsUrl: `${pD.clientSideServerUrls.staticUrl}/translations/ar.json`
+               translationsUrl: `${MI.clientSideServerUrls.staticUrl}/translations/ar.json`
```

#### 1890. `bundles/bloxd.io/main.js` (Changed code · before: `L29222` → after: `L29469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L29469) · [Before (L29222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L29222)

```diff
-               translationsUrl: `${pD.clientSideServerUrls.staticUrl}/translations/de.json`
+               translationsUrl: `${MI.clientSideServerUrls.staticUrl}/translations/de.json`
```

#### 1891. `bundles/bloxd.io/main.js` (Changed code · before: `L29233` → after: `L29480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L29480) · [Before (L29233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L29233)

```diff
-               translationsUrl: `${pD.clientSideServerUrls.staticUrl}/translations/es.json`
+               translationsUrl: `${MI.clientSideServerUrls.staticUrl}/translations/es.json`
```

#### 1892. `bundles/bloxd.io/main.js` (Changed code · before: `L29237` → after: `L29484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L29484) · [Before (L29237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L29237)

```diff
-               translationsUrl: `${pD.clientSideServerUrls.staticUrl}/translations/fr.json`
+               translationsUrl: `${MI.clientSideServerUrls.staticUrl}/translations/fr.json`
```

#### 1893. `bundles/bloxd.io/main.js` (Changed code · before: `L29241` → after: `L29488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L29488) · [Before (L29241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L29241)

```diff
-               translationsUrl: `${pD.clientSideServerUrls.staticUrl}/translations/hi.json`
+               translationsUrl: `${MI.clientSideServerUrls.staticUrl}/translations/hi.json`
```

#### 1894. `bundles/bloxd.io/main.js` (Changed code · before: `L29245` → after: `L29492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L29492) · [Before (L29245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L29245)

```diff
-               translationsUrl: `${pD.clientSideServerUrls.staticUrl}/translations/id.json`
+               translationsUrl: `${MI.clientSideServerUrls.staticUrl}/translations/id.json`
```

#### 1895. `bundles/bloxd.io/main.js` (Changed code · before: `L29249` → after: `L29496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L29496) · [Before (L29249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L29249)

```diff
-               translationsUrl: `${pD.clientSideServerUrls.staticUrl}/translations/it.json`
+               translationsUrl: `${MI.clientSideServerUrls.staticUrl}/translations/it.json`
```

#### 1896. `bundles/bloxd.io/main.js` (Changed code · before: `L29253` → after: `L29500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L29500) · [Before (L29253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L29253)

```diff
-               translationsUrl: `${pD.clientSideServerUrls.staticUrl}/translations/ja.json`
+               translationsUrl: `${MI.clientSideServerUrls.staticUrl}/translations/ja.json`
```

#### 1897. `bundles/bloxd.io/main.js` (Changed code · before: `L29257` → after: `L29504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L29504) · [Before (L29257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L29257)

```diff
-               translationsUrl: `${pD.clientSideServerUrls.staticUrl}/translations/nl.json`
+               translationsUrl: `${MI.clientSideServerUrls.staticUrl}/translations/nl.json`
```

#### 1898. `bundles/bloxd.io/main.js` (Changed code · before: `L29261` → after: `L29508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L29508) · [Before (L29261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L29261)

```diff
-               translationsUrl: `${pD.clientSideServerUrls.staticUrl}/translations/pt.json`
+               translationsUrl: `${MI.clientSideServerUrls.staticUrl}/translations/pt.json`
```

#### 1899. `bundles/bloxd.io/main.js` (Changed code · before: `L29265` → after: `L29512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L29512) · [Before (L29265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L29265)

```diff
-               translationsUrl: `${pD.clientSideServerUrls.staticUrl}/translations/pt-br.json`
+               translationsUrl: `${MI.clientSideServerUrls.staticUrl}/translations/pt-br.json`
```

#### 1900. `bundles/bloxd.io/main.js` (Changed code · before: `L29269` → after: `L29516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L29516) · [Before (L29269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L29269)

```diff
-               translationsUrl: `${pD.clientSideServerUrls.staticUrl}/translations/ru.json`
+               translationsUrl: `${MI.clientSideServerUrls.staticUrl}/translations/ru.json`
```

#### 1901. `bundles/bloxd.io/main.js` (Changed code · before: `L29273` → after: `L29520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L29520) · [Before (L29273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L29273)

```diff
-               translationsUrl: `${pD.clientSideServerUrls.staticUrl}/translations/ta.json`
+               translationsUrl: `${MI.clientSideServerUrls.staticUrl}/translations/ta.json`
```

#### 1902. `bundles/bloxd.io/main.js` (Changed code · before: `L29277` → after: `L29524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L29524) · [Before (L29277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L29277)

```diff
-               translationsUrl: `${pD.clientSideServerUrls.staticUrl}/translations/tr.json`
+               translationsUrl: `${MI.clientSideServerUrls.staticUrl}/translations/tr.json`
```

#### 1903. `bundles/bloxd.io/main.js` (Changed code · before: `L29281` → after: `L29528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L29528) · [Before (L29281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L29281)

```diff
-               translationsUrl: `${pD.clientSideServerUrls.staticUrl}/translations/vi.json`
+               translationsUrl: `${MI.clientSideServerUrls.staticUrl}/translations/vi.json`
```

#### 1904. `bundles/bloxd.io/main.js` (Changed code · before: `L29285` → after: `L29532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L29532) · [Before (L29285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L29285)

```diff
-               translationsUrl: `${pD.clientSideServerUrls.staticUrl}/translations/zh-Hans.json`
+               translationsUrl: `${MI.clientSideServerUrls.staticUrl}/translations/zh-Hans.json`
```

#### 1905. `bundles/bloxd.io/main.js` (Changed code · before: `L29289` → after: `L29536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L29536) · [Before (L29289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L29289)

```diff
-               translationsUrl: `${pD.clientSideServerUrls.staticUrl}/translations/zh-Hant.json`
+               translationsUrl: `${MI.clientSideServerUrls.staticUrl}/translations/zh-Hant.json`
```

#### 1906. `bundles/bloxd.io/main.js` (Changed code · before: `L29293` → after: `L29540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L29540) · [Before (L29293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L29293)

```diff
-               translationsUrl: `${pD.clientSideServerUrls.staticUrl}/translations/pl.json`
+               translationsUrl: `${MI.clientSideServerUrls.staticUrl}/translations/pl.json`
```

#### 1907. `bundles/bloxd.io/main.js` (Changed code · before: `L29297` → after: `L29544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L29544) · [Before (L29297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L29297)

```diff
-               translationsUrl: `${pD.clientSideServerUrls.staticUrl}/translations/uk.json`
+               translationsUrl: `${MI.clientSideServerUrls.staticUrl}/translations/uk.json`
```

#### 1908. `bundles/bloxd.io/main.js` (Changed code · before: `L29320` → after: `L29567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L29567) · [Before (L29320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L29320)

```diff
-             return LD(DD, JD) ? DD : zD.e.ENGLISH
+             return qI(II, JI) ? II : uI.e.ENGLISH
```

#### 1909. `bundles/bloxd.io/main.js` (Changed code · before: `L29344-L29345` → after: `L29591-L29592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29591-L29592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L29591-L29592) · [Before (L29344-L29345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L29344-L29345)

```diff
-             const FD = DD.map((DD => "string" === typeof DD ? DD : `[[${DD.icon}]]`)).join("");
-             return JD ? FD : (0, tD.rb)(FD)
+             const iI = II.map((II => "string" === typeof II ? II : `[[${II.icon}]]`)).join("");
+             return JI ? iI : (0, kI.Jb)(iI)
```

#### 1910. `bundles/bloxd.io/main.js` (Changed code · before: `L29380` → after: `L29627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L29627) · [Before (L29380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L29380)

```diff
-             if (!xD) return console.error(`Missing translation key: ${JD}`), [JD];
+             if (!EI) return console.error(`Missing translation key: ${JI}`), [JI];
```

#### 1911. `bundles/bloxd.io/main.js` (Changed code · before: `L29384-L29385` → after: `L29631-L29632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29631-L29632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L29631-L29632) · [Before (L29384-L29385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L29384-L29385)

```diff
-               jD = FD => (0, eD.nb)(SD(DD, JD), Number(FD));
-             return (0, tD.oc)(UD).map((DD => "string" === typeof DD ? (DD => {
+               xI = iI => (0, eI.ob)(hI(II, JI), Number(iI));
+             return (0, kI.Jc)(mI).map((II => "string" === typeof II ? (II => {
```

#### 1912. `bundles/bloxd.io/main.js` (Changed code · before: `L29390` → after: `L29637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L29637) · [Before (L29390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L29390)

```diff
-                   xD = String(null !== (UD = null === FD || void 0 === FD ? void 0 : FD[DD]) && void 0 !== UD ? UD : ""),
+                   EI = String(null !== (mI = null === iI || void 0 === iI ? void 0 : iI[II]) && void 0 !== mI ? mI : ""),
```

#### 1913. `bundles/bloxd.io/main.js` (Changed code · before: `L29392` → after: `L29639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L29639) · [Before (L29392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L29392)

```diff
-                 let zD, tD = null === dD ? xD : jD(dD[1]);
+                 let uI, kI = null === gI ? EI : xI(gI[1]);
```

#### 1914. `bundles/bloxd.io/main.js` (Changed code · before: `L29398` → after: `L29645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L29645) · [Before (L29398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L29398)

```diff
-                   tD = tD.replace(`$t(${DD})`, JD)
+                   kI = kI.replace(`$t(${II})`, JI)
```

#### 1915. `bundles/bloxd.io/main.js` (Changed code · before: `L29400` → after: `L29647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L29647) · [Before (L29400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L29400)

```diff
-                 kD = kD.replace(`{{${DD}}}`, (() => tD))
+                 pI = pI.replace(`{{${II}}}`, (() => kI))
```

#### 1916. `bundles/bloxd.io/main.js` (Changed code · before: `L29408` → after: `L29655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L29655) · [Before (L29408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L29408)

```diff
-             return (0, jD.B)(DD.translations) && (0, jD.B)(DD.translationFetchInFlightPromise) ? (DD.translationFetchInFlightPromise = fetch(DD.translationsUrl).then((async JD => JD.ok ? JD.json() : (console.error(`Error fetching translations from ${DD.translationsUrl}`), {}))).c … [truncated]
+             return (0, xI.G)(II.translations) && (0, xI.G)(II.translationFetchInFlightPromise) ? (II.translationFetchInFlightPromise = fetch(II.translationsUrl).then((async JI => JI.ok ? JI.json() : (console.error(`Error fetching translations from ${II.translationsUrl}`), {}))).c … [truncated]
```

#### 1917. `bundles/bloxd.io/main.js` (Changed code · before: `L29410` → after: `L29657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L29657) · [Before (L29410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L29410)

```diff
-             })), DD.translationFetchInFlightPromise) : null !== (JD = DD.translationFetchInFlightPromise) && void 0 !== JD ? JD : Promise.resolve()
+             })), II.translationFetchInFlightPromise) : null !== (JI = II.translationFetchInFlightPromise) && void 0 !== JI ? JI : Promise.resolve()
```

#### 1918. `bundles/bloxd.io/main.js` (Changed code · before: `L29425-L29426` → after: `L29672-L29673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29672-L29673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L29672-L29673) · [Before (L29425-L29426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L29425-L29426)

```diff
-             const DD = zD.g.get().getCurrentLanguageCode();
-             return TD(hD[DD].translations ? DD : zD.e.ENGLISH)
+             const II = uI.i.get().getCurrentLanguageCode();
+             return VI(DI[II].translations ? II : uI.e.ENGLISH)
```

#### 1919. `bundles/bloxd.io/main.js` (Changed code · before: `L29440` → after: `L29687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L29687) · [Before (L29440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L29440)

```diff
-               zD.g.get().getCurrentLanguageCode() === DD && ED(DD)
+               uI.i.get().getCurrentLanguageCode() === II && jI(II)
```

#### 1920. `bundles/bloxd.io/main.js` (Changed code · before: `L29446` → after: `L29693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L29693) · [Before (L29446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L29446)

```diff
-             (0, kD.useEffect)((() => (null === iD && (iD = KD().code, (0, zD.h)(YD), YD(zD.g.get().getCurrentLanguageCode())), mD.add(JD), JD(KD()), () => {
+             (0, pI.useEffect)((() => (null === bI && (bI = GI().code, (0, uI.m)(oI), oI(uI.i.get().getCurrentLanguageCode())), WI.add(JI), JI(GI()), () => {
```

#### 1921. `bundles/bloxd.io/main.js` (Changed code · before: `L29455-L29457` → after: `L29702-L29704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29702-L29704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L29702-L29704) · [Before (L29455-L29457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L29455-L29457)

```diff
-         }, , DD => {
-           DD.exports = JSON.parse('{"savePrompt":{"toastTitle":"Save your progress","toastAction":"Save","popupTitle":"Save your progress","popupBody":"You\'ve played {{minutes}} min. Guest progress is kept only in this browser.","popupBodyNoMinutes":"Guest progress is kept only  … [truncated]
-         }, , , , , , (DD, JD, FD) => {
+         }, , , II => {
+           II.exports = JSON.parse('{"savePrompt":{"toastTitle":"Save your progress","toastAction":"Save","popupTitle":"Save your progress","popupBody":"You\'ve played {{minutes}} min. Guest progress is kept only in this browser.","popupBodyNoMinutes":"Guest progress is kept only  … [truncated]
+         }, , , , , (II, JI, iI) => {
```

#### 1922. `bundles/bloxd.io/main.js` (Changed code · before: `L29461-L29470` → after: `L29708-L29717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29708-L29717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L29708-L29717) · [Before (L29461-L29470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L29461-L29470)

```diff
-           var kD = FD(1490),
-             sD = FD(383),
-             UD = FD(1467),
-             xD = FD(837),
-             dD = FD(1477),
-             uD = FD(791),
-             pD = FD(1459),
-             zD = FD(409),
-             jD = FD(27),
-             tD = FD(1473);
+           var pI = iI(1604),
+             rI = iI(415),
+             mI = iI(1584),
+             EI = iI(908),
+             gI = iI(1596),
+             wI = iI(870),
+             MI = iI(1576),
+             uI = iI(441),
+             xI = iI(32),
+             kI = iI(1592);
```

#### 1923. `bundles/bloxd.io/main.js` (Changed code · before: `L29477` → after: `L29724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L29724) · [Before (L29477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L29477)

```diff
-               "number" === typeof kD && Number.isInteger(kD) && kD >= 1 && kD <= DD ? this.index = kD : (null !== kD && console.warn(`Stored static server ${String(kD)} is not one of 1-${DD}; picking again`), this.index = 1 + Math.floor(FD() * DD), JD.setItem(eD, this.index))
+               "number" === typeof pI && Number.isInteger(pI) && pI >= 1 && pI <= II ? this.index = pI : (null !== pI && console.warn(`Stored static server ${String(pI)} is not one of 1-${II}; picking again`), this.index = 1 + Math.floor(iI() * II), JI.setItem(eI, this.index))
```

#### 1924. `bundles/bloxd.io/main.js` (Changed code · before: `L29488` → after: `L29735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L29735) · [Before (L29488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L29488)

```diff
-               null !== kD ? console.warn(`Static server ${this.index} failed its check twice (${kD}); static server ${FD} from the next page load`) : this.storage.setItem(eD, this.index)
+               null !== pI ? console.warn(`Static server ${this.index} failed its check twice (${pI}); static server ${iI} from the next page load`) : this.storage.setItem(eI, this.index)
```

#### 1925. `bundles/bloxd.io/main.js` (Changed code · before: `L29492` → after: `L29739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L29739) · [Before (L29492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L29492)

```diff
-             const JD = await (0, tD.m)(`${DD}/version`, {
+             const JI = await (0, kI.q)(`${II}/version`, {
```

#### 1926. `bundles/bloxd.io/main.js` (Changed code · before: `L29495` → after: `L29742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L29742) · [Before (L29495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L29495)

```diff
-             return null === JD ? "no answer" : JD >= 200 && JD < 300 ? null : `HTTP ${JD}`
+             return null === JI ? "no answer" : JI >= 200 && JI < 300 ? null : `HTTP ${JI}`
```

#### 1927. `bundles/bloxd.io/main.js` (Changed code · before: `L29497` → after: `L29744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L29744) · [Before (L29497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L29497)

```diff
-           var rD = FD(892);
+           var LI = iI(976);
```

#### 1928. `bundles/bloxd.io/main.js` (Changed code · before: `L29500-L29502` → after: `L29747-L29749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29747-L29749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L29747-L29749) · [Before (L29500-L29502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L29500-L29502)

```diff
-               this.indexUrl = pD.e.urls.index, this.staticUrl = (() => {
-                 if ((0, sD.i)()) return "/no-cdn-static";
-                 const DD = new yD((0, sD.d)() ? 1 : 8, jD.h);
+               this.indexUrl = MI.b.urls.index, this.staticUrl = (() => {
+                 if ((0, rI.k)()) return "/no-cdn-static";
+                 const II = new PI((0, rI.g)() ? 1 : 8, xI.g);
```

#### 1929. `bundles/bloxd.io/main.js` (Changed code · before: `L29504-L29505` → after: `L29751-L29752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29751-L29752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L29751-L29752) · [Before (L29504-L29505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L29504-L29505)

```diff
-                 let JD = `https://static${DD.index}.bloxd.io`;
-                 return (0, uD.isThroughDiscordProxy)() ? JD = `https://${pD.e.discordDomain}/bloxd-static/${DD.index}` : (0, sD.d)() && (JD = `https://static${DD.index}.preprod.bloxd.io`), (0, rD.d)((() => {
+                 let JI = `https://static${II.index}.bloxd.io`;
+                 return (0, wI.isThroughDiscordProxy)() ? JI = `https://${MI.b.discordDomain}/bloxd-static/${II.index}` : (0, rI.g)() && (JI = `https://static${II.index}.preprod.bloxd.io`), (0, LI.b)((() => {
```

#### 1930. `bundles/bloxd.io/main.js` (Changed code · before: `L29508` → after: `L29755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L29755) · [Before (L29508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L29508)

```diff
-               })(), this.s3Url = pD.e.urls.s3, this.texturePackUrl = (0, uD.isThroughDiscordProxy)() ? `https://${pD.e.discordDomain}/texture-pack` : "https://raw.githubusercontent.com/Bloxdy/texturePacks/main/_json", this.wsUrlPrefix = (0, sD.i)() ? "ws://" : "wss://"
+               })(), this.s3Url = MI.b.urls.s3, this.texturePackUrl = (0, wI.isThroughDiscordProxy)() ? `https://${MI.b.discordDomain}/texture-pack` : "https://raw.githubusercontent.com/Bloxdy/texturePacks/main/_json", this.wsUrlPrefix = (0, rI.k)() ? "ws://" : "wss://"
```

#### 1931. `bundles/bloxd.io/main.js` (Changed code · before: `L29511` → after: `L29758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L29758) · [Before (L29511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L29511)

```diff
-               return (0, uD.isThroughDiscordProxy)() ? `https://${pD.e.discordDomain}/social/${DD}` : (0, dD.$)(DD)
+               return (0, wI.isThroughDiscordProxy)() ? `https://${MI.b.discordDomain}/social/${II}` : (0, gI.X)(II)
```

#### 1932. `bundles/bloxd.io/main.js` (Changed code · before: `L29515-L29516` → after: `L29762-L29763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29762-L29763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L29762-L29763) · [Before (L29515-L29516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L29515-L29516)

```diff
-               const FD = (0, UD.e)("game", !0);
-               if (null !== FD) return kD.d.value(FD);
+               const iI = (0, mI.f)("game", !0);
+               if (null !== iI) return pI.c.value(iI);
```

#### 1933. `bundles/bloxd.io/main.js` (Changed code · before: `L29519-L29520` → after: `L29766-L29767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29766-L29767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L29766-L29767) · [Before (L29519-L29520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L29519-L29520)

```diff
-                   if ((0, sD.i)()) return "game";
-                   const JD = (0, zD.X)(DD);
+                   if ((0, rI.k)()) return "game";
+                   const JI = (0, uI.K)(II);
```

#### 1934. `bundles/bloxd.io/main.js` (Changed code · before: `L29526` → after: `L29773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L29773) · [Before (L29526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L29526)

```diff
-                   return `game/${kD}/${FD}`
+                   return `game/${pI}/${iI}`
```

#### 1935. `bundles/bloxd.io/main.js` (Changed code · before: `L29528-L29531` → after: `L29775-L29778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29775-L29778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L29775-L29778) · [Before (L29528-L29531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L29528-L29531)

```diff
-                 if (null === FD) return console.error("Invalid gameServerUrl for Discord client:", DD), kD.d.error("Badly formatted IP. Please report this error on Discord.");
-                 JD = `wss://${pD.e.discordDomain}/${FD}`
-               } else JD = `${GD.wsUrlPrefix}${(0,xD.s)(DD)}`;
-               return kD.d.value(JD)
+                 if (null === iI) return console.error("Invalid gameServerUrl for Discord client:", II), pI.c.error("Badly formatted IP. Please report this error on Discord.");
+                 JI = `wss://${MI.b.discordDomain}/${iI}`
+               } else JI = `${XI.wsUrlPrefix}${(0,EI.u)(II)}`;
+               return pI.c.value(JI)
```

#### 1936. `bundles/bloxd.io/main.js` (Changed code · before: `L29537` → after: `L29784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L29784) · [Before (L29537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L29537)

```diff
-         }, , , , (DD, JD, FD) => {
+         }, , (II, JI, iI) => {
```

#### 1937. `bundles/bloxd.io/main.js` (Changed code · before: `L29539` → after: `L29786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L29786) · [Before (L29539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L29539)

```diff
-             e: () => jD
+             b: () => xI
```

#### 1938. `bundles/bloxd.io/main.js` (Changed code · before: `L29541-L29546` → after: `L29788-L29793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29788-L29793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L29788-L29793) · [Before (L29541-L29546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L29541-L29546)

```diff
-           var kD = FD(414),
-             sD = FD(870),
-             UD = FD(378),
-             xD = FD(837),
-             dD = FD(1467),
-             uD = FD(383);
+           var pI = iI(453),
+             rI = iI(955),
+             mI = iI(411),
+             EI = iI(908),
+             gI = iI(1584),
+             wI = iI(415);
```

#### 1939. `bundles/bloxd.io/main.js` (Changed code · before: `L29548` → after: `L29795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L29795) · [Before (L29548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L29548)

```diff
-           var zD = FD(791);
+           var uI = iI(870);
```

#### 1940. `bundles/bloxd.io/main.js` (Changed code · before: `L29551` → after: `L29798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L29798) · [Before (L29551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L29551)

```diff
-               this.Vj = DD, this.clientEnvironment = void 0, this.discordClientID = void 0, this.discordEmojiId = void 0, this.discordDomain = void 0, this.urls = void 0, this.discordRoutePrefix = ".proxy", this.clientEnvironment = this.getClientEnvironment(), this.discordClientI … [truncated]
+               this.Vx = II, this.clientEnvironment = void 0, this.discordClientID = void 0, this.discordEmojiId = void 0, this.discordDomain = void 0, this.urls = void 0, this.discordRoutePrefix = ".proxy", this.clientEnvironment = this.getClientEnvironment(), this.discordClientI … [truncated]
```

#### 1941. `bundles/bloxd.io/main.js` (Changed code · before: `L29560` → after: `L29807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L29807) · [Before (L29560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L29560)

```diff
-               return pD ? kD.e.LOCAL : this.Vj.isPreprod ? kD.e.PREPROD : kD.e.PRODUCTION
+               return MI ? pI.e.LOCAL : this.Vx.isPreprod ? pI.e.PREPROD : pI.e.PRODUCTION
```

#### 1942. `bundles/bloxd.io/main.js` (Changed code · before: `L29564` → after: `L29811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L29811) · [Before (L29564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L29564)

```diff
-               if (null !== (DD = this.Vj.client) && void 0 !== DD && DD.throughDiscordProxy) return `https://${this.discordDomain}/index`;
+               if (null !== (II = this.Vx.client) && void 0 !== II && II.throughDiscordProxy) return `https://${this.discordDomain}/index`;
```

#### 1943. `bundles/bloxd.io/main.js` (Changed code · before: `L29566-L29567` → after: `L29813-L29814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29813-L29814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L29813-L29814) · [Before (L29566-L29567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L29566-L29567)

```diff
-               const JD = (0, dD.e)("index");
-               return null !== JD ? JD : (0, uD.i)() ? `http://${(0,xD.r)()}:${uD.e.indexServerPort}` : this.Vj.urls.productionIndexUrl()
+               const JI = (0, gI.f)("index");
+               return null !== JI ? JI : (0, wI.k)() ? `http://${(0,EI.t)()}:${wI.h.indexServerPort}` : this.Vx.urls.productionIndexUrl()
```

#### 1944. `bundles/bloxd.io/main.js` (Changed code · before: `L29571` → after: `L29818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L29818) · [Before (L29571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L29571)

```diff
-               return null !== (JD = this.Vj.client) && void 0 !== JD && JD.throughDiscordProxy ? `https://${this.discordDomain}/s3` : (pD || null !== (0, dD.c)()) && UD.e.useLocalDatabase ? `${DD}/local-s3/bloxdhop` : "https://cdn.bloxd.io"
+               return null !== (JI = this.Vx.client) && void 0 !== JI && JI.throughDiscordProxy ? `https://${this.discordDomain}/s3` : (MI || null !== (0, gI.c)()) && mI.c.useLocalDatabase ? `${II}/local-s3/bloxdhop` : "https://cdn.bloxd.io"
```

#### 1945. `bundles/bloxd.io/main.js` (Changed code · before: `L29587-L29588` → after: `L29834-L29835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29834-L29835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L29834-L29835) · [Before (L29587-L29588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L29587-L29588)

```diff
-                   console.warn(`The ${DD} environment variable is improperly formatted in production mode. Any Discord integrations will break as a consequence.`)
-                 } else console.warn(`The ${DD} environment variable is missing in production mode. Any Discord integrations will break as a consequence.`);
+                   console.warn(`The ${II} environment variable is improperly formatted in production mode. Any Discord integrations will break as a consequence.`)
+                 } else console.warn(`The ${II} environment variable is missing in production mode. Any Discord integrations will break as a consequence.`);
```

#### 1946. `bundles/bloxd.io/main.js` (Changed code · before: `L29591` → after: `L29838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L29838) · [Before (L29591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L29591)

```diff
-               return this.Vj.isPreprod ? sD.g.discordPreprodId : sD.g.discordProductionId
+               return this.Vx.isPreprod ? rI.g.discordPreprodId : rI.g.discordProductionId
```

#### 1947. `bundles/bloxd.io/main.js` (Changed code · before: `L29597` → after: `L29844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L29844) · [Before (L29597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L29597)

```diff
-             isPreprod: (0, uD.d)(),
+             isPreprod: (0, wI.g)(),
```

#### 1948. `bundles/bloxd.io/main.js` (Changed code · before: `L29608` → after: `L29855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L29855) · [Before (L29608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L29608)

```diff
-             e: () => UD
+             f: () => mI
```

#### 1949. `bundles/bloxd.io/main.js` (Changed code · before: `L29628` → after: `L29875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L29875) · [Before (L29628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L29628)

```diff
-             return `${JD?FD.replace(/^http/,"ws"):FD}${kD}/${DD}`
+             return `${JI?iI.replace(/^http/,"ws"):iI}${pI}/${II}`
```

#### 1950. `bundles/bloxd.io/main.js` (Changed code · before: `L29630` → after: `L29877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L29877) · [Before (L29630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L29630)

```diff
-         }, , , , , , (DD, JD, FD) => {
+         }, , , , , , , , (II, JI, iI) => {
```

#### 1951. `bundles/bloxd.io/main.js` (Changed code · before: `L29632-L29633` → after: `L29879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L29879) · [Before (L29632-L29633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L29632-L29633)

```diff
-             c: () => zD,
-             e: () => UD,
+             d: () => uI,
```

#### 1952. `bundles/bloxd.io/main.js` (Changed code · before: `L29636-L29638` → after: `L29882-L29883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29882-L29883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L29882-L29883) · [Before (L29636-L29638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L29636-L29638)

```diff
-             k: () => uD,
-             m: () => jD,
-             o: () => tD,
+             j: () => rI,
+             n: () => wI,
```

#### 1953. `bundles/bloxd.io/main.js` (Changed code · before: `L29640` → after: `L29885-L29887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29885-L29887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L29885-L29887) · [Before (L29640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L29640)

```diff
-             t: () => dD
+             s: () => kI,
+             u: () => EI,
+             v: () => gI
```

#### 1954. `bundles/bloxd.io/main.js` (Changed code · before: `L29650` → after: `L29897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L29897) · [Before (L29650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L29650)

```diff
-             const FD = null !== (JD = null === DD || void 0 === DD ? void 0 : DD.reason) && void 0 !== JD ? JD : DD && kD.get(DD);
+             const iI = null !== (JI = null === II || void 0 === II ? void 0 : II.reason) && void 0 !== JI ? JI : II && pI.get(II);
```

#### 1955. `bundles/bloxd.io/main.js` (Changed code · before: `L29744-L29746` → after: `L29991-L29992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29991-L29992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L29991-L29992) · [Before (L29744-L29746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L29744-L29746)

```diff
-             c: () => cD,
-             d: () => QD,
-             h: () => hD,
+             f: () => nI,
+             g: () => UI,
```

#### 1956. `bundles/bloxd.io/main.js` (Changed code · before: `L29748-L29750` → after: `L29994-L29998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29994-L29998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L29994-L29998) · [Before (L29748-L29750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L29748-L29750)

```diff
-             n: () => ED,
-             r: () => BD,
-             u: () => MD,
+             m: () => LI,
+             p: () => jI,
+             q: () => HI,
+             s: () => fI,
+             w: () => aI,
```

#### 1957. `bundles/bloxd.io/main.js` (Changed code · before: `L29752-L29755` → after: `L30000-L30006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30000-L30006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L30000-L30006) · [Before (L29752-L29755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L29752-L29755)

```diff
-             C: () => vD,
-             G: () => oD,
-             K: () => ND,
-             M: () => lD,
+             z: () => dI,
+             A: () => sI,
+             B: () => RI,
+             E: () => tI,
+             F: () => KI,
+             H: () => YI,
+             L: () => bI,
```

#### 1958. `bundles/bloxd.io/main.js` (Changed code · before: `L29757-L29761` → after: `L30008-L30009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30008-L30009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L30008-L30009) · [Before (L29757-L29761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L29757-L29761)

```diff
-             Q: () => nD,
-             R: () => PD,
-             U: () => iD,
-             W: () => ZD,
-             Y: () => bD,
+             T: () => AI,
+             X: () => cI,
```

#### 1959. `bundles/bloxd.io/main.js` (Changed code · before: `L29765-L29768` → after: `L30014-L30015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30014-L30015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L30014-L30015) · [Before (L29765-L29768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L29765-L29768)

```diff
-             hb: () => TD,
-             ib: () => VD,
-             mb: () => KD,
-             qb: () => OD
+             jb: () => GI,
+             mb: () => QI
```

#### 1960. `bundles/bloxd.io/main.js` (Changed code · before: `L29770-L29772` → after: `L30017-L30019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30017-L30019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L30017-L30019) · [Before (L29770-L29772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L29770-L29772)

```diff
-           var kD = FD(1483),
-             sD = FD(383),
-             UD = FD(723);
+           var pI = iI(1600),
+             rI = iI(415),
+             mI = iI(784);
```

#### 1961. `bundles/bloxd.io/main.js` (Changed code · before: `L29790` → after: `L30037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L30037) · [Before (L29790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L29790)

```diff
-               return void 0 === JD ? DD : `[${DD}${JD}]`
+               return void 0 === JI ? II : `[${II}${JI}]`
```

#### 1962. `bundles/bloxd.io/main.js` (Changed code · before: `L29794` → after: `L30041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L30041) · [Before (L29794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L29794)

```diff
-             zD = new RegExp(`^[0-9A-Z]?(?:${uD(["anal","ass","bum","butt","cok","coon","cox","crap","cum","fak","hoar","hore","jap","kum","lust","mong","muff","nob","poon","scat","sob","spac","spic","tit"])})$`);
+             uI = new RegExp(`^[0-9A-Z]?(?:${wI(["anal","ass","bum","butt","cok","coon","cox","crap","cum","fak","hoar","hore","jap","kum","lust","mong","muff","nob","poon","scat","sob","spac","spic","tit"])})$`);
```

#### 1963. `bundles/bloxd.io/main.js` (Changed code · before: `L29799-L29801` → after: `L30046-L30048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30046-L30048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L30046-L30048) · [Before (L29799-L29801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L29799-L29801)

```diff
-           var tD = FD(837),
-             eD = FD(1467),
-             yD = FD(693);
+           var kI = iI(908),
+             eI = iI(1584),
+             PI = iI(749);
```

#### 1964. `bundles/bloxd.io/main.js` (Changed code · before: `L29805` → after: `L30052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L30052) · [Before (L29805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L29805)

```diff
-             return !(0, UD.B)(DD) && Date.now() - DD < hD
+             return !(0, mI.G)(II) && Date.now() - II < DI
```

#### 1965. `bundles/bloxd.io/main.js` (Changed code · before: `L29807` → after: `L30054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L30054) · [Before (L29807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L29807)

```diff
-           const GD = Object.values(sD.e.socialServerPorts);
+           const XI = Object.values(rI.h.socialServerPorts);
```

#### 1966. `bundles/bloxd.io/main.js` (Changed code · before: `L29814` → after: `L30061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L30061) · [Before (L29814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L29814)

```diff
-             return (0, yD.b)(DD) ? SD : LD
+             return (0, PI.c)(II) ? hI : qI
```

#### 1967. `bundles/bloxd.io/main.js` (Changed code · before: `L29822` → after: `L30069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L30069) · [Before (L29822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L29822)

```diff
-             const JD = Object.keys(sD.e.socialServerPorts).map((DD => Number(DD)));
+             const JI = Object.keys(rI.h.socialServerPorts).map((II => Number(II)));
```

#### 1968. `bundles/bloxd.io/main.js` (Changed code · before: `L29827-L29828` → after: `L30074-L30075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30074-L30075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L30074-L30075) · [Before (L29827-L29828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L29827-L29828)

```diff
-             const JD = (0, eD.e)(`social${DD}`);
-             return null !== JD ? JD : (0, sD.i)() ? `http://${(0,tD.r)()}:${sD.e.socialServerPorts[DD]}` : (0, sD.d)() ? `https://social${DD}.preprod.bloxd.io` : `https://social${DD}.bloxd.io`
+             const JI = (0, eI.f)(`social${II}`);
+             return null !== JI ? JI : (0, rI.k)() ? `http://${(0,kI.t)()}:${rI.h.socialServerPorts[II]}` : (0, rI.g)() ? `https://social${II}.preprod.bloxd.io` : `https://social${II}.bloxd.io`
```

#### 1969. `bundles/bloxd.io/main.js` (Changed code · before: `L29832` → after: `L30079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L30079) · [Before (L29832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L29832)

```diff
-             return `social_updates_${DD}`
+             return `social_updates_${II}`
```

#### 1970. `bundles/bloxd.io/main.js` (Changed code · before: `L29860` → after: `L30107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L30107) · [Before (L29860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L29860)

```diff
-             RD = new RegExp(`[?&]${ND}=([0-9a-zA-Z]+)`);
+             SI = new RegExp(`[?&]${sI}=([0-9a-zA-Z]+)`);
```

#### 1971. `bundles/bloxd.io/main.js` (Changed code · before: `L29864` → after: `L30111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L30111) · [Before (L29864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L29864)

```diff
-             return JD.length >= YD && JD.length <= MD ? JD : null
+             return JI.length >= oI && JI.length <= fI ? JI : null
```

#### 1972. `bundles/bloxd.io/main.js` (Changed code · before: `L29869` → after: `L30116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L30116) · [Before (L29869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L29869)

```diff
-             return HD(null !== (JD = null === (FD = RD.exec(DD)) || void 0 === FD ? void 0 : FD[1]) && void 0 !== JD ? JD : DD)
+             return TI(null !== (JI = null === (iI = SI.exec(II)) || void 0 === iI ? void 0 : iI[1]) && void 0 !== JI ? JI : II)
```

#### 1973. `bundles/bloxd.io/main.js` (Changed code · before: `L29888` → after: `L30135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L30135) · [Before (L29888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L29888)

```diff
-             if ((0, UD.B)(DD)) return JD.push("Party Code is empty"), JD;
+             if ((0, mI.G)(II)) return JI.push("Party Code is empty"), JI;
```

#### 1974. `bundles/bloxd.io/main.js` (Changed code · before: `L29891` → after: `L30138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L30138) · [Before (L29891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L29891)

```diff
-             return Object.keys(sD.e.socialServerPorts).includes(String(FD)) || JD.push("First digit of Party Code must be valid Social Server index"), 0 === JD.length && jD(DD) && JD.push(PD), JD
+             return Object.keys(rI.h.socialServerPorts).includes(String(iI)) || JI.push("First digit of Party Code must be valid Social Server index"), 0 === JI.length && xI(II) && JI.push(YI), JI
```

#### 1975. `bundles/bloxd.io/main.js` (Changed code · before: `L29896-L29897` → after: `L30143-L30144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30143-L30144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L30143-L30144) · [Before (L29896-L29897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L29896-L29897)

```diff
-             const FD = Object.keys(sD.e.socialServerPorts),
-               UD = (0, kD.c)(DD, 0, Object.keys(sD.e.socialServerPorts).length),
+             const iI = Object.keys(rI.h.socialServerPorts),
+               mI = (0, pI.c)(II, 0, Object.keys(rI.h.socialServerPorts).length),
```

#### 1976. `bundles/bloxd.io/main.js` (Changed code · before: `L29902` → after: `L30149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L30149) · [Before (L29902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L29902)

```diff
-               const DD = `${xD}${((uD+kD)%dD).toString(36).toUpperCase()}`;
+               const II = `${EI}${((wI+pI)%gI).toString(36).toUpperCase()}`;
```

#### 1977. `bundles/bloxd.io/main.js` (Changed code · before: `L29905` → after: `L30152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L30152) · [Before (L29905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L29905)

```diff
-             throw new Error(`Every Party Code with prefix ${xD} is profane`)
+             throw new Error(`Every Party Code with prefix ${EI} is profane`)
```

#### 1978. `bundles/bloxd.io/main.js` (Changed code · before: `L29907` → after: `L30154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L30154) · [Before (L29907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L29907)

```diff
-         }, , , , , , (DD, JD, FD) => {
+         }, , , , (II, JI, iI) => {
```

#### 1979. `bundles/bloxd.io/main.js` (Changed code · before: `L29919` → after: `L30166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L30166) · [Before (L29919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L29919)

```diff
-         }, , , , , , , (DD, JD, FD) => {
+         }, , , , (II, JI, iI) => {
```

#### 1980. `bundles/bloxd.io/main.js` (Changed code · before: `L29921` → after: `L30168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L30168) · [Before (L29921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L29921)

```diff
-             d: () => sD
+             c: () => rI
```

#### 1981. `bundles/bloxd.io/main.js` (Changed code · before: `L29994` → after: `L30241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L30241) · [Before (L29994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L29994)

```diff
-         }, , , , , (DD, JD, FD) => {
+         }, , , , , , , , (II, JI, iI) => {
```

#### 1982. `bundles/bloxd.io/main.js` (Changed code · before: `L29997-L29998` → after: `L30244-L30245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30244-L30245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L30244-L30245) · [Before (L29997-L29998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L29997-L29998)

```diff
-             g: () => tD,
-             h: () => eD
+             i: () => kI,
+             m: () => eI
```

#### 1983. `bundles/bloxd.io/main.js` (Changed code · before: `L30000` → after: `L30247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L30247) · [Before (L30000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L30000)

```diff
-           var kD = FD(25),
+           var pI = iI(28),
```

#### 1984. `bundles/bloxd.io/main.js` (Changed code · before: `L30002-L30004` → after: `L30249-L30251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30249-L30251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L30249-L30251) · [Before (L30002-L30004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L30002-L30004)

```diff
-             UD = FD(27),
-             xD = FD(723),
-             dD = FD(1501);
+             mI = iI(32),
+             EI = iI(784),
+             gI = iI(1614);
```

#### 1985. `bundles/bloxd.io/main.js` (Changed code · before: `L30016-L30017` → after: `L30263-L30264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30263-L30264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L30263-L30264) · [Before (L30016-L30017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L30016-L30017)

```diff
-                 FD = UD.h.getItem(zD);
-               if ((0, xD.B)(FD) || JD.push(FD), "undefined" !== typeof navigator) {
+                 iI = mI.g.getItem(uI);
+               if ((0, EI.G)(iI) || JI.push(iI), "undefined" !== typeof navigator) {
```

#### 1986. `bundles/bloxd.io/main.js` (Changed code · before: `L30023` → after: `L30270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L30270) · [Before (L30023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L30023)

```diff
-               const kD = null !== (DD = this.getBestLanguageCodeFromCandidates(JD)) && void 0 !== DD ? DD : uD.ENGLISH;
+               const pI = null !== (II = this.getBestLanguageCodeFromCandidates(JI)) && void 0 !== II ? II : wI.ENGLISH;
```

#### 1987. `bundles/bloxd.io/main.js` (Changed code · before: `L30031` → after: `L30278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L30278) · [Before (L30031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L30031)

```diff
-               null !== JD ? this.setCurrentLanguageCode(JD) : console.error(`Failed set language: could not infer language from "${DD}"`)
+               null !== JI ? this.setCurrentLanguageCode(JI) : console.error(`Failed set language: could not infer language from "${II}"`)
```

#### 1988. `bundles/bloxd.io/main.js` (Changed code · before: `L30034` → after: `L30281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L30281) · [Before (L30034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L30034)

```diff
-               DD !== this.currentLanguageCode && (this.currentLanguageCode = DD, UD.h.setItem(zD, DD), "undefined" !== typeof document && (document.documentElement.lang = DD), pD.emit("languageCodeUpdated", DD))
+               II !== this.currentLanguageCode && (this.currentLanguageCode = II, mI.g.setItem(uI, II), "undefined" !== typeof document && (document.documentElement.lang = II), MI.emit("languageCodeUpdated", II))
```

#### 1989. `bundles/bloxd.io/main.js` (Changed code · before: `L30061` → after: `L30308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L30308) · [Before (L30061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L30061)

```diff
-           const qD = ["b", 0, 1, 64, "c", 157, 9, "g", 5, 6, "d", 8, 255, "length", "undefined", void 0, 248, 200, 2, "a", 63, "fromCodePoint", 7, 12, "push", 211, 193, 3, 72, 99, 165, 91, 8191, 88, 13, 14, 78, 150, !0, !1, 148, "i", 37];
+           const yI = [36, 0, 1, "h", 244, "a", 9, "g", "e", "f", 4, 8, 255, "length", "c", 35, 227, "undefined", 2, 63, 6, "fromCodePoint", 7, 12, "push", 90, 3, "b", !1, 57, 143, 242, 91, 8191, 88, 13, 14, "d", 165, 193, !0, 169, 5, 96, 116];
```

#### 1990. `bundles/bloxd.io/main.js` (Changed code · before: `L30064` → after: `L30311-L30326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30311-L30326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L30311-L30326) · [Before (L30064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L30064)

```diff
-             return DD[qD[13]] = qD[2], typeof GD !== qD[14] && GD ? (new GD).decode(new BD(DD[qD[1]])) : typeof LD !== qD[14] && LD ? LD.from(DD[qD[1]]).toString("utf-8") : nD(DD[qD[1]])
+             return II[yI[13]] = yI[2], typeof PI[II[yI[1]]] === yI[17] ? PI[II[yI[1]]] = function(...II) {
+               for (FI(II[yI[13]] = yI[2], II[yI[5]] = '7DLGWkXVPKnQAH6E};w/+1~[{>]v=?u2_gCYUSZfF)t<%|0yb&cBo5jxI@sNe,rzp:43RJdi.a"M*qT!O8$m(9#h^l`', II[yI[0]] = "" + (II[yI[1]] || ""), II[-yI[4]] = II[yI[0]].length, II[yI[10]] = [], II[yI[8]] = yI[1], II[yI[9]] = yI[1], II[yI[7]] … [truncated]
+                 if (II[yI[6]] = II[yI[5]].indexOf(II[yI[0]][II[yI[3]]]), II[yI[6]] !== -yI[2])
+                   if (II[yI[7]] < yI[1]) II[yI[7]] = II[yI[6]];
+                   else {
+                     FI(II[yI[7]] += II[yI[6]] * yI[32], II[yI[8]] |= II[yI[7]] << II[yI[9]], II[yI[9]] += (II[yI[7]] & yI[33]) > yI[34] ? yI[35] : yI[36]);
+                     do {
+                       FI(II[yI[10]].push(II[yI[8]] & yI[12]), II[yI[8]] >>= yI[11], II[yI[9]] -= yI[11])
+                     } while (II[yI[9]] > yI[22]);
+                     II[yI[7]] = -yI[2]
+                   } return II[yI[7]] > -yI[2] && II[yI[10]].push((II[yI[8]] | II[yI[7]] << II[yI[9]]) & yI[12]), nI(II[yI[10]])
+             }(DI[II[yI[1]]]) : PI[II[yI[1]]]
+           }
+ 
+           function nI(II) {
+             return typeof XI !== yI[17] && XI ? (new XI).decode(new HI(II)) : typeof qI !== yI[17] && qI ? qI.from(II).toString("utf-8") : KI(II)
```

#### 1991. `bundles/bloxd.io/main.js` (Changed code · before: `L30068-L30069` → after: `L30330-L30331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30330-L30331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L30330-L30331) · [Before (L30068-L30069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L30068-L30069)

```diff
-           if (CD(yD = {}, hD = ["CNrhRr,WAkRhf&~>SA", "Bx#IMi0?tcP5^t@c#~!5", '|JRIOFM">z?mKp"JzLlsO0ToR3', "q_bOr?W(~r`>l_[76_9#`T~y[8>", "#YH6eU09&cvKGWiP?P!5a7a0]c)I,R%MolB:", "82|lr[pcC", 'd"5LN~f"/LUd<[;Y3u}:', 'y+"uEEZe".O.iZt#"rA|LUZeM.g1u4piY@3Y.&a)/9', ".r3a36N)@!S", '4V … [truncated]
-               var DD, JD, FD, kD = [function() {
+           if (FI(PI = {}, DI = ['1K2=~94"hH?VjHI)L@baz!gVA:G.oGpSP@).?ogYJ/5*|,eU!|iX', 'hb"Poqns`:&QUNc=WR?=m|28b4g6eNi2', '1E_us(UsY@oWM]W{k&[j|qOoBAXjy66/;S{&"@7', 'cBtM5fq?%1"q8OtZ.BKuHbbpGK', "<rxo2iJ?7ew{D", '4=4_{NaJFs~$DUl=(27g&f"sX', "gR8XZyw{|Iy*yL", "UilB88&D", ".[>j)a … [truncated]
+               FI(II[yI[13]] = yI[1], II[-yI[11]] = [function() {
```

#### 1992. `bundles/bloxd.io/main.js` (Changed code · before: `L30077-L30078` → after: `L30339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L30339) · [Before (L30077-L30078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L30077-L30078)

```diff
-               }];
-               CD(DD = void 0, JD = []);
+               }], II[yI[14]] = void 0, II[yI[15]] = []);
```

#### 1993. `bundles/bloxd.io/main.js` (Changed code · before: `L30080` → after: `L30341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L30341) · [Before (L30080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L30080)

```diff
-                 CD(DD = Object, JD[qD[24]]("".__proto__.constructor.name))
+                 FI(II[yI[14]] = Object, II[yI[15]][yI[24]]("".__proto__.constructor.name))
```

#### 1994. `bundles/bloxd.io/main.js` (Changed code · before: `L30082-L30086` → after: `L30343-L30346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30343-L30346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L30343-L30346) · [Before (L30082-L30086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L30082-L30086)

```diff
-               DD: for (FD = qD[1]; FD < kD[qD[13]]; FD++) try {
-                 var sD;
-                 for (DD = kD[FD](), sD = qD[1]; sD < JD[qD[13]]; sD++)
-                   if (typeof DD[JD[sD]] === qD[14]) continue DD;
-                 return DD
+               II: for (II[yI[16]] = yI[1]; II[yI[16]] < II[-yI[11]][yI[13]]; II[yI[16]]++) try {
+                 for (II[yI[14]] = II[-yI[11]][II[yI[16]]](), II[yI[10]] = yI[1]; II[yI[10]] < II[yI[15]][yI[13]]; II[yI[10]]++)
+                   if (typeof II[yI[14]][II[yI[15]][II[yI[10]]]] === yI[17]) continue II;
+                 return II[yI[14]]
```

#### 1995. `bundles/bloxd.io/main.js` (Changed code · before: `L30088-L30138` → after: `L30348-L30354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30348-L30354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L30348-L30354) · [Before (L30088-L30138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L30088-L30138)

```diff
-               return DD || this
-             }() || {}, GD = rD.TextDecoder, BD = rD.Uint8Array, LD = rD.jj, SD = rD.String || String, fD = rD.Array || Array, nD = function(...DD) {
-               return CD(DD[qD[13]] = qD[1], DD[qD[25]] = new fD(128), DD[-qD[26]] = SD[qD[21]] || SD.fromCharCode, DD[qD[4]] = []),
-                 function(...JD) {
-                   for (CD(JD[qD[13]] = qD[2], JD[qD[19]] = qD[15], JD[qD[18]] = qD[15], JD[qD[17]] = JD[qD[1]][qD[13]], DD[qD[4]][qD[13]] = qD[1]), JD[qD[16]] = qD[1]; JD[qD[16]] < JD[qD[17]];) CD(JD[qD[18]] = JD[qD[1]][JD[qD[16]]++], JD[qD[18]] <= 127 ? JD[qD[19]] = JD[qD[18]] : … [truncated]
-                   return DD[qD[4]].join("")
-                 }
-             }()), function(...DD) {
-               return DD[qD[13]] = qD[2], typeof yD[DD[qD[1]]] === qD[14] ? yD[DD[qD[1]]] = function(...DD) {
-                 for (CD(DD[qD[13]] = qD[2], DD[-qD[5]] = 'ABetHC:5=Lg8o9Rx%j3c/]dJW>,pOY1#lwTi7PZM})vD^+@FVm6qy!uhS".$[4rNQzk`2E&_Xs~|Iab?KU*fG0(;{<n', DD[qD[0]] = "" + (DD[qD[1]] || ""), DD[qD[4]] = DD[qD[0]].length, DD[qD[10]] = [], DD[qD[8]] = qD[1], DD[qD[9]] = qD[1], DD[qD[7 … [truncated]
-                   if (DD[qD[6]] = DD[-qD[5]].indexOf(DD[qD[0]][DD[-qD[3]]]), DD[qD[6]] !== -qD[2])
-                     if (DD[qD[7]] < qD[1]) DD[qD[7]] = DD[qD[6]];
-                     else {
-                       CD(DD[qD[7]] += DD[qD[6]] * qD[31], DD[qD[8]] |= DD[qD[7]] << DD[qD[9]], DD[qD[9]] += (DD[qD[7]] & qD[32]) > qD[33] ? qD[34] : qD[35]);
-                       do {
-                         CD(DD[qD[10]].push(DD[qD[8]] & qD[12]), DD[qD[8]] >>= qD[11], DD[qD[9]] -= qD[11])
- ... (35 more removed lines; see GitHub link above)
+               return II[yI[14]] || this
+             }() || {}, XI = LI.TextDecoder, HI = LI.Uint8Array, qI = LI.ux, hI = LI.String || String, ZI = LI.Array || Array, KI = function(...II) {
+               return FI(II[yI[13]] = yI[1], II[yI[5]] = new ZI(128), II[yI[2]] = hI[yI[21]] || hI.fromCharCode, II[yI[18]] = []),
+                 function(JI) {
+                   var iI, pI, rI, mI;
+                   for (FI(pI = void 0, rI = JI[yI[13]], II[yI[18]][yI[13]] = yI[1]), mI = yI[1]; mI < rI;) FI(pI = JI[mI++], pI <= 127 ? iI = pI : pI <= 223 ? iI = (31 & pI) << yI[20] | JI[mI++] & yI[19] : pI <= 239 ? iI = (15 & pI) << yI[23] | (JI[mI++] & yI[19]) << yI[20] | JI[ … [truncated]
+                   return II[yI[18]].join("")
```

#### 1996. `bundles/bloxd.io/main.js` (Changed code · before: `L30140-L30143` → after: `L30356-L30362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30356-L30362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L30356-L30362) · [Before (L30140-L30143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L30140-L30143)

```diff
-                 static encode(...DD) {
-                   DD[qD[13]] = qD[2];
-                   const FD = DD[qD[1]].split("").map((DD => DD.charCodeAt())).join("");
-                   return JD(FD)
+             }()), cI(105) in CI && function(...II) {
+               FI(II[yI[13]] = yI[1], II[-yI[29]] = function(...JI) {
+                 return FI(JI[yI[13]] = yI[2], JI[yI[2]] = []), (JI[yI[1]] === yI[2] || JI[yI[1]] >= yI[10]) && II[yI[25]](JI[yI[2]], [], JI[yI[1]], yI[1]), JI[yI[2]]
+               }, II[yI[25]] = function(...JI) {
+                 for (JI[yI[13]] = yI[10], JI[yI[5]] = JI[yI[26]]; JI[yI[5]] < JI[yI[18]]; JI[yI[5]]++) {
+                   if (JI[yI[2]].length !== JI[yI[5]]) return;
+                   for (JI[yI[27]] = yI[1]; JI[yI[27]] < JI[yI[18]]; JI[yI[27]]++) II[yI[18]](JI[yI[2]], [JI[yI[5]], JI[yI[27]]]) && (FI(JI[yI[2]].push([JI[yI[5]], JI[yI[27]]]), II[yI[25]](JI[yI[1]], JI[yI[2]], JI[yI[18]], JI[yI[5]] + yI[2])), JI[yI[2]].length === JI[yI[18]] && JI … [truncated]
```

#### 1997. `bundles/bloxd.io/main.js` (Changed code · before: `L30145-L30152` → after: `L30364-L30371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30364-L30371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L30364-L30371) · [Before (L30145-L30152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L30145-L30152)

```diff
-                 static decode(DD) {
-                   const JD = DD.toString();
-                   let FD = "";
-                   for (let kD = qD[1]; kD < JD.length; kD += qD[18]) {
-                     let DD = Number(JD.substr(kD, qD[18]));
-                     DD <= 30 ? (FD += String.fromCharCode(Number(JD.substr(kD, qD[27]))), kD++) : FD += String.fromCharCode(DD)
-                   }
-                   return FD
+               }, II[yI[26]] = function(...II) {
+                 for (FI(II[yI[13]] = yI[2], II[yI[11]] = [], II[yI[27]] = II[yI[1]].length), II[yI[14]] = yI[1]; II[yI[14]] < II[yI[27]]; II[yI[14]]++)
+                   for (II[yI[11]][II[yI[14]]] = "", II[yI[10]] = yI[1]; II[yI[10]] < II[yI[27]]; II[yI[10]]++) II[yI[11]][II[yI[14]]] += II[yI[1]][II[yI[14]]][yI[2]] === II[yI[10]] ? "Q" : ".";
+                 return II[yI[11]]
+               }, II[yI[18]] = function(...II) {
+                 for (FI(II[yI[13]] = yI[18], II[yI[18]] = II[yI[1]].length), II[yI[27]] = yI[1]; II[yI[27]] < II[yI[18]]; II[yI[27]]++) {
+                   if (II[yI[1]][II[yI[27]]][yI[1]] === II[yI[2]][yI[1]] || II[yI[1]][II[yI[27]]][yI[2]] === II[yI[2]][yI[2]]) return yI[28];
+                   if (Math.abs((II[yI[1]][II[yI[27]]][yI[1]] - II[yI[2]][yI[1]]) / (II[yI[1]][II[yI[27]]][yI[2]] - II[yI[2]][yI[2]])) === yI[2]) return yI[28]
```

#### 1998. `bundles/bloxd.io/main.js` (Changed code · before: `L30154-L30155` → after: `L30373-L30375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30373-L30375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L30373-L30375) · [Before (L30154-L30155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L30154-L30155)

```diff
-               }, module.exports = DD[qD[4]])
-             }(), qD[38]) {
+                 return yI[40]
+               }, console.log(II[-yI[29]]))
+             }(), yI[40]) {
```

#### 1999. `bundles/bloxd.io/main.js` (Changed code · before: `L30157-L30159` → after: `L30377-L30379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30377-L30379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L30377-L30379) · [Before (L30157-L30159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L30157-L30159)

```diff
-               for (CD(DD[qD[13]] = qD[2], DD[qD[19]] = 'gHPEAw3|fav5>/?o%$_@LJOpNeC=#9&1lnW^FVt<0{SqYzksxIcU*4XBDGKy!j~d:hi6QM(m.TRZ2b8];["+},7)`ur', DD[qD[18]] = "" + (DD[qD[1]] || ""), DD[qD[27]] = DD[qD[18]].length, DD[-qD[42]] = [], DD[qD[8]] = qD[1], DD[-qD[37]] = qD[1], DD[ … [truncated]
-                 if (DD[qD[41]] = DD[qD[19]].indexOf(DD[qD[18]][DD[qD[40]]]), DD[qD[41]] !== -qD[2])
-                   if (DD[qD[7]] < qD[1]) DD[qD[7]] = DD[qD[41]];
+               for (FI(II[yI[13]] = yI[2], II[yI[11]] = 'Dh#/z%IXRPC)epafGkr1uv{^?sBAFb4UmSY3TL.|WjOtJcwoqV8N`MH$"@idZ2=_9Q><g!Kn*l,:]([5}&+60;7x~yE', II[yI[41]] = "" + (II[yI[1]] || ""), II[yI[26]] = II[yI[41]].length, II[yI[10]] = [], II[yI[42]] = yI[1], II[-yI[43]] = yI[1], II[ … [truncated]
+                 if (II[-yI[38]] = II[yI[11]].indexOf(II[yI[41]][II[yI[3]]]), II[-yI[38]] !== -yI[2])
+                   if (II[yI[22]] < yI[1]) II[yI[22]] = II[-yI[38]];
```

#### 2000. `bundles/bloxd.io/main.js` (Changed code · before: `L30161` → after: `L30381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L30381) · [Before (L30161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L30161)

```diff
-                     CD(DD[qD[7]] += DD[qD[41]] * qD[31], DD[qD[8]] |= DD[qD[7]] << DD[-qD[37]], DD[-qD[37]] += (DD[qD[7]] & qD[32]) > qD[33] ? qD[34] : qD[35]);
+                     FI(II[yI[22]] += II[-yI[38]] * yI[32], II[yI[42]] |= II[yI[22]] << II[-yI[43]], II[-yI[43]] += (II[yI[22]] & yI[33]) > yI[34] ? yI[35] : yI[36]);
```

#### 2001. `bundles/bloxd.io/main.js` (Changed code · before: `L30163-L30166` → after: `L30383-L30386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30383-L30386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L30383-L30386) · [Before (L30163-L30166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L30163-L30166)

```diff
-                       CD(DD[-qD[42]].push(DD[qD[8]] & qD[12]), DD[qD[8]] >>= qD[11], DD[-qD[37]] -= qD[11])
-                     } while (DD[-qD[37]] > qD[22]);
-                     DD[qD[7]] = -qD[2]
-                   } return DD[qD[7]] > -qD[2] && DD[-qD[42]].push((DD[qD[8]] | DD[qD[7]] << DD[-qD[37]]) & qD[12]), ID(DD[-qD[42]])
+                       FI(II[yI[10]].push(II[yI[42]] & yI[12]), II[yI[42]] >>= yI[11], II[-yI[43]] -= yI[11])
+                     } while (II[-yI[43]] > yI[22]);
+                     II[yI[22]] = -yI[2]
+                   } return II[yI[22]] > -yI[2] && II[yI[10]].push((II[yI[42]] | II[yI[22]] << II[-yI[43]]) & yI[12]), nI(II[yI[10]])
```

#### 2002. `bundles/bloxd.io/main.js` (Changed code · before: `L30170` → after: `L30390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L30390) · [Before (L30170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L30170)

```diff
-               return DD[qD[13]] = qD[2], typeof yD[DD[qD[1]]] === qD[14] ? yD[DD[qD[1]]] = ZD(hD[DD[qD[1]]]) : yD[DD[qD[1]]]
+               return II[yI[13]] = yI[2], typeof PI[II[yI[1]]] === yI[17] ? PI[II[yI[1]]] = NI(DI[II[yI[1]]]) : PI[II[yI[1]]]
```

#### 2003. `bundles/bloxd.io/main.js` (Changed code · before: `L30172-L30174` → after: `L30392-L30394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30392-L30394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L30392-L30394) · [Before (L30172-L30174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L30172-L30174)

```diff
-             const bD = window[VD(qD[36])];
-             window[VD(qD[36])] = function() {
-               return (0, UD.q)() && (0, dD.j)(), bD(...arguments)
+             const VI = window[AI(yI[44])];
+             window[AI(yI[44])] = function() {
+               return (0, mI.p)() && (0, gI[yI[9]])(), VI(...arguments)
```

#### 2004. `bundles/bloxd.io/main.js` (Changed code · before: `L30181` → after: `L30401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L30401) · [Before (L30181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L30181)

```diff
-         }, , , , , , (DD, JD, FD) => {
+         }, , (II, JI, iI) => {
```

#### 2005. `bundles/bloxd.io/main.js` (Changed code · before: `L30184-L30186` → after: `L30404-L30406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30404-L30406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L30404-L30406) · [Before (L30184-L30186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L30184-L30186)

```diff
-             d: () => UD,
-             f: () => kD,
-             j: () => sD
+             c: () => mI,
+             e: () => pI,
+             f: () => rI
```

#### 2006. `bundles/bloxd.io/main.js` (Changed code · before: `L30189` → after: `L30409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L30409) · [Before (L30189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L30189)

```diff
-             const tD = [189, 0, 1, "h", "c", "a", 9, 25, 12, "f", 4, 8, 255, "length", "b", 96, 3, 243, 165, "undefined", void 0, 179, 184, 63, 6, "fromCodePoint", 7, "push", 2, 88, "i", 91, 5, 8191, 13, 14, 18, "e", "d", 34, 77, !1, "g", 107, 169, 52, 134, 54, 180, 140, "v2", 17 … [truncated]
+             const kI = [143, 0, 1, 149, "c", "a", "i", 72, 5, "f", 4, 8, 255, "length", 86, 64, 203, "undefined", void 0, 2, 202, "b", 63, 6, "fromCodePoint", 7, 12, "push", "h", 70, 23, 9, 76, 91, 94, 8191, 88, 13, 14, "d", null, 154, 97, "v2", 3, 126, 27, 177, "g", 1023, 18, 23 … [truncated]
```

#### 2007. `bundles/bloxd.io/main.js` (Changed code · before: `L30192` → after: `L30412-L30427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30412-L30427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L30412-L30427) · [Before (L30192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L30192)

```diff
-               return DD[tD[13]] = tD[2], typeof xD !== tD[19] && xD ? (new xD).decode(new dD(DD[tD[1]])) : typeof uD !== tD[19] && uD ? uD.from(DD[tD[1]]).toString("utf-8") : jD(DD[tD[1]])
+               return iI[kI[13]] = kI[2], typeof II[iI[kI[1]]] === kI[17] ? II[iI[kI[1]]] = function(...II) {
+                 for (HI(II[kI[13]] = kI[2], II[kI[5]] = '_8]21!?Sd5ey#"C3=%,<lo~Y>6k7xpUAtrL(aMz/gwR}qWJ+{f`EQN^*c9$b0V4mOIT;vijn.&uKZ[)|FDHXh:@BGsP', II[kI[0]] = "" + (II[kI[1]] || ""), II[kI[4]] = II[kI[0]].length, II[kI[10]] = [], II[kI[8]] = kI[1], II[kI[9]] = kI[1], II[-kI[7 … [truncated]
+                   if (II[kI[6]] = II[kI[5]].indexOf(II[kI[0]][II[kI[3]]]), II[kI[6]] !== -kI[2])
+                     if (II[-kI[7]] < kI[1]) II[-kI[7]] = II[kI[6]];
+                     else {
+                       HI(II[-kI[7]] += II[kI[6]] * kI[33], II[kI[8]] |= II[-kI[7]] << II[kI[9]], II[kI[9]] += (II[-kI[7]] & kI[35]) > kI[36] ? kI[37] : kI[38]);
+                       do {
+                         HI(II[kI[10]].push(II[kI[8]] & kI[12]), II[kI[8]] >>= kI[11], II[kI[9]] -= kI[11])
+                       } while (II[kI[9]] > kI[25]);
+                       II[-kI[7]] = -kI[2]
+                     } return II[-kI[7]] > -kI[2] && II[kI[10]].push((II[kI[8]] | II[-kI[7]] << II[kI[9]]) & kI[12]), PI(II[kI[10]])
+               }(JI[iI[kI[1]]]) : II[iI[kI[1]]]
+             }
+ 
+             function PI(...II) {
+               return II[kI[13]] = kI[2], typeof EI !== kI[17] && EI ? (new EI).decode(new gI(II[kI[1]])) : typeof wI !== kI[17] && wI ? wI.from(II[kI[1]]).toString("utf-8") : xI(II[kI[1]])
```

#### 2008. `bundles/bloxd.io/main.js` (Changed code · before: `L30196-L30197` → after: `L30431-L30432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30431-L30432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L30431-L30432) · [Before (L30196-L30197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L30196-L30197)

```diff
-             GD(DD = {}, JD = ["fr}?{`FsvZg4sB^L^RBC2n1>qI|3lNGAszICjSEDvIO,G_hI", ";kS`;4,U=eU]]EAr[;cQZ%+DYe{D84FB8L<Y)0a:oZM=49TA)Rb_~uXc*Ea", "79ptG)%LB^Y=Ej3fitxki", "}=)f!z8lBR~Y0zPSvaaT.(%:$1ZP`Oj", "[rqh(aRuGqkbZXxhKk4!z4/eh[TeEB$rB=(t3ug", "=qb1C:nsW8wMxzgpyj@/{:H(xsOq4OL … [truncated]
-               GD(DD[tD[13]] = tD[1], DD[-tD[17]] = [function() {
+             HI(II = {}, JI = ["$Wn1nuQJWbeMXCELcvvS", "[IK`~n9:k4NZw.+/Cngf?0~>RC~Lx+/z0g]", "llgfYi^$T3Pp8hNx{#mfO.+(d%6E<z!6qg_)d0LQt5q1N0l7L9]", "E#eEV$:8a<^j5hM>tumf]hIEO#]^^MFk_o^QCDy8", 'b4vN*["S]0Q&DiL%|W0*G).>]3,>=2"<)LU1&|NS54nj17!A*_', "Zv;kF9_dwC0", 'Og_Ux^iEqbLZ5=4UaM … [truncated]
+               HI(II[kI[13]] = kI[1], II[kI[15]] = [function() {
```

#### 2009. `bundles/bloxd.io/main.js` (Changed code · before: `L30205` → after: `L30440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L30440) · [Before (L30205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L30205)

```diff
-               }], DD[tD[14]] = tD[20], DD[tD[15]] = []);
+               }], II[kI[2]] = kI[18], II[kI[4]] = []);
```

#### 2010. `bundles/bloxd.io/main.js` (Changed code · before: `L30207` → after: `L30442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L30442) · [Before (L30207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L30207)

```diff
-                 GD(DD[tD[14]] = Object, DD[tD[15]][tD[27]]("".__proto__.constructor.name))
+                 HI(II[kI[2]] = Object, II[kI[4]][kI[27]]("".__proto__.constructor.name))
```

#### 2011. `bundles/bloxd.io/main.js` (Changed code · before: `L30209-L30212` → after: `L30444-L30447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30444-L30447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L30444-L30447) · [Before (L30209-L30212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L30209-L30212)

```diff
-               DD: for (DD[tD[16]] = tD[1]; DD[tD[16]] < DD[-tD[17]][tD[13]]; DD[tD[16]]++) try {
-                 for (DD[tD[14]] = DD[-tD[17]][DD[tD[16]]](), DD[tD[18]] = tD[1]; DD[tD[18]] < DD[tD[15]][tD[13]]; DD[tD[18]]++)
-                   if (typeof DD[tD[14]][DD[tD[15]][DD[tD[18]]]] === tD[19]) continue DD;
-                 return DD[tD[14]]
+               II: for (II[kI[14]] = kI[1]; II[kI[14]] < II[kI[15]][kI[13]]; II[kI[14]]++) try {
+                 for (II[kI[2]] = II[kI[15]][II[kI[14]]](), II[kI[16]] = kI[1]; II[kI[16]] < II[kI[4]][kI[13]]; II[kI[16]]++)
+                   if (typeof II[kI[2]][II[kI[4]][II[kI[16]]]] === kI[17]) continue II;
+                 return II[kI[2]]
```

#### 2012. `bundles/bloxd.io/main.js` (Changed code · before: `L30214-L30216` → after: `L30449-L30451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30449-L30451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L30449-L30451) · [Before (L30214-L30216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L30214-L30216)

```diff
-               return DD[tD[14]] || this
-             }() || {}, xD = FD.TextDecoder, dD = FD.Uint8Array, uD = FD.jj, pD = FD.String || String, zD = FD.Array || Array, jD = function(...DD) {
-               return GD(DD[tD[13]] = tD[1], DD[tD[5]] = new zD(128), DD[tD[2]] = pD[tD[25]] || pD.fromCharCode, DD[tD[21]] = []),
+               return II[kI[2]] || this
+             }() || {}, EI = iI.TextDecoder, gI = iI.Uint8Array, wI = iI.ux, MI = iI.String || String, uI = iI.Array || Array, xI = function(...II) {
+               return HI(II[kI[13]] = kI[1], II[kI[5]] = new uI(kI[56]), II[kI[2]] = MI[kI[24]] || MI.fromCharCode, II[kI[19]] = []),
```

#### 2013. `bundles/bloxd.io/main.js` (Changed code · before: `L30218-L30219` → after: `L30453-L30454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30453-L30454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L30453-L30454) · [Before (L30218-L30219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L30218-L30219)

```diff
-                   for (GD(JD[tD[13]] = tD[2], JD[tD[5]] = tD[20], JD[tD[14]] = tD[20], JD[tD[16]] = JD[tD[1]][tD[13]], DD[tD[21]][tD[13]] = tD[1]), JD[tD[22]] = tD[1]; JD[tD[22]] < JD[tD[16]];) GD(JD[tD[14]] = JD[tD[1]][JD[tD[22]]++], JD[tD[14]] <= 127 ? JD[tD[5]] = JD[tD[14]] :  … [truncated]
-                   return DD[tD[21]].join("")
+                   for (HI(JI[kI[13]] = kI[2], JI[kI[2]] = kI[18], JI[kI[21]] = kI[18], JI[-kI[20]] = JI[kI[1]][kI[13]], II[kI[19]][kI[13]] = kI[1]), JI[kI[10]] = kI[1]; JI[kI[10]] < JI[-kI[20]];) HI(JI[kI[21]] = JI[kI[1]][JI[kI[10]]++], JI[kI[21]] <= kI[73] ? JI[kI[2]] = JI[kI[21 … [truncated]
+                   return II[kI[19]].join("")
```

#### 2014. `bundles/bloxd.io/main.js` (Changed code · before: `L30222` → after: `L30457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L30457) · [Before (L30222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L30222)

```diff
-             let hD = tD[50];
+             let LI = kI[43];
```

#### 2015. `bundles/bloxd.io/main.js` (Changed code · before: `L30224-L30237` → after: `L30459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L30459) · [Before (L30224-L30237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L30224-L30237)

```diff
-             const rD = globalThis[function(...FD) {
-               return FD[tD[13]] = tD[2], typeof DD[FD[tD[1]]] === tD[19] ? DD[FD[tD[1]]] = function(...DD) {
-                 for (GD(DD[tD[13]] = tD[2], DD[tD[5]] = 'gDXOWMVTYqPZUejENIAsRmHLbiBCfthkQJGdpaSnrlcFKou:"_7/(?1%38v2zy^[&;*~=x594!@}`+)]>0,$w|.#{6<', DD[-tD[0]] = "" + (DD[tD[1]] || ""), DD[tD[4]] = DD[-tD[0]].length, DD[tD[10]] = [], DD[tD[8]] = tD[1], DD[tD[9]] = tD[1], DD[tD[ … [truncated]
-                   if (DD[tD[6]] = DD[tD[5]].indexOf(DD[-tD[0]][DD[tD[3]]]), DD[tD[6]] !== -tD[2])
-                     if (DD[tD[7]] < tD[1]) DD[tD[7]] = DD[tD[6]];
-                     else {
-                       GD(DD[tD[7]] += DD[tD[6]] * tD[31], DD[tD[8]] |= DD[tD[7]] << DD[tD[9]], DD[tD[9]] += (DD[tD[7]] & tD[33]) > tD[29] ? tD[34] : tD[35]);
-                       do {
-                         GD(DD[tD[10]].push(DD[tD[8]] & tD[12]), DD[tD[8]] >>= tD[11], DD[tD[9]] -= tD[11])
-                       } while (DD[tD[9]] > tD[26]);
-                       DD[tD[7]] = -tD[2]
-                     } return DD[tD[7]] > -tD[2] && DD[tD[10]].push((DD[tD[8]] | DD[tD[7]] << DD[tD[9]]) & tD[12]), eD(DD[tD[10]])
-               }(JD[FD[tD[1]]]) : DD[FD[tD[1]]]
-             }(95)];
+             const XI = globalThis[eI(105)];
```

#### 2016. `bundles/bloxd.io/main.js` (Changed code · before: `L30240-L30243` → after: `L30462-L30465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30462-L30465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L30462-L30465) · [Before (L30240-L30243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L30240-L30243)

```diff
-                     return FD[tD[13]] = tD[2], typeof DD[FD[tD[1]]] === tD[19] ? DD[FD[tD[1]]] = function(...DD) {
-                       for (GD(DD[tD[13]] = tD[2], DD[tD[2]] = 'WPFlAjDJamhI%x,_2*(?{;4$L}BiSEdkpUrHQe&9+K~Ofq)=nu"3gwMvV6.Y|s1G![/50cZTb^@y`t>#XNz<8:CR7]o', DD[tD[14]] = "" + (DD[tD[1]] || ""), DD[tD[16]] = DD[tD[14]].length, DD[-tD[45]] = [], DD[-tD[43]] = tD[1], DD[-tD[44]] = t … [truncated]
-                         if (DD[tD[30]] = DD[tD[2]].indexOf(DD[tD[14]][DD[tD[11]]]), DD[tD[30]] !== -tD[2])
-                           if (DD[tD[42]] < tD[1]) DD[tD[42]] = DD[tD[30]];
+                     return iI[kI[13]] = kI[2], typeof II[iI[kI[1]]] === kI[17] ? II[iI[kI[1]]] = function(...II) {
+                       for (HI(II[kI[13]] = kI[2], II[-kI[30]] = '1Q5o6FuIb]gdNLEK#cDmU![=YSJW},rqa;O2w+t.~/e?CjG8(>7^9f*|@R&:0sP{kTB`"VvXp_zin34l)$xA<Hh%MZy', II[kI[21]] = "" + (II[kI[1]] || ""), II[kI[29]] = II[kI[21]].length, II[kI[39]] = [], II[kI[8]] = kI[1], II[kI[34]] = kI[ … [truncated]
+                         if (II[kI[31]] = II[-kI[30]].indexOf(II[kI[21]][II[kI[28]]]), II[kI[31]] !== -kI[2])
+                           if (II[kI[32]] < kI[1]) II[kI[32]] = II[kI[31]];
```

#### 2017. `bundles/bloxd.io/main.js` (Changed code · before: `L30245` → after: `L30467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L30467) · [Before (L30245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L30245)

```diff
-                             GD(DD[tD[42]] += DD[tD[30]] * tD[31], DD[-tD[43]] |= DD[tD[42]] << DD[-tD[44]], DD[-tD[44]] += (DD[tD[42]] & tD[33]) > tD[29] ? tD[34] : tD[35]);
+                             HI(II[kI[32]] += II[kI[31]] * kI[33], II[kI[8]] |= II[kI[32]] << II[kI[34]], II[kI[34]] += (II[kI[32]] & kI[35]) > kI[36] ? kI[37] : kI[38]);
```

#### 2018. `bundles/bloxd.io/main.js` (Changed code · before: `L30247-L30250` → after: `L30469-L30472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30469-L30472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L30469-L30472) · [Before (L30247-L30250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L30247-L30250)

```diff
-                               GD(DD[-tD[45]].push(DD[-tD[43]] & tD[12]), DD[-tD[43]] >>= tD[11], DD[-tD[44]] -= tD[11])
-                             } while (DD[-tD[44]] > tD[26]);
-                             DD[tD[42]] = -tD[2]
-                           } return DD[tD[42]] > -tD[2] && DD[-tD[45]].push((DD[-tD[43]] | DD[tD[42]] << DD[-tD[44]]) & tD[12]), eD(DD[-tD[45]])
+                               HI(II[kI[39]].push(II[kI[8]] & kI[12]), II[kI[8]] >>= kI[11], II[kI[34]] -= kI[11])
+                             } while (II[kI[34]] > kI[25]);
+                             II[kI[32]] = -kI[2]
+                           } return II[kI[32]] > -kI[2] && II[kI[39]].push((II[kI[8]] | II[kI[32]] << II[kI[34]]) & kI[12]), PI(II[kI[39]])
```

#### 2019. `bundles/bloxd.io/main.js` (Changed code · before: `L30252-L30260` → after: `L30474-L30488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30474-L30488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L30474-L30488) · [Before (L30252-L30260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L30252-L30260)

```diff
-                   }(tD[15]) in yD && function(...DD) {
-                     GD(DD[tD[13]] = tD[1], DD[tD[15]] = function(...DD) {
-                       for (GD(DD[tD[13]] = tD[2], DD[tD[49]] = tD[1], DD[-tD[47]] = {}, DD[tD[4]] = tD[1], DD[-tD[48]] = tD[1], DD[tD[32]] = tD[1], DD[tD[9]] = DD[tD[1]].length), DD[tD[46]] = tD[1]; DD[tD[46]] < DD[tD[9]]; DD[tD[46]]++) {
-                         for (GD(DD[-tD[47]] = {}, DD[tD[4]] = tD[1], DD[-tD[48]] = tD[2]), DD[tD[3]] = DD[tD[46]] + tD[2]; DD[tD[3]] < DD[tD[9]]; DD[tD[3]]++) DD[tD[1]][DD[tD[46]]].x !== DD[tD[1]][DD[tD[3]]].x || DD[tD[1]][DD[tD[46]]].y !== DD[tD[1]][DD[tD[3]]].y ? (DD[tD[1]][DD[ … [truncated]
-                         GD(DD[tD[4]] += DD[-tD[48]], DD[tD[49]] = Math.max(DD[tD[49]], DD[tD[4]]))
-                       }
-                       return DD[tD[49]]
-                     }, console.log(DD[tD[15]]))
-                   }(), hD === tD[50]) {
+                   }(106) + "7" in DI && function(...II) {
+                     var JI;
+                     HI(II[kI[13]] = kI[1], JI = function(...II) {
+                       HI(II[kI[13]] = kI[2], this.capacity = II[kI[1]], this.length = kI[1], this.map = {}, this.head = kI[40], this.tail = kI[40])
+                     }, JI.prototype.get = function(...II) {
+                       var JI;
+                       return HI(II[kI[13]] = kI[2], JI = this.map[II[kI[1]]]), JI ? (this.remove(JI), this.insert(JI.key, JI.val), JI.val) : -kI[2]
+                     }, JI.prototype.put = function(...II) {
+                       HI(II[kI[13]] = kI[19], this.map[II[kI[1]]] ? (this.remove(this.map[II[kI[1]]]), this.insert(II[kI[1]], II[kI[2]])) : this.length === this.capacity ? (this.remove(this.head), this.insert(II[kI[1]], II[kI[2]])) : (this.insert(II[kI[1]], II[kI[2]]), this.lengt … [truncated]
+                     }, JI.prototype.remove = function(...II) {
+                       HI(II[kI[13]] = kI[2], II[kI[2]] = II[kI[1]].prev, II[kI[41]] = II[kI[1]].next), II[kI[41]] && (II[kI[41]].prev = II[kI[2]]), II[kI[2]] && (II[kI[2]].next = II[kI[41]]), this.head === II[kI[1]] && (this.head = II[kI[41]]), this.tail === II[kI[1]] && (this.ta … [truncated]
+                     }, JI.prototype.insert = function(...II) {
+                       HI(II[kI[13]] = kI[19], II[-kI[42]] = new List(II[kI[1]], II[kI[2]]), this.tail ? (this.tail.next = II[-kI[42]], II[-kI[42]].prev = this.tail, this.tail = II[-kI[42]]) : (this.tail = II[-kI[42]], this.head = II[-kI[42]]), this.map[II[kI[1]]] = II[-kI[42]])
+                     }, console.log(JI))
+                   }(), LI === kI[43]) {
```

#### 2020. `bundles/bloxd.io/main.js` (Changed code · before: `L30262-L30264` → after: `L30490-L30492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30490-L30492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L30490-L30492) · [Before (L30262-L30264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L30262-L30264)

```diff
-                     for (GD(DD[tD[13]] = tD[2], DD[tD[52]] = 'A/7x2r^8w&BV!oKgf4?$lqiW(b[mCE3sL;Pk9X`I#}.{e@,vF=~dSM"y_)ZtaJ5GRTD<%:OQpnUuc>Hj6|]YN+01z*h', DD[-tD[51]] = "" + (DD[tD[1]] || ""), DD[tD[16]] = DD[-tD[51]].length, DD[tD[38]] = [], DD[tD[55]] = tD[1], DD[tD[9]] = tD[1 … [truncated]
-                       if (DD[-tD[53]] = DD[tD[52]].indexOf(DD[-tD[51]][DD[tD[11]]]), DD[-tD[53]] !== -tD[2])
-                         if (DD[-tD[54]] < tD[1]) DD[-tD[54]] = DD[-tD[53]];
+                     for (HI(II[kI[13]] = kI[2], II[kI[5]] = 'ufOtHRIYdLkhrVXlPv=pi3^qW];jo/n4Q?D2)>zwGK:gN~s615Fxa|+.C0#@7AS`eM,{}"<b[$Jy*T!9%U(8EmZB&c_', II[kI[45]] = "" + (II[kI[1]] || ""), II[kI[44]] = II[kI[45]].length, II[kI[10]] = [], II[kI[8]] = kI[1], II[kI[9]] = kI[1], I … [truncated]
+                       if (II[kI[31]] = II[kI[5]].indexOf(II[kI[45]][II[kI[28]]]), II[kI[31]] !== -kI[2])
+                         if (II[kI[46]] < kI[1]) II[kI[46]] = II[kI[31]];
```

#### 2021. `bundles/bloxd.io/main.js` (Changed code · before: `L30266` → after: `L30494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L30494) · [Before (L30266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L30266)

```diff
-                           GD(DD[-tD[54]] += DD[-tD[53]] * tD[31], DD[tD[55]] |= DD[-tD[54]] << DD[tD[9]], DD[tD[9]] += (DD[-tD[54]] & tD[33]) > tD[29] ? tD[34] : tD[35]);
+                           HI(II[kI[46]] += II[kI[31]] * kI[33], II[kI[8]] |= II[kI[46]] << II[kI[9]], II[kI[9]] += (II[kI[46]] & kI[35]) > kI[36] ? kI[37] : kI[38]);
```

#### 2022. `bundles/bloxd.io/main.js` (Changed code · before: `L30268-L30271` → after: `L30496-L30499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30496-L30499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L30496-L30499) · [Before (L30268-L30271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L30268-L30271)

```diff
-                             GD(DD[tD[38]].push(DD[tD[55]] & tD[12]), DD[tD[55]] >>= tD[11], DD[tD[9]] -= tD[11])
-                           } while (DD[tD[9]] > tD[26]);
-                           DD[-tD[54]] = -tD[2]
-                         } return DD[-tD[54]] > -tD[2] && DD[tD[38]].push((DD[tD[55]] | DD[-tD[54]] << DD[tD[9]]) & tD[12]), eD(DD[tD[38]])
+                             HI(II[kI[10]].push(II[kI[8]] & kI[12]), II[kI[8]] >>= kI[11], II[kI[9]] -= kI[11])
+                           } while (II[kI[9]] > kI[25]);
+                           II[kI[46]] = -kI[2]
+                         } return II[kI[46]] > -kI[2] && II[kI[10]].push((II[kI[8]] | II[kI[46]] << II[kI[9]]) & kI[12]), PI(II[kI[10]])
```

#### 2023. `bundles/bloxd.io/main.js` (Changed code · before: `L30275` → after: `L30503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L30503) · [Before (L30275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L30275)

```diff
-                     return FD[tD[13]] = tD[2], typeof DD[FD[tD[1]]] === tD[19] ? DD[FD[tD[1]]] = kD(JD[FD[tD[1]]]) : DD[FD[tD[1]]]
+                     return iI[kI[13]] = kI[2], typeof II[iI[kI[1]]] === kI[17] ? II[iI[kI[1]]] = pI(JI[iI[kI[1]]]) : II[iI[kI[1]]]
```

#### 2024. `bundles/bloxd.io/main.js` (Changed code · before: `L30279-L30285` → after: `L30507-L30666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30507-L30666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L30507-L30666) · [Before (L30279-L30285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L30279-L30285)

```diff
-                     GD(DD[tD[13]] = tD[1], DD[tD[5]] = function(...DD) {
-                       for (GD(DD[tD[13]] = tD[2], DD[tD[5]] = tD[1], DD[tD[28]] = {}, DD[tD[56]] = tD[1], DD[tD[10]] = tD[1], DD[tD[37]] = tD[1], DD[tD[9]] = DD[tD[1]].length), DD[tD[26]] = tD[1]; DD[tD[26]] < DD[tD[9]]; DD[tD[26]]++) {
-                         for (GD(DD[tD[28]] = {}, DD[tD[56]] = tD[1], DD[tD[10]] = tD[2]), DD[tD[3]] = DD[tD[26]] + tD[2]; DD[tD[3]] < DD[tD[9]]; DD[tD[3]]++) DD[tD[1]][DD[tD[26]]].x !== DD[tD[1]][DD[tD[3]]].x || DD[tD[1]][DD[tD[26]]].y !== DD[tD[1]][DD[tD[3]]].y ? (DD[tD[1]][DD[t … [truncated]
-                         GD(DD[tD[56]] += DD[tD[10]], DD[tD[5]] = Math.max(DD[tD[5]], DD[tD[56]]))
-                       }
-                       return DD[tD[5]]
-                     }, console.log(DD[tD[5]]))
+                     function pI(...iI) {
+                       return iI[kI[13]] = kI[2], typeof II[iI[kI[1]]] === kI[17] ? II[iI[kI[1]]] = function(...II) {
+                         for (HI(II[kI[13]] = kI[2], II[kI[5]] = 'L+Fp7H?/AKYuv{Q5T"PlU6iw0rW:x,mfky;B2Z_C[>*VScXzbao#jMenJN!O.q^s$@ED%=~9]h3})<|g8I4tG(`R1&d', II[kI[21]] = "" + (II[kI[1]] || ""), II[kI[4]] = II[kI[21]].length, II[kI[39]] = [], II[kI[44]] = kI[1], II[kI[23]] = kI[ … [truncated]
+                           if (II[kI[6]] = II[kI[5]].indexOf(II[kI[21]][II[kI[28]]]), II[kI[6]] !== -kI[2])
+                             if (II[-kI[47]] < kI[1]) II[-kI[47]] = II[kI[6]];
+                             else {
+                               HI(II[-kI[47]] += II[kI[6]] * kI[33], II[kI[44]] |= II[-kI[47]] << II[kI[23]], II[kI[23]] += (II[-kI[47]] & kI[35]) > kI[36] ? kI[37] : kI[38]);
+                               do {
+                                 HI(II[kI[39]].push(II[kI[44]] & kI[12]), II[kI[44]] >>= kI[11], II[kI[23]] -= kI[11])
+                               } while (II[kI[23]] > kI[25]);
+                               II[-kI[47]] = -kI[2]
+                             } return II[-kI[47]] > -kI[2] && II[kI[39]].push((II[kI[44]] | II[-kI[47]] << II[kI[23]]) & kI[12]), PI(II[kI[39]])
+                       }(JI[iI[kI[1]]]) : II[iI[kI[1]]]
+                     }
+                     iI[kI[13]] = kI[1],
+                       function(...iI) {
+ ... (144 more added lines; see GitHub link above)
```

#### 2025. `bundles/bloxd.io/main.js` (Changed code · before: `L30287` → after: `L30668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L30668) · [Before (L30287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L30287)

```diff
-                   sD(97) + tD[3] in yD && UD(), hD = "v3"
+                   rI(kI[96]) in DI && mI(), LI = "v3"
```

#### 2026. `bundles/bloxd.io/main.js` (Changed code · before: `L30289-L30293` → after: `L30670-L30676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30670-L30676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L30670-L30676) · [Before (L30289-L30293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L30289-L30293)

```diff
-               }), tD[57]) {
-               function BD(...DD) {
-                 for (GD(DD[tD[13]] = tD[2], DD[-tD[7]] = 'U8Nn{E)D`rJ0;9=W$g}[c5fwLP1HTXC:!3jlbq&sVB@v?,Y<Aktmo.S7ZKMQe|6h~^z%I+i_Gd>x/a"F#uRp24y(*]O', DD[-tD[58]] = "" + (DD[tD[1]] || ""), DD[tD[59]] = DD[-tD[58]].length, DD[tD[38]] = [], DD[tD[32]] = tD[1], DD[tD[9]] = tD[1], D … [truncated]
-                   if (DD[tD[30]] = DD[-tD[7]].indexOf(DD[-tD[58]][DD[tD[11]]]), DD[tD[30]] !== -tD[2])
-                     if (DD[-tD[60]] < tD[1]) DD[-tD[60]] = DD[tD[30]];
+               }), kI[79]) {
+               function qI(II) {
+                 var JI, iI, pI, rI, mI, EI, gI;
+                 for (HI(JI = "" + (II || ""), iI = JI.length, pI = [], rI = kI[1], mI = kI[1], EI = -kI[2]), gI = kI[1]; gI < iI; gI++) {
+                   var wI = 'f1SIPABlCspaYLbGXnHRkiKjQohrmTeUW+}:6DN#Mt"!Z;qO3/dgEJ{V=Fcz,[~729*(wy@])5?80x.$&4_`v>^<u%|'.indexOf(JI[gI]);
+                   if (wI !== -kI[2])
+                     if (EI < kI[1]) EI = wI;
```

#### 2027. `bundles/bloxd.io/main.js` (Changed code · before: `L30295` → after: `L30678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L30678) · [Before (L30295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L30295)

```diff
-                       GD(DD[-tD[60]] += DD[tD[30]] * tD[31], DD[tD[32]] |= DD[-tD[60]] << DD[tD[9]], DD[tD[9]] += (DD[-tD[60]] & tD[33]) > tD[29] ? tD[34] : tD[35]);
+                       HI(EI += wI * kI[33], rI |= EI << mI, mI += (EI & kI[35]) > kI[36] ? kI[37] : kI[38]);
```

#### 2028. `bundles/bloxd.io/main.js` (Changed code · before: `L30297-L30300` → after: `L30680-L30685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30680-L30685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L30680-L30685) · [Before (L30297-L30300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L30297-L30300)

```diff
-                         GD(DD[tD[38]].push(DD[tD[32]] & tD[12]), DD[tD[32]] >>= tD[11], DD[tD[9]] -= tD[11])
-                       } while (DD[tD[9]] > tD[26]);
-                       DD[-tD[60]] = -tD[2]
-                     } return DD[-tD[60]] > -tD[2] && DD[tD[38]].push((DD[tD[32]] | DD[-tD[60]] << DD[tD[9]]) & tD[12]), eD(DD[tD[38]])
+                         HI(pI.push(rI & kI[12]), rI >>= kI[11], mI -= kI[11])
+                       } while (mI > kI[25]);
+                       EI = -kI[2]
+                     }
+                 }
+                 return EI > -kI[2] && pI.push((rI | EI << mI) & kI[12]), PI(pI)
```

#### 2029. `bundles/bloxd.io/main.js` (Changed code · before: `L30304` → after: `L30689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L30689) · [Before (L30304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L30304)

```diff
-                 return FD[tD[13]] = tD[2], typeof DD[FD[tD[1]]] === tD[19] ? DD[FD[tD[1]]] = BD(JD[FD[tD[1]]]) : DD[FD[tD[1]]]
+                 return iI[kI[13]] = kI[2], typeof II[iI[kI[1]]] === kI[17] ? II[iI[kI[1]]] = qI(JI[iI[kI[1]]]) : II[iI[kI[1]]]
```

#### 2030. `bundles/bloxd.io/main.js` (Changed code · before: `L30306-L30315` → after: `L30691-L30778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30691-L30778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L30691-L30778) · [Before (L30306-L30315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L30306-L30315)

```diff
- 
-               function SD(...DD) {
-                 DD[tD[13]] = tD[1]
-               }
-               LD(98) + "7" in yD && SD();
-               let fD = window[LD(tD[62])];
-               Object[LD(tD[63]) + LD(tD[64]) + tD[65]](window, LD(tD[62]), {
-                 [LD(tD[67])]: () => fD,
-                 [LD(tD[68])]: (...DD) => {
-                   DD[tD[13]] = tD[2], hD === tD[50] && (hD = "v6"), fD = DD[tD[1]]
+               let ZI = window[eI(122)];
+               Object[eI(kI[117]) + hI(kI[83]) + kI[84]](window, hI(125), {
+                 [hI(kI[45])]: () => ZI,
+                 [hI(kI[73])]: (...iI) => {
+                   function pI(...iI) {
+                     return iI[kI[13]] = kI[2], typeof II[iI[kI[1]]] === kI[17] ? II[iI[kI[1]]] = function(...II) {
+                       for (HI(II[kI[13]] = kI[2], II[kI[2]] = '(&%}?<9x0raSDb^R5f]CIu`6NTFE_ds~;837|z/HihB!g@JopqvQ:LePmw.#YU[)GtXk>*=nVl14cAZ,$"+KO2MWyj{', II[kI[21]] = "" + (II[kI[1]] || ""), II[-kI[74]] = II[kI[21]].length, II[kI[78]] = [], II[kI[77]] = kI[1], II[kI[9]] = kI[1 … [truncated]
+                         if (II[kI[31]] = II[kI[2]].indexOf(II[kI[21]][II[-kI[75]]]), II[kI[31]] !== -kI[2])
+                           if (II[-kI[76]] < kI[1]) II[-kI[76]] = II[kI[31]];
+                           else {
+                             HI(II[-kI[76]] += II[kI[31]] * kI[33], II[kI[77]] |= II[-kI[76]] << II[kI[9]], II[kI[9]] += (II[-kI[76]] & kI[35]) > kI[36] ? kI[37] : kI[38]);
+                             do {
+                               HI(II[kI[78]].push(II[kI[77]] & kI[12]), II[kI[77]] >>= kI[11], II[kI[9]] -= kI[11])
+                             } while (II[kI[9]] > kI[25]);
+                             II[-kI[76]] = -kI[2]
+                           } return II[-kI[76]] > -kI[2] && II[kI[78]].push((II[kI[77]] | II[-kI[76]] << II[kI[9]]) & kI[12]), PI(II[kI[78]])
+ ... (72 more added lines; see GitHub link above)
```

#### 2031. `bundles/bloxd.io/main.js` (Changed code · before: `L30317` → after: `L30780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L30780) · [Before (L30317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L30317)

```diff
-                 [LD(tD[69]) + LD(tD[70])]: tD[57]
+                 [hI(kI[82]) + hI(kI[3])]: kI[79]
```

#### 2032. `bundles/bloxd.io/main.js` (Changed code · before: `L30319-L30323` → after: `L30782-L30967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30782-L30967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L30782-L30967) · [Before (L30319-L30323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L30319-L30323)

```diff
-               let nD = window[LD(tD[66])];
-               Object[LD(tD[63]) + LD(tD[64]) + tD[65]](window, LD(tD[66]), {
-                 [LD(tD[67])]: () => nD,
-                 [LD(tD[68])]: (...DD) => {
-                   DD[tD[13]] = tD[2], hD === tD[50] && (hD = "v5"), nD = DD[tD[1]]
+               let KI = window[hI(kI[85])];
+               Object[hI(kI[116]) + hI(kI[83]) + kI[84]](window, hI(kI[85]), {
+                 [hI(kI[45])]: (...iI) => {
+                   function pI(...iI) {
+                     return iI[kI[13]] = kI[2], typeof II[iI[kI[1]]] === kI[17] ? II[iI[kI[1]]] = function(...II) {
+                       for (HI(II[kI[13]] = kI[2], II[kI[86]] = 'wsDbFrWJPOBdn$79]Eiz(5}:e)qR"02!*lTN^#HIA1&c`%oM[kC3uyY>S+L=/8Gj;aQg?|4fmXVtU._Kv{h@p6xZ,<~', II[-kI[87]] = "" + (II[kI[1]] || ""), II[kI[88]] = II[-kI[87]].length, II[kI[39]] = [], II[-kI[82]] = kI[1], II[-kI[90]] = … [truncated]
+                         if (II[kI[89]] = II[kI[86]].indexOf(II[-kI[87]][II[kI[11]]]), II[kI[89]] !== -kI[2])
+                           if (II[kI[48]] < kI[1]) II[kI[48]] = II[kI[89]];
+                           else {
+                             HI(II[kI[48]] += II[kI[89]] * kI[33], II[-kI[82]] |= II[kI[48]] << II[-kI[90]], II[-kI[90]] += (II[kI[48]] & kI[35]) > kI[36] ? kI[37] : kI[38]);
+                             do {
+                               HI(II[kI[39]].push(II[-kI[82]] & kI[12]), II[-kI[82]] >>= kI[11], II[-kI[90]] -= kI[11])
+                             } while (II[-kI[90]] > kI[25]);
+                             II[kI[48]] = -kI[2]
+                           } return II[kI[48]] > -kI[2] && II[kI[39]].push((II[-kI[82]] | II[kI[48]] << II[-kI[90]]) & kI[12]), PI(II[kI[39]])
+                     }(JI[iI[kI[1]]]) : II[iI[kI[1]]]
+ ... (170 more added lines; see GitHub link above)
```

#### 2033. `bundles/bloxd.io/main.js` (Changed code · before: `L30325` → after: `L30969-L30999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30969-L30999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L30969-L30999) · [Before (L30325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L30325)

```diff
-                 [LD(tD[69]) + LD(tD[70])]: tD[57]
+                 [hI(kI[73])]: (...iI) => {
+                   if (iI[kI[13]] = kI[2], LI === kI[43]) {
+                     function pI(...II) {
+                       for (HI(II[kI[13]] = kI[2], II[-kI[122]] = '52{!0%w[v"1(+8.u_}b<mn:K$sJ@*p9oU>iG`AB=OtMXHZyYF~#|]q3j6ralkSd?Rg&P;NhDIxL7CW,feQc/^Vz)E4T', II[-kI[120]] = "" + (II[kI[1]] || ""), II[kI[44]] = II[-kI[120]].length, II[kI[39]] = [], II[kI[30]] = kI[1], II[kI[9]]  … [truncated]
+                         if (II[-kI[123]] = II[-kI[122]].indexOf(II[-kI[120]][II[-kI[121]]]), II[-kI[123]] !== -kI[2])
+                           if (II[kI[48]] < kI[1]) II[kI[48]] = II[-kI[123]];
+                           else {
+                             HI(II[kI[48]] += II[-kI[123]] * kI[33], II[kI[30]] |= II[kI[48]] << II[kI[9]], II[kI[9]] += (II[kI[48]] & kI[35]) > kI[36] ? kI[37] : kI[38]);
+                             do {
+                               HI(II[kI[39]].push(II[kI[30]] & kI[12]), II[kI[30]] >>= kI[11], II[kI[9]] -= kI[11])
+                             } while (II[kI[9]] > kI[25]);
+                             II[kI[48]] = -kI[2]
+                           } return II[kI[48]] > -kI[2] && II[kI[39]].push((II[kI[30]] | II[kI[48]] << II[kI[9]]) & kI[12]), PI(II[kI[39]])
+                     }
+ 
+                     function rI(...iI) {
+ ... (15 more added lines; see GitHub link above)
```

#### 2034. `bundles/bloxd.io/main.js` (Changed code · before: `L30333` → after: `L31007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L31007) · [Before (L30333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L30333)

```diff
-         }, , , , , , , (DD, JD, FD) => {
+         }, , , , , , , , (II, JI, iI) => {
```

#### 2035. `bundles/bloxd.io/main.js` (Changed code · before: `L30336-L30337` → after: `L31011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L31011) · [Before (L30336-L30337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L30336-L30337)

```diff
-             f: () => xD,
-             h: () => dD
+             g: () => gI
```

#### 2036. `bundles/bloxd.io/main.js` (Changed code · before: `L30339-L30340` → after: `L31013-L31014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31013-L31014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L31013-L31014) · [Before (L30339-L30340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L30339-L30340)

```diff
-           var kD = FD(1517),
-             sD = FD(105);
+           var pI = iI(1630),
+             rI = iI(114);
```

#### 2037. `bundles/bloxd.io/main.js` (Changed code · before: `L30348` → after: `L31022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L31022) · [Before (L30348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L30348)

```diff
-             return null !== FD ? FD : Object.values(JD).includes(DD) ? DD : (0, kD.d)(DD, !sD.featureFlags.canSeeRealPlayerNames)
+             return null !== iI ? iI : Object.values(JI).includes(II) ? II : (0, pI.e)(II, !rI.featureFlags.canSeeRealPlayerNames)
```

#### 2038. `bundles/bloxd.io/main.js` (Changed code · before: `L30356` → after: `L31030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L31030) · [Before (L30356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L30356)

```diff
-                 FD[kD] = "object" === typeof sD && null !== sD && "entityName" in sD ? xD(sD.entityName, JD) : String(null !== sD && void 0 !== sD ? sD : "")
+                 iI[pI] = "object" === typeof rI && null !== rI && "entityName" in rI ? EI(rI.entityName, JI) : String(null !== rI && void 0 !== rI ? rI : "")
```

#### 2039. `bundles/bloxd.io/main.js` (Changed code · before: `L30360` → after: `L31034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L31034) · [Before (L30360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L30360)

```diff
-         }, , , , , , , , , (DD, JD, FD) => {
+         }, , , , , , , , (II, JI, iI) => {
```

#### 2040. `bundles/bloxd.io/main.js` (Changed code · before: `L30362` → after: `L31036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L31036) · [Before (L30362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L30362)

```diff
-             d: () => tD,
+             e: () => kI,
```

#### 2041. `bundles/bloxd.io/main.js` (Changed code · before: `L30365-L30367` → after: `L31040-L31041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31040-L31041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L31040-L31041) · [Before (L30365-L30367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L30365-L30367)

```diff
-             p: () => UD,
-             t: () => zD,
-             w: () => jD
+             n: () => uI,
+             o: () => xI
```

#### 2042. `bundles/bloxd.io/main.js` (Changed code · before: `L30369-L30370` → after: `L31043-L31044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31043-L31044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L31043-L31044) · [Before (L30369-L30370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L30369-L30370)

```diff
-           var kD = FD(424),
-             sD = FD(1483);
+           var pI = iI(468),
+             rI = iI(1600);
```

#### 2043. `bundles/bloxd.io/main.js` (Changed code · before: `L30377` → after: `L31051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L31051) · [Before (L30377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L30377)

```diff
-             return `${(0,kD.sc)(kD.qd)}${(0,kD.sc)(kD.td)}${DD}`
+             return `${(0,pI.nc)(pI.hd)}${(0,pI.nc)(pI.ld)}${II}`
```
