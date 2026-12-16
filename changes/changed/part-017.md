# Changed — Bundle Modifications Report (Part 017 / 083)

- **Updated at**: `2026-12-17T00:52 JST`
- **Part**: `17 / 83` (**284** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 016](part-016.md) · [Part 018 →](part-018.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/336.js` (f5x29.8b65fa83 → kqlyxh.90a31328 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/336.js` (162 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4)

#### 14. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L255-L350` → after: `L250-L252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L250-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/336.js#L250-L252) · [Before (L255-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/336.js#L255-L350)

```diff
-         },
-         ND = null === cD || 0 === qD ? null : {
-           px: cD,
-           positionMs: Math.max(0, Math.min(qD, cD)) / qD * VD
-         },
-         aD = null === ND || null === bD ? null : function(DD, JD) {
-           const FD = Math.max(0, Math.min(DD.fps.length - 1, Math.floor(JD / DD.bucketMs))),
-             kD = DD.fps[FD];
-           return null === kD ? null : Math.round(kD)
-         }(bD, ND.positionMs),
-         RD = null !== ND && pD.some((DD => ND.px >= YD(DD.startMs) && ND.px < YD(DD.endMs))),
-         HD = null === ND ? void 0 : UD.find((DD => {
-           var JD;
-           return ND.px >= YD(DD.atMs) - GD && ND.px <= YD(null !== (JD = DD.endMs) && void 0 !== JD ? JD : DD.atMs) + GD
-         })),
-         oD = null === ND ? void 0 : KD.find((DD => ND.px >= YD(DD.startMs) - GD && ND.px <= YD(DD.endMs) + GD));
- ... (80 more removed lines; see GitHub link above)
+           EI(void 0)
+         }))
+       }
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L352-L362` → after: `L254-L272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L254-L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/336.js#L254-L272) · [Before (L352-L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/336.js#L352-L362)

```diff
-     var qD = FD(6986),
-       ID = FD(1447),
-       cD = FD(6774),
-       CD = FD(1875),
-       ZD = FD(1862),
-       VD = FD(1788),
-       bD = FD(9336),
-       TD = FD(7815),
-       iD = FD(7806);
-     const mD = [.5, 1, 2, 4, 8, 16];
-     var KD = FD(43765);
+     const Ri = ["amazonbot", "amazonproductbot", "app.hypefactors.com", "applebot", "archive.org_bot", "awariobot", "backlinksextendedbot", "baiduspider", "bingbot", "bingpreview", "chrome-lighthouse", "dataforseobot", "deepscan", "duckduckbot", "facebookexternal", "facebookcatal … [truncated]
+       Qi = new Map,
+       Ui = function(II) {
+         let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
+         if (!II) return !1;
+         const iI = function(II, JI) {
+             let iI = "";
+             for (let pI = 0; JI.length > pI; pI++) {
+               const II = JI[pI];
+               iI += II.length + ":" + II
+             }
+             return II.length + ":" + II + "|" + JI.length + ":" + iI
+           }(II, JI),
+           pI = Qi.get(iI);
+         if (void 0 !== pI) return pI;
+         const rI = II.toLowerCase(),
+ ... (3 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L364-L373` → after: `L274-L275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L274-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/336.js#L274-L275) · [Before (L364-L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/336.js#L364-L373)

```diff
-     function ED(DD) {
-       const JD = DD.filter((DD => DD.endMs > DD.startMs)).sort(((DD, JD) => DD.startMs - JD.startMs)),
-         FD = [];
-       for (const kD of JD) {
-         const DD = FD.at(-1);
-         void 0 !== DD && kD.startMs <= DD.endMs ? DD.endMs = Math.max(DD.endMs, kD.endMs) : FD.push({
-           ...kD
-         })
-       }
-       return FD
+     function li(II, JI, iI, pI, rI) {
+       return JI > iI && (pI.warn("min cannot be greater than max."), JI = iI), Vi(II) ? II > iI ? (pI.warn(" cannot be  greater than max: " + iI + ". Using max value instead."), iI) : JI > II ? (pI.warn(" cannot be less than min: " + JI + ". Using min value instead."), JI) : II : … [truncated]
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L375` → after: `L277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/336.js#L277) · [Before (L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/336.js#L375)

```diff
-     class YD {
+     var vi = class {
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L377-L388` → after: `L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/336.js#L279) · [Before (L377-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/336.js#L377-L388)

```diff
-         this.xt = void 0, this.durationMs = void 0, this.positionStarts = void 0, this.xt = ED(DD), this.positionStarts = [];
-         let JD = 0;
-         for (const FD of this.xt) this.positionStarts.push(JD), JD += FD.endMs - FD.startMs;
-         this.durationMs = JD
-       }
-       get startMs() {
-         var DD, JD;
-         return null !== (DD = null === (JD = this.xt[0]) || void 0 === JD ? void 0 : JD.startMs) && void 0 !== DD ? DD : 0
-       }
-       get endMs() {
-         var DD, JD;
-         return null !== (DD = null === (JD = this.xt.at(-1)) || void 0 === JD ? void 0 : JD.endMs) && void 0 !== DD ? DD : 0
+         this._buckets = {}, this._onBucketRateLimited = II._onBucketRateLimited, this._bucketSize = li(II.bucketSize, 0, 100, II._logger), this._refillRate = li(II.refillRate, 0, this._bucketSize, II._logger), this._refillInterval = li(II.refillInterval, 0, 864e5, II._logger)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L390-L395` → after: `L281-L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L281-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/336.js#L281-L283) · [Before (L390-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/336.js#L390-L395)

```diff
-       toPosition(DD) {
-         for (let JD = 0; JD < this.xt.length; JD++) {
-           const FD = this.xt[JD];
-           if (DD < FD.endMs) return this.positionStarts[JD] + Math.max(0, DD - FD.startMs)
-         }
-         return this.durationMs
+       _applyRefill(II, JI) {
+         const iI = Math.floor((JI - II.lastAccess) / this._refillInterval);
+         iI > 0 && (II.tokens = Math.min(II.tokens + iI * this._refillRate, this._bucketSize), II.lastAccess = II.lastAccess + iI * this._refillInterval)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L397-L401` → after: `L285-L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L285-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/336.js#L285-L293) · [Before (L397-L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/336.js#L397-L401)

```diff
-       toTime(DD) {
-         const JD = Math.max(0, Math.min(this.durationMs, DD));
-         for (let FD = this.xt.length - 1; FD >= 0; FD--)
-           if (JD >= this.positionStarts[FD]) return this.xt[FD].startMs + (JD - this.positionStarts[FD]);
-         return this.startMs
+       consumeRateLimit(II) {
+         var JI;
+         const iI = Date.now(),
+           pI = String(II);
+         let rI = this._buckets[pI];
+         return rI ? this._applyRefill(rI, iI) : (rI = {
+           tokens: this._bucketSize,
+           lastAccess: iI
+         }, this._buckets[pI] = rI), 0 === rI.tokens || (rI.tokens--, 0 === rI.tokens && (null === (JI = this._onBucketRateLimited) || void 0 === JI || JI.call(this, II)), 0 === rI.tokens)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L403-L404` → after: `L295-L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L295-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/336.js#L295-L296) · [Before (L403-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/336.js#L403-L404)

```diff
-       contains(DD) {
-         return this.xt.some((JD => DD >= JD.startMs && DD < JD.endMs))
+       stop() {
+         this._buckets = {}
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L406-L409` → after: `L298-L404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L298-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/336.js#L298-L404) · [Before (L406-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/336.js#L406-L409)

```diff
-       nextPlayableTime(DD) {
-         for (const JD of this.xt) {
-           if (DD < JD.startMs) return JD.startMs;
-           if (DD < JD.endMs) return DD
+     };
+     const zi = "Mobile",
+       Bi = "Android",
+       Ip = "Tablet",
+       Jp = "Android Tablet",
+       ip = "iPad",
+       pp = "Apple Watch",
+       rp = "Safari",
+       mp = "BlackBerry",
+       Ep = "Samsung Internet",
+       gp = "Chrome",
+       wp = "Chrome iOS",
+       Mp = "Internet Explorer",
+       xp = "Internet Explorer Mobile",
+       kp = "Opera",
+       ep = "Microsoft Edge",
+ ... (91 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L412-L413` → after: `L407-L474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L407-L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/336.js#L407-L474) · [Before (L412-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/336.js#L412-L413)

```diff
-       }
-     }
+       },
+       zp = [
+         [new RegExp("Xbox; Xbox (.*?)[);]", "i"), II => [Hp, II && II[1] || ""]],
+         [new RegExp(Lp, "i"), [Lp, ""]],
+         [new RegExp(Xp, "i"), [Xp, ""]],
+         [Rp, [mp, ""]],
+         [new RegExp(Zp, "i"), (II, JI) => {
+           if (/Phone/.test(JI) || /WPDesktop/.test(JI)) return [Kp, ""];
+           if (new RegExp(zi).test(JI) && !/IEMobile\b/.test(JI)) return ["Windows Mobile", ""];
+           const iI = /Windows NT ([0-9.]+)/i.exec(JI);
+           if (iI && iI[1]) {
+             let II = Qp[iI[1]] || "";
+             return /arm/i.test(JI) && (II = "RT"), [Zp, II]
+           }
+           return [Zp, ""]
+         }],
+ ... (52 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L416` → after: `L477-L486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L477-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/336.js#L477-L486) · [Before (L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/336.js#L416)

```diff
-       return [...DD].sort(((DD, JD) => DD.startMs - JD.startMs))
+       let JI = "";
+       for (let iI = 0; II.length > iI; iI++) {
+         const pI = II.charCodeAt(iI);
+         if (55296 > pI || pI > 56319) JI += 56320 > pI || pI > 57343 ? II[iI] : "\ufffd";
+         else {
+           const pI = II.charCodeAt(iI + 1);
+           56320 > pI || pI > 57343 ? JI += "\ufffd" : (JI += II[iI] + II[iI + 1], iI++)
+         }
+       }
+       return JI
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L420-L465` → after: `L490-L495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L490-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/336.js#L490-L495) · [Before (L420-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/336.js#L420-L465)

```diff
-       let FD = 1 / 0,
-         kD = -1 / 0;
-       const sD = DD => {
-         FD = Math.min(FD, DD), kD = Math.max(kD, DD)
-       };
-       for (const UD of [...DD.videoSegments, ...DD.telemetryChunks]) sD(UD.startMs), sD(UD.endMs);
-       for (const UD of DD.domEvents) sD(JD.toEpoch(UD.timestamp));
-       return FD < kD ? {
-         startMs: FD,
-         endMs: kD
-       } : {
-         startMs: 0,
-         endMs: 0
-       }
-     }
-     class aD {
- ... (30 more removed lines; see GitHub link above)
+       if (!JI) return II;
+       let iI = [];
+       try {
+         iI = Object.keys(JI)
+       } catch (II) {
+         iI = []
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L467-L478` → after: `L497-L502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L497-L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/336.js#L497-L502) · [Before (L467-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/336.js#L467-L478)

```diff
-     }
-     const RD = "bloxd-clock";
-     class HD {
-       constructor(DD) {
-         this.samples = void 0, this.samples = [];
-         for (const FD of DD) {
-           var JD;
-           const DD = FD.data;
-           FD.type === KD.b.Custom && (null === DD || void 0 === DD ? void 0 : DD.tag) === RD && "number" === typeof(null === (JD = DD.payload) || void 0 === JD ? void 0 : JD.epochMs) && this.samples.push({
-             domMs: FD.timestamp,
-             offsetMs: DD.payload.epochMs - FD.timestamp
-           })
+       for (const pI of iI) {
+         let iI;
+         try {
+           iI = JI[pI]
+         } catch (II) {
+           iI = mr
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L480-L483` → after: `L504-L509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L504-L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/336.js#L504-L509) · [Before (L480-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/336.js#L480-L483)

```diff
-         this.samples.sort(((DD, JD) => DD.domMs - JD.domMs))
-       }
-       toEpoch(DD) {
-         return DD + this.offsetAtDom(DD)
+         Object.defineProperty(II, pI, {
+           value: iI,
+           enumerable: !0,
+           writable: !0,
+           configurable: !0
+         })
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L485-L486` → after: `L511-L536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L511-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/336.js#L511-L536) · [Before (L485-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/336.js#L485-L486)

```diff
-       toDom(DD) {
-         return DD - this.offsetAtDom(DD)
+       return II
+     }
+     Date, Date;
+     const wr = 3e5;
+     var Mr = class {
+       record(II) {
+         if ("too-large" === II.kind) return;
+         if ("retry-later" !== II.kind) return void this.reset();
+         if (!II.retryAfterMs) return;
+         const JI = this.isOpen(),
+           iI = Date.now(),
+           pI = Math.min(II.retryAfterMs, wr);
+         if (!JI) return this._installedAt = iI, void(this._until = iI + pI);
+         this._until = Math.max(this._until, Math.min(iI + pI, this._installedAt + wr))
+       }
+       remainingMs() {
+ ... (10 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L488-L496` → after: `L538-L539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L538-L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/336.js#L538-L539) · [Before (L488-L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/336.js#L488-L496)

```diff
-       offsetAtDom(DD) {
-         var JD, FD;
-         let kD = 0,
-           sD = this.samples.length - 1;
-         for (; kD < sD;) {
-           const JD = Math.ceil((kD + sD) / 2);
-           this.samples[JD].domMs <= DD ? kD = JD : sD = JD - 1
-         }
-         return null !== (JD = null === (FD = this.samples[kD]) || void 0 === FD ? void 0 : FD.offsetMs) && void 0 !== JD ? JD : 0
+       constructor() {
+         this._until = 0, this._installedAt = 0
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L510-L535` → after: `L549-L559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L549-L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/336.js#L549-L559) · [Before (L510-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/336.js#L510-L535)

```diff
-     function OD(DD, JD, FD) {
-       return function(DD, JD) {
-         const FD = [];
-         for (const kD of DD) {
-           let DD = kD.startMs;
-           for (const sD of JD) sD.endMs <= DD || sD.startMs >= kD.endMs || (sD.startMs > DD && FD.push({
-             startMs: DD,
-             endMs: sD.startMs
-           }), DD = Math.max(DD, sD.endMs));
-           DD < kD.endMs && FD.push({
-             startMs: DD,
-             endMs: kD.endMs
-           })
-         }
-         return FD
-       }(function(DD) {
- ... (10 more removed lines; see GitHub link above)
+     function kr(II, JI) {
+       const iI = new Error(JI);
+       try {
+         Object.defineProperty(iI, "name", {
+           value: II,
+           writable: !0,
+           enumerable: !0,
+           configurable: !0
+         })
+       } catch (II) {}
+       return iI
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L539-L540` → after: `L563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/336.js#L563) · [Before (L539-L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/336.js#L539-L540)

```diff
-       var JD, FD, kD;
-       return DD.type === KD.b.IncrementalSnapshot ? oD.has(null !== (FD = null === (kD = DD.data) || void 0 === kD ? void 0 : kD.source) && void 0 !== FD ? FD : -1) : DD.type === KD.b.Custom && (null === (JD = DD.data) || void 0 === JD ? void 0 : JD.tag) === gD
+       return II ? II.split("#")[0] : II
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L553-L560` → after: `L567-L570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L567-L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/336.js#L567-L570) · [Before (L553-L560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/336.js#L553-L560)

```diff
-       var JD, FD;
-       const kD = DD.data;
-       if (DD.type !== KD.b.IncrementalSnapshot || (null === kD || void 0 === kD ? void 0 : kD.source) !== KD.d.MouseInteraction) return null;
-       const sD = XD[null !== (JD = kD.type) && void 0 !== JD ? JD : -1],
-         UD = null !== sD && void 0 !== sD ? sD : wD[null !== (FD = kD.type) && void 0 !== FD ? FD : -1];
-       return void 0 === UD ? null : {
-         kind: 1 === kD.pointerType ? "touch" : UD,
-         change: void 0 === sD ? -1 : 1
+       try {
+         return II()
+       } catch (II) {
+         return
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L565-L566` → after: `L603-L607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L603-L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/336.js#L603-L607) · [Before (L565-L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/336.js#L565-L566)

```diff
-       var JD;
-       return DD.type === KD.b.IncrementalSnapshot && (null === (JD = DD.data) || void 0 === JD ? void 0 : JD.source) === KD.d.Scroll
+       return Hr = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(II) {
+         return typeof II
+       } : function(II) {
+         return II && "function" == typeof Symbol && II.constructor === Symbol && II !== Symbol.prototype ? "symbol" : typeof II
+       }, Hr(II)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L570-L601` → after: `L611-L628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L611-L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/336.js#L611-L628) · [Before (L570-L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/336.js#L570-L601)

```diff
-       const kD = [],
-         sD = {},
-         UD = (DD, JD) => {
-           const FD = sD[DD];
-           void 0 !== FD && (kD.push({
-             startMs: FD.sinceMs,
-             endMs: Math.min(JD, FD.sinceMs + 6e4)
-           }), delete sD[DD])
-         };
-       let xD = 0;
-       const dD = DD => {
-         for (; xD < FD.length && FD[xD].startMs <= DD; xD++) UD("mouse", FD[xD].startMs), UD("touch", FD[xD].startMs)
-       };
-       for (const uD of DD) {
-         const DD = JD.toEpoch(uD.timestamp);
-         dD(DD);
- ... (16 more removed lines; see GitHub link above)
+       return (JI = function(II) {
+         var JI = function(II) {
+           if ("object" != Hr(II) || !II) return II;
+           var JI = II[Symbol.toPrimitive];
+           if (void 0 !== JI) {
+             var iI = JI.call(II, "string");
+             if ("object" != Hr(iI)) return iI;
+             throw new TypeError("@@toPrimitive must return a primitive value.")
+           }
+           return String(II)
+         }(II);
+         return "symbol" == Hr(JI) ? JI : JI + ""
+       }(JI)) in II ? Object.defineProperty(II, JI, {
+         value: iI,
+         enumerable: !0,
+         configurable: !0,
+ ... (2 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L605-L621` → after: `L632-L637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L632-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/336.js#L632-L637) · [Before (L605-L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/336.js#L605-L621)

```diff
-       const FD = [];
-       for (const xD of DD)
-         if (xD.type === KD.b.Custom) {
-           var kD;
-           const DD = null === (kD = xD.data) || void 0 === kD ? void 0 : kD.tag,
-             sD = void 0 === DD ? void 0 : lD[DD];
-           void 0 !== sD && FD.push({
-             kind: sD,
-             atMs: JD.toEpoch(xD.timestamp)
-           })
-         } else if (xD.type === KD.b.Plugin) {
-         var sD, UD;
-         const DD = xD.data;
-         "rrweb/console@1" !== (null === DD || void 0 === DD ? void 0 : DD.plugin) || "error" !== (null === (sD = DD.payload) || void 0 === sD ? void 0 : sD.level) && "assert" !== (null === (UD = DD.payload) || void 0 === UD ? void 0 : UD.level) || FD.push({
-           kind: "error",
-           atMs: JD.toEpoch(xD.timestamp)
- ... (1 more removed lines; see GitHub link above)
+       var iI = Object.keys(II);
+       if (Object.getOwnPropertySymbols) {
+         var pI = Object.getOwnPropertySymbols(II);
+         JI && (pI = pI.filter((function(JI) {
+           return Object.getOwnPropertyDescriptor(II, JI).enumerable
+         }))), iI.push.apply(iI, pI)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L625-L708` → after: `L641-L648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L641-L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/336.js#L641-L648) · [Before (L625-L708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/336.js#L625-L708)

```diff
-     const FJ = 3e6;
-     class kJ {
-       constructor(DD, JD) {
-         let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now,
-           kD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : FJ;
-         this.fetchUrls = DD, this.onUrls = JD, this.wallNowMs = FD, this.refreshableAfterMs = kD, this.lastRefreshWallMs = -1 / 0, this.urlsFetchedAtWallMs = void 0, this.inFlight = !1, this.timer = null, this.destroyed = !1, this.urlsFetchedAtWallMs = FD()
-       }
-       get refreshing() {
-         return this.inFlight
-       }
-       request() {
-         if (null === this.fetchUrls || this.destroyed || null !== this.timer || this.inFlight) return;
-         if (this.wallNowMs() - this.urlsFetchedAtWallMs < this.refreshableAfterMs) return;
-         const DD = this.lastRefreshWallMs + 6e4 - this.wallNowMs();
-         DD > 0 ? this.timer = setTimeout((() => {
-           this.timer = null, this.request()
- ... (68 more removed lines; see GitHub link above)
+ 
+     function Zr(II) {
+       for (var JI = 1; arguments.length > JI; JI++) {
+         var iI = null != arguments[JI] ? arguments[JI] : {};
+         JI % 2 ? hr(Object(iI), !0).forEach((function(JI) {
+           qr(II, JI, iI[JI])
+         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(II, Object.getOwnPropertyDescriptors(iI)) : hr(Object(iI)).forEach((function(JI) {
+           Object.defineProperty(II, JI, Object.getOwnPropertyDescriptor(iI, JI))
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L712-L746` → after: `L653-L664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L653-L664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/336.js#L653-L664) · [Before (L712-L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/336.js#L712-L746)

```diff
-     class UJ {
-       constructor(DD, JD, FD, kD) {
-         let sD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
-           UD = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now,
-           xD = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : FJ;
-         this.load = JD, this.onLoaded = FD, this.onFailed = kD, this.chunks = void 0, this.urls = void 0, this.loading = 0, this.merged = xJ([]), this.hidden = [], this.destroyed = !1, this.chunks = [...DD].sort(((DD, JD) => DD.startMs - JD.startMs)).map((DD => ({
-           chunk: DD,
-           status: "idle",
-           attempts: 0,
-           telemetry: null
-         }))), this.urls = new sJ(sD, "telemetry URLs", UD, xD), this.urls.reset(pJ(DD))
-       }
-       get telemetry() {
-         return this.merged
-       }
-       get hiddenRanges() {
- ... (19 more removed lines; see GitHub link above)
+     let Kr, yr, cr, nr;
+ 
+     function Cr(II) {
+       var JI;
+       const iI = globalThis._posthogChunkIds,
+         pI = globalThis._debugIds;
+       if (!iI && !pI) return;
+       const rI = iI ? Object.keys(iI) : [],
+         mI = pI ? Object.keys(pI) : [];
+       if (nr && Fr(iI, rI, yr) && Fr(pI, mI, cr)) return nr;
+       yr = iI ? Zr({}, iI) : void 0, cr = pI ? Zr({}, pI) : void 0, nr = {}, null !== (JI = Kr) && void 0 !== JI || (Kr = {});
+       const EI = (JI, iI) => {
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L748-L750` → after: `L666-L681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L666-L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/336.js#L666-L681) · [Before (L748-L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/336.js#L748-L750)

```diff
-           if (this.loading >= 3) return;
-           const DD = uD.chunk.startMs <= UD ? this.getUrl(uD.chunk) : null;
-           null !== DD && this.startLoad(uD, DD, this.load)
+           const JI = iI[rI];
+           if (!JI) continue;
+           const mI = null == Kr ? void 0 : Kr[rI];
+           if (mI) {
+             nr[mI] = JI;
+             continue
+           }
+           const EI = II(rI);
+           for (let II = EI.length - 1; II >= 0; II--) {
+             var pI;
+             const iI = null === (pI = EI[II]) || void 0 === pI ? void 0 : pI.filename;
+             if (iI) {
+               nr[iI] = JI, Kr[rI] = iI;
+               break
+             }
+           }
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L752-L757` → after: `L683-L706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L683-L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/336.js#L683-L706) · [Before (L752-L757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/336.js#L752-L757)

```diff
-       }
-       replaceUrls(DD) {
-         this.urls.reset(pJ(DD));
-         for (const JD of this.chunks) {
-           const FD = DD.find((DD => DD.startMs === JD.chunk.startMs && DD.endMs === JD.chunk.endMs));
-           void 0 !== FD && (JD.chunk = FD, "failed" === JD.status && (JD.status = "idle"))
+       };
+       return pI && EI(mI, pI), iI && EI(rI, iI), nr
+     }
+ 
+     function Fr(II, JI, iI) {
+       return II && iI ? JI.length === Object.keys(iI).length && JI.every((JI => II[JI] === iI[JI])) : II === iI
+     }
+     var Nr = class {
+       constructor(II, JI) {
+         let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
+         this.coercers = II, this.stackParser = JI, this.modifiers = iI
+       }
+       buildFromUnknown(II) {
+         let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+         const iI = JI && JI.mechanism || {
+             handled: !0,
+ ... (8 more added lines; see GitHub link above)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L760-L761` → after: `L709-L714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L709-L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/336.js#L709-L714) · [Before (L760-L761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/336.js#L760-L761)

```diff
-       destroy() {
-         this.destroyed = !0, this.urls.destroy()
+       modifyFrames(II) {
+         var JI = this;
+         return Yi((function*() {
+           for (const iI of II) iI.stacktrace && iI.stacktrace.frames && Zi(iI.stacktrace.frames) && (iI.stacktrace.frames = yield JI.applyModifiers(iI.stacktrace.frames));
+           return II
+         }))()
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L763` → after: `L716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/336.js#L716) · [Before (L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/336.js#L763)

```diff
-       getUrl(DD) {
+       coerceFallback(II) {
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L765-L767` → after: `L718-L723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L718-L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/336.js#L718-L723) · [Before (L765-L767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/336.js#L765-L767)

```diff
-         if (void 0 === DD.sequence) return null !== (JD = DD.url) && void 0 !== JD ? JD : null;
-         const FD = this.urls.get(DD.sequence);
-         return "string" === typeof FD ? null : FD.url
+         return {
+           type: "Error",
+           value: "Unknown error",
+           stack: null === (JI = II.syntheticException) || void 0 === JI ? void 0 : JI.stack,
+           synthetic: !0
+         }
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L769-L776` → after: `L725-L735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L725-L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/336.js#L725-L735) · [Before (L769-L776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/336.js#L769-L776)

```diff
-       startLoad(DD, JD, FD) {
-         DD.status = "loading", DD.attempts++, this.loading++, FD(JD).then((JD => {
-           this.destroyed || (DD.status = "loaded", DD.telemetry = JD, this.merge(), this.onLoaded())
-         })).catch((JD => {
-           this.destroyed || (console.error(`Failed to load replay telemetry for ${DD.chunk.startMs}-${DD.chunk.endMs}.`, JD), DD.status = DD.attempts < 2 ? "idle" : "failed", this.onFailed())
-         })).finally((() => {
-           this.loading--
-         }))
+       parseStacktrace(II, JI) {
+         var iI;
+         let pI, rI;
+         if (null != II.cause && (pI = this.parseStacktrace(II.cause, JI)), "" != II.stack && null != II.stack) try {
+           rI = this.applyChunkIds(this.stackParser(II.stack, II.synthetic ? JI.skipFirstLines : 0), JI.chunkIdMap)
+         } catch (II) {}
+         return Zr(Zr({}, II), {}, {
+           cause: pI,
+           stack: rI,
+           errors: null === (iI = II.errors) || void 0 === iI ? void 0 : iI.map((II => this.parseStacktrace(II, JI)))
+         })
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L778-L804` → after: `L737-L860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L737-L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/336.js#L737-L860) · [Before (L778-L804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/336.js#L778-L804)

```diff
-       merge() {
-         const DD = function(DD) {
-           const JD = [];
-           let FD = !1;
-           for (const kD of DD) {
-             const DD = JD.at(-1);
-             if (null === kD.telemetry) {
-               FD = !1;
-               continue
-             }
-             const sD = dJ(kD.telemetry, kD.chunk);
-             void 0 !== DD && FD && kD.chunk.startMs <= DD.endMs + 1e3 ? (DD.telemetry.push(sD), DD.endMs = kD.chunk.endMs) : (JD.push({
-               telemetry: [sD],
-               endMs: kD.chunk.endMs
-             }), FD = !0)
-           }
- ... (11 more removed lines; see GitHub link above)
+       applyChunkIds(II, JI) {
+         return II.map((II => (II.filename && JI && (II.chunk_id = JI[II.filename]), II)))
+       }
+       applyCoercers(II, JI) {
+         for (const iI of this.coercers)
+           if (iI.match(II)) return iI.coerce(II, JI);
+         return this.coerceFallback(JI)
+       }
+       applyModifiers(II) {
+         var JI = this;
+         return Yi((function*() {
+           let iI = II;
+           for (const II of JI.modifiers) iI = yield II(iI);
+           return iI
+         }))()
+       }
+ ... (108 more added lines; see GitHub link above)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L806-L814` → after: `L862-L885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L862-L885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/336.js#L862-L885) · [Before (L806-L814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/336.js#L806-L814)

```diff
-             of DD.events) "hidden" === UD && null === kD ? kD = sD : "visible" === UD && null !== kD && (FD.push({
-             startMs: kD,
-             endMs: sD
-           }), kD = null);
-           return null !== kD && FD.push({
-             startMs: kD,
-             endMs: JD
-           }), ED(FD)
-         }(DD.telemetry, DD.endMs)))
+             return Zr(Zr({}, DI), {}, {
+               errors: XI
+             })
+           },
+           xI = function(iI) {
+             let pI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+             return Zr(Zr({}, JI), {}, {
+               syntheticException: 0 == iI ? JI.syntheticException : void 0,
+               mechanism: 0 == iI ? II : {},
+               apply(II) {
+                 const JI = uI(II, iI, pI + 1);
+                 if (!JI) throw MI;
+                 return JI
+               },
+               next: II => uI(II, iI + 1)
+             })
+ ... (8 more added lines; see GitHub link above)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L819-L825` → after: `L951-L965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L951-L965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/336.js#L951-L965) · [Before (L819-L825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/336.js#L819-L825)

```diff
-       return {
-         inputRecorded: DD.some((DD => DD.keys.length > 0)),
-         frames: DD.flatMap((DD => DD.frames)),
-         states: DD.flatMap((DD => DD.states)),
-         events: DD.flatMap((DD => DD.events)),
-         actions: DD.flatMap((DD => DD.actions)),
-         keys: DD.flatMap((DD => DD.keys))
+       for (let JI = 1; 10 >= JI; JI++) {
+         const iI = II.length - 2 * JI;
+         if (0 > iI) break;
+         let pI = !0;
+         for (let rI = 0; JI > rI; rI++)
+           if (!ar(II[iI + rI], II[iI + JI + rI])) {
+             pI = !1;
+             break
+           } if (pI) {
+           for (let pI = 0; JI > pI; pI++) II[iI + pI] = II[iI + JI + pI];
+           return II.length = iI + JI, {
+             start: iI,
+             length: JI
+           }
+         }
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L830-L839` → after: `L970-L972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L970-L972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/336.js#L970-L972) · [Before (L830-L839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/336.js#L830-L839)

```diff
-       const {
-         actions: FD
-       } = DD;
-       return !DD.inputRecorded || FD.length > 0 && FD[0].atMs <= JD.startMs + 1 ? DD : {
-         ...DD,
-         actions: [{
-           atMs: JD.startMs,
-           bits: 0
-         }, ...FD]
-       }
+       const iI = JI.start + JI.length,
+         pI = Qr(II, JI);
+       pI && II.splice(iI + pI === II.length ? iI : JI.start, pI)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L843-L850` → after: `L976-L978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L976-L978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/336.js#L976-L978) · [Before (L843-L850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/336.js#L843-L850)

```diff
-       const FD = DD.actions.at(-1);
-       return void 0 === FD || 0 === FD.bits ? DD : {
-         ...DD,
-         actions: [...DD.actions, {
-           atMs: JD,
-           bits: 0
-         }]
-       }
+       let iI = JI.start;
+       for (; iI > 0 && ar(II[iI - 1], II[iI - 1 + JI.length]);) iI--;
+       return JI.start - iI
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L853-L863` → after: `L981-L985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L981-L985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/336.js#L981-L985) · [Before (L853-L863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/336.js#L853-L863)

```diff
-     function pJ(DD) {
-       return DD.flatMap((DD => {
-         let {
-           sequence: JD,
-           url: FD
-         } = DD;
-         return void 0 === JD || void 0 === FD ? [] : [{
-           sequence: JD,
-           url: FD
-         }]
-       }))
+     function Qr(II, JI) {
+       const iI = JI.start + JI.length;
+       let pI = iI;
+       for (; II.length > pI && ar(II[pI], II[pI - JI.length]);) pI++;
+       return pI - iI
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L867` → after: `L989-L992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L989-L992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/336.js#L989-L992) · [Before (L867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/336.js#L867)

```diff
-       return DD < JD.startMs ? JD.startMs - DD : DD > JD.endMs ? 2 * (DD - JD.endMs) : 0
+       const iI = JI[0];
+       let pI = II.length - (iI ? Rr(II, iI) : 0);
+       for (const rI of JI) pI -= Qr(II, rI);
+       return pI
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L869-L900` → after: `L994-L999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L994-L999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/336.js#L994-L999) · [Before (L869-L900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/336.js#L869-L900)

```diff
-     class jJ {
-       constructor(DD, JD, FD, kD) {
-         this.data = DD, this.domClock = JD, this.timeline = FD, this.options = kD, this.telemetry = void 0, this.activity = null, this.markerList = [], this.inactiveRangeList = [], this.videoGapRanges = [], this.telemetry = new UJ(DD.telemetryChunks, kD.loadTelemetryChunk, (() => … [truncated]
-           this.rebuild()
-         }), kD.onTelemetryFailed, kD.telemetryUrls), this.rebuild()
-       }
-       get markers() {
-         return this.markerList
-       }
-       get inactiveRanges() {
-         return this.inactiveRangeList
-       }
-       get videoGaps() {
-         return this.videoGapRanges
-       }
-       get frames() {
- ... (16 more removed lines; see GitHub link above)
+ 
+     function lr(II, JI, iI) {
+       for (let pI = 0; II.length > pI; pI++) {
+         const rI = II[(JI + pI) % II.length],
+           mI = II[(iI + pI) % II.length];
+         if (rI !== mI) return mI > rI
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L902-L903` → after: `L1001-L1093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1001-L1093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/336.js#L1001-L1093) · [Before (L902-L903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/336.js#L902-L903)

```diff
-       isHiddenAt(DD) {
-         return this.telemetry.hiddenRanges.some(tJ(DD))
+       return !1
+     }
+     var vr = class {
+         match(II) {
+           return this.isDOMException(II) || this.isDOMError(II)
+         }
+         coerce(II, JI) {
+           const iI = Ci(II.stack);
+           return {
+             type: this.getType(II),
+             value: this.getValue(II),
+             stack: iI ? II.stack : void 0,
+             cause: II.cause ? JI.next(II.cause) : void 0,
+             synthetic: !1
+           }
+         }
+ ... (77 more added lines; see GitHub link above)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L905-L906` → after: `L1095-L1103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1095-L1103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/336.js#L1095-L1103) · [Before (L905-L906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/336.js#L905-L906)

```diff
-       isVideoGapAt(DD) {
-         return this.videoGapRanges.some(tJ(DD))
+       coerce(II, JI) {
+         var iI;
+         const [pI, rI] = this.getInfos(II);
+         return {
+           type: null != pI ? pI : "Error",
+           value: null != rI ? rI : II,
+           stack: null === (iI = JI.syntheticException) || void 0 === iI ? void 0 : iI.stack,
+           synthetic: !0
+         }
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L908-L960` → after: `L1105-L1109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1105-L1109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/336.js#L1105-L1109) · [Before (L908-L960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/336.js#L908-L960)

```diff
-       rebuild() {
-         const DD = this.telemetry.telemetry,
-           JD = this.telemetry.hiddenRanges;
-         var FD, kD;
-         this.videoGapRanges = OD(DD.frames, this.data.videoSegments, JD), null !== this.activity && (FD = this.activity.hidden, kD = JD, FD.length === kD.length && FD.every(((DD, JD) => DD.startMs === kD[JD].startMs && DD.endMs === kD[JD].endMs))) || (this.activity = {
-           hidden: JD,
-           xt: DJ(this.data.domEvents, this.domClock, JD)
-         }), this.inactiveRangeList = function(DD, JD, FD, kD) {
-           const sD = [...JD];
-           if (DD.length > 0) {
-             let JD = FD.startMs;
-             for (const UD of [...DD, {
-                 startMs: FD.endMs,
-                 endMs: FD.endMs
-               }]) {
-               const DD = UD.startMs - 1e3;
- ... (37 more removed lines; see GitHub link above)
+       getInfos(II) {
+         let JI = "Error",
+           iI = II;
+         const pI = II.match(Im);
+         return pI && (JI = pI[1], iI = pI[2]), [JI, iI]
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L962` → after: `L1111-L1112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1111-L1112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/336.js#L1111-L1112) · [Before (L962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/336.js#L962)

```diff
-     }
+     };
+     const im = ["fatal", "error", "warning", "log", "info", "debug"];
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L965` → after: `L1115-L1122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1115-L1122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/336.js#L1115-L1122) · [Before (L965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/336.js#L965)

```diff
-       return JD => DD >= JD.startMs && DD < JD.endMs
+       let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 40;
+       const iI = Object.keys(II);
+       if (iI.sort(), !iI.length) return "[object has no keys]";
+       for (let pI = iI.length; pI > 0; pI--) {
+         const II = iI.slice(0, pI).join(", ");
+         if (JI >= II.length) return pI === iI.length ? II : II.length > JI ? `${II.slice(0,JI)}...` : II
+       }
+       return ""
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L967-L976` → after: `L1124-L1136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1124-L1136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/336.js#L1124-L1136) · [Before (L967-L976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/336.js#L967-L976)

```diff
-     class eJ {
-       constructor() {
-         this.addedAt = new Map, this.settleQueued = !1, this.plugin = {
-           handler: (DD, JD, FD) => {
-             let {
-               replayer: kD
-             } = FD;
-             this.record(DD), JD && !this.settleQueued && (this.settleQueued = !0, queueMicrotask((() => {
-               this.settleQueued = !1, this.settle(kD)
-             })))
+     var rm = class {
+         match(II) {
+           return "object" == typeof II && null !== II
+         }
+         coerce(II, JI) {
+           var iI, pI;
+           const rI = this.getErrorPropertyFromObject(II);
+           return rI ? JI.apply(rI) : {
+             type: this.getType(II),
+             value: this.getValue(II),
+             stack: null !== (iI = this.getStack(II)) && void 0 !== iI ? iI : null === (pI = JI.syntheticException) || void 0 === pI ? void 0 : pI.stack,
+             level: this.isSeverityLevel(II.level) ? II.level : "error",
+             synthetic: !0
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L979-L990` → after: `L1139-L1147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1139-L1147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/336.js#L1139-L1147) · [Before (L979-L990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/336.js#L979-L990)

```diff
-       }
-       settle(DD) {
-         const JD = DD.iframe.contentDocument;
-         if (null === JD || void 0 === JD || !JD.documentElement.classList.contains("rrweb-paused")) return;
-         const FD = DD.getMetaData().startTime + DD.getCurrentTime();
-         ! function(DD, JD, FD, kD) {
-           for (const sD of DD) {
-             const DD = sD.effect,
-               UD = FD.get(JD.getId(DD.target)),
-               xD = void 0 === UD ? 1 / 0 : kD - UD,
-               dD = Math.min(Math.max(xD, Number(sD.currentTime)), Number(DD.getComputedTiming().endTime));
-             Number.isFinite(dD) && (sD.currentTime = dD)
+         getType(II) {
+           if (ti(II)) return II.constructor.name;
+           const JI = "name" in II ? II.name : void 0;
+           return Ci(JI) && !Fi(JI) ? JI : "Error"
+         }
+         getValue(II) {
+           if ("name" in II && "string" == typeof II.name) {
+             let JI = `'${II.name}' captured as exception`;
+             return "message" in II && "string" == typeof II.message && (JI += ` with message: '${II.message}'`), JI
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L992-L998` → after: `L1149-L1167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1149-L1167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/336.js#L1149-L1167) · [Before (L992-L998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/336.js#L992-L998)

```diff
-         }(JD.getAnimations(), DD.getMirror(), this.addedAt, FD)
-       }
-       record(DD) {
-         if (DD.type === KD.b.FullSnapshot) this.addedAt.clear();
-         else if (DD.type === KD.b.IncrementalSnapshot && DD.data.source === KD.d.Mutation) {
-           for (const {
-               id: JD
+           if ("message" in II && "string" == typeof II.message) return II.message;
+           const JI = this.getObjectClassName(II);
+           return `${JI&&"Object"!==JI?`'${JI}'`:"Object"} captured as exception with keys: ${pm(II)}`
+         }
+         isSeverityLevel(II) {
+           return Ci(II) && !Fi(II) && im.indexOf(II) >= 0
+         }
+         getStack(II) {
+           try {
+             return Ci(II.stacktrace) && II.stacktrace.length > 0 ? II.stacktrace : Ci(II.stack) && II.stack.length > 0 ? II.stack : void 0
+           } catch (II) {
+             return
+           }
+         }
+         getErrorPropertyFromObject(II) {
+           for (const JI in II)
+ ... (3 more added lines; see GitHub link above)
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1000-L1002` → after: `L1169-L1279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1169-L1279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/336.js#L1169-L1279) · [Before (L1000-L1002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/336.js#L1000-L1002)

```diff
-             of DD.data.removes) this.addedAt.delete(JD);
-           for (const {
-               node: JD
+         }
+         getObjectClassName(II) {
+           try {
+             const JI = Object.getPrototypeOf(II);
+             return JI ? JI.constructor.name : void 0
+           } catch (II) {
+             return
+           }
+         }
+       },
+       mm = class {
+         match(II) {
+           return ti(II)
+         }
+         coerce(II, JI) {
+           var iI;
+ ... (95 more added lines; see GitHub link above)
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1004` → after: `L1281-L1310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1281-L1310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/336.js#L1281-L1310) · [Before (L1004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/336.js#L1004)

```diff
-             of DD.data.adds) this.addedAt.set(JD.id, DD.timestamp)
+           } catch (II) {
+             return
+           }
+         }(II);
+         if (!JI) return;
+         const iI = function(II) {
+           if ("u" > typeof TextEncoder) return (new TextEncoder).encode(II).length;
+           const JI = encodeURIComponent(II);
+           let iI = 0;
+           for (let pI = 0; JI.length > pI; pI++) "%" === JI[pI] ? (iI += 1, pI += 2) : iI += 1;
+           return iI
+         }(JI.json);
+         iI > this._config.max_bytes || (this._entries.push({
+           step: JI.step,
+           bytes: iI
+         }), this._totalBytes += iI, this._trimToMaxBytes())
+ ... (14 more added lines; see GitHub link above)
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1007-L1018` → after: `L1313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/336.js#L1313) · [Before (L1007-L1018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/336.js#L1007-L1018)

```diff
-     }
-     const yJ = new Set(["src", "href", "xlink:href", "poster", "data", "background", "lowsrc", "dynsrc", "manifest", "icon", "action", "formaction", "ping", "codebase", "archive", "longdesc", "rr_src", "rr_dataurl"]),
-       hJ = new Set(["srcset", "imagesrcset"]),
-       rJ = new Set(["to", "from", "by", "values"]),
-       GJ = new Set(["srcdoc", "http-equiv", "attributionsrc"]),
-       BJ = /url\(\s*(?:"([^"]*)"|'([^']*)'|([^"')\s]*))\s*\)|@import\s*(?:"([^"]*)"|'([^']*)')|"\s*((?:[a-z][a-z\d+.-]*:|\/\/)[^"]*)"|'\s*((?:[a-z][a-z\d+.-]*:|\/\/)[^']*)'/gi,
-       LJ = /url\(|@import|image-set|\\|["']\s*(?:[a-z][a-z\d+.-]*:|\/\/)/i,
-       SJ = /\\(?:([\da-f]{1,6})\s?|(.))/gis,
-       fJ = /url\(|@import(?!\s*"")|\/\\|\\[/\\]/i,
-       nJ = /^(?:[a-z][a-z\d+.-]*:|\/\/|\\\\)/i,
-       qJ = /^data:image\/(?!svg)/i,
-       IJ = "about:invalid";
+     };
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1021-L1027` → after: `L1316-L1321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1316-L1321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/336.js#L1316-L1321) · [Before (L1021-L1027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/336.js#L1021-L1027)

```diff
-       let {
-         hosts: FD
-       } = JD, kD = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-       const sD = DD.trim();
-       if (/[\\\u0000-\u001f]/.test(sD)) return !1;
-       if (!nJ.test(sD)) return !0;
-       let UD;
+       if (!Vi(II) || 1 / 0 === II || -1 / 0 === II) return JI;
+       const iI = Math.floor(II);
+       return 0 > iI ? JI : iI
+     }
+     const Dm = II => {
+       if ("string" != typeof II) return II;
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1029-L1031` → after: `L1323-L1325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1323-L1325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/336.js#L1323-L1325) · [Before (L1029-L1031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/336.js#L1029-L1031)

```diff
-         UD = new URL(sD.startsWith("//") ? `https:${sD}` : sD)
-       } catch {
-         return !1
+         return JSON.parse(II)
+       } catch (rI) {
+         return II
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1033-L1034` → after: `L1327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/336.js#L1327) · [Before (L1033-L1034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/336.js#L1033-L1034)

```diff
-       return "data:" === UD.protocol ? kD ? "text/css" !== sD.slice(5).split(/[,;]/)[0].trim().toLowerCase() : qJ.test(sD) : "blob:" === UD.protocol || ("http:" === UD.protocol || "https:" === UD.protocol) && FD.some((DD => UD.hostname === DD || UD.hostname.endsWith(`.${DD}`)))
-     }
+     };
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1036-L1042` → after: `L1329-L1330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1329-L1330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/336.js#L1329-L1330) · [Before (L1036-L1042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/336.js#L1036-L1042)

```diff
-     function CJ(DD, JD) {
-       return DD.replace(BJ, (function(DD) {
-         for (var FD = arguments.length, kD = new Array(FD > 1 ? FD - 1 : 0), sD = 1; sD < FD; sD++) kD[sD - 1] = arguments[sD];
-         if (cJ(kD.slice(0, 7).find((DD => "string" === typeof DD)), JD, !0)) return DD;
-         const UD = DD.slice(0, 4).toLowerCase();
-         return "url(" === UD ? `url("${IJ}")` : "@imp" === UD ? `@import "${IJ}"` : `"${IJ}"`
-       }))
+     function Lm(II) {
+       return "string" == typeof II || II
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1046` → after: `L1334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/336.js#L1334) · [Before (L1046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/336.js#L1046)

```diff
-       return fJ.test(DD.replace(BJ, '""'))
+       return "string" == typeof II ? II : void 0
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1049-L1060` → after: `L1372-L1412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1372-L1412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/336.js#L1372-L1412) · [Before (L1049-L1060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/336.js#L1049-L1060)

```diff
-     function VJ(DD) {
-       let JD = "between";
-       for (let FD = 0; FD < DD.length; FD++) {
-         const kD = DD[FD];
-         if ("/" === kD && "*" === DD[FD + 1]) {
-           if (FD = DD.indexOf("*/", FD + 2), -1 === FD) return "open";
-           FD++, JD = "between"
-         } else if ('"' === kD || "'" === kD) {
-           for (FD++; FD < DD.length && DD[FD] !== kD && !/[\n\r\f]/.test(DD[FD]); FD++) "\\" === DD[FD] && FD++;
-           if (FD >= DD.length) return "open";
-           JD = "token"
-         } else "\\" === kD ? (FD++, JD = "token") : ";" === kD || "{" === kD || "}" === kD ? JD = "between" : /\s/.test(kD) || (JD = "token")
+     function Fm() {
+       return Fm = Yi((function*(II) {
+         let JI = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
+           iI = arguments.length > 2 ? arguments[2] : void 0;
+         try {
+           const JI = (new TextEncoder).encode(II),
+             iI = new globalThis.CompressionStream("gzip"),
+             rI = iI.writable.getWriter(),
+             mI = rI.write(JI).then((() => rI.close())).catch((pI = Yi((function*(II) {
+               try {
+                 yield rI.abort(II)
+               } catch (II) {}
+               throw II
+             })), function(II) {
+               return pI.apply(this, arguments)
+             })),
+ ... (25 more added lines; see GitHub link above)
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1065-L1072` → after: `L1442-L1445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1442-L1445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/336.js#L1442-L1445) · [Before (L1065-L1072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/336.js#L1065-L1072)

```diff
-     function bJ(DD, JD) {
-       const FD = CJ(DD, JD);
-       if (ZJ(FD) || "open" === VJ(FD)) return "";
-       if (!FD.includes("\\")) return FD;
-       const kD = function(DD) {
-         return DD.replace(SJ, ((DD, JD, FD) => void 0 !== JD ? String.fromCodePoint(Math.min(parseInt(JD, 16), 1114111)) : null !== FD && void 0 !== FD ? FD : ""))
-       }(FD);
-       return CJ(kD, JD) !== kD || ZJ(kD) ? "" : FD
+     function pE(II) {
+       return function(II) {
+         return fm.test(II)
+       }(II) || Om.test(II) || Ym.test(II)
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1075-L1077` → after: `L1448-L1449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1448-L1449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/336.js#L1448-L1449) · [Before (L1075-L1077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/336.js#L1075-L1077)

```diff
-     function TJ(DD, JD) {
-       const FD = LJ.test(DD) ? bJ(DD, JD) : DD;
-       return FD.split("/* rr_split */").every((DD => "between" === VJ(DD))) ? FD : ""
+     function rE(II) {
+       return II.split("&", 129).length > 128
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1081-L1093` → after: `L1453-L1470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1453-L1470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/336.js#L1453-L1470) · [Before (L1081-L1093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/336.js#L1081-L1093)

```diff
-       if ("string" === typeof JD) {
-         const kD = DD.toLowerCase();
-         if (GJ.has(kD)) return null;
-         if (hJ.has(kD)) return function(DD, JD) {
-           return DD.split(",").every((DD => {
-             const FD = DD.trim().split(/\s+/)[0];
-             return void 0 === FD || "" === FD || cJ(FD, JD)
-           }))
-         }(JD, FD) ? JD : null;
-         if (rJ.has(kD)) {
-           return JD.split(";").every((DD => cJ(DD, FD))) ? iJ("", JD, FD) : null
-         }
-         return yJ.has(kD) ? cJ(JD, FD) ? JD : null : "_csstext" === kD ? TJ(JD, FD) : LJ.test(JD) ? bJ(JD, FD) : JD
+       return pE(II) || JI.includes(";") && function(II) {
+         return II.split(";").some((II => pE(II.split("=", 1)[0])))
+       }(JI) ? Am : Sm.test(JI) ? iI ? xE(JI, {
+         allowNestedUrls: !1,
+         stripPunctuation: !0
+       }) : Am : JI
+     }
+ 
+     function EE(II, JI) {
+       const iI = new URLSearchParams;
+       let pI = !1,
+         rI = !1;
+       for (const [mI, EI] of new URLSearchParams(II)) {
+         const II = kE(mI),
+           gI = kE(EI);
+         pI || (pI = II !== mI || gI !== EI);
+ ... (2 more added lines; see GitHub link above)
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1095-L1108` → after: `L1472-L1475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1472-L1475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/336.js#L1472-L1475) · [Before (L1095-L1108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/336.js#L1095-L1108)

```diff
-       if (Array.isArray(JD)) return JD.map((DD => iJ("", DD, FD)));
-       if (null !== JD && "object" === typeof JD) {
-         const kD = "style" === DD.toLowerCase(),
-           sD = {};
-         for (const [DD, xD] of Object.entries(JD)) sD[DD] = iJ(kD ? "" : DD, xD, FD);
-         const {
-           id: UD
-         } = sD;
-         if ("number" === typeof UD && FD.styleTextIds.has(UD))
-           for (const DD of ["textContent", "value"]) {
-             const JD = sD[DD];
-             "string" === typeof JD && (sD[DD] = TJ(JD, FD))
-           }
-         return sD
+       return {
+         changed: pI,
+         lastFieldSensitive: rI,
+         serialized: iI.toString()
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1114-L1118` → after: `L1480-L1482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1480-L1482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/336.js#L1480-L1482) · [Before (L1114-L1118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/336.js#L1114-L1118)

```diff
-       const FD = (DD, kD) => {
-         if (null === DD || "object" !== typeof DD) return;
-         const sD = DD;
-         if (JD(sD, kD), Array.isArray(sD.childNodes))
-           for (const JD of sD.childNodes) FD(JD, sD.id)
+       if (!II.includes("=")) return {
+         value: wE(II, JI),
+         lastFieldSensitive: !1
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1120-L1124` → after: `L1484-L1487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1484-L1487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/336.js#L1484-L1487) · [Before (L1120-L1124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/336.js#L1120-L1124)

```diff
-       for (const kD of DD) {
-         const DD = kD.data;
-         if (kD.type === KD.b.FullSnapshot) FD(null === DD || void 0 === DD ? void 0 : DD.node, null);
-         else if (kD.type === KD.b.IncrementalSnapshot && Array.isArray(null === DD || void 0 === DD ? void 0 : DD.adds))
-           for (const JD of DD.adds) FD(null === JD || void 0 === JD ? void 0 : JD.node, null === JD || void 0 === JD ? void 0 : JD.parentId)
+       const iI = EE(II, JI);
+       return {
+         value: iI.changed ? iI.serialized : II,
+         lastFieldSensitive: iI.lastFieldSensitive
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1128-L1147` → after: `L1491-L1495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1491-L1495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/336.js#L1491-L1495) · [Before (L1128-L1147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/336.js#L1128-L1147)

```diff
-     function KJ(DD) {
-       const JD = new Set,
-         FD = [];
-       mJ(DD, ((DD, kD) => {
-         let {
-           id: sD,
-           tagName: UD
-         } = DD;
-         "number" === typeof sD && ("string" === typeof UD && "style" === UD.toLowerCase() && JD.add(sD), FD.push({
-           id: sD,
-           parentId: kD
-         }))
-       }));
-       const kD = new Set;
-       for (const {
-           id: sD,
- ... (4 more removed lines; see GitHub link above)
+     function wE(II, JI) {
+       return JI ? xE(II, {
+         allowNestedUrls: !1,
+         stripPunctuation: !0
+       }) : Sm.test(II) ? Am : II
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1176-L1180` → after: `L1498-L1499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1498-L1499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/336.js#L1498-L1499) · [Before (L1176-L1180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/336.js#L1176-L1180)

```diff
-     function gJ(DD) {
-       const JD = DD.attributes,
-         FD = null === JD || void 0 === JD ? void 0 : JD.rel,
-         kD = null === JD || void 0 === JD ? void 0 : JD.href;
-       return "link" === DD.tagName && "string" === typeof FD && FD.toLowerCase().split(/\s+/).includes("stylesheet") && "string" === typeof kD ? kD : null
+     function ME(II, JI, iI) {
+       return "#" === II ? !JI.fragment && (JI.fragment = !0) : "?" === II && (JI.fragment ? "=" !== iI && !JI.fragmentQuery && (JI.fragmentQuery = !0) : !JI.query && (JI.query = !0))
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1183-L1197` → after: `L1502-L1535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1502-L1535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/336.js#L1502-L1535) · [Before (L1183-L1197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/336.js#L1183-L1197)

```diff
-     function vJ(DD) {
-       const JD = new Map;
-       mJ(DD, (DD => {
-         const FD = gJ(DD);
-         null !== FD && JD.set(DD.id, FD)
-       }));
-       const FD = new Map;
-       for (const sD of DD) {
-         const DD = sD.data;
-         if (sD.type === KD.b.IncrementalSnapshot && (null === DD || void 0 === DD ? void 0 : DD.source) === KD.d.Mutation)
-           for (const sD of null !== (kD = DD.attributes) && void 0 !== kD ? kD : []) {
-             var kD;
-             const DD = sD.attributes._cssText,
-               UD = JD.get(sD.id);
-             "string" !== typeof DD || void 0 === UD || FD.has(UD) || FD.set(UD, DD)
+     function uE(II, JI) {
+       var iI;
+       if (II.length > 8192 && dm.test(II)) return Am;
+       const {
+         address: pI,
+         suffix: rI
+       } = JI.stripPunctuation ? function(II) {
+         let JI = II.length;
+         for (; JI > 0 && ".,;:!?)]}'".includes(II[JI - 1]);) JI--;
+         return {
+           address: II.slice(0, JI),
+           suffix: II.slice(JI)
+         }
+       }(II) : {
+         address: II,
+         suffix: ""
+ ... (18 more added lines; see GitHub link above)
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1199-L1200` → after: `L1537-L1552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1537-L1552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/336.js#L1537-L1552) · [Before (L1199-L1200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/336.js#L1199-L1200)

```diff
-       }
-       return FD
+         }(mI.hash);
+       if (rE(EI) || rE(wI.head) || rE(null !== (iI = wI.tail) && void 0 !== iI ? iI : "")) return Am + rI;
+       let MI = !1;
+       (mI.username || mI.password) && (mI.username = Am, mI.password = "", MI = !0);
+       const uI = EE(EI, JI.allowNestedUrls);
+       uI.changed && (mI.search = uI.serialized, MI = !0);
+       const xI = gE(wI.head, JI.allowNestedUrls),
+         kI = null === wI.tail ? null : (eI = wI.tail, xI.lastFieldSensitive ? {
+           value: "" === eI ? "" : Am,
+           lastFieldSensitive: !0
+         } : gE(eI, JI.allowNestedUrls));
+       var eI;
+       const PI = null === kI ? xI.value : `${xI.value}?${kI.value}`;
+       PI !== mI.hash.slice(1) && (mI.hash = PI, MI = !0);
+       const DI = gI ? null != kI ? kI : xI : uI;
+       return (MI ? kE(mI.toString()) : pI) + (DI.lastFieldSensitive ? "" : rI)
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1203-L1206` → after: `L1555-L1556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1555-L1556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/336.js#L1555-L1556) · [Before (L1203-L1206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/336.js#L1203-L1206)

```diff
-     function PJ(DD, JD, FD) {
-       var kD;
-       if ("string" === typeof DD) {
-         if (!JD) return DD;
+     function xE(II, JI) {
+       return II.replace(sm, (iI => function(II, JI) {
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1208` → after: `L1558-L1574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1558-L1574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/336.js#L1558-L1574) · [Before (L1208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/336.js#L1208)

```diff
-           return DD.replace(HJ, "$1-webkit-mask-clip: $3; $2")
+           if (!II.includes("://")) return [];
+           const JI = [...II.matchAll(am)].map((II => II.index)),
+             iI = [],
+             pI = {
+               query: !1,
+               fragment: !1,
+               fragmentQuery: !1
+             };
+           let rI = 0,
+             mI = !1,
+             EI = "";
+           for (let gI = 0; II.length > gI && JI.length > rI; gI++) {
+             JI[rI] === gI && (gI > 0 && "=" !== EI && iI.push(gI), rI++);
+             const wI = II[gI];
+             ME(wI, pI, EI) ? (EI = wI, mI = !0) : mI && "=&".includes(wI) && (EI = wI)
+           }
+ ... (1 more added lines; see GitHub link above)
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1210-L1218` → after: `L1576-L1598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1576-L1598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/336.js#L1576-L1598) · [Before (L1210-L1218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/336.js#L1210-L1218)

```diff
-         return null === FD.pointer ? kD : function(DD, JD) {
-           return DD.replace(aJ, (DD => DD.replace(RJ, ((DD, FD, kD) => {
-             const sD = FD.toLowerCase(),
-               UD = EJ[JD][sD];
-             if (void 0 === kD) return "none" === UD ? NJ : MJ;
-             const xD = kD.toLowerCase();
-             return YJ[sD].includes(xD) ? xD === UD ? MJ : NJ : DD
-           }))))
-         }(kD, FD.pointer)
+         if (0 === iI.length) return uE(II, JI);
+         let pI = "",
+           rI = 0;
+         for (const mI of iI) pI += uE(II.slice(rI, mI), Zr(Zr({}, JI), {}, {
+           stripPunctuation: !1
+         })), rI = mI;
+         return pI + uE(II.slice(rI), JI)
+       }(iI, Zr(Zr({}, JI), {}, {
+         stripPunctuation: JI.stripPunctuation && iI.length !== II.length
+       }))))
+     }
+ 
+     function kE(II) {
+       return II.replace(om, Am)
+     }
+ 
+ ... (7 more added lines; see GitHub link above)
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1220-L1226` → after: `L1600-L1617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1600-L1617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/336.js#L1600-L1617) · [Before (L1220-L1226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/336.js#L1220-L1226)

```diff
-       if (Array.isArray(DD)) {
-         let JD = !1;
-         const kD = DD.map((DD => {
-           const kD = PJ(DD, !1, FD);
-           return JD ||= kD !== DD, kD
-         }));
-         return JD ? kD : DD
+       return JI % 10 == 0
+     }
+ 
+     function PE(II) {
+       const JI = [];
+       for (let mI = IE.exec(II); null !== mI; mI = IE.exec(II)) JI.push({
+         digits: mI[0],
+         start: mI.index,
+         end: mI.index + mI[0].length
+       });
+       let iI = "",
+         pI = 0,
+         rI = 0;
+       for (; JI.length > rI;) {
+         let mI = "",
+           EI = -1;
+ ... (2 more added lines; see GitHub link above)
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1228-L1264` → after: `L1619-L1656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1619-L1656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/336.js#L1619-L1656) · [Before (L1228-L1264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/336.js#L1228-L1264)

```diff
-       if (null === DD || "object" !== typeof DD) return DD;
-       const sD = function(DD, JD) {
-           const FD = DD.attributes,
-             kD = gJ(DD),
-             sD = null !== kD && void 0 === (null === FD || void 0 === FD ? void 0 : FD._cssText) ? JD.sheets.get(kD) : void 0;
-           return void 0 === sD ? DD : {
-             ...DD,
-             attributes: {
-               ...FD,
-               _cssText: sD
-             }
-           }
-         }(DD, FD),
-         {
-           id: UD
-         } = sD,
- ... (21 more removed lines; see GitHub link above)
+       return iI + II.slice(pI)
+     }
+     const DE = {}.propertyIsEnumerable;
+ 
+     function LE(II, JI) {
+       try {
+         return qE(II, JI, {
+           ancestors: new WeakSet,
+           remainingNodes: 1e4
+         }, 0)
+       } catch (II) {
+         return []
+       }
+     }
+ 
+     function XE(II, JI, iI, pI) {
+ ... (22 more added lines; see GitHub link above)
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1266-L1277` → after: `L1658-L1659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1658-L1659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/336.js#L1658-L1659) · [Before (L1266-L1277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/336.js#L1266-L1277)

```diff
-           return DD.map((DD => {
-             if (DD.type !== KD.b.FullSnapshot && DD.type !== KD.b.IncrementalSnapshot) return DD;
-             const JD = PJ(DD.data, !1, FD);
-             return JD === DD.data ? DD : {
-               ...DD,
-               data: JD
-             }
-           }))
-         }(function(DD, JD) {
-           const FD = {
-             hosts: JD,
-             styleTextIds: KJ(DD)
+           if (typeof BigInt > "u") return {
+             stringValue: String(II)
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1279-L1334` → after: `L1661-L1670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1661-L1670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/336.js#L1661-L1670) · [Before (L1279-L1334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/336.js#L1279-L1334)

```diff
-           return DD.map((DD => DD.type === KD.b.Meta ? DD : {
-             ...DD,
-             data: iJ("data", DD.data, FD)
-           }))
-         }(JD, UD), FD);
-         return new XJ(DD, uD, kD, sD, xD, dD)
-       }
-       constructor(DD, JD, FD, kD, sD, UD) {
-         var xD, dD, uD, pD;
-         this.domClock = FD, this.canvasSelectors = kD, this.videoLayer = sD, this.replayer = void 0, this.pausedAnimations = new eJ, this.firstDomMs = void 0, this.lastDomMs = void 0, this.lastCanvasRectMs = -1 / 0, this.lastDomCheckMs = -1 / 0, this.firstDomMs = null !== (xD = n … [truncated]
-           root: DD,
-           speed: 1,
-           skipInactive: !1,
-           mouseTail: !1,
-           showWarning: !1,
-           triggerFocus: !1,
- ... (40 more removed lines; see GitHub link above)
+           const iI = BigInt(II).toString();
+           return II >= 0x8000000000000000 || -0x8000000000000000 > II ? (null == JI || JI.debug(`Attribute ${iI} is outside the int64 range; encoding it as a string`), {
+             stringValue: iI
+           }) : {
+             intValue: iI
+           }
+         }
+         return {
+           doubleValue: II
+         }
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1336-L1341` → after: `L1672-L1703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1672-L1703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/336.js#L1672-L1703) · [Before (L1336-L1341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/336.js#L1336-L1341)

```diff
-       placeVideoOverCanvas() {
-         const DD = this.replayer.iframe.contentDocument,
-           JD = null === DD ? null : function(DD, JD) {
-             for (const FD of JD) {
-               const JD = DD.querySelector(FD);
-               if (null !== JD) return JD
+       if ("string" == typeof II) return {
+         stringValue: Er(II)
+       };
+       if ("function" == typeof II) return {
+         stringValue: "[Function]"
+       };
+       if ("symbol" == typeof II) return {
+         stringValue: String(II)
+       };
+       if ("object" == typeof II && null !== II) {
+         if (iI.ancestors.has(II)) return {
+           stringValue: "[Circular]"
+         };
+         if (pI >= 20) return {
+           stringValue: rr
+         };
+ ... (16 more added lines; see GitHub link above)
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1343-L1364` → after: `L1705-L1712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1705-L1712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/336.js#L1705-L1712) · [Before (L1343-L1364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/336.js#L1343-L1364)

```diff
-             return null
-           }(DD, this.canvasSelectors),
-           FD = this.videoLayer.element;
-         null !== JD ? (FD.previousSibling !== JD && JD.after(FD), FD.style.display = "", FD.style.left = `${JD.offsetLeft}px`, FD.style.top = `${JD.offsetTop}px`, FD.style.width = `${JD.offsetWidth}px`, FD.style.height = `${JD.offsetHeight}px`) : FD.style.display = "none"
-       }
-     }
-     const wJ = {
-       width: 1280,
-       height: 720
-     };
-     class WJ {
-       constructor(DD, JD) {
-         this.root = DD, this.onViewportChanged = JD, this.element = void 0, this.viewport = null, this.resizeObserver = void 0, this.element = document.createElement("div"), this.element.className = "brv-stage", DD.appendChild(this.element), this.resizeObserver = new ResizeObserv … [truncated]
-           this.fit()
-         })), this.resizeObserver.observe(DD)
-       }
- ... (6 more removed lines; see GitHub link above)
+           } : {
+             kvlistValue: {
+               values: qE(II, JI, iI, pI + 1)
+             }
+           }
+         } finally {
+           iI.ancestors.delete(II)
+         }
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1366-L1373` → after: `L1714-L1715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1714-L1715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/336.js#L1714-L1715) · [Before (L1366-L1373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/336.js#L1366-L1373)

```diff
-       fit() {
-         var DD;
-         const JD = null !== (DD = this.viewport) && void 0 !== DD ? DD : wJ,
-           FD = this.root.getBoundingClientRect(),
-           kD = Math.min(FD.width / JD.width, FD.height / JD.height),
-           sD = (FD.width - JD.width * kD) / 2,
-           UD = (FD.height - JD.height * kD) / 2;
-         this.element.style.transform = `translate(${sD}px, ${UD}px) scale(${kD})`
+       return {
+         stringValue: Er(String(II))
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1376-L1405` → after: `L1718-L1730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1718-L1730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/336.js#L1718-L1730) · [Before (L1376-L1405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/336.js#L1376-L1405)

```diff
-     class AJ {
-       constructor(DD) {
-         let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now,
-           FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : FJ;
-         this.urls = void 0, this.urls = new sJ(DD, "video URLs", JD, FD)
-       }
-       reset(DD) {
-         this.urls.reset(DD.flatMap((DD => {
-           var JD;
-           return null !== (JD = function(DD) {
-             return "url" in DD ? null === DD.url ? null : {
-               sequence: DD.sequence,
-               url: DD.url
-             } : void 0 === DD.partUrls ? null : {
-               sequence: DD.sequence,
-               partUrls: DD.partUrls
- ... (14 more removed lines; see GitHub link above)
+ 
+     function HE(II, JI, iI, pI) {
+       const rI = [],
+         mI = Math.min(II.length, 1e3);
+       let EI = 0;
+       for (; mI > EI && iI.remainingNodes > 0; EI++) try {
+         const mI = EI in II ? II[EI] : void 0;
+         if (Ai(mI)) continue;
+         rI.push(XE(mI, JI, iI, pI))
+       } catch (II) {
+         rI.push({
+           stringValue: mr
+         })
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1408` → after: `L1736-L1737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1736-L1737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/336.js#L1736-L1737) · [Before (L1408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/336.js#L1408)

```diff
-     async function DF(DD, JD, FD) {
+ 
+     function qE(II, JI, iI, pI) {
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1410-L1416` → after: `L1739-L1748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1739-L1748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/336.js#L1739-L1748) · [Before (L1410-L1416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/336.js#L1410-L1416)

```diff
-       let sD = DD.length,
-         UD = 0;
-       return await Promise.all(Array.from({
-         length: Math.min(3, DD.length)
-       }, (() => (async () => {
-         for (; UD < sD;) {
-           const dD = UD++;
+       for (const mI in II)
+         if (DE.call(II, mI)) {
+           if (!mI) {
+             null == JI || JI.debug("Dropping an attribute with an empty key");
+             continue
+           }
+           if (rI.length >= 1e3 || 0 >= iI.remainingNodes) {
+             null == JI || JI.debug("Attributes truncated: the value exceeds the OTLP encoder budget");
+             break
+           }
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1418` → after: `L1750-L1755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1750-L1755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/336.js#L1750-L1755) · [Before (L1418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/336.js#L1418)

```diff
-             kD[dD] = await JD(DD[dD], FD)
+             const EI = II[mI];
+             if (Ni(EI) || ni(EI)) continue;
+             rI.push({
+               key: Er(mI),
+               value: XE(EI, JI, iI, pI)
+             })
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1420-L1421` → after: `L1757-L1762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1757-L1762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/336.js#L1757-L1762) · [Before (L1420-L1421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/336.js#L1420-L1421)

```diff
-             if (FD.aborted) throw xD;
-             console.warn(`Replay video part ${dD} failed to load; playing the parts before it.`, xD), sD = Math.min(sD, dD)
+             rI.push({
+               key: Er(mI),
+               value: {
+                 stringValue: mr
+               }
+             })
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1423-L1424` → after: `L1764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/336.js#L1764) · [Before (L1423-L1424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/336.js#L1423-L1424)

```diff
-         }
-       })()))), kD.slice(0, sD)
+         } return rI
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1427-L1493` → after: `L1767-L1777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1767-L1777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/336.js#L1767-L1777) · [Before (L1427-L1493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/336.js#L1427-L1493)

```diff
-     function JF(DD) {
-       const JD = [];
-       let FD = 0;
-       for (const zD of DD) JD.push(FD), FD += zD.byteLength;
-       let kD = 0;
-       const sD = FD => {
-           for (; JD[kD] > FD;) kD--;
-           for (; kD + 1 < JD.length && JD[kD + 1] <= FD;) kD++;
-           return DD[kD][FD - JD[kD]]
-         },
-         UD = DD => sD(DD) * 2 ** 24 + 65536 * sD(DD + 1) + 256 * sD(DD + 2) + sD(DD + 3);
-       let xD = 0,
-         dD = !1,
-         uD = !1,
-         pD = 0;
-       for (; xD + 8 <= FD;) {
- ... (51 more removed lines; see GitHub link above)
+     function hE(II, JI, iI) {
+       return Zr(Zr(Zr(Zr({}, gr({}, II.resourceAttributes)), {}, {
+         "service.name": II.serviceName || "unknown_service"
+       }, II.environment && {
+         "deployment.environment": II.environment
+       }), II.serviceVersion && {
+         "service.version": II.serviceVersion
+       }), {}, {
+         "telemetry.sdk.name": JI,
+         "telemetry.sdk.version": iI
+       })
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1497` → after: `L1782-L1785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1782-L1785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/336.js#L1782-L1785) · [Before (L1497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/336.js#L1497)

```diff
-       return `${DD}/${JD}`
+       const iI = gr({}, II),
+         pI = {};
+       for (const rI of ZE)({}).hasOwnProperty.call(iI, rI) && (pI[rI] = iI[rI], delete iI[rI]);
+       return [...LE(iI, JI), ...LE(pI, JI)]
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1501-L1510` → after: `L1830-L1834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1830-L1834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/336.js#L1830-L1834) · [Before (L1501-L1510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/336.js#L1501-L1510)

```diff
-       const JD = function(DD) {
-         return DD.map(((JD, FD) => {
-           const kD = DD[FD + 1];
-           return void 0 === kD ? JD.endMs : Math.min(JD.endMs, kD.startMs)
-         }))
-       }(DD);
-       return DD.map(((DD, FD) => ({
-         ...DD,
-         endMs: JD[FD]
-       }))).filter((DD => DD.endMs > DD.startMs))
+       try {
+         return Er(String(II))
+       } catch (II) {
+         return mr
+       }
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1513-L1522` → after: `L1837-L1870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1837-L1870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/336.js#L1837-L1870) · [Before (L1513-L1522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/336.js#L1513-L1522)

```diff
-     function xF(DD, JD) {
-       let FD = 0,
-         kD = DD.length - 1;
-       for (; FD <= kD;) {
-         const sD = FD + kD >> 1,
-           UD = DD[sD];
-         if (JD < UD.startMs) kD = sD - 1;
-         else {
-           if (!(JD >= UD.endMs)) return UD;
-           FD = sD + 1
+     function FE(II, JI, iI, pI) {
+       const rI = II.level || "info",
+         {
+           text: mI,
+           number: EI
+         } = cE[rI] || nE,
+         gI = function() {
+           let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now();
+           return String(II) + "000000"
+         }(Vi(pI) ? pI : void 0),
+         wI = {};
+       JI.distinctId && (wI.posthogDistinctId = JI.distinctId), JI.sessionId && (wI.sessionId = JI.sessionId), JI.windowId && (wI["window.id"] = JI.windowId), Ai(JI.sessionStartTimestamp) || (wI.sessionStartTimestamp = String(JI.sessionStartTimestamp)), Ai(JI.lastActivityTimestamp … [truncated]
+       const MI = Zr({}, wI),
+         uI = II.attributes;
+       if (uI) {
+         let II = [];
+ ... (18 more added lines; see GitHub link above)
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1525` → after: `L1873-L1883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1873-L1883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/336.js#L1873-L1883) · [Before (L1525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/336.js#L1525)

```diff
-       return null
+       const xI = {
+         timeUnixNano: gI,
+         observedTimeUnixNano: gI,
+         severityNumber: EI,
+         severityText: mI,
+         body: {
+           stringValue: CE(II.body)
+         },
+         attributes: LE(MI, iI)
+       };
+       return II.trace_id && (xI.traceId = II.trace_id), II.span_id && (xI.spanId = II.span_id), ni(II.trace_flags) || (xI.flags = II.trace_flags), xI
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1528-L1529` → after: `L1886-L1887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1886-L1887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/336.js#L1886-L1887) · [Before (L1528-L1529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/336.js#L1528-L1529)

```diff
-     function dF(DD, JD) {
-       return (JD - DD.startMs) / 1e3
+     function NE(II, JI, iI) {
+       return hE(II, JI, iI)
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1532-L1533` → after: `L1890-L1904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1890-L1904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/336.js#L1890-L1904) · [Before (L1532-L1533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/336.js#L1532-L1533)

```diff
-     function uF(DD) {
-       return Math.max(.4, .1 * DD)
+     function AE(II, JI, iI, pI) {
+       return {
+         resourceLogs: [{
+           resource: {
+             attributes: KE(JI)
+           },
+           scopeLogs: [{
+             scope: {
+               name: iI,
+               version: pI
+             },
+             logRecords: II
+           }]
+         }]
+       }
```

#### 102. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1535-L1560` → after: `L1906-L1908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1906-L1908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/336.js#L1906-L1908) · [Before (L1535-L1560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/336.js#L1535-L1560)

```diff
- 
-     function pF(DD) {
-       return Math.max(.0625, Math.min(16, DD))
-     }
-     class zF {
-       constructor(DD, JD, FD, kD, sD, UD, xD) {
-         this.still = JD, this.clock = FD, this.frameDurationS = kD, this.wallNowMs = sD, this.onLoadFailed = xD, this.element = void 0, this.slots = new Map, this.shown = null, this.seekLatencyS = .15, this.lastSeekWallMs = -1 / 0, this.lastPresented = null, this.stats = {
-           frames: 0,
-           sumAbsDriftMs: 0,
-           maxAbsDriftMs: 0,
-           withinOneFrame: 0,
-           seeks: 0
-         }, this.failed = new Set, this.segments = void 0, this.segmentUrls = void 0, this.blobs = new kF, this.stillImage = void 0, this.stillShown = !1, this.failedStillUrl = null, this.segments = UF(DD), this.segmentUrls = new AJ(UD), this.segmentUrls.reset(this.segments), this … [truncated]
-           console.warn("Replay still failed to load."), this.failedStillUrl = this.stillImage.getAttribute("src"), this.stillImage.removeAttribute("src"), this.onLoadFailed()
-         })), this.element.appendChild(this.stillImage)
-       }
- ... (10 more removed lines; see GitHub link above)
+     var VE = class {
+       constructor(II) {
+         this._onFire = II, this._firesAt = 0
```

#### 103. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1562-L1564` → after: `L1910-L1911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1910-L1911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/336.js#L1910-L1911) · [Before (L1562-L1564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/336.js#L1562-L1564)

```diff
-       failedAt(DD) {
-         const JD = xF(this.segments, DD);
-         return null !== JD && this.failed.has(JD.sequence)
+       get pending() {
+         return !!this._timer
```

#### 104. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1566-L1568` → after: `L1913-L1916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1913-L1916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/336.js#L1913-L1916) · [Before (L1566-L1568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/336.js#L1566-L1568)

```diff
-       replaceSegments(DD, JD) {
-         for (const FD of this.slots.values()) this.release(FD);
-         this.slots.clear(), this.failed.clear(), this.segments = UF(DD), this.segmentUrls.reset(this.segments), this.still = JD
+       arm(II) {
+         this.clear(), this._firesAt = Date.now() + II, this._timer = Dr((() => {
+           this._timer = void 0, this._onFire()
+         }), II)
```

#### 105. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1570-L1590` → after: `L1918-L1919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1918-L1919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/336.js#L1918-L1919) · [Before (L1570-L1590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/336.js#L1570-L1590)

```diff
-       update(DD) {
-         var JD, FD;
-         this.segmentUrls.update(this.segments, DD, this.clock.speed);
-         const kD = xF(this.segments, DD),
-           sD = function(DD, JD) {
-             const FD = DD.find((DD => DD.startMs > JD));
-             return void 0 === FD ? null : FD.startMs - JD <= ("parts" in FD ? 15e3 : 8e3) ? FD : null
-           }(this.segments, DD);
-         this.evictExcept([kD, sD, null !== (JD = null === (FD = this.shown) || void 0 === FD ? void 0 : FD.segment) && void 0 !== JD ? JD : null]), null !== sD && this.getSlot(sD), this.showStill(null === kD ? function(DD, JD, FD) {
-           if (null === JD) return null;
-           const kD = DD.at(-1);
-           return void 0 === kD ? FD >= JD.atMs - 1e4 ? JD : null : FD >= kD.endMs && Math.abs(JD.atMs - kD.endMs) <= 1e4 ? JD : null
-         }(this.segments, this.still, DD) : null);
-         const UD = null === kD ? null : this.getSlot(kD);
-         if (null !== UD) {
-           this.sync(UD, dF(UD.segment, DD)), UD.video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA && !UD.video.seeking && this.show(UD);
- ... (5 more removed lines; see GitHub link above)
+       armNoEarlierThan(II) {
+         this._timer && Date.now() + II <= this._firesAt || this.arm(II)
```

#### 106. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1592-L1606` → after: `L1921-L1922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1921-L1922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/336.js#L1921-L1922) · [Before (L1592-L1606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/336.js#L1592-L1606)

```diff
-       getSyncStats() {
-         const {
-           frames: DD,
-           sumAbsDriftMs: JD,
-           maxAbsDriftMs: FD,
-           withinOneFrame: kD,
-           seeks: sD
-         } = this.stats;
-         return {
-           frames: DD,
-           meanAbsDriftMs: 0 === DD ? 0 : JD / DD,
-           maxAbsDriftMs: FD,
-           withinOneFrame: 0 === DD ? 1 : kD / DD,
-           seeks: sD
-         }
+       clear() {
+         this._timer && (clearTimeout(this._timer), this._timer = void 0)
```

#### 107. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1608-L1615` → after: `L1924-L1940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1924-L1940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/336.js#L1924-L1940) · [Before (L1608-L1615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/336.js#L1608-L1615)

```diff
-       resetSyncStats() {
-         this.stats = {
-           frames: 0,
-           sumAbsDriftMs: 0,
-           maxAbsDriftMs: 0,
-           withinOneFrame: 0,
-           seeks: 0
-         }
+     };
+ 
+     function bE() {
+       return .75 + .5 * Math.random()
+     }
+ 
+     function WE(II, JI, iI, pI) {
+       const rI = Math.min(Math.max(0, JI - 1), 6),
+         mI = II * Math.pow(2, rI);
+       return Math.round((void 0 === pI ? mI : Math.min(mI, Math.max(pI, II))) * iI)
+     }
+     var GE = class {
+       constructor(II, JI, iI, pI, rI) {
+         let mI = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => Promise.resolve(),
+           EI = arguments.length > 6 ? arguments[6] : void 0;
+         var gI;
+ ... (1 more added lines; see GitHub link above)
```

#### 108. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1617-L1618` → after: `L1942-L1943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1942-L1943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/336.js#L1942-L1943) · [Before (L1617-L1618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/336.js#L1617-L1618)

```diff
-       noteClockJump() {
-         this.lastSeekWallMs = this.wallNowMs(), this.lastPresented = null
+       clearQueue() {
+         this._queueGeneration++, this._instance.setPersistedProperty(Mi.LogsQueue, [])
```

#### 109. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1620-L1622` → after: `L1945-L1946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1945-L1946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/336.js#L1945-L1946) · [Before (L1620-L1622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/336.js#L1620-L1622)

```diff
-       destroy() {
-         for (const DD of this.slots.values()) this.release(DD);
-         this.slots.clear(), this.segmentUrls.destroy(), this.element.remove()
+       reset() {
+         this._flushTimer.clear(), this._intervalWindowStart = 0, this._intervalLogCount = 0, this._droppedWarned = !1, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._retryAfter.reset(), this._maxBatchRecordsPerPost = this._config.maxBatchRecordsPerPost
```

#### 110. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1624-L1684` → after: `L1948-L1959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1948-L1959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/336.js#L1948-L1959) · [Before (L1624-L1684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/336.js#L1624-L1684)

```diff
-       sync(DD, JD) {
-         const {
-           video: FD
-         } = DD;
-         if (FD.seeking) return;
-         const {
-           playing: kD,
-           speed: sD
-         } = this.clock, UD = kD && sD < 16, xD = function(DD) {
-           let {
-             targetS: JD,
-             currentS: FD,
-             playing: kD,
-             speed: sD,
-             frameDurationS: UD
-           } = DD;
- ... (45 more removed lines; see GitHub link above)
+       onReconnect() {
+         this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._retryAfter.isOpen() ? this._hasQueuedRecords() && this._armFlushTimer() : this._flushInBackground()
+       }
+       captureLog(II, JI) {
+         var iI;
+         if (this._instance.isDisabled) return;
+         if (this._instance.optedOut) return;
+         if (!(null == II ? void 0 : II.body)) return;
+         const pI = this._runBeforeSend(II);
+         if (null === pI) return;
+         if (!pI.body) return void this._logger.info("Log was rejected in beforeSend function");
+         if (!this._checkRateLimit()) return;
```

#### 111. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1686-L1690` → after: `L1961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/336.js#L1961) · [Before (L1686-L1690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/336.js#L1686-L1690)

```diff
-           segment: DD,
-           video: sD,
-           seekStartedWallMs: null,
-           objectUrl: null,
-           abort: new AbortController
+           record: FE(pI, null !== (iI = null == JI ? void 0 : JI.context) && void 0 !== iI ? iI : this._getContext(), this._logger, null == JI ? void 0 : JI.occurredAtMs)
```

#### 112. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1692-L1708` → after: `L1963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/336.js#L1963) · [Before (L1692-L1708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/336.js#L1692-L1708)

```diff
-         return null !== FD ? this.playBlob(UD, FD) : null !== kD && ("url" in kD ? sD.src = kD.url : this.loadParts(UD, kD.partUrls)), sD.addEventListener("seeked", (() => {
-           if (null !== UD.seekStartedWallMs) {
-             const DD = (this.wallNowMs() - UD.seekStartedWallMs) / 1e3;
-             this.seekLatencyS = .7 * this.seekLatencyS + .3 * Math.min(1, DD), UD.seekStartedWallMs = null
-           }
-         })), sD.addEventListener("loadeddata", (() => {
-           this.slots.get(DD.sequence) === UD && this.failed.delete(DD.sequence)
-         })), sD.addEventListener("error", (() => {
-           this.slots.get(DD.sequence) === UD && (console.error(`Replay video segment ${DD.sequence} failed to load.`, sD.error), this.markFailed(DD))
-         })), this.watchFrames(UD), this.element.appendChild(sD), this.slots.set(DD.sequence, UD), UD
-       }
-       loadParts(DD, JD) {
-         this.blobs.load(DD.segment.sequence, JD, DD.abort.signal).then((JD => {
-           if (this.slots.get(DD.segment.sequence) === DD) return null === JD ? (console.error(`Replay video segment ${DD.segment.sequence} has no playable parts.`), void this.markFailed(DD.segment)) : void this.playBlob(DD, JD)
-         }), (JD => {
-           this.slots.get(DD.segment.sequence) === DD && (console.error(`Replay video segment ${DD.segment.sequence} failed to load.`, JD), this.markFailed(DD.segment))
- ... (1 more removed lines; see GitHub link above)
+         this._onReady((() => this._enqueue(rI)))
```

#### 113. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1710-L1714` → after: `L1965-L1977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1965-L1977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/336.js#L1965-L1977) · [Before (L1710-L1714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/336.js#L1710-L1714)

```diff
-       playBlob(DD, JD) {
-         DD.objectUrl = URL.createObjectURL(JD), DD.video.src = DD.objectUrl
-       }
-       markFailed(DD) {
-         this.failed.add(DD.sequence), this.onLoadFailed()
+       _runBeforeSend(II) {
+         const JI = this._config.beforeSend;
+         if (!JI) return II;
+         const iI = Zi(JI) ? JI : [JI];
+         let pI = II;
+         for (const rI of iI) try {
+           const II = rI(pI);
+           if (!II) return this._logger.info("Log was rejected in beforeSend function"), null;
+           pI = II
+         } catch (II) {
+           return this._logger.error("Error in beforeSend function for log:", II), null
+         }
+         return pI
```

#### 114. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1716-L1720` → after: `L1979-L2017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1979-L2017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/336.js#L1979-L2017) · [Before (L1716-L1720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/336.js#L1716-L1720)

```diff
-       showStill(DD) {
-         const JD = null !== DD && DD.url !== this.failedStillUrl ? DD : null;
-         null !== JD && this.stillImage.getAttribute("src") !== JD.url && (this.stillImage.src = JD.url);
-         const FD = null !== JD && this.stillImage.complete && this.stillImage.naturalWidth > 0;
-         FD !== this.stillShown && (this.stillImage.classList.toggle("brv-still-shown", FD), this.stillShown = FD)
+       _checkRateLimit() {
+         if (void 0 === this._maxLogsPerInterval) return !0;
+         const II = Date.now(),
+           JI = II - this._intervalWindowStart;
+         return this._rateCapWindowMs > JI && JI >= 0 || (this._intervalWindowStart = II, this._intervalLogCount = 0, this._droppedWarned = !1), this._maxLogsPerInterval > this._intervalLogCount ? (this._intervalLogCount++, !0) : (this._droppedWarned || (this._logger.warn(`capture … [truncated]
+       }
+       flush() {
+         var II = this;
+         return Yi((function*() {
+           if (!II._instance.isDisabled) return II._flushPromise || (II._flushPromise = II._flushInner().finally((() => {
+             II._flushPromise = null
+           }))), II._flushPromise
+         }))()
+       }
+       _flushInner() {
+         var II = this;
+ ... (23 more added lines; see GitHub link above)
```

#### 115. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1722-L1724` → after: `L2019-L2026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R2019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L2019-L2026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/336.js#L2019-L2026) · [Before (L1722-L1724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/336.js#L1722-L1724)

```diff
-       show(DD) {
-         var JD;
-         this.shown !== DD && (null === (JD = this.shown) || void 0 === JD || JD.video.classList.remove("brv-video-shown"), null === DD || void 0 === DD || DD.video.classList.add("brv-video-shown"), this.shown = DD)
+       _persistQueueAdvance(II) {
+         var JI = this;
+         return Yi((function*() {
+           var iI;
+           const pI = Math.max(0, II - JI._evictedSinceAdvance),
+             rI = null !== (iI = JI._instance.getPersistedProperty(Mi.LogsQueue)) && void 0 !== iI ? iI : [];
+           JI._instance.setPersistedProperty(Mi.LogsQueue, rI.slice(pI)), yield JI._waitForStoragePersist()
+         }))()
```

#### 116. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1726-L1727` → after: `L2028-L2029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R2028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L2028-L2029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/336.js#L2028-L2029) · [Before (L1726-L1727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/336.js#L1726-L1727)

```diff
-       evictExcept(DD) {
-         for (const [JD, FD] of this.slots) DD.includes(FD.segment) || (this.release(FD), this.slots.delete(JD))
+       _buildResourceAttributes() {
+         return NE(this._config, this._instance.getLibraryId(), this._instance.getLibraryVersion())
```

#### 117. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1729-L1730` → after: `L2031-L2062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R2031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L2031-L2062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/336.js#L2031-L2062) · [Before (L1729-L1730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/336.js#L1729-L1730)

```diff
-       release(DD) {
-         this.shown === DD && (this.shown = null), DD.abort.abort(), DD.video.pause(), DD.video.removeAttribute("src"), DD.video.load(), DD.video.remove(), null !== DD.objectUrl && URL.revokeObjectURL(DD.objectUrl)
+       _enqueue(II) {
+         var JI;
+         if (this._instance.optedOut) return;
+         const iI = null !== (JI = this._instance.getPersistedProperty(Mi.LogsQueue)) && void 0 !== JI ? JI : [];
+         this._maxQueueSize > iI.length || (iI.shift(), this._evictedSinceAdvance++, this._logger.info("Logs queue is full, dropping oldest record.")), iI.push(II), this._instance.setPersistedProperty(Mi.LogsQueue, iI), this._maxBufferSize > iI.length || this._retryAfter.isOpen()  … [truncated]
+       }
+       _armFlushTimer() {
+         this._flushTimer.pending || this._flushTimer.arm(Math.max(this._flushIntervalMs, this._retryAfter.remainingMs()))
+       }
+       _nextFlushDelay() {
+         return Math.max(WE(this._flushIntervalMs, this._consecutiveFlushFailures, this._flushJitter, 3e4), this._retryAfter.remainingMs())
+       }
+       _hasQueuedRecords() {
+         const II = this._instance.getPersistedProperty(Mi.LogsQueue);
+         return !!II && II.length > 0
+       }
+ ... (16 more added lines; see GitHub link above)
```

#### 118. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1732-L1756` → after: `L2064-L2071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R2064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L2064-L2071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/336.js#L2064-L2071) · [Before (L1732-L1756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/336.js#L1732-L1756)

```diff
-       watchFrames(DD) {
-         const {
-           video: JD
-         } = DD;
-         if ("function" !== typeof JD.requestVideoFrameCallback) return;
-         const FD = (kD, sD) => {
-           if (!this.slots.has(DD.segment.sequence)) return;
-           const UD = JD.ownerDocument.defaultView,
-             xD = null === UD ? 0 : UD.performance.timeOrigin - performance.timeOrigin,
-             dD = dF(DD.segment, this.clock.timeAtWall(sD.expectedDisplayTime + xD)),
-             uD = this.lastPresented,
-             pD = this.wallNowMs() - this.lastSeekWallMs > 1e3;
-           if (null !== uD && uD.slot === DD && pD && this.clock.playing && sD.mediaTime > uD.mediaTimeS) {
-             const DD = Math.abs(function(DD, JD, FD) {
-               return FD < DD ? 1e3 * (FD - DD) : 1e3 * Math.max(0, FD - JD)
-             }(uD.mediaTimeS, sD.mediaTime, uD.clockMediaTimeS));
- ... (9 more removed lines; see GitHub link above)
+       _flushInBackground() {
+         this.flush().then((() => {
+           this._consecutiveFlushFailures = 0, this._flushJitter = 1
+         }), (II => {
+           this._consecutiveFlushFailures++, this._flushJitter = bE(), this._logger.error("PostHog logs flush failed:", II)
+         })).finally((() => {
+           !this._instance.isDisabled && this._hasQueuedRecords() && this._flushTimer.armNoEarlierThan(this._nextFlushDelay())
+         }))
```

#### 119. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1759-L1798` → after: `L2079-L2099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R2079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L2079-L2099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/336.js#L2079-L2099) · [Before (L1759-L1798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/336.js#L1759-L1798)

```diff
-     const jF = 1 / 30,
-       tF = ["#noa-canvas", "#noa-container"];
-     class eF {
-       constructor(DD, JD) {
-         var FD, kD, sD, UD, xD, dD, uD, pD;
-         let zD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-         this.timeline = void 0, this.chapters = void 0, this.lowFps = void 0, this.stage = void 0, this.clock = void 0, this.annotations = void 0, this.videoLayer = void 0, this.domLayer = void 0, this.listeners = new Set, this.skipInactive = !0, this.ended = !1, this.frame = 0,  … [truncated]
-           this.frame = requestAnimationFrame(this.Yj);
-           const DD = performance.now();
-           this.applySkips();
-           const JD = this.clock.timeMs();
-           this.annotations.update(JD, this.clock.speed), this.videoLayer.update(JD), null === this.domLayer ? this.stage.setViewport(this.videoLayer.getVideoSizeAt(JD)) : this.domLayer.update(JD, this.clock.playing, DD);
-           const FD = this.getState();
-           (null === this.lastState || function(DD, JD) {
-             return Object.keys(DD).some((FD => "positionMs" === FD ? Math.floor(DD.positionMs / 1e3) !== Math.floor(JD.positionMs / 1e3) : DD[FD] !== JD[FD]))
-           }(FD, this.lastState)) && this.emitState(FD)
- ... (24 more removed lines; see GitHub link above)
+ 
+     function fE(II, JI, iI, pI) {
+       let rI = "";
+       return pI && (rI = Object.keys(pI).sort().map((II => `${JSON.stringify(II)}:${JSON.stringify(pI[II])}`)).join(",")), `${II}\0${JI}\0${null!=iI?iI:""}\0${rI}`
+     }
+     var sE = class {
+       constructor(II, JI, iI) {
+         this._instance = II, this._config = JI, this._logger = iI, this._series = new Map, this._flushTimer = new VE((() => this.flush().catch((II => {
+           this._logger.error("Metrics flush failed:", II)
+         })))), this._flushPromise = null, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Set, this._retryAfter = new Mr, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._generation = 0
+       }
+       count(II) {
+         let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
+           iI = arguments.length > 2 ? arguments[2] : void 0;
+         this._capture({
+           name: II,
+ ... (5 more added lines; see GitHub link above)
```

#### 120. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1800-L1801` → after: `L2101-L2108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R2101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L2101-L2108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/336.js#L2101-L2108) · [Before (L1800-L1801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/336.js#L1800-L1801)

```diff
-       get inactiveRanges() {
-         return this.annotations.inactiveRanges
+       gauge(II, JI, iI) {
+         this._capture({
+           name: II,
+           type: "gauge",
+           value: JI,
+           unit: null == iI ? void 0 : iI.unit,
+           attributes: null == iI ? void 0 : iI.attributes
+         })
```

#### 121. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1803-L1804` → after: `L2110-L2117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R2110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L2110-L2117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/336.js#L2110-L2117) · [Before (L1803-L1804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/336.js#L1803-L1804)

```diff
-       get videoGaps() {
-         return this.annotations.videoGaps
+       histogram(II, JI, iI) {
+         this._capture({
+           name: II,
+           type: "histogram",
+           value: JI,
+           unit: null == iI ? void 0 : iI.unit,
+           attributes: null == iI ? void 0 : iI.attributes
+         })
```

#### 122. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1806-L1807` → after: `L2119-L2167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R2119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L2119-L2167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/336.js#L2119-L2167) · [Before (L1806-L1807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/336.js#L1806-L1807)

```diff
-       get frames() {
-         return this.annotations.frames
+       flush() {
+         var II = this;
+         const JI = this._flushPromise,
+           iI = function() {
+             var iI = Yi((function*() {
+               JI && (yield JI.catch((() => {}))), yield II._doFlush()
+             }));
+             return function() {
+               return iI.apply(this, arguments)
+             }
+           }()().finally((() => {
+             this._flushPromise === iI && (this._flushPromise = null)
+           }));
+         return this._flushPromise = iI, iI
+       }
+       drainWindow() {
+ ... (33 more added lines; see GitHub link above)
```

#### 123. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1809-L1810` → after: `L2169-L2170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R2169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L2169-L2170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/336.js#L2169-L2170) · [Before (L1809-L1810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/336.js#L1809-L1810)

```diff
-       get input() {
-         return this.annotations.input
+       _admitNewSeries() {
+         return this._config.maxSeriesPerFlush > this._series.size || (this._seriesCapWarned || (this._seriesCapWarned = !0, this._logger.warn(`Metric series cap reached (${this._config.maxSeriesPerFlush} per flush window); dropping new series until the next flush. Reduce attribut … [truncated]
```

#### 124. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1812-L1814` → after: `L2172-L2196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R2172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L2172-L2196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/336.js#L2172-L2196) · [Before (L1812-L1814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/336.js#L1812-L1814)

```diff
-       subscribe(DD) {
-         return this.listeners.add(DD), DD(this.getState()), () => {
-           this.listeners.delete(DD)
+       _fold(II, JI) {
+         switch (II.type) {
+           case "count":
+             var iI;
+             II.total = (null !== (iI = II.total) && void 0 !== iI ? iI : 0) + JI;
+             break;
+           case "gauge":
+             II.last = JI;
+             break;
+           case "histogram": {
+             II.hist || (II.hist = {
+               count: 0,
+               sum: 0,
+               min: JI,
+               max: JI,
+               bucketCounts: new Array(jE.length + 1).fill(0)
+ ... (9 more added lines; see GitHub link above)
```

#### 125. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1817-L1827` → after: `L2199-L2328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R2199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L2199-L2328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/336.js#L2199-L2328) · [Before (L1817-L1827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/336.js#L1817-L1827)

```diff
-       getState() {
-         const DD = this.clock.timeMs();
-         return {
-           positionMs: this.timeline.toPosition(DD),
-           durationMs: this.timeline.durationMs,
-           playing: this.clock.playing,
-           speed: this.clock.speed,
-           skipInactive: this.skipInactive,
-           ended: this.ended,
-           notice: this.getNotice(DD),
-           telemetryChunksLoaded: this.annotations.telemetryChunksLoaded
+       _runBeforeSend(II) {
+         const JI = this._config.beforeSend;
+         if (!JI) return II;
+         const iI = Zi(JI) ? JI : [JI];
+         let pI = II;
+         for (const rI of iI) try {
+           const II = rI(pI);
+           if (!II) return this._logger.info("Metric was rejected in beforeSend function"), null;
+           pI = II
+         } catch (II) {
+           return this._logger.error("Error in beforeSend function for metric:", II), null
+         }
+         return pI
+       }
+       _armFlushTimer() {
+         this._flushTimer.pending || this._flushTimer.arm(this._nextFlushDelay())
+ ... (114 more added lines; see GitHub link above)
```

#### 126. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1830-L1831` → after: `L2331-L2463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R2331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L2331-L2463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/336.js#L2331-L2463) · [Before (L1830-L1831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/336.js#L1830-L1831)

```diff
-       getPositionMs() {
-         return this.timeline.toPosition(this.clock.timeMs())
+     };
+     const tE = function(II) {
+         let {
+           debugEnabled: JI
+         } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+         const iI = {
+           _log(iI) {
+             let pI;
+             try {
+               pI = typeof window > "u" ? void 0 : window
+             } catch (II) {
+               return
+             }
+             for (var mI = arguments.length, EI = new Array(mI > 1 ? mI - 1 : 0), gI = 1; gI < mI; gI++) EI[gI - 1] = arguments[gI];
+             pI && (rI.DEBUG || pI.POSTHOG_DEBUG || JI) && !ni(pI.console) && pI.console && ("__rrweb_original__" in pI.console[iI] ? pI.console[iI].__rrweb_original__ : pI.console[iI])(II, ...EI)
+           },
+ ... (117 more added lines; see GitHub link above)
```

#### 127. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1833-L1834` → after: `L2465-L2538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R2465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L2465-L2538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/336.js#L2465-L2538) · [Before (L1833-L1834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/336.js#L1833-L1834)

```diff
-       getSyncStats() {
-         return this.videoLayer.getSyncStats()
+     };
+     Math.trunc || (Math.trunc = function(II) {
+       return 0 > II ? Math.ceil(II) : Math.floor(II)
+     }), Number.isInteger || (Number.isInteger = function(II) {
+       return Vi(II) && isFinite(II) && Math.floor(II) === II
+     });
+     var Jg = class II {
+         constructor(II) {
+           if (this.bytes = II, 16 !== II.length) throw new TypeError("not 128-bit length")
+         }
+         static fromFieldsV7(JI, iI, pI, rI) {
+           if (!Number.isInteger(JI) || !Number.isInteger(iI) || !Number.isInteger(pI) || !Number.isInteger(rI) || 0 > JI || 0 > iI || 0 > pI || 0 > rI || JI > 0xffffffffffff || iI > 4095 || pI > 1073741823 || rI > 4294967295) throw new RangeError("invalid field value");
+           const mI = new Uint8Array(16);
+           return mI[0] = JI / Math.pow(2, 40), mI[1] = JI / Math.pow(2, 32), mI[2] = JI / Math.pow(2, 24), mI[3] = JI / Math.pow(2, 16), mI[4] = JI / 256, mI[5] = JI, mI[6] = 112 | iI >>> 8, mI[7] = iI, mI[8] = 128 | pI >>> 24, mI[9] = pI >>> 16, mI[10] = pI >>> 8, mI[11] = pI, m … [truncated]
+         }
+         toString() {
+ ... (58 more added lines; see GitHub link above)
```

#### 128. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1836-L1837` → after: `L2540-L2541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R2540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L2540-L2541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/336.js#L2540-L2541) · [Before (L1836-L1837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/336.js#L1836-L1837)

```diff
-       resetSyncStats() {
-         this.videoLayer.resetSyncStats()
+       constructor() {
+         this._buffer = new Uint32Array(8), this._cursor = 1 / 0
```

#### 129. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1839-L1840` → after: `L2543-L2621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R2543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L2543-L2621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/336.js#L2543-L2621) · [Before (L1839-L1840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/336.js#L1839-L1840)

```diff
-       play() {
-         this.ended && this.seekToTime(this.timeline.startMs), this.clock.play(), this.syncDom(), this.emit()
+     };
+     let mg;
+     const Eg = () => gg().toString(),
+       gg = () => (mg || (mg = new ig)).generate();
+     let wg = "";
+     const Mg = /[a-z0-9][a-z0-9-]+\.[a-z]{2,}$/i;
+     let ug = null;
+     const xg = {
+       _is_supported() {
+         if (!Ni(ug)) return ug;
+         if (ug = !1, BJ) try {
+           const II = `__ph_cookie_support_${Eg()}`;
+           xg._set(II, "xyz"), ug = '"xyz"' === Ig(II), xg._remove(II)
+         } catch (pI) {
+           ug = !1
+         }
+ ... (63 more added lines; see GitHub link above)
```

#### 130. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1842-L1843` → after: `L2623-L2779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R2623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L2623-L2779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/336.js#L2623-L2779) · [Before (L1842-L1843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/336.js#L1842-L1843)

```diff
-       pause() {
-         this.clock.pause(), this.syncDom(), this.emit()
+     };
+     let kg = null;
+     const eg = {
+         _is_supported() {
+           if (!Ni(kg)) return kg;
+           let II = !0;
+           if (ni(lJ)) II = !1;
+           else try {
+             const JI = "__mplssupport__";
+             eg._set(JI, "xyz"), '"xyz"' !== eg._get(JI) && (II = !1), eg._remove(JI)
+           } catch (rI) {
+             II = !1
+           }
+           return II || SE.error("localStorage unsupported; falling back to cookie store"), kg = II, II
+         },
+         _error(II) {
+ ... (141 more added lines; see GitHub link above)
```

#### 131. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1845-L1846` → after: `L2781-L2784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R2781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L2781-L2784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/336.js#L2781-L2784) · [Before (L1845-L1846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/336.js#L1845-L1846)

```diff
-       togglePlay() {
-         this.clock.playing ? this.pause() : this.play()
+     };
+     var Ng = class {
+       constructor(II) {
+         this._instance = II
```

#### 132. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1848-L1849` → after: `L2786-L2787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R2786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L2786-L2787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/336.js#L2786-L2787) · [Before (L1848-L1849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/336.js#L1848-L1849)

```diff
-       seekToPosition(DD) {
-         this.seekToTime(this.timeline.toTime(DD))
+       get _config() {
+         return this._instance.config
```

#### 133. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1851-L1852` → after: `L2789-L2790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R2789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L2789-L2790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/336.js#L2789-L2790) · [Before (L1851-L1852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/336.js#L1851-L1852)

```diff
-       seekBy(DD) {
-         this.seekToPosition(this.timeline.toPosition(this.clock.timeMs()) + DD)
+       get consent() {
+         return this._getDnt() ? 0 : this._storedConsent
```

#### 134. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1854-L1855` → after: `L2792-L2793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R2792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L2792-L2793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/336.js#L2792-L2793) · [Before (L1854-L1855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/336.js#L1854-L1855)

```diff
-       stepFrame(DD) {
-         this.clock.pause(), this.seekBy(DD * jF * 1e3)
+       isOptedOut() {
+         return "always" === this._config.cookieless_mode || this.isRejected() || -1 === this.consent && "on_reject" === this._config.cookieless_mode
```

#### 135. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1857-L1859` → after: `L2795-L2796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R2795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L2795-L2796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/336.js#L2795-L2796) · [Before (L1857-L1859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/336.js#L1857-L1859)

```diff
-       setSpeed(DD) {
-         var JD;
-         this.clock.setSpeed(DD), null === (JD = this.domLayer) || void 0 === JD || JD.setSpeed(DD), this.emit()
+       isOptedIn() {
+         return !this.isOptedOut()
```

#### 136. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1861-L1862` → after: `L2798-L2799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R2798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L2798-L2799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/336.js#L2798-L2799) · [Before (L1861-L1862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/336.js#L1861-L1862)

```diff
-       setSkipInactive(DD) {
-         this.skipInactive = DD, this.emit()
+       isExplicitlyOptedOut() {
+         return 0 === this.consent
```

#### 137. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1864-L1867` → after: `L2801-L2802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R2801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L2801-L2802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/336.js#L2801-L2802) · [Before (L1864-L1867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/336.js#L1864-L1867)

```diff
-       goToChapter(DD) {
-         const JD = this.clock.timeMs(),
-           FD = 1 === DD ? this.chapters.find((DD => DD.startMs > JD + 500)) : this.chapters.findLast((DD => DD.startMs < JD - 2e3));
-         void 0 !== FD && this.seekToTime(FD.startMs)
+       isRejected() {
+         return 0 === this.consent || -1 === this.consent && this._config.opt_out_capturing_by_default
```

#### 138. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1869-L1871` → after: `L2804-L2805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R2804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L2804-L2805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/336.js#L2804-L2805) · [Before (L1869-L1871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/336.js#L1869-L1871)

```diff
-       destroy() {
-         var DD;
-         cancelAnimationFrame(this.frame), this.urlRefresher.destroy(), this.annotations.destroy(), null === (DD = this.domLayer) || void 0 === DD || DD.destroy(), this.videoLayer.destroy(), this.stage.destroy(), this.listeners.clear()
+       optInOut(II) {
+         this.LrI._set(this._storageKey, II ? 1 : 0, this._config.cookie_expiration, this._config.cross_subdomain_cookie, this._config.secure_cookie)
```

#### 139. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1873-L1874` → after: `L2807-L2808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R2807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L2807-L2808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/336.js#L2807-L2808) · [Before (L1873-L1874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/336.js#L1873-L1874)

```diff
-       getNotice(DD) {
-         return this.annotations.isHiddenAt(DD) ? "tabHidden" : this.videoLayer.failedAt(DD) && !this.urlRefresher.refreshing ? "videoFailed" : null !== this.domLayer || this.videoLayer.visible ? this.annotations.isVideoGapAt(DD) ? "videoGap" : null : "nothingToShow"
+       reset() {
+         this.LrI._remove(this._storageKey, this._config.cross_subdomain_cookie)
```

#### 140. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1876-L1891` → after: `L2810-L2831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R2810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L2810-L2831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/336.js#L2810-L2831) · [Before (L1876-L1891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/336.js#L1876-L1891)

```diff
-       applySkips() {
-         var DD;
-         if (!this.clock.playing) return;
-         const JD = this.clock.timeMs(),
-           FD = this.timeline.nextPlayableTime(JD);
-         if (null === FD) return this.clock.pause(), this.clock.seek(this.timeline.endMs), this.ended = !0, this.syncDom(), void this.emit();
-         const kD = this.skipInactive ? this.annotations.inactiveRanges.find((DD => FD >= DD.startMs && FD < DD.endMs - 500)) : void 0,
-           sD = null !== (DD = null === kD || void 0 === kD ? void 0 : kD.endMs) && void 0 !== DD ? DD : FD;
-         sD !== JD && this.seekToTime(sD)
-       }
-       seekToTime(DD) {
-         this.ended = !1, this.clock.seek(Math.max(this.timeline.startMs, Math.min(this.timeline.endMs, DD))), this.videoLayer.noteClockJump(), this.syncDom(), this.emit()
-       }
-       syncDom() {
-         var DD;
-         null === (DD = this.domLayer) || void 0 === DD || DD.sync(this.clock.timeMs(), this.clock.playing)
+       get _storageKey() {
+         const {
+           token: II,
+           opt_out_capturing_cookie_prefix: JI,
+           consent_persistence_name: iI
+         } = this._instance.config;
+         return iI || (JI ? JI + II : "__ph_opt_in_out_" + II)
+       }
+       get _storedConsent() {
+         const II = this.LrI._get(this._storageKey);
+         return di(II) ? 1 : ei(ai, II) ? 0 : -1
+       }
+       get LrI() {
+         const II = this._config.opt_out_capturing_persistence_type,
+           JI = "localStorage" === II ? eg : xg,
+           iI = JI._is_supported() ? JI : ng;
+ ... (6 more added lines; see GitHub link above)
```

#### 141. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1893-L1894` → after: `L2833-L2834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R2833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L2833-L2834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/336.js#L2833-L2834) · [Before (L1893-L1894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/336.js#L1893-L1894)

```diff
-       emit() {
-         this.emitState(this.getState())
+       _getDnt() {
+         return !!this._config.respect_dnt && [null == zJ ? void 0 : zJ.doNotTrack, null == zJ ? void 0 : zJ.msDoNotTrack, wi.doNotTrack, null == zJ ? void 0 : zJ.globalPrivacyControl].some((II => di(II)))
```

#### 142. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1896-L1898` → after: `L2836-L2846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R2836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L2836-L2846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/336.js#L2836-L2846) · [Before (L1896-L1898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/336.js#L1896-L1898)

```diff
-       emitState(DD) {
-         this.lastState = DD;
-         for (const JD of this.listeners) JD(DD)
+     };
+ 
+     function Ag(II, JI) {
+       var iI;
+       const pI = null == II || null === (iI = II.config) || void 0 === iI ? void 0 : iI.get_current_url;
+       if (!Ki(pI)) return JI;
+       try {
+         const II = pI(JI);
+         return Ci(II) && II ? II : JI
+       } catch (II) {
+         return SE.error("Error in get_current_url, falling back to window.location.href", II), JI
```

#### 143. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1905-L1913` → after: `L2851-L2852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R2851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L2851-L2852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/336.js#L2851-L2852) · [Before (L1905-L1913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/336.js#L1905-L1913)

```diff
-       let {
-         label: JD,
-         held: FD,
-         wide: kD = !1
-       } = DD;
-       return (0, rD.jsx)("span", {
-         className: `brv-key${FD?" brv-key-held":""}${kD?" brv-key-wide":""}`,
-         children: JD
-       })
+       var JI;
+       return II instanceof Element && ("__POSTHOG_TOOLBAR__" === II.id || !!(null === (JI = II.closest) || void 0 === JI ? void 0 : JI.call(II, ".toolbar-global-fade-container")))
```

#### 144. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1927-L1978` → after: `L2856-L2860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R2856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L2856-L2860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/336.js#L2856-L2860) · [Before (L1927-L1978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/336.js#L1927-L1978)

```diff
-       const [JD, FD] = (0, kD.useState)({
-         bits: 0,
-         presses: []
-       });
-       return (0, kD.useEffect)((() => {
-         let JD = 0,
-           kD = "";
-         const sD = () => {
-           JD = requestAnimationFrame(sD);
-           const UD = DD.timeline.toTime(DD.getPositionMs()),
-             {
-               actions: xD,
-               keys: dD
-             } = DD.input,
-             tD = function(DD, JD) {
-               const FD = pD(DD, JD);
- ... (36 more removed lines; see GitHub link above)
+       return !!II && 1 === II.nodeType
+     }
+ 
+     function Wg(II, JI) {
+       return !!II && !!II.tagName && II.tagName.toLowerCase() === JI.toLowerCase()
```

#### 145. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1982-L2053` → after: `L2864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R2864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L2864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/336.js#L2864) · [Before (L1982-L2053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/336.js#L1982-L2053)

```diff
-       let {
-         controller: JD,
-         labels: FD
-       } = DD;
-       const {
-         bits: kD,
-         presses: sD
-       } = BF(JD), UD = DD => function(DD, JD) {
-         return 0 !== (DD & 1 << xD.indexOf(JD))
-       }(kD, DD);
-       return (0, rD.jsxs)("div", {
-         className: "brv-input",
-         "aria-hidden": !0,
-         children: [(0, rD.jsx)("div", {
-           className: "brv-input-slot",
-           children: sD.map((DD => {
- ... (56 more removed lines; see GitHub link above)
+       return !!II && 3 === II.nodeType
```

#### 146. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L2075-L2084` → after: `L2868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R2868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L2868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/336.js#L2868) · [Before (L2075-L2084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/336.js#L2075-L2084)

```diff
-       let {
-         path: JD
-       } = DD;
-       return (0, rD.jsx)("svg", {
-         viewBox: "0 0 24 24",
-         "aria-hidden": !0,
-         children: (0, rD.jsx)("path", {
-           d: JD
-         })
-       })
+       return !!II && 11 === II.nodeType && bg(II.host)
```

#### 147. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L2093-L2105` → after: `L2872-L2881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R2872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L2872-L2881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/336.js#L2872-L2881) · [Before (L2093-L2105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/336.js#L2093-L2105)

```diff
-       let {
-         label: JD,
-         onClick: FD,
-         children: kD
-       } = DD;
-       return (0, rD.jsx)("button", {
-         type: "button",
-         className: "brv-button",
-         title: JD,
-         "aria-label": JD,
-         onClick: FD,
-         children: kD
-       })
+       return II ? Pi(II).split(/\s+/) : []
+     }
+ 
+     function fg(II, JI) {
+       const iI = function(II) {
+         var JI;
+         const iI = null == lJ || null === (JI = lJ.location) || void 0 === JI ? void 0 : JI.href;
+         return ni(iI) ? void 0 : Ag(II, iI)
+       }(JI);
+       return !!(iI && II && II.some((II => iI.match(II))))
```

#### 148. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L2109-L2112` → after: `L2885-L2896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R2885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L2885-L2896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/336.js#L2885-L2896) · [Before (L2109-L2112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/336.js#L2109-L2112)

```diff
-       if (!document.fullscreenEnabled) return;
-       (document.fullscreenElement === DD ? document.exitFullscreen() : DD.requestFullscreen()).catch((DD => {
-         console.warn("Couldn't toggle fullscreen.", DD)
-       }))
+       let JI = "";
+       switch (typeof II.className) {
+         case "string":
+           JI = II.className;
+           break;
+         case "object":
+           JI = (II.className && "baseVal" in II.className ? II.className.baseVal : null) || II.getAttribute("class") || "";
+           break;
+         default:
+           JI = ""
+       }
+       return og(JI)
```

#### 149. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L2116-L2347` → after: `L2900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R2900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L2900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/336.js#L2900) · [Before (L2116-L2347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/336.js#L2116-L2347)

```diff
-       let {
-         data: JD,
-         className: FD,
-         autoPlay: sD = !1,
-         options: UD,
-         labels: xD = SF,
-         onController: dD
-       } = DD;
-       const uD = (0, kD.useRef)(null),
-         pD = (0, kD.useRef)(null),
-         zD = (0, kD.useRef)(UD);
-       zD.current = UD;
-       const jD = (0, kD.useRef)(sD);
-       jD.current = sD;
-       const tD = (0, kD.useRef)(dD);
-       tD.current = dD;
- ... (216 more removed lines; see GitHub link above)
+       return Ai(II) ? null : Pi(II).split(/(\s+)/).filter((II => Lw(II))).join("").replace(/[\r\n]/g, " ").replace(/[ ]+/g, " ").substring(0, 255)
```

#### 150. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L2353-L2358` → after: `L2904-L2975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R2904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L2904-L2975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/336.js#L2904-L2975) · [Before (L2353-L2358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/336.js#L2353-L2358)

```diff
-       let {
-         gameAnalyticsId: JD,
-         recordingId: FD,
-         userContext: sD,
-         autoPlay: UD
-       } = DD;
+       let JI = "";
+       return gw(II) && !ww(II) && II.childNodes && II.childNodes.length && aE(II.childNodes, (function(II) {
+         var iI;
+         Gg(II) && II.textContent && (JI += null !== (iI = tg(II.textContent)) && void 0 !== iI ? iI : "")
+       })), Pi(JI)
+     }
+ 
+     function Tg(II) {
+       var JI;
+       return ni(II.target) ? II.srcElement || null : (null === (JI = II.target) || void 0 === JI ? void 0 : JI.shadowRoot) ? II.composedPath()[0] || null : II.target || null
+     }
+     const dg = ["a", "button", "form", "input", "select", "textarea", "label"];
+ 
+     function ag(II, JI) {
+       const iI = II.matches || II.matchesSelector || II.msMatchesSelector || II.mozMatchesSelector || II.webkitMatchesSelector || II.oMatchesSelector;
+       try {
+ ... (56 more added lines; see GitHub link above)
```

#### 151. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L2360-L2386` → after: `L2977-L2988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R2977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L2977-L2988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/336.js#L2977-L2988) · [Before (L2360-L2386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/336.js#L2360-L2386)

```diff
-         t: xD
-       } = (0, ID.I)(), [dD, uD] = (0, kD.useState)({
-         status: "loading"
-       }), [pD, zD] = (0, kD.useState)(0), jD = (0, kD.useMemo)((() => function(DD) {
-         return {
-           play: DD("studio:replayPlay"),
-           pause: DD("studio:replayPause"),
-           speed: DD("studio:replaySpeed"),
-           skipInactive: DD("studio:replaySkipIdle"),
-           fullscreen: DD("studio:replayFullscreen"),
-           tabHidden: DD("studio:replayTabHidden"),
-           videoFailed: DD("studio:replayVideoFailed"),
-           nothingToShow: DD("studio:replayNothingToShow"),
-           videoGap: DD("studio:replayVideoGap"),
-           error: DD("general:error"),
-           graphicsCrash: DD("studio:replayMarkerGraphicsCrash"),
- ... (11 more removed lines; see GitHub link above)
+         targetElementList: gI
+       } = Ew(II, !1);
+       return !(pI && function(II, JI) {
+         let iI, {
+           safeText: pI,
+           ariaLabel: rI
+         } = JI;
+         if (!0 === II) iI = Qg;
+         else {
+           if (!Zi(II)) return !1;
+           if (II.length > lg) return SE.error(`[PostHog] content_ignorelist array cannot exceed ${lg} items. Use css_selector_ignorelist for more complex matching.`), !1;
+           iI = II.map((II => II.toLowerCase()))
```

#### 152. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L2388-L2398` → after: `L2990-L3001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R2990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L2990-L3001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/336.js#L2990-L3001) · [Before (L2388-L2398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/336.js#L2388-L2398)

```diff
-       }(xD)), [xD]), tD = (0, kD.useMemo)((() => ({
-         resourceHosts: ZF,
-         loadTelemetryChunk: bD.B,
-         refreshUrls: async () => (0, bD.s)(await CF.d.getReplay(sD, JD, FD)),
-         segmentUrls: {
-           load: async DD => (await CF.d.getReplaySegmentUrls(sD, JD, FD, DD, [])).videoSegments,
-           maxSequences: iD.e
-         },
-         telemetryUrls: {
-           load: async DD => (await CF.d.getReplaySegmentUrls(sD, JD, FD, [], DD)).telemetrySegments,
-           maxSequences: iD.j
+         return iI.some((II => Bg(pI, II) || Bg(rI, II)))
+       }(pI, function(II, JI) {
+         for (const iI of JI)
+           if (Iw(iI)) return Jw(iI);
+         for (const iI of JI) {
+           try {
+             if ("pointer" !== (null == lJ ? void 0 : lJ.getComputedStyle(iI).getPropertyValue("cursor"))) break
+           } catch (II) {
+             break
+           }
+           const JI = Jw(iI);
+           if (JI.safeText || JI.ariaLabel) return JI
```

#### 153. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L2400-L2401` → after: `L3003-L3011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R3003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L3003-L3011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/336.js#L3003-L3011) · [Before (L2400-L2401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/336.js#L2400-L2401)

```diff
-       })), [JD, FD]);
-       return (0, kD.useEffect)((() => {
+         return Jw(II)
+       }(II, gI)) || Og(gI, iI))
+     }
+     const mw = II => !II || Wg(II, "html") || !bg(II),
+       Ew = (II, JI) => {
+         if (!lJ || mw(II)) return {
+           parentIsUsefulElement: !1,
+           targetElementList: []
+         };
```

#### 154. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L2403-L2425` → after: `L3013-L3018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R3013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L3013-L3018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/336.js#L3013-L3018) · [Before (L2403-L2425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/336.js#L2403-L2425)

```diff
-         return uD({
-           status: "loading"
-         }), (0, bD.D)({
-           getReplay: () => CF.d.getReplay(sD, JD, FD),
-           loadDomEvents: bD.y,
-           onPreparing: () => {
-             uD({
-               status: "preparing"
-             })
-           },
-           wait: DD => new Promise((JD => {
-             setTimeout(JD, DD)
-           })),
-           isCancelled: () => DD
-         }).then((JD => {
-           if (!DD && null !== JD) {
- ... (7 more removed lines; see GitHub link above)
+         const pI = [II];
+         let rI = II;
+         for (; rI.parentNode && !Wg(rI, "body");) {
+           if (jg(rI.parentNode)) {
+             pI.push(rI.parentNode.host), rI = rI.parentNode.host;
+             continue
```

#### 155. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L2427-L2455` → after: `L3020-L3052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R3020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L3020-L3052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/336.js#L3020-L3052) · [Before (L2427-L2455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/336.js#L2427-L2455)

```diff
-         })).catch((JD => {
-           console.error("Failed to load studio replay", JD), DD || uD({
-             status: "error",
-             message: (0, bD.n)(JD, xD("studio:replayLoadFailed"))
-           })
-         })), () => {
-           DD = !0
-         }
-       }), [JD, FD, pD]), "loading" === dD.status ? (0, rD.jsx)("div", {
-         className: "StudioReplaysMessage",
-         children: (0, rD.jsx)(CD.c, {})
-       }) : "preparing" === dD.status ? (0, rD.jsxs)("div", {
-         className: "StudioReplaysMessage",
-         children: [(0, rD.jsx)(CD.c, {}), xD("studio:replayPreparing")]
-       }) : "error" === dD.status ? (0, rD.jsxs)("div", {
-         className: "StudioReplaysMessage",
- ... (13 more removed lines; see GitHub link above)
+           const mI = Yg(rI);
+           if (!mI) break;
+           if (JI || dg.indexOf(mI.tagName.toLowerCase()) > -1) iI = !0;
+           else try {
+             const II = lJ.getComputedStyle(mI);
+             II && "pointer" === II.getPropertyValue("cursor") && (iI = !0)
+           } catch (II) {}
+           pI.push(mI), rI = mI
+         }
+         return {
+           parentIsUsefulElement: iI,
+           targetElementList: pI
+         }
+       };
+ 
+     function gw(II) {
+ ... (17 more added lines; see GitHub link above)
```

#### 156. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L2459-L2476` → after: `L3056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R3056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L3056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/336.js#L3056) · [Before (L2459-L2476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/336.js#L2459-L2476)

```diff
-       let {
-         onPlay: JD
-       } = DD;
-       const {
-         t: FD
-       } = (0, ID.I)();
-       return (0, rD.jsx)("button", {
-         type: "button",
-         className: "StudioReplayPlaceholder",
-         "aria-label": FD("general:play"),
-         onClick: JD,
-         children: (0, rD.jsx)("span", {
-           className: "StudioReplayPlaceholderPlay",
-           children: (0, rD.jsx)(VD.e, {
-             name: "play"
-           })
- ... (2 more removed lines; see GitHub link above)
+       return !!(Wg(II, "input") && !["button", "checkbox", "submit", "reset"].includes(II.type) || Wg(II, "select") || Wg(II, "textarea") || "true" === II.getAttribute("contenteditable"))
```

#### 157. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L2478-L2504` → after: `L3058-L3063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R3058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L3058-L3063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/336.js#L3058-L3063) · [Before (L2478-L2504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/336.js#L2478-L2504)

```diff
-     var TF = FD(1530);
-     const iF = bD.P.replay,
-       mF = bD.P.filters,
-       KF = bD.P.endedAt,
-       EF = {
-         newPlayers: "studio:replaysFilterNewPlayers",
-         quickQuits: "studio:replaysFilterQuickQuits",
-         neverMoved: "studio:replaysFilterNeverMoved",
-         leftAfterDying: "studio:replaysFilterLeftAfterDying",
-         unboundKeys: "studio:replaysFilterUnboundKeys",
-         lowFps: "studio:replaysFilterLowFps",
-         mobile: "studio:replaysFilterMobile",
-         chromebooks: "studio:replaysFilterChromebooks",
-         errors: "studio:replaysFilterErrors"
-       },
-       YF = {
- ... (11 more removed lines; see GitHub link above)
+     const Mw = new RegExp("^(?:(4[0-9]{12}(?:[0-9]{3})?)|(5[1-5][0-9]{14})|(6(?:011|5[0-9]{2})[0-9]{12})|(3[47][0-9]{13})|(3(?:0[0-5]|[68][0-9])[0-9]{11})|((?:2131|1800|35[0-9]{3})[0-9]{11}))$"),
+       uw = /(^|[^0-9A-Za-z_])([0-9][0-9 -]*[0-9])(?=$|[^0-9A-Za-z_])/g,
+       xw = [16, 15, 14, 13],
+       kw = new RegExp("^(\\d{3}-?\\d{2}-?\\d{4})$"),
+       ew = new RegExp("(^|[^0-9])((?!000|666)[0-9]{3}-?(?!00)[0-9]{2}-?(?!0000)[0-9]{4})(?=$|([^0-9]))", "g"),
+       Pw = /[0-9A-Za-z_]/;
```

#### 158. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L2507-L2536` → after: `L3066-L3072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R3066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L3066-L3072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/336.js#L3066-L3072) · [Before (L2507-L2536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/336.js#L2507-L2536)

```diff
-       let {
-         item: JD,
-         selected: FD,
-         onSelect: kD
-       } = DD;
-       const {
-         t: sD
-       } = (0, ID.I)(), xD = (0, bD.o)(JD);
-       return (0, rD.jsxs)("button", {
-         type: "button",
-         className: UD()("StudioReplayListItem", {
-           StudioReplayListItemSelected: FD
-         }),
-         onClick: kD,
-         children: [(0, rD.jsxs)("div", {
-           className: "StudioReplayListItemTop",
- ... (14 more removed lines; see GitHub link above)
+       let JI = 0,
+         iI = !1;
+       for (let pI = II.length - 1; pI >= 0; pI--) {
+         let rI = II.charCodeAt(pI) - 48;
+         iI && (rI *= 2, rI > 9 && (rI -= 9)), JI += rI, iI = !iI
+       }
+       return JI % 10 == 0
```

#### 159. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L2540-L2564` → after: `L3076-L3106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R3076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L3076-L3106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/336.js#L3076-L3106) · [Before (L2540-L2564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/336.js#L2540-L2564)

```diff
-       let {
-         gameAnalyticsId: JD,
-         userContext: FD,
-         availability: kD
-       } = DD;
-       const {
-         t: sD
-       } = (0, ID.I)();
-       return "on" === kD ? (0, rD.jsx)(aF, {
-         gameAnalyticsId: JD,
-         userContext: FD
-       }) : "failed" === kD ? (0, rD.jsxs)("div", {
-         className: "StudioReplaysTab StudioReplaysMessage",
-         children: [(0, rD.jsx)(VD.e, {
-           name: "face-dizzy"
-         }), sD("studio:replaysStartFailed"), (0, rD.jsx)(ZD.X, {
- ... (9 more removed lines; see GitHub link above)
+       let JI = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+       if (Ai(II)) return !1;
+       if (Ci(II)) {
+         if (II = Pi(II), JI ? Mw.test((II || "").replace(/[- ]/g, "")) : function(II) {
+             let JI;
+             for (uw.lastIndex = 0; JI = uw.exec(II);) {
+               const II = JI[2];
+               if (!II) continue;
+               const iI = II.replace(/[- ]/g, "");
+               for (let JI = 0; iI.length > JI; JI++)
+                 for (const II of xw) {
+                   const pI = JI + II;
+                   if (iI.length >= pI) {
+                     const II = iI.slice(JI, pI);
+                     if (Mw.test(II) && Dw(II)) return !0
+                   }
+ ... (15 more added lines; see GitHub link above)
```

#### 160. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L2568-L2599` → after: `L3110-L3112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R3110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L3110-L3112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/336.js#L3110-L3112) · [Before (L2568-L2599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/336.js#L2568-L2599)

```diff
-       var JD, FD;
-       let {
-         gameAnalyticsId: sD,
-         userContext: xD
-       } = DD;
-       const {
-         t: dD
-       } = (0, ID.I)(), uD = function(DD, JD) {
-         const {
-           t: FD
-         } = (0, ID.I)(), [sD, UD] = (0, kD.useState)({
-           status: "loading"
-         });
-         return (0, kD.useEffect)((() => {
-           let kD = !1;
-           return UD({
- ... (16 more removed lines; see GitHub link above)
+       let JI = Sg(II);
+       return JI = `${JI} ${Hw(II)}`.trim(), Lw(JI) ? JI : ""
+     }
```

#### 161. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L2601-L2605` → after: `L3114-L3165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R3114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L3114-L3165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/336.js#L3114-L3165) · [Before (L2601-L2605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/336.js#L2601-L2605)

```diff
-       function mD(DD) {
-         DD === BD && DD === GD || (iD.current = null, qD.current = !0, fD(!0), LD(DD), zD((JD => {
-           (0, cD.j)(JD, iF, DD)
-         }), {
-           push: !0
+     function Hw(II) {
+       let JI = "";
+       return II && II.childNodes && II.childNodes.length && aE(II.childNodes, (function(II) {
+         var iI;
+         if (II && "span" === (null === (iI = II.tagName) || void 0 === iI ? void 0 : iI.toLowerCase())) try {
+           const iI = Sg(II);
+           JI = `${JI} ${iI}`.trim(), II.childNodes && II.childNodes.length && (JI = `${JI} ${Hw(II)}`.trim())
+         } catch (II) {
+           SE.error("[AutoCapture]", II)
+         }
+       })), JI
+     }
+ 
+     function qw(II) {
+       return II.replace(/"|\\"/g, '\\"')
+     }
+ ... (36 more added lines; see GitHub link above)
```

#### 162. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L2609-L2612` → after: `L3183-L3250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R3183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L3183-L3250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/336.js#L3183-L3250) · [Before (L2609-L2612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/336.js#L2609-L2612)

```diff
-       function KD(DD) {
-         let JD = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         GD !== BD && (iD.current = GD), zD((FD => {
-           (0, cD.j)(FD, iF, GD), (0, cD.j)(FD, mF, (0, bD.i)(DD)), JD && (0, cD.j)(FD, KF, null)
+     function Fw(II, JI) {
+       let iI = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
+       const pI = II.config.segment;
+       if (!pI) return JI();
+       const {
+         analytics: rI,
+         filterProperties: mI
+       } = (II => Ki(II.register))(EI = pI) ? {
+         analytics: EI
+       } : EI;
+       var EI;
+       ! function(II, JI, iI, pI) {
+         const rI = JI => {
+             const rI = () => JI.anonymousId() || Eg();
+             II.config.get_device_id = rI, pI && JI.id() && (II.register({
+               distinct_id: JI.id(),
+ ... (52 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/337.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/337.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb)

#### 1. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L5-L8395` → after: `L4-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L4-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/337.js#L4-L19) · [Before (L5-L8395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/337.js#L5-L8395)

```diff
-   43765: (DD, JD, FD) => {
-     FD.d(JD, {
-       b: () => Tx,
-       d: () => ix,
-       f: () => mx,
-       j: () => tu
-     });
-     var kD, sD = Object.defineProperty,
-       UD = (DD, JD, FD) => ((DD, JD, FD) => JD in DD ? sD(DD, JD, {
-         enumerable: !0,
-         configurable: !0,
-         writable: !0,
-         value: FD
-       }) : DD[JD] = FD)(DD, "symbol" !== typeof JD ? JD + "" : JD, FD),
-       xD = Object.defineProperty,
-       dD = (DD, JD, FD) => ((DD, JD, FD) => JD in DD ? xD(DD, JD, {
- ... (8375 more removed lines; see GitHub link above)
+   43091: (II, JI, iI) => {
+     iI.r(JI), iI.d(JI, {
+       getBlockFaces: () => kI,
+       getBlockTextureUrl: () => eI,
+       getIngameIconUrl: () => LI,
+       getItemIconUrl: () => DI,
+       getItemTextureUrl: () => PI,
+       getParticleTextureUrl: () => XI
+     });
+     var pI = iI(13073),
+       rI = iI(43099),
+       mI = iI(12984),
+       EI = iI(6179);
+     const gI = new Set,
+       wI = new Set;
+     let MI = null;
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L8397-L8452` → after: `L21-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/337.js#L21-L24) · [Before (L8397-L8452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/337.js#L8397-L8452)

```diff
-     function yd(DD, JD, FD) {
-       if (DD instanceof Array) return DD.map((DD => yd(DD, JD, FD)));
-       if (null === DD) return DD;
-       if (DD instanceof Float32Array || DD instanceof Float64Array || DD instanceof Int32Array || DD instanceof Uint32Array || DD instanceof Uint8Array || DD instanceof Uint16Array || DD instanceof Int16Array || DD instanceof Int8Array || DD instanceof Uint8ClampedArray) {
-         return {
-           rr_type: DD.constructor.name,
-           args: [Object.values(DD)]
-         }
-       }
-       if (DD instanceof ArrayBuffer) {
-         return {
-           rr_type: DD.constructor.name,
-           base64: function(DD) {
-             var JD, FD = new Uint8Array(DD),
-               kD = FD.length,
-               sD = "";
- ... (40 more removed lines; see GitHub link above)
+     function uI(II) {
+       gI.has(II) || (gI.add(II), wI.add(II), MI ??= setTimeout((() => {
+         console.warn(`Docs gallery: no default texture for ${wI.size} names`, [...wI]), wI.clear(), MI = null
+       }), 1e3))
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L8460-L8461` → after: `L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/337.js#L27) · [Before (L8460-L8461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/337.js#L8460-L8461)

```diff
-     function Gd(DD, JD, FD, kD) {
-       const sD = [];
+     function xI(II, JI) {
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L8463-L8481` → after: `L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/337.js#L29) · [Before (L8463-L8481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/337.js#L8463-L8481)

```diff
-         const UD = AU(DD.HTMLCanvasElement.prototype, "getContext", (function(DD) {
-           return function(sD) {
-             for (var UD = arguments.length, xD = new Array(UD > 1 ? UD - 1 : 0), dD = 1; dD < UD; dD++) xD[dD - 1] = arguments[dD];
-             if (!zx(this, JD, FD, !0)) {
-               const DD = function(DD) {
-                 return "experimental-webgl" === DD ? "webgl" : DD
-               }(sD);
-               if ("__context" in this || (this.__context = DD), kD && ["webgl", "webgl2"].includes(DD))
-                 if (xD[0] && "object" === typeof xD[0]) {
-                   const DD = xD[0];
-                   DD.preserveDrawingBuffer || (DD.preserveDrawingBuffer = !0)
-                 } else xD.splice(0, 1, {
-                   preserveDrawingBuffer: !0
-                 })
-             }
-             return DD.apply(this, [sD, ...xD])
- ... (3 more removed lines; see GitHub link above)
+         return (0, mI.getDefaultTexture)(II, JI).url
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L8483` → after: `L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/337.js#L31) · [Before (L8483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/337.js#L8483)

```diff
-         console.error("failed to patch HTMLCanvasElement.prototype.getContext")
+         return uI(II), null
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L8534-L8808` → after: `L36-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L36-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/337.js#L36-L38) · [Before (L8534-L8808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/337.js#L8534-L8808)

```diff
-       let JD;
-       try {
-         if (JD = Sd && (self.URL || self.webkitURL).createObjectURL(Sd), !JD) throw "";
-         const FD = new Worker(JD, {
-           name: null == DD ? void 0 : DD.name
-         });
-         return FD.addEventListener("error", (() => {
-           (self.URL || self.webkitURL).revokeObjectURL(JD)
-         })), FD
-       } catch (FD) {
-         return new Worker("data:text/javascript;charset=utf-8," + encodeURIComponent(Ld), {
-           name: null == DD ? void 0 : DD.name
-         })
-       } finally {
-         JD && (self.URL || self.webkitURL).revokeObjectURL(JD)
-       }
- ... (259 more removed lines; see GitHub link above)
+       var JI, iI;
+       const mI = rI.l[II];
+       if (!mI || mI.itemTexture || !mI.textureInfo) return null;
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L8810-L9446` → after: `L40-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L40-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/337.js#L40-L50) · [Before (L8810-L9446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/337.js#L8810-L9446)

```diff
-         emit: JD,
-         checkoutEveryNms: FD,
-         checkoutEveryNth: kD,
-         blockClass: sD = "rr-block",
-         blockSelector: UD = null,
-         ignoreClass: xD = "rr-ignore",
-         ignoreSelector: dD = null,
-         maskTextClass: uD = "rr-mask",
-         maskTextSelector: pD = null,
-         inlineStylesheet: zD = !0,
-         maskAllInputs: jD,
-         maskInputOptions: tD,
-         slimDOMOptions: eD,
-         maskInputFn: yD,
-         maskTextFn: hD,
-         hooks: rD,
- ... (621 more removed lines; see GitHub link above)
+         textureInfo: gI,
+         texturePerSide: wI
+       } = mI, MI = II => {
+         return "string" === typeof(JI = wI && Array.isArray(gI) ? gI[wI[II]] : gI) ? xI(JI, EI.g.BLOCK) : JI && "object" === typeof JI && "animTextures" in JI ? xI((0, pI.i)(JI), EI.g.BLOCK) : null;
+         var JI
+       }, uI = MI(2);
+       return uI ? {
+         top: uI,
+         left: null !== (JI = MI(4)) && void 0 !== JI ? JI : uI,
+         right: null !== (iI = MI(0)) && void 0 !== iI ? iI : uI
+       } : null
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L9455` → after: `L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/337.js#L54) · [Before (L9455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/337.js#L9455)

```diff
-       return void 0 === DD ? [] : [].concat(DD)
+       return xI(II.replace(/\.png$/, ""), EI.g.BLOCK)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L9459-L9471` → after: `L58-L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L58-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/337.js#L58-L60) · [Before (L9459-L9471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/337.js#L9459-L9471)

```diff
-       return {
-         type: "xstate.assign",
-         assignment: DD
-       }
-     }
- 
-     function gd(DD, JD) {
-       return "string" == typeof(DD = "string" == typeof DD && JD && JD[DD] ? JD[DD] : DD) ? {
-         type: DD
-       } : "function" == typeof DD ? {
-         type: DD.name,
-         exec: DD
-       } : DD
+       var JI;
+       const iI = rI.l[II];
+       return xI(null !== (JI = null === iI || void 0 === iI ? void 0 : iI.itemTexture) && void 0 !== JI ? JI : "string" === typeof(null === iI || void 0 === iI ? void 0 : iI.textureInfo) ? iI.textureInfo : II, EI.g.ITEM)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L9475-L9477` → after: `L64-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L64-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/337.js#L64-L65) · [Before (L9475-L9477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/337.js#L9475-L9477)

```diff
-       return function(JD) {
-         return DD === JD
-       }
+       var JI, iI;
+       return rI.l[II] ? null !== (JI = null === (iI = kI(II)) || void 0 === iI ? void 0 : iI.top) && void 0 !== JI ? JI : PI(II) : null
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L9481-L9603` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/337.js#L69) · [Before (L9481-L9603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/337.js#L9481-L9603)

```diff
-       return "string" == typeof DD ? {
-         type: DD
-       } : DD
-     }
- 
-     function ld(DD, JD) {
-       return {
-         value: DD,
-         context: JD,
-         actions: [],
-         changed: !1,
-         matches: vd(DD)
-       }
-     }
- 
-     function Od(DD, JD, FD) {
- ... (107 more removed lines; see GitHub link above)
+       return xI(II, EI.g.ICON)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L9919-L10106` → after: `L74-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L74-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/337.js#L74-L76) · [Before (L9919-L10106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/337.js#L9919-L10106)

```diff
-         const DD = UD.get(JD) || FD,
-           dD = "commands" in DD ? DD.commands : [DD];
-         if ([Ex.WebGL, Ex.WebGL2].includes(FD.type)) {
-           for (let DD = 0; DD < dD.length; DD++) {
-             const JD = dD[DD];
-             await ku({
-               mutation: JD,
-               type: FD.type,
-               target: kD,
-               imageMap: sD,
-               errorHandler: xD
-             })
-           }
-           return
-         }
-         await async function(DD) {
- ... (172 more removed lines; see GitHub link above)
+         return iI(6364)(`./${II}.png`)
+       } catch {
+         return uI(II), null
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L10109-L11240` → after: `L79-L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L79-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/337.js#L79-L240) · [Before (L10109-L11240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/337.js#L10109-L11240)

```diff
- 
-     function xu(DD, JD) {
-       if ("DIALOG" !== DD.nodeName || DD instanceof kU) return;
-       const FD = DD,
-         kD = FD.open,
-         sD = kD && FD.matches("dialog:modal"),
-         UD = FD.getAttribute("rr_open_mode"),
-         xD = "string" === typeof(null == JD ? void 0 : JD.attributes.open) || "string" === typeof FD.getAttribute("open"),
-         dD = "modal" === UD;
-       kD && !(sD && "non-modal" === UD || !sD && dD) || (FD.isConnected ? (kD && FD.close(), xD && (dD ? FD.showModal() : FD.show())) : console.warn("dialog is not attached to the dom", FD))
-     }
- 
-     function du(DD, JD) {
-       if ("DIALOG" !== DD.nodeName || DD instanceof kU) return;
-       const FD = DD;
-       FD.isConnected ? null === JD.attributes.open && (FD.removeAttribute("open"), FD.removeAttribute("rr_open_mode")) : console.warn("dialog is not attached to the dom", FD)
- ... (1116 more removed lines; see GitHub link above)
+   },
+   43125: (II, JI, iI) => {
+     iI.d(JI, {
+       c: () => pI
+     });
+     const pI = {
+       "skyblock:forged:astral-astral-astral": {
+         name: "Heart of the Cosmos",
+         lore: "Three shards of the night sky, forged as one. The stars answer whoever holds it.",
+         damageMultiplier: 1.8,
+         cooldownMultiplier: .8,
+         ability: "starfall"
+       },
+       "skyblock:forged:astral-moonstone-sanguine": {
+         name: "Eclipse Edge",
+         lore: "Moonlight over starlight over blood: the sky goes dark wherever it is drawn.",
+ ... (146 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/338.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/338.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31)

#### 1. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L5` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/338.js#L4) · [Before (L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/338.js#L5)

```diff
-   43775: (DD, JD, FD) => {
+   43144: (II, JI, iI) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L7-L24` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/338.js#L6) · [Before (L7-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/338.js#L7-L24)

```diff
-       FirebaseError: () => kD.b,
-       SDK_VERSION: () => kD.e,
-       _DEFAULT_ENTRY_NAME: () => kD.h,
-       oN: () => kD.l,
-       _addOrOverwriteComponent: () => kD.m,
-       _apps: () => kD.q,
-       _clearComponents: () => kD.u,
-       _components: () => kD.v,
-       _getProvider: () => kD.y,
-       _registerComponent: () => kD.z,
-       _removeServiceInstance: () => kD.D,
-       deleteApp: () => kD.H,
-       getApp: () => kD.O,
-       getApps: () => kD.L,
-       initializeApp: () => kD.P,
-       onLog: () => kD.T,
- ... (2 more removed lines; see GitHub link above)
+       playDocsSound: () => wI
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L26-L27` → after: `L8-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L8-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/338.js#L8-L74) · [Before (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/338.js#L26-L27)

```diff
-     var kD = FD(43784);
-     (0, kD.W)("firebase", "9.23.0", "app")
+     var pI = iI(7927),
+       rI = iI(12961),
+       mI = iI(1574),
+       EI = iI(12952);
+     const gI = new Map;
+ 
+     function wI(II, JI, iI, wI, MI) {
+       let uI, xI = 0;
+       if (JI) uI = new pI.Howl({
+         src: [`${mI.clientSideServerUrls.staticUrl}/sounds/music/${II}.mp3`],
+         html5: !0,
+         volume: iI
+       });
+       else {
+         const JI = (0, rI.w)(II);
+         xI = JI.ms / 1e3, uI = gI.get(II), uI || (uI = new pI.Howl({
+ ... (51 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/339.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/339.js` (91 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f)

#### 1. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L1` → after: `L1`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/339.js#L1) · [Before (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/339.js#L1)

```diff
- /*! For license information please see f5x29.339.f4dba512.chunk.js.LICENSE.txt */
+ /*! For license information please see kqlyxh.339.0d255c2d.chunk.js.LICENSE.txt */
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L5-L208` → after: `L5-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L5-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/339.js#L5-L7) · [Before (L5-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/339.js#L5-L208)

```diff
-   43793: (DD, JD, FD) => {
-     FD.d(JD, {
-       A: () => jD,
-       C: () => zD,
-       F: () => tD,
-       I: () => RD,
-       J: () => yD,
-       N: () => rD,
-       Q: () => cD,
-       T: () => BD,
-       X: () => LD,
-       Y: () => hD,
-       _: () => GD,
-       cb: () => bD,
-       d: () => eD,
-       db: () => VD,
- ... (188 more removed lines; see GitHub link above)
+   46011: II => {
+     II.exports = function(II) {
+       return null != II && null != II.constructor && "function" === typeof II.constructor.isBuffer && II.constructor.isBuffer(II)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L211-L212` → after: `L33-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L33-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/339.js#L33-L38) · [Before (L211-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/339.js#L211-L212)

```diff
-     function GD() {
-       return "object" === typeof navigator && "ReactNative" === navigator.product
+     function uI(II) {
+       if (II) {
+         var JI = II.length || II.byteLength,
+           iI = pI.log2(JI);
+         wI[iI].push(II)
+       }
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L215-L217` → after: `L41-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L41-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/339.js#L41-L45) · [Before (L215-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/339.js#L215-L217)

```diff
-     function BD() {
-       const DD = yD();
-       return DD.indexOf("MSIE ") >= 0 || DD.indexOf("Trident/") >= 0
+     function xI(II) {
+       II = pI.nextPow2(II);
+       var JI = pI.log2(II),
+         iI = wI[JI];
+       return iI.length > 0 ? iI.pop() : new ArrayBuffer(II)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L220-L225` → after: `L48-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L48-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/339.js#L48-L49) · [Before (L220-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/339.js#L220-L225)

```diff
-     function LD() {
-       try {
-         return "object" === typeof indexedDB
-       } catch (DD) {
-         return !1
-       }
+     function kI(II) {
+       return new Uint8Array(xI(II), 0, II)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L228-L245` → after: `L52-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L52-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/339.js#L52-L53) · [Before (L228-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/339.js#L228-L245)

```diff
-     function SD() {
-       return new Promise(((DD, JD) => {
-         try {
-           let FD = !0;
-           const kD = "validate-browser-context-for-indexeddb-analytics-module",
-             sD = self.indexedDB.open(kD);
-           sD.onsuccess = () => {
-             sD.result.close(), FD || self.indexedDB.deleteDatabase(kD), DD(!0)
-           }, sD.onupgradeneeded = () => {
-             FD = !1
-           }, sD.onerror = () => {
-             var DD;
-             JD((null === (DD = sD.error) || void 0 === DD ? void 0 : DD.message) || "")
-           }
-         } catch (FD) {
-           JD(FD)
- ... (2 more removed lines; see GitHub link above)
+     function eI(II) {
+       return new Uint16Array(xI(2 * II), 0, II)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L248-L272` → after: `L56-L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L56-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/339.js#L56-L57) · [Before (L248-L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/339.js#L248-L272)

```diff
-     function fD() {
-       return !("undefined" === typeof navigator || !navigator.cookieEnabled)
-     }
-     class nD extends Error {
-       constructor(DD, JD, FD) {
-         super(JD), this.code = DD, this.customData = FD, this.name = "FirebaseError", Object.setPrototypeOf(this, nD.prototype), Error.captureStackTrace && Error.captureStackTrace(this, qD.prototype.create)
-       }
-     }
-     class qD {
-       constructor(DD, JD, FD) {
-         this.service = DD, this.serviceName = JD, this.errors = FD
-       }
-       create(DD) {
-         const JD = (arguments.length <= 1 ? void 0 : arguments[1]) || {},
-           FD = `${this.service}/${DD}`,
-           kD = this.errors[DD],
- ... (9 more removed lines; see GitHub link above)
+     function PI(II) {
+       return new Uint32Array(xI(4 * II), 0, II)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L277-L279` → after: `L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/339.js#L61) · [Before (L277-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/339.js#L277-L279)

```diff
-       for (const JD in DD)
-         if (Object.prototype.hasOwnProperty.call(DD, JD)) return !1;
-       return !0
+       return new Int8Array(xI(II), 0, II)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L282-L296` → after: `L64-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L64-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/339.js#L64-L65) · [Before (L282-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/339.js#L282-L296)

```diff
-     function CD(DD, JD) {
-       if (DD === JD) return !0;
-       const FD = Object.keys(DD),
-         kD = Object.keys(JD);
-       for (const sD of FD) {
-         if (!kD.includes(sD)) return !1;
-         const FD = DD[sD],
-           UD = JD[sD];
-         if (ZD(FD) && ZD(UD)) {
-           if (!CD(FD, UD)) return !1
-         } else if (FD !== UD) return !1
-       }
-       for (const sD of kD)
-         if (!FD.includes(sD)) return !1;
-       return !0
+     function LI(II) {
+       return new Int16Array(xI(2 * II), 0, II)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L300` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/339.js#L69) · [Before (L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/339.js#L300)

```diff
-       return null !== DD && "object" === typeof DD
+       return new Int32Array(xI(4 * II), 0, II)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L304-L308` → after: `L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/339.js#L73) · [Before (L304-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/339.js#L304-L308)

```diff
-       const JD = [];
-       for (const [FD, kD] of Object.entries(DD)) Array.isArray(kD) ? kD.forEach((DD => {
-         JD.push(encodeURIComponent(FD) + "=" + encodeURIComponent(DD))
-       })) : JD.push(encodeURIComponent(FD) + "=" + encodeURIComponent(kD));
-       return JD.length ? "&" + JD.join("&") : ""
+       return new Float32Array(xI(4 * II), 0, II)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L312-L318` → after: `L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/339.js#L77) · [Before (L312-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/339.js#L312-L318)

```diff
-       const JD = {};
-       return DD.replace(/^\?/, "").split("&").forEach((DD => {
-         if (DD) {
-           const [FD, kD] = DD.split("=");
-           JD[decodeURIComponent(FD)] = decodeURIComponent(kD)
-         }
-       })), JD
+       return new Float64Array(xI(8 * II), 0, II)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L322-L325` → after: `L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/339.js#L81) · [Before (L322-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/339.js#L322-L325)

```diff
-       const JD = DD.indexOf("?");
-       if (!JD) return "";
-       const FD = DD.indexOf("#", JD);
-       return DD.substring(JD, FD > 0 ? FD : void 0)
+       return EI ? new Uint8ClampedArray(xI(II), 0, II) : kI(II)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L328-L330` → after: `L84-L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L84-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/339.js#L84-L85) · [Before (L328-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/339.js#L328-L330)

```diff
-     function iD(DD, JD) {
-       const FD = new mD(DD, JD);
-       return FD.subscribe.bind(FD)
+     function ZI(II) {
+       return new DataView(xI(II), 0, II)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L332-L389` → after: `L87-L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L87-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/339.js#L87-L93) · [Before (L332-L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/339.js#L332-L389)

```diff
-     class mD {
-       constructor(DD, JD) {
-         this.observers = [], this.unsubscribes = [], this.observerCount = 0, this.task = Promise.resolve(), this.finalized = !1, this.onNoObservers = JD, this.task.then((() => {
-           DD(this)
-         })).catch((DD => {
-           this.error(DD)
-         }))
-       }
-       next(DD) {
-         this.forEachObserver((JD => {
-           JD.next(DD)
-         }))
-       }
-       error(DD) {
-         this.forEachObserver((JD => {
-           JD.error(DD)
- ... (42 more removed lines; see GitHub link above)
+     JI.free = function(II) {
+       if (mI(II)) MI[pI.log2(II.length)].push(II);
+       else {
+         if ("[object ArrayBuffer]" !== Object.prototype.toString.call(II) && (II = II.buffer), !II) return;
+         var JI = II.length || II.byteLength,
+           iI = 0 | pI.log2(JI);
+         wI[iI].push(II)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L391-L394` → after: `L95-L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L95-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/339.js#L95-L128) · [Before (L391-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/339.js#L391-L394)

```diff
-       close(DD) {
-         this.finalized || (this.finalized = !0, void 0 !== DD && (this.finalError = DD), this.task.then((() => {
-           this.observers = void 0, this.onNoObservers = void 0
-         })))
+     }, JI.freeUint8 = JI.freeUint16 = JI.freeUint32 = JI.freeInt8 = JI.freeInt16 = JI.freeInt32 = JI.freeFloat32 = JI.freeFloat = JI.freeFloat64 = JI.freeDouble = JI.freeUint8Clamped = JI.freeDataView = function(II) {
+       uI(II.buffer)
+     }, JI.freeArrayBuffer = uI, JI.freeBuffer = function(II) {
+       MI[pI.log2(II.length)].push(II)
+     }, JI.malloc = function(II, JI) {
+       if (void 0 === JI || "arraybuffer" === JI) return xI(II);
+       switch (JI) {
+         case "uint8":
+           return kI(II);
+         case "uint16":
+           return eI(II);
+         case "uint32":
+           return PI(II);
+         case "int8":
+           return DI(II);
+         case "int16":
+ ... (18 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L397-L410` → after: `L134-L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L134-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/339.js#L134-L135) · [Before (L397-L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/339.js#L397-L410)

```diff
- 
-     function KD() {}
-     const ED = 1e3,
-       YD = 2,
-       MD = 144e5,
-       ND = .5;
- 
-     function aD(DD) {
-       let JD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : YD;
-       const FD = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ED) * Math.pow(JD, DD),
-         kD = Math.round(ND * FD * (Math.random() - .5) * 2);
-       return Math.min(MD, FD + kD)
-     }
- 
+   },
+   45999: (II, JI) => {
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L412` → after: `L137-L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L137-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/339.js#L137-L138) · [Before (L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/339.js#L412)

```diff
-       return DD && DD._delegate ? DD._delegate : DD
+       var JI = 32;
+       return (II &= -II) && JI--, 65535 & II && (JI -= 16), 16711935 & II && (JI -= 8), 252645135 & II && (JI -= 4), 858993459 & II && (JI -= 2), 1431655765 & II && (JI -= 1), JI
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L414-L455` → after: `L140-L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L140-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/339.js#L140-L163) · [Before (L414-L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/339.js#L414-L455)

```diff
-   },
-   43784: (DD, JD, FD) => {
-     FD.d(JD, {
-       b: () => UD.i,
-       e: () => jJ,
-       h: () => WD,
-       l: () => FJ,
-       m: () => kJ,
-       q: () => DJ,
-       u: () => dJ,
-       v: () => JJ,
-       y: () => UJ,
-       z: () => sJ,
-       D: () => xJ,
-       H: () => hJ,
-       O: () => eJ,
- ... (26 more removed lines; see GitHub link above)
+     JI.INT_BITS = 32, JI.INT_MAX = 2147483647, JI.INT_MIN = -1 << 31, JI.sign = function(II) {
+       return (II > 0) - (II < 0)
+     }, JI.abs = function(II) {
+       var JI = II >> 31;
+       return (II ^ JI) - JI
+     }, JI.min = function(II, JI) {
+       return JI ^ (II ^ JI) & -(II < JI)
+     }, JI.max = function(II, JI) {
+       return II ^ (II ^ JI) & -(II < JI)
+     }, JI.isPow2 = function(II) {
+       return !(II & II - 1) && !!II
+     }, JI.log2 = function(II) {
+       var JI, iI;
+       return JI = (II > 65535) << 4, JI |= iI = ((II >>>= JI) > 255) << 3, JI |= iI = ((II >>>= iI) > 15) << 2, (JI |= iI = ((II >>>= iI) > 3) << 1) | (II >>>= iI) >> 1
+     }, JI.log10 = function(II) {
+       return II >= 1e9 ? 9 : II >= 1e8 ? 8 : II >= 1e7 ? 7 : II >= 1e6 ? 6 : II >= 1e5 ? 5 : II >= 1e4 ? 4 : II >= 1e3 ? 3 : II >= 100 ? 2 : II >= 10 ? 1 : 0
+ ... (8 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L457-L468` → after: `L165-L172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L165-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/339.js#L165-L172) · [Before (L457-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/339.js#L457-L468)

```diff
- 
-     function yD(DD) {
-       return DD !== IDBDatabase.prototype.transaction || "objectStoreNames" in IDBTransaction.prototype ? (dD || (dD = [IDBCursor.prototype.advance, IDBCursor.prototype.continue, IDBCursor.prototype.continuePrimaryKey])).includes(DD) ? function() {
-         for (var JD = arguments.length, FD = new Array(JD), kD = 0; kD < JD; kD++) FD[kD] = arguments[kD];
-         return DD.apply(GD(this), FD), rD(uD.get(this))
-       } : function() {
-         for (var JD = arguments.length, FD = new Array(JD), kD = 0; kD < JD; kD++) FD[kD] = arguments[kD];
-         return rD(DD.apply(GD(this), FD))
-       } : function(JD) {
-         for (var FD = arguments.length, kD = new Array(FD > 1 ? FD - 1 : 0), sD = 1; sD < FD; sD++) kD[sD - 1] = arguments[sD];
-         const UD = DD.call(GD(this), JD, ...kD);
-         return zD.set(UD, JD.sort ? JD.sort() : [JD]), rD(UD)
+     var pI = new Array(256);
+     ! function(II) {
+       for (var JI = 0; JI < 256; ++JI) {
+         var iI = JI,
+           pI = JI,
+           rI = 7;
+         for (iI >>>= 1; iI; iI >>>= 1) pI <<= 1, pI |= 1 & iI, --rI;
+         II[JI] = pI << rI & 255
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L471-L488` → after: `L188-L202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L188-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/339.js#L188-L202) · [Before (L471-L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/339.js#L471-L488)

```diff
- 
-     function hD(DD) {
-       return "function" === typeof DD ? yD(DD) : (DD instanceof IDBTransaction && function(DD) {
-         if (pD.has(DD)) return;
-         const JD = new Promise(((JD, FD) => {
-           const kD = () => {
-               DD.removeEventListener("complete", sD), DD.removeEventListener("error", UD), DD.removeEventListener("abort", UD)
-             },
-             sD = () => {
-               JD(), kD()
-             },
-             UD = () => {
-               FD(DD.error || new DOMException("AbortError", "AbortError")), kD()
-             };
-           DD.addEventListener("complete", sD), DD.addEventListener("error", UD), DD.addEventListener("abort", UD)
-         }));
- ... (2 more removed lines; see GitHub link above)
+   },
+   45991: (II, JI, iI) => {
+     II.exports = function(II, JI, iI) {
+       switch (arguments.length) {
+         case 1:
+           return pI = [], MI(rI = II, rI, uI, !0), pI;
+         case 2:
+           return "function" === typeof JI ? MI(II, II, JI, !0) : function(II, JI) {
+             return pI = [], MI(II, JI, uI, !1), pI
+           }(II, JI);
+         case 3:
+           return MI(II, JI, iI, !1);
+         default:
+           throw new Error("box-intersect: Invalid arguments")
+       }
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L490-L517` → after: `L204-L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L204-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/339.js#L204-L207) · [Before (L490-L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/339.js#L490-L517)

```diff
-     }
- 
-     function rD(DD) {
-       if (DD instanceof IDBRequest) return function(DD) {
-         const JD = new Promise(((JD, FD) => {
-           const kD = () => {
-               DD.removeEventListener("success", sD), DD.removeEventListener("error", UD)
-             },
-             sD = () => {
-               JD(rD(DD.result)), kD()
-             },
-             UD = () => {
-               FD(DD.error), kD()
-             };
-           DD.addEventListener("success", sD), DD.addEventListener("error", UD)
-         }));
- ... (12 more removed lines; see GitHub link above)
+     };
+     var pI, rI = iI(45997),
+       mI = iI(46019),
+       EI = iI(46026);
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L520-L532` → after: `L210-L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L210-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/339.js#L210-L212) · [Before (L520-L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/339.js#L520-L532)

```diff
-       if (!(DD instanceof IDBDatabase) || JD in DD || "string" !== typeof JD) return;
-       if (SD.get(JD)) return SD.get(JD);
-       const FD = JD.replace(/FromIndex$/, ""),
-         kD = JD !== FD,
-         sD = LD.includes(FD);
-       if (!(FD in (kD ? IDBIndex : IDBObjectStore).prototype) || !sD && !BD.includes(FD)) return;
-       const UD = async function(DD) {
-         const JD = this.transaction(DD, sD ? "readwrite" : "readonly");
-         let UD = JD.store;
-         for (var xD = arguments.length, dD = new Array(xD > 1 ? xD - 1 : 0), uD = 1; uD < xD; uD++) dD[uD - 1] = arguments[uD];
-         return kD && (UD = UD.index(dD.shift())), (await Promise.all([UD[FD](...dD), sD && JD.done]))[0]
-       };
-       return SD.set(JD, UD), UD
+       for (var iI = 0; iI < II; ++iI)
+         if (!(JI[iI] <= JI[iI + II])) return !0;
+       return !1
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L534-L541` → after: `L214-L221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L214-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/339.js#L214-L221) · [Before (L534-L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/339.js#L534-L541)

```diff
-     eD = (DD => ({
-       ...DD,
-       get: (JD, FD, kD) => fD(JD, FD) || DD.get(JD, FD, kD),
-       has: (JD, FD) => !!fD(JD, FD) || DD.has(JD, FD)
-     }))(eD);
-     class nD {
-       constructor(DD) {
-         this.container = DD
+ 
+     function wI(II, JI, iI, pI) {
+       for (var rI = 0, mI = 0, EI = 0, wI = II.length; EI < wI; ++EI) {
+         var MI = II[EI];
+         if (!gI(JI, MI)) {
+           for (var uI = 0; uI < 2 * JI; ++uI) iI[rI++] = MI[uI];
+           pI[mI++] = EI
+         }
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L543-L613` → after: `L223-L224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L223-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/339.js#L223-L224) · [Before (L543-L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/339.js#L543-L613)

```diff
-       getPlatformInfoString() {
-         return this.container.getProviders().map((DD => {
-           if (function(DD) {
-               const JD = DD.getComponent();
-               return "VERSION" === (null === JD || void 0 === JD ? void 0 : JD.type)
-             }(DD)) {
-             const JD = DD.getImmediate();
-             return `${JD.library}/${JD.version}`
-           }
-           return null
-         })).filter((DD => DD)).join(" ")
-       }
-     }
-     const qD = "@firebase/app",
-       ID = "0.9.13",
-       cD = new sD.e("@firebase/app"),
- ... (55 more removed lines; see GitHub link above)
+       return mI
+     }
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L615-L619` → after: `L226-L244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L226-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/339.js#L226-L244) · [Before (L615-L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/339.js#L615-L619)

```diff
-     function FJ(DD, JD) {
-       try {
-         DD.container.fW(JD)
-       } catch (FD) {
-         cD.debug(`Component ${JD.name} failed to register with FirebaseApp ${DD.name}`, FD)
+     function MI(II, JI, iI, pI) {
+       var gI = II.length,
+         MI = JI.length;
+       if (!(gI <= 0 || MI <= 0)) {
+         var uI = II[0].length >>> 1;
+         if (!(uI <= 0)) {
+           var xI, kI = rI.mallocDouble(2 * uI * gI),
+             eI = rI.mallocInt32(gI);
+           if ((gI = wI(II, uI, kI, eI)) > 0) {
+             if (1 === uI && pI) mI.init(gI), xI = mI.sweepComplete(uI, iI, 0, gI, kI, eI, 0, gI, kI, eI);
+             else {
+               var PI = rI.mallocDouble(2 * uI * MI),
+                 DI = rI.mallocInt32(MI);
+               (MI = wI(JI, uI, PI, DI)) > 0 && (mI.init(gI + MI), xI = 1 === uI ? mI.sweepBipartite(uI, iI, 0, gI, kI, eI, 0, MI, PI, DI) : EI(uI, iI, pI, gI, kI, eI, MI, PI, DI), rI.free(PI), rI.free(DI))
+             }
+             rI.free(kI), rI.free(eI)
+ ... (3 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L624` → after: `L249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/339.js#L249) · [Before (L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/339.js#L624)

```diff
-       DD.container.addOrOverwriteComponent(JD)
+       pI.push([II, JI])
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L628-L633` → after: `L266-L270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L266-L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/339.js#L266-L270) · [Before (L628-L633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/339.js#L628-L633)

```diff
-       const JD = DD.name;
-       if (JJ.has(JD)) return cD.debug(`There were multiple attempts to register component ${JD}.`), !1;
-       JJ.set(JD, DD);
-       for (const FD of DJ.values()) FJ(FD, DD);
-       return !0
-     }
+       var JI = "bruteForce" + (II ? "Full" : "Partial"),
+         pI = [],
+         EI = kI.slice();
+       II || EI.splice(3, 0, rI);
+       var gI = ["function " + JI + "(" + EI.join() + "){"];
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L635-L639` → after: `L272-L287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L272-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/339.js#L272-L287) · [Before (L635-L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/339.js#L635-L639)

```diff
-     function UJ(DD, JD) {
-       const FD = DD.container.getProvider("heartbeat").getImmediate({
-         optional: !0
-       });
-       return FD && FD.triggerHeartbeat(), DD.container.getProvider(JD)
+       function wI(JI, rI) {
+         var EI = function(II, JI, pI) {
+           var rI = "bruteForce" + (II ? "Red" : "Blue") + (JI ? "Flip" : "") + (pI ? "Full" : ""),
+             EI = ["function ", rI, "(", kI.join(), "){", "var ", mI, "=2*", iI, ";"],
+             gI = "for(var i=rs,rp=es*rs;i<re;++i,rp+=es){var x0=rb[ax+rp],x1=rb[ax+rp+d],xi=ri[i];",
+             wI = "for(var j=bs,bp=es*bs;j<be;++j,bp+=es){var y0=bb[ax+bp]," + (pI ? "y1=bb[ax+bp+d]," : "") + "yi=bi[j];";
+           return II ? EI.push(gI, "Q", ":", wI) : EI.push(wI, "Q", ":", gI), pI ? EI.push("if(y1<x0||x1<y0)continue;") : JI ? EI.push("if(y0<=x0||x1<y0)continue;") : EI.push("if(y0<x0||x1<y0)continue;"), EI.push("for(var k=ax+1;k<d;++k){var r0=rb[k+rp],r1=rb[k+d+rp],b0=bb[k+bp],b … [truncated]
+             name: rI,
+             code: EI.join("")
+           }
+         }(JI, rI, II);
+         pI.push(EI.code), gI.push("return " + EI.name + "(" + kI.join() + ");")
+       }
+       gI.push("if(re-rs>be-bs){"), II ? (wI(!0, !1), gI.push("}else{"), wI(!1, !1)) : (gI.push("if(fp){"), wI(!0, !0), gI.push("}else{"), wI(!0, !1), gI.push("}}else{if(fp){"), wI(!1, !0), gI.push("}else{"), wI(!1, !1), gI.push("}")), gI.push("}}return " + JI);
+       var MI = pI.join("") + gI.join("");
+       return new Function(MI)()
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L642-L644` → after: `L389-L393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L389-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/339.js#L389-L393) · [Before (L642-L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/339.js#L642-L644)

```diff
-     function xJ(DD, JD) {
-       let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : WD;
-       UJ(DD, JD).clearInstance(FD)
+     function cI(II, JI, iI, pI, rI, mI, EI, gI, wI) {
+       var MI = hI * II;
+       KI[MI] = JI, KI[MI + 1] = iI, KI[MI + 2] = pI, KI[MI + 3] = rI, KI[MI + 4] = mI, KI[MI + 5] = EI;
+       var uI = ZI * II;
+       yI[uI] = gI, yI[uI + 1] = wI
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L647-L695` → after: `L396-L411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L396-L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/339.js#L396-L411) · [Before (L647-L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/339.js#L647-L695)

```diff
-     function dJ() {
-       JJ.clear()
-     }
-     const uJ = {
-         "no-app": "No Firebase App '{$appName}' has been created - call initializeApp() first",
-         "bad-app-name": "Illegal App name: '{$appName}",
-         "duplicate-app": "Firebase App named '{$appName}' already exists with different options or config",
-         "app-deleted": "Firebase App named '{$appName}' already deleted",
-         "no-options": "Need to provide options, when not being deployed to hosting via source.",
-         "invalid-app-argument": "firebase.{$appName}() takes either no argument or a Firebase App instance.",
-         "invalid-log-argument": "First argument to `onLog` must be null or a function.",
-         "idb-open": "Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.",
-         "idb-get": "Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.",
-         "idb-set": "Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.",
-         "idb-delete": "Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}."
-       },
- ... (33 more removed lines; see GitHub link above)
+     function nI(II, JI, iI, pI, rI, mI, EI, gI, wI, MI, uI) {
+       var xI = 2 * II,
+         kI = wI * xI,
+         eI = MI[kI + JI];
+       II: for (var PI = rI, DI = rI * xI; PI < mI; ++PI, DI += xI) {
+         var LI = EI[DI + JI],
+           XI = EI[DI + JI + II];
+         if (!(eI < LI || XI < eI) && (!pI || eI !== LI)) {
+           for (var HI, qI = gI[PI], hI = JI + 1; hI < II; ++hI) {
+             LI = EI[DI + hI], XI = EI[DI + hI + II];
+             var ZI = MI[kI + hI],
+               KI = MI[kI + hI + II];
+             if (XI < ZI || KI < LI) continue II
+           }
+           if (void 0 !== (HI = pI ? iI(uI, qI) : iI(qI, uI))) return HI
+         }
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L700-L722` → after: `L415-L434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L415-L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/339.js#L415-L434) · [Before (L700-L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/339.js#L700-L722)

```diff
-     function tJ(DD) {
-       let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
-         FD = DD;
-       if ("object" !== typeof JD) {
-         JD = {
-           name: JD
-         }
-       }
-       const sD = Object.assign({
-           name: WD,
-           automaticDataCollectionEnabled: !1
-         }, JD),
-         xD = sD.name;
-       if ("string" !== typeof xD || !xD) throw pJ.create("bad-app-name", {
-         appName: String(xD)
-       });
- ... (7 more removed lines; see GitHub link above)
+     function CI(II, JI, iI, pI, rI, mI, EI, gI, wI, MI) {
+       var uI = 2 * II,
+         xI = gI * uI,
+         kI = wI[xI + JI];
+       II: for (var eI = pI, PI = pI * uI; eI < rI; ++eI, PI += uI) {
+         var DI = EI[eI];
+         if (DI !== MI) {
+           var LI = mI[PI + JI],
+             XI = mI[PI + JI + II];
+           if (!(kI < LI || XI < kI)) {
+             for (var HI = JI + 1; HI < II; ++HI) {
+               LI = mI[PI + HI], XI = mI[PI + HI + II];
+               var qI = wI[xI + HI],
+                 hI = wI[xI + HI + II];
+               if (XI < qI || hI < LI) continue II
+             }
+ ... (4 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L730-L737` → after: `L484-L493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L484-L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/339.js#L484-L493) · [Before (L730-L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/339.js#L730-L737)

```diff
-     function eJ() {
-       let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : WD;
-       const JD = DJ.get(DD);
-       if (!JD && DD === WD && (0, UD.A)()) return tJ();
-       if (!JD) throw pJ.create("no-app", {
-         appName: DD
-       });
-       return JD
+     function mI(II, JI, iI, pI, rI, mI) {
+       for (var EI = 2 * II, gI = EI * (iI + 1) + JI, wI = iI + 1; wI < pI; ++wI, gI += EI)
+         for (var MI = rI[gI], uI = wI, xI = EI * (wI - 1); uI > iI && rI[xI + JI] > MI; --uI, xI -= EI) {
+           for (var kI = xI, eI = xI + EI, PI = 0; PI < EI; ++PI, ++kI, ++eI) {
+             var DI = rI[kI];
+             rI[kI] = rI[eI], rI[eI] = DI
+           }
+           var LI = mI[uI];
+           mI[uI] = mI[uI - 1], mI[uI - 1] = LI
+         }
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L740-L745` → after: `L512-L522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L512-L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/339.js#L512-L522) · [Before (L740-L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/339.js#L740-L745)

```diff
-     function yJ() {
-       return Array.from(DJ.values())
-     }
-     async function hJ(DD) {
-       const JD = DD.name;
-       DJ.has(JD) && (DJ.delete(JD), await Promise.all(DD.container.getProviders().map((DD => DD.delete()))), DD.isDeleted = !0)
+     function iI(II, JI, iI) {
+       for (var pI = 2 * (II + 1), rI = II + 1; rI <= JI; ++rI) {
+         for (var mI = iI[pI++], EI = iI[pI++], gI = rI, wI = pI - 2; gI-- > II;) {
+           var MI = iI[wI - 2],
+             uI = iI[wI - 1];
+           if (MI < mI) break;
+           if (MI === mI && uI < EI) break;
+           iI[wI] = MI, iI[wI + 1] = uI, wI -= 2
+         }
+         iI[wI] = mI, iI[wI + 1] = EI
+       }
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L749-L761` → after: `L526-L529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L526-L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/339.js#L526-L529) · [Before (L749-L761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/339.js#L749-L761)

```diff
-       var sD;
-       let UD = null !== (sD = AD[DD]) && void 0 !== sD ? sD : DD;
-       FD && (UD += `-${FD}`);
-       const xD = UD.match(/\s|\//),
-         dD = JD.match(/\s|\//);
-       if (xD || dD) {
-         const DD = [`Unable to register library "${UD}" with version "${JD}":`];
-         return xD && DD.push(`library name "${UD}" contains illegal characters (whitespace or "/")`), xD && dD && DD.push("and"), dD && DD.push(`version name "${JD}" contains illegal characters (whitespace or "/")`), void cD.warn(DD.join(" "))
-       }
-       sJ(new kD.e(`${UD}-version`, (() => ({
-         library: UD,
-         version: JD
-       })), "VERSION"))
+       JI *= 2;
+       var pI = iI[II *= 2],
+         rI = iI[II + 1];
+       iI[II] = iI[JI], iI[II + 1] = iI[JI + 1], iI[JI] = pI, iI[JI + 1] = rI
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L764-L766` → after: `L532-L533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L532-L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/339.js#L532-L533) · [Before (L764-L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/339.js#L764-L766)

```diff
-     function GJ(DD, JD) {
-       if (null !== DD && "function" !== typeof DD) throw pJ.create("invalid-log-argument");
-       (0, sD.j)(DD, JD)
+     function rI(II, JI, iI) {
+       JI *= 2, iI[II *= 2] = iI[JI], iI[II + 1] = iI[JI + 1]
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L769-L770` → after: `L536-L540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L536-L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/339.js#L536-L540) · [Before (L769-L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/339.js#L769-L770)

```diff
-     function BJ(DD) {
-       (0, sD.i)(DD)
+     function mI(II, JI, iI, pI) {
+       JI *= 2, iI *= 2;
+       var rI = pI[II *= 2],
+         mI = pI[II + 1];
+       pI[II] = pI[JI], pI[II + 1] = pI[JI + 1], pI[JI] = pI[iI], pI[JI + 1] = pI[iI + 1], pI[iI] = rI, pI[iI + 1] = mI
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L775-L813` → after: `L543-L544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L543-L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/339.js#L543-L544) · [Before (L775-L813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/339.js#L775-L813)

```diff
-     function fJ() {
-       return SJ || (SJ = function(DD, JD) {
-         let {
-           blocked: FD,
-           upgrade: kD,
-           blocking: sD,
-           terminated: UD
-         } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-         const xD = indexedDB.open(DD, JD),
-           dD = rD(xD);
-         return kD && xD.addEventListener("upgradeneeded", (DD => {
-           kD(rD(xD.result), DD.oldVersion, DD.newVersion, rD(xD.transaction), DD)
-         })), FD && xD.addEventListener("blocked", (DD => FD(DD.oldVersion, DD.newVersion, DD))), dD.then((DD => {
-           UD && DD.addEventListener("close", (() => UD())), sD && DD.addEventListener("versionchange", (DD => sD(DD.oldVersion, DD.newVersion, DD)))
-         })).catch((() => {})), dD
-       }("firebase-heartbeat-database", 1, {
- ... (23 more removed lines; see GitHub link above)
+     function EI(II, JI, iI, pI, rI) {
+       JI *= 2, rI[II *= 2] = rI[JI], rI[JI] = iI, rI[II + 1] = rI[JI + 1], rI[JI + 1] = pI
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L816-L817` → after: `L547-L551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L547-L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/339.js#L547-L551) · [Before (L816-L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/339.js#L816-L817)

```diff
-     function qJ(DD) {
-       return `${DD.name}!${DD.options.appId}`
+     function gI(II, JI, iI) {
+       JI *= 2;
+       var pI = iI[II *= 2],
+         rI = iI[JI];
+       return !(pI < rI) && (pI !== rI || iI[II + 1] > iI[JI + 1])
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L819-L872` → after: `L553-L556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L553-L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/339.js#L553-L556) · [Before (L819-L872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/339.js#L819-L872)

```diff
-     class IJ {
-       constructor(DD) {
-         this.container = DD, this._heartbeatsCache = null;
-         const JD = this.container.getProvider("app").getImmediate();
-         this.dsD = new CJ(JD), this._heartbeatsCachePromise = this.dsD.read().then((DD => (this._heartbeatsCache = DD, DD)))
-       }
-       async triggerHeartbeat() {
-         const DD = this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),
-           JD = cJ();
-         if (null === this._heartbeatsCache && (this._heartbeatsCache = await this._heartbeatsCachePromise), this._heartbeatsCache.lastSentHeartbeatDate !== JD && !this._heartbeatsCache.heartbeats.some((DD => DD.date === JD))) return this._heartbeatsCache.heartbeats.push({
-           date: JD,
-           agent: DD
-         }), this._heartbeatsCache.heartbeats = this._heartbeatsCache.heartbeats.filter((DD => {
-           const JD = new Date(DD.date).valueOf();
-           return Date.now() - JD <= 2592e6
-         })), this.dsD.overwrite(this._heartbeatsCache)
- ... (38 more removed lines; see GitHub link above)
+ 
+     function wI(II, JI, iI, pI) {
+       var rI = pI[II *= 2];
+       return rI < JI || rI === JI && pI[II + 1] < iI
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L875-L876` → after: `L559-L592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L559-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/339.js#L559-L592) · [Before (L875-L876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/339.js#L875-L876)

```diff
-     function cJ() {
-       return (new Date).toISOString().substring(0, 10)
+     function MI(II, uI, xI) {
+       var kI = (uI - II + 1) / 6 | 0,
+         eI = II + kI,
+         PI = uI - kI,
+         DI = II + uI >> 1,
+         LI = DI - kI,
+         XI = DI + kI,
+         HI = eI,
+         qI = LI,
+         hI = DI,
+         ZI = XI,
+         KI = PI,
+         yI = II + 1,
+         cI = uI - 1,
+         nI = 0;
+       gI(HI, qI, xI) && (nI = HI, HI = qI, qI = nI), gI(ZI, KI, xI) && (nI = ZI, ZI = KI, KI = nI), gI(HI, hI, xI) && (nI = HI, HI = hI, hI = nI), gI(qI, hI, xI) && (nI = qI, qI = hI, hI = nI), gI(HI, ZI, xI) && (nI = HI, HI = ZI, ZI = nI), gI(hI, ZI, xI) && (nI = hI, hI = ZI, ZI … [truncated]
+ ... (18 more added lines; see GitHub link above)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L878-L898` → after: `L594-L630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L594-L630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/339.js#L594-L630) · [Before (L878-L898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/339.js#L878-L898)

```diff
-     class CJ {
-       constructor(DD) {
-         this.app = DD, this._canUseIndexedDBPromise = this.runIndexedDBEnvironmentCheck()
-       }
-       async runIndexedDBEnvironmentCheck() {
-         return !!(0, UD.X)() && (0, UD.fb)().then((() => !0)).catch((() => !1))
-       }
-       async read() {
-         if (await this._canUseIndexedDBPromise) {
-           return await async function(DD) {
-             try {
-               const JD = await fJ();
-               return await JD.transaction(LJ).objectStore(LJ).get(qJ(DD))
-             } catch (JD) {
-               if (JD instanceof UD.i) cD.warn(JD.message);
-               else {
- ... (5 more removed lines; see GitHub link above)
+   },
+   46019: (II, JI, iI) => {
+     II.exports = {
+       init: function(II) {
+         var JI = rI.nextPow2(II);
+         wI.length < JI && (pI.free(wI), wI = pI.mallocInt32(JI));
+         MI.length < JI && (pI.free(MI), MI = pI.mallocInt32(JI));
+         uI.length < JI && (pI.free(uI), uI = pI.mallocInt32(JI));
+         xI.length < JI && (pI.free(xI), xI = pI.mallocInt32(JI));
+         kI.length < JI && (pI.free(kI), kI = pI.mallocInt32(JI));
+         eI.length < JI && (pI.free(eI), eI = pI.mallocInt32(JI));
+         var iI = 8 * JI;
+         PI.length < iI && (pI.free(PI), PI = pI.mallocDouble(iI))
+       },
+       sweepBipartite: function(II, JI, iI, pI, rI, gI, kI, eI, XI, HI) {
+         for (var qI = 0, hI = 2 * II, ZI = II - 1, KI = hI - 1, yI = iI; yI < pI; ++yI) {
+ ... (21 more added lines; see GitHub link above)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L900-L901` → after: `L632-L639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L632-L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/339.js#L632-L639) · [Before (L900-L901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/339.js#L900-L901)

```diff
-           }(this.app) || {
-             heartbeats: []
+             LI(uI, xI, AI++, VI)
+           } else {
+             VI = -VI - 1 | 0;
+             for (bI = 0; bI < AI; ++bI) {
+               var WI;
+               if (void 0 !== (WI = JI(VI, uI[bI]))) return WI
+             }
+             LI(wI, MI, NI++, VI)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L904-L905` → after: `L642-L647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L642-L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/339.js#L642-L647) · [Before (L904-L905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/339.js#L904-L905)

```diff
-         return {
-           heartbeats: []
+       },
+       sweepComplete: function(II, JI, iI, pI, rI, EI, gI, XI, HI, qI) {
+         for (var hI = 0, ZI = 2 * II, KI = II - 1, yI = ZI - 1, cI = iI; cI < pI; ++cI) {
+           var nI = EI[cI] + 1 << 1,
+             CI = ZI * cI;
+           PI[hI++] = rI[CI + KI], PI[hI++] = -nI, PI[hI++] = rI[CI + yI], PI[hI++] = nI
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L907-L915` → after: `L649-L652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L649-L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/339.js#L649-L652) · [Before (L907-L915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/339.js#L907-L915)

```diff
-       }
-       async overwrite(DD) {
-         var JD;
-         if (await this._canUseIndexedDBPromise) {
-           const FD = await this.read();
-           return nJ(this.app, {
-             lastSentHeartbeatDate: null !== (JD = DD.lastSentHeartbeatDate) && void 0 !== JD ? JD : FD.lastSentHeartbeatDate,
-             heartbeats: DD.heartbeats
-           })
+         for (cI = gI; cI < XI; ++cI) {
+           nI = qI[cI] + 1 << 1;
+           var FI = ZI * cI;
+           PI[hI++] = HI[FI + KI], PI[hI++] = 1 | -nI, PI[hI++] = HI[FI + yI], PI[hI++] = 1 | nI
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L917-L925` → after: `L654-L769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L654-L769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/339.js#L654-L769) · [Before (L917-L925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/339.js#L917-L925)

```diff
-       }
-       async add(DD) {
-         var JD;
-         if (await this._canUseIndexedDBPromise) {
-           const FD = await this.read();
-           return nJ(this.app, {
-             lastSentHeartbeatDate: null !== (JD = DD.lastSentHeartbeatDate) && void 0 !== JD ? JD : FD.lastSentHeartbeatDate,
-             heartbeats: [...FD.heartbeats, ...DD.heartbeats]
-           })
+         var NI = hI >>> 1;
+         mI(PI, NI);
+         var AI = 0,
+           VI = 0,
+           bI = 0;
+         for (cI = 0; cI < NI; ++cI) {
+           var WI = 0 | PI[2 * cI + 1],
+             GI = 1 & WI;
+           if (cI < NI - 1 && WI >> 1 === PI[2 * cI + 3] >> 1 && (GI = 2, cI += 1), WI < 0) {
+             for (var jI = -(WI >> 1) - 1, oI = 0; oI < bI; ++oI) {
+               if (void 0 !== (fI = JI(kI[oI], jI))) return fI
+             }
+             if (0 !== GI)
+               for (oI = 0; oI < AI; ++oI) {
+                 if (void 0 !== (fI = JI(wI[oI], jI))) return fI
+               }
+ ... (100 more added lines; see GitHub link above)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L930-L934` → after: `L792-L793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L792-L793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/339.js#L792-L793) · [Before (L930-L934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/339.js#L930-L934)

```diff
-     function ZJ(DD) {
-       return (0, UD.m)(JSON.stringify({
-         version: 2,
-         heartbeats: DD
-       })).length
+     function LI(II, JI, iI, pI) {
+       II[iI] = pI, JI[pI] = iI
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L939-L947` → after: `L796-L817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L796-L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/339.js#L796-L817) · [Before (L939-L947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/339.js#L939-L947)

```diff
-   43788: (DD, JD, FD) => {
-     FD.d(JD, {
-       b: () => dD,
-       e: () => sD
-     });
-     var kD = FD(43793);
-     class sD {
-       constructor(DD, JD, FD) {
-         this.name = DD, this.instanceFactory = JD, this.type = FD, this.multipleInstances = !1, this.serviceProps = {}, this.instantiationMode = "LAZY", this.onInstanceCreated = null
+   46005: II => {
+     function JI(II, iI, pI) {
+       var rI = 0 | II[pI];
+       if (rI <= 0) return [];
+       var mI, EI = new Array(rI);
+       if (pI === II.length - 1)
+         for (mI = 0; mI < rI; ++mI) EI[mI] = iI;
+       else
+         for (mI = 0; mI < rI; ++mI) EI[mI] = JI(II, iI, pI + 1);
+       return EI
+     }
+     II.exports = function(II, iI) {
+       switch ("undefined" === typeof iI && (iI = 0), typeof II) {
+         case "number":
+           if (II > 0) return function(II, JI) {
+             var iI, pI;
+ ... (6 more added lines; see GitHub link above)
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L949-L950` → after: `L819-L843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L819-L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/339.js#L819-L843) · [Before (L949-L950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/339.js#L949-L950)

```diff
-       setInstantiationMode(DD) {
-         return this.instantiationMode = DD, this
+       return []
+     }
+   },
+   45962: (II, JI, iI) => {
+     II.exports = function() {
+       var II = this;
+       this.components = {}, this.comps = this.components;
+       var JI = this.components,
+         iI = 1,
+         rI = {},
+         mI = [],
+         EI = [],
+         gI = {
+           timeout: !1,
+           removals: [],
+           multiComps: []
+ ... (9 more added lines; see GitHub link above)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L952-L953` → after: `L845-L847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L845-L847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/339.js#L845-L847) · [Before (L952-L953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/339.js#L952-L953)

```diff
-       setMultipleInstances(DD) {
-         return this.multipleInstances = DD, this
+ 
+       function MI() {
+         gI.timeout || (gI.timeout = !0, setTimeout(uI, 1))
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L955-L956` → after: `L849-L851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L849-L851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/339.js#L849-L851) · [Before (L955-L956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/339.js#L955-L956)

```diff
-       setServiceProps(DD) {
-         return this.serviceProps = DD, this
+ 
+       function uI() {
+         gI.timeout = !1, xI()
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L958-L959` → after: `L853-L872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L853-L872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/339.js#L853-L872) · [Before (L958-L959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/339.js#L958-L959)

```diff
-       setInstanceCreatedCallback(DD) {
-         return this.onInstanceCreated = DD, this
+ 
+       function xI() {
+         gI.multiComps.length && function(II) {
+           for (var JI = 0; JI < II.length; JI++) {
+             var {
+               entID: iI,
+               data: pI
+             } = II[JI], rI = pI.hash[iI];
+             if (rI) {
+               for (var mI = 0; mI < rI.length; mI++) rI[mI] || (rI.splice(mI, 1), mI--);
+               0 === rI.length && (pI.remove(iI), gI.removals.push(pI))
+             }
+           }
+           II.length = 0
+         }(gI.multiComps), gI.removals.length && function(II) {
+           for (var JI = 0; JI < II.length; JI++) {
+ ... (4 more added lines; see GitHub link above)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L961-L976` → after: `L874-L962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L874-L962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/339.js#L874-L962) · [Before (L961-L976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/339.js#L961-L976)

```diff
-     }
-     const UD = "[DEFAULT]";
-     class xD {
-       constructor(DD, JD) {
-         this.name = DD, this.container = JD, this.component = null, this.instances = new Map, this.instancesDeferred = new Map, this.instancesOptions = new Map, this.onInitCallbacks = new Map
-       }
-       get(DD) {
-         const JD = this.normalizeInstanceIdentifier(DD);
-         if (!this.instancesDeferred.has(JD)) {
-           const DD = new kD.d;
-           if (this.instancesDeferred.set(JD, DD), this.isInitialized(JD) || this.shouldAutoInitialize()) try {
-             const FD = this.getOrInitializeService({
-               instanceIdentifier: JD
-             });
-             FD && DD.resolve(FD)
-           } catch (FD) {}
+       this.LrI = rI, this._systems = mI, this._renderSystems = EI, this.HrI = function(JI) {
+         var pI = iI++;
+         return Array.isArray(JI) && JI.forEach((JI => II.q_(pI, JI))), pI
+       }, this.deleteEntity = function(JI) {
+         return Object.keys(rI).forEach((II => {
+           rI[II].hash[JI] && wI(JI, II)
+         })), II
+       }, this.XrI = function(II) {
+         if (!II) throw new Error("Missing component definition");
+         var iI = II.name;
+         if (!iI) throw new Error("Component definition must have a name property.");
+         if ("string" !== typeof iI) throw new Error("Component name must be a string.");
+         if ("" === iI) throw new Error("Component name must be a non-empty string.");
+         if (rI[iI]) throw new Error(`Component ${iI} already exists.`);
+         var gI = {};
+         return gI.name = iI, gI.multi = !!II.multi, gI.order = isNaN(II.order) ? 99 : II.order, gI.stateConstructor = II.stateConstructor || null, gI.state = II.state || {}, gI.mC = II.mC || null, gI.QV = II.QV || null, gI.system = II.system || null, gI.bC = II.bC || null, JI[iI] … [truncated]
+ ... (73 more added lines; see GitHub link above)
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L978-L986` → after: `L964-L971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L964-L971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/339.js#L964-L971) · [Before (L978-L986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/339.js#L978-L986)

```diff
-         return this.instancesDeferred.get(JD).promise
-       }
-       getImmediate(DD) {
-         var JD;
-         const FD = this.normalizeInstanceIdentifier(null === DD || void 0 === DD ? void 0 : DD.identifier),
-           kD = null !== (JD = null === DD || void 0 === DD ? void 0 : DD.optional) && void 0 !== JD && JD;
-         if (!this.isInitialized(FD) && !this.shouldAutoInitialize()) {
-           if (kD) return null;
-           throw Error(`Service ${this.name} is not available`)
+         return II
+       }, this.render = function(iI) {
+         xI();
+         for (var pI = 0; pI < EI.length; pI++) {
+           var mI = EI[pI],
+             gI = JI[mI],
+             wI = rI[mI];
+           gI.bC(iI, wI.list), xI()
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L988-L1018` → after: `L973-L986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L973-L986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/339.js#L973-L986) · [Before (L988-L1018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/339.js#L988-L1018)

```diff
-         try {
-           return this.getOrInitializeService({
-             instanceIdentifier: FD
-           })
-         } catch (sD) {
-           if (kD) return null;
-           throw sD
-         }
-       }
-       getComponent() {
-         return this.component
-       }
-       setComponent(DD) {
-         if (DD.name !== this.name) throw Error(`Mismatching Component ${DD.name} for Provider ${this.name}.`);
-         if (this.component) throw Error(`Component for ${this.name} has already been provided`);
-         if (this.component = DD, this.shouldAutoInitialize()) {
- ... (15 more removed lines; see GitHub link above)
+         return II
+       }, this.removeMultiComponent = function(iI, pI, mI) {
+         var EI = JI[pI],
+           wI = rI[pI];
+         if (!wI) throw new Error(`Unknown component: ${pI}.`);
+         if (!EI.multi) throw new Error("removeMultiComponent called on non-multi component");
+         return function(II, JI, iI, pI) {
+           var rI = iI.hash[II];
+           if (rI) {
+             var mI = rI[pI];
+             mI && (rI[pI] = null, JI.QV && JI.QV(II, mI), gI.multiComps.push({
+               entID: II,
+               data: iI
+             }), MI())
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L1020` → after: `L988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/339.js#L988) · [Before (L1020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/339.js#L1020)

```diff
-         }
+         }(iI, EI, wI, mI), II
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L1022-L1024` → after: `L990-L1001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L990-L1001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/339.js#L990-L1001) · [Before (L1022-L1024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/339.js#L1022-L1024)

```diff
-       clearInstance() {
-         let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : UD;
-         this.instancesDeferred.delete(DD), this.instancesOptions.delete(DD), this.instances.delete(DD)
+     };
+     var pI = iI(45965)
+   },
+   45965: II => {
+     function JI(II, JI) {
+       var iI = II._map[JI];
+       if (delete II.hash[JI], delete II._map[JI], iI === II.list.length - 1) II.list.pop(), II._idList.pop();
+       else {
+         var pI = II.list.pop();
+         II.list[iI] = pI;
+         var rI = II._idList.pop();
+         II._idList[iI] = rI, II._map[rI] = iI
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L1026-L1028` → after: `L1003-L1006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR1003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L1003-L1006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/339.js#L1003-L1006) · [Before (L1026-L1028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/339.js#L1026-L1028)

```diff
-       async delete() {
-         const DD = Array.from(this.instances.values());
-         await Promise.all([...DD.filter((DD => "INTERNAL" in DD)).map((DD => DD.INTERNAL.delete())), ...DD.filter((DD => "_delete" in DD)).map((DD => DD._delete()))])
+     }
+     II.exports = class {
+       constructor() {
+         this.list = [], this.hash = {}, this._map = {}, this._idList = [], this._pendingRemovals = []
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L1030-L1031` → after: `L1008-L1012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR1008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L1008-L1012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/339.js#L1008-L1012) · [Before (L1030-L1031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/339.js#L1030-L1031)

```diff
-       isComponentSet() {
-         return null != this.component
+       add(II, JI) {
+         if ("number" === typeof this._map[II]) {
+           var iI = this._map[II];
+           this.hash[II] = JI, this.list[iI] = JI, this._idList[iI] = II
+         } else this._map[II] = this.list.length, this.hash[II] = JI, this.list.push(JI), this._idList.push(II)
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L1033-L1035` → after: `L1014-L1016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR1014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L1014-L1016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/339.js#L1014-L1016) · [Before (L1033-L1035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/339.js#L1033-L1035)

```diff
-       isInitialized() {
-         let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : UD;
-         return this.instances.has(DD)
+       remove(II) {
+         var JI = this._map[II];
+         this.hash[II] = null, this.list[JI] = null, this._pendingRemovals.push(II)
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L1037-L1039` → after: `L1018-L1019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR1018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L1018-L1019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/339.js#L1018-L1019) · [Before (L1037-L1039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/339.js#L1037-L1039)

```diff
-       getOptions() {
-         let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : UD;
-         return this.instancesOptions.get(DD) || {}
+       dispose() {
+         this.list = null, this.hash = null, this._map = null, this._idList = null, this._pendingRemovals.length = 0
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L1041-L1053` → after: `L1021-L1024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR1021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L1021-L1024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/339.js#L1021-L1024) · [Before (L1041-L1053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/339.js#L1041-L1053)

```diff
-       initialize() {
-         let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
-         const {
-           options: JD = {}
-         } = DD, FD = this.normalizeInstanceIdentifier(DD.instanceIdentifier);
-         if (this.isInitialized(FD)) throw Error(`${this.name}(${FD}) has already been initialized`);
-         if (!this.isComponentSet()) throw Error(`Component ${this.name} has not been registered yet`);
-         const kD = this.getOrInitializeService({
-           instanceIdentifier: FD,
-           options: JD
-         });
-         for (const [sD, UD] of this.instancesDeferred.entries()) {
-           FD === this.normalizeInstanceIdentifier(sD) && UD.resolve(kD)
+       flush() {
+         for (var II = 0; II < this._pendingRemovals.length; II++) {
+           var iI = this._pendingRemovals[II];
+           null === this.hash[iI] && JI(this, iI)
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L1055` → after: `L1026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR1026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L1026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/339.js#L1026) · [Before (L1055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/339.js#L1055)

```diff
-         return kD
+         this._pendingRemovals.length = 0
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L1057-L1083` → after: `L1028-L1450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR1028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L1028-L1450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/339.js#L1028-L1450) · [Before (L1057-L1083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/339.js#L1057-L1083)

```diff
-       aj(DD, JD) {
-         var FD;
-         const kD = this.normalizeInstanceIdentifier(JD),
-           sD = null !== (FD = this.onInitCallbacks.get(kD)) && void 0 !== FD ? FD : new Set;
-         sD.add(DD), this.onInitCallbacks.set(kD, sD);
-         const UD = this.instances.get(kD);
-         return UD && DD(UD, kD), () => {
-           sD.delete(DD)
-         }
-       }
-       invokeOnInitCallbacks(DD, JD) {
-         const FD = this.onInitCallbacks.get(JD);
-         if (FD)
-           for (const sD of FD) try {
-             sD(DD, JD)
-           } catch (kD) {}
- ... (11 more removed lines; see GitHub link above)
+     }
+   },
+   45919: II => {
+     II.exports = function(II) {
+       for (var JI = new Array(II), iI = 0; iI < II; ++iI) JI[iI] = iI;
+       return JI
+     }
+   },
+   45923: II => {
+     function JI(II) {
+       return !!II.constructor && "function" === typeof II.constructor.isBuffer && II.constructor.isBuffer(II)
+     }
+     II.exports = function(II) {
+       return null != II && (JI(II) || function(II) {
+         return "function" === typeof II.readFloatLE && "function" === typeof II.slice && JI(II.slice(0, 0))
+       }(II) || !!II._isBuffer)
+ ... (407 more added lines; see GitHub link above)
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L1085-L1086` → after: `L1452-L1537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR1452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L1452-L1537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/339.js#L1452-L1537) · [Before (L1085-L1086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/339.js#L1085-L1086)

```diff
-         var sD;
-         return kD || null
+         try {
+           return II + ""
+         } catch (JI) {}
+       }
+       return ""
+     }
+ 
+     function RJ(II, JI) {
+       return II === JI || II !== II && JI !== JI
+     }(PJ && dJ(new PJ(new ArrayBuffer(1))) != hI || DJ && dJ(new DJ) != uI || LJ && dJ(LJ.resolve()) != eI || XJ && dJ(new XJ) != DI || HJ && dJ(new HJ) != HI) && (dJ = function(II) {
+       var JI = iJ.call(II),
+         iI = JI == kI ? II.constructor : void 0,
+         pI = iI ? YJ(iI) : void 0;
+       if (pI) switch (pI) {
+         case hJ:
+           return hI;
+ ... (70 more added lines; see GitHub link above)
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L1088-L1090` → after: `L1539-L1622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR1539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L1539-L1622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/339.js#L1539-L1622) · [Before (L1088-L1090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/339.js#L1088-L1090)

```diff
-       normalizeInstanceIdentifier() {
-         let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : UD;
-         return this.component ? this.component.multipleInstances ? DD : UD : DD
+       if (0 === JI) {
+         mI = "function " + iI + "(a,d) {this.data = a;this.offset = d};var proto=" + iI + ".prototype;proto.dtype='" + II + "';proto.index=function(){return this.offset};proto.dimension=0;proto.size=1;proto.shape=proto.stride=proto.order=[];proto.lo=proto.hi=proto.transpose=proto … [truncated]
+         return new Function("TrivialArray", mI)(MI[II][0])
+       }
+       mI = ["'use strict'"];
+       var EI = pI(JI),
+         wI = EI.map((function(II) {
+           return "i" + II
+         })),
+         uI = "this.offset+" + EI.map((function(II) {
+           return "this.stride[" + II + "]*i" + II
+         })).join("+"),
+         xI = EI.map((function(II) {
+           return "b" + II
+         })).join(","),
+         kI = EI.map((function(II) {
+ ... (68 more added lines; see GitHub link above)
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L1092-L1093` → after: `L1624-L1626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR1624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L1624-L1626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/339.js#L1624-L1626) · [Before (L1092-L1093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/339.js#L1092-L1093)

```diff
-       shouldAutoInitialize() {
-         return !!this.component && "EXPLICIT" !== this.component.instantiationMode
+       if (void 0 === pI) {
+         pI = 0;
+         for (gI = 0; gI < EI; ++gI) iI[gI] < 0 && (pI -= (JI[gI] - 1) * iI[gI])
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L1096-L1098` → after: `L1658-L1669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR1658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L1658-L1669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/339.js#L1658-L1669) · [Before (L1096-L1098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/339.js#L1096-L1098)

```diff
-     class dD {
-       constructor(DD) {
-         this.name = DD, this.providers = new Map
+   },
+   46123: II => {
+     function JI(II, JI, iI) {
+       for (var pI = II.length, rI = -1 / 0, mI = 1 / 0, EI = 0; EI < pI; EI++) {
+         var gI = (iI[0][EI] - II[EI]) / JI[EI],
+           wI = (iI[1][EI] - II[EI]) / JI[EI];
+         if (gI > wI) {
+           var MI = gI;
+           gI = wI, wI = MI
+         }
+         if (wI < rI || gI > mI) return 1 / 0;
+         gI > rI && (rI = gI), wI < mI && (mI = wI)
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L1100-L1103` → after: `L1671-L1689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR1671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L1671-L1689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/339.js#L1671-L1689) · [Before (L1100-L1103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/339.js#L1100-L1103)

```diff
-       fW(DD) {
-         const JD = this.getProvider(DD.name);
-         if (JD.isComponentSet()) throw new Error(`Component ${DD.name} has already been registered with ${this.name}`);
-         JD.setComponent(DD)
+       return rI > mI ? 1 / 0 : rI
+     }
+     II.exports = function(II, iI, pI, rI) {
+       var mI = JI(iI, pI, rI);
+       if (mI === 1 / 0) II = null;
+       else {
+         II = II || [];
+         for (var EI = 0; EI < iI.length; EI++) II[EI] = iI[EI] + pI[EI] * mI
+       }
+       return II
+     }, II.exports.distance = JI
+   },
+   43403: (II, JI, iI) => {
+     var pI = iI(43405);
+ 
+     function rI(II) {
+ ... (3 more added lines; see GitHub link above)
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L1105-L1106` → after: `L1691-L1701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR1691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L1691-L1701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/339.js#L1691-L1701) · [Before (L1105-L1106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/339.js#L1105-L1106)

```diff
-       addOrOverwriteComponent(DD) {
-         this.getProvider(DD.name).isComponentSet() && this.providers.delete(DD.name), this.fW(DD)
+       return rI
+     }
+     JI.size = rI, JI.encode = function(II, JI) {
+       JI || (JI = new Uint8Array(rI(II)));
+       for (var iI, pI, mI = 0, EI = JI.length, gI = 0; gI < II.length;) {
+         for (iI = II[gI], pI = 0; gI < II.length && II[gI] === iI;) ++gI, ++pI;
+         for (; mI < EI && pI >= 128;) JI[mI++] = 128 + (127 & pI), pI >>>= 7;
+         if (mI >= EI) throw new Error("RLE buffer overflow");
+         for (JI[mI++] = pI, iI >>>= 0; mI < EI && iI >= 128;) JI[mI++] = 128 + (127 & iI), iI >>>= 7;
+         if (mI >= EI) throw new Error("RLE buffer overflow");
+         JI[mI++] = iI
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L1108-L1111` → after: `L1703-L1711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR1703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L1703-L1711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/339.js#L1703-L1711) · [Before (L1108-L1111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/339.js#L1108-L1111)

```diff
-       getProvider(DD) {
-         if (this.providers.has(DD)) return this.providers.get(DD);
-         const JD = new xD(DD, this);
-         return this.providers.set(DD, JD), JD
+       return JI
+     }, JI.decode = function(II, JI) {
+       for (var iI, pI, rI, mI, EI = JI.length, gI = II.length, wI = 0, MI = 0; MI < gI;) {
+         for (iI = 0, pI = 0; MI < gI && II[MI] >= 128;) iI += (127 & II[MI++]) << pI, pI += 7;
+         if (iI += II[MI++] << pI, MI >= gI) throw new Error("RLE buffer underrun");
+         if (wI + iI > EI) throw new Error("Chunk buffer overflow");
+         for (rI = 0, pI = 0; MI < gI && II[MI] >= 128;) rI += (127 & II[MI++]) << pI, pI += 7;
+         if (MI >= gI) throw new Error("RLE buffer underrun");
+         for (rI += II[MI++] << pI, mI = 0; mI < iI; ++mI) JI[wI++] = rI
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L1113-L1114` → after: `L1713-L1753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR1713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L1713-L1753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/339.js#L1713-L1753) · [Before (L1113-L1114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/339.js#L1113-L1114)

```diff
-       getProviders() {
-         return Array.from(this.providers.values())
+       return JI
+     }
+   },
+   43405: (II, JI) => {
+     function iI(II) {
+       var JI = 32;
+       return (II &= -II) && JI--, 65535 & II && (JI -= 16), 16711935 & II && (JI -= 8), 252645135 & II && (JI -= 4), 858993459 & II && (JI -= 2), 1431655765 & II && (JI -= 1), JI
+     }
+     JI.INT_BITS = 32, JI.INT_MAX = 2147483647, JI.INT_MIN = -1 << 31, JI.sign = function(II) {
+       return (II > 0) - (II < 0)
+     }, JI.abs = function(II) {
+       var JI = II >> 31;
+       return (II ^ JI) - JI
+     }, JI.min = function(II, JI) {
+       return JI ^ (II ^ JI) & -(II < JI)
+     }, JI.max = function(II, JI) {
+ ... (25 more added lines; see GitHub link above)
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L1118` → after: `L1770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR1770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L1770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/339.js#L1770) · [Before (L1118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/339.js#L1118)

```diff
-   43798: (DD, JD, FD) => {
+   45239: (II, JI, iI) => {
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L1120-L1123` → after: `L1772-L1778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR1772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L1772-L1778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/339.js#L1772-L1778) · [Before (L1120-L1123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/339.js#L1120-L1123)

```diff
-       b: () => sD,
-       e: () => pD,
-       i: () => zD,
-       j: () => jD
+       c: () => DI,
+       f: () => kI,
+       g: () => eI,
+       k: () => wI,
+       n: () => xI,
+       o: () => uI,
+       p: () => MI
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L1125-L1138` → after: `L1780-L1797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR1780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L1780-L1797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/339.js#L1780-L1797) · [Before (L1125-L1138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/339.js#L1125-L1138)

```diff
-     const kD = [];
-     var sD;
-     ! function(DD) {
-       DD[DD.DEBUG = 0] = "DEBUG", DD[DD.VERBOSE = 1] = "VERBOSE", DD[DD.INFO = 2] = "INFO", DD[DD.WARN = 3] = "WARN", DD[DD.ERROR = 4] = "ERROR", DD[DD.SILENT = 5] = "SILENT"
-     }(sD || (sD = {}));
-     const UD = {
-         debug: sD.DEBUG,
-         verbose: sD.VERBOSE,
-         info: sD.INFO,
-         warn: sD.WARN,
-         error: sD.ERROR,
-         silent: sD.SILENT
-       },
-       xD = sD.INFO,
+     var pI = iI(43596),
+       rI = iI(43672),
+       mI = iI(43620);
+     class EI {
+       constructor(II, JI, iI) {
+         this.name = II, this.from = JI, this.to = iI
+       }
+       clone() {
+         return new EI(this.name, this.from, this.to)
+       }
+     }
+     var gI = iI(43660);
+     const wI = Object.freeze(new pI.i(0, 0, 0, 0)),
+       MI = Object.freeze(pI.v.Zero()),
+       uI = Object.freeze(pI.t.Zero()),
+       xI = Object.freeze(gI.e.Zero()),
+ ... (2 more added lines; see GitHub link above)
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L1140-L1152` → after: `L1799-L1801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR1799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L1799-L1801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/339.js#L1799-L1801) · [Before (L1140-L1152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/339.js#L1140-L1152)

```diff
-         [sD.DEBUG]: "log",
-         [sD.VERBOSE]: "log",
-         [sD.INFO]: "info",
-         [sD.WARN]: "warn",
-         [sD.ERROR]: "error"
-       },
-       uD = function(DD, JD) {
-         if (JD < DD.logLevel) return;
-         const FD = (new Date).toISOString(),
-           kD = dD[JD];
-         if (!kD) throw new Error(`Attempted to log a message with an invalid logType (value: ${JD})`);
-         for (var sD = arguments.length, UD = new Array(sD > 2 ? sD - 2 : 0), xD = 2; xD < sD; xD++) UD[xD - 2] = arguments[xD];
-         console[kD](`[${FD}]  ${DD.name}:`, ...UD)
+         key: 0,
+         repeatCount: 0,
+         qi: 2
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L1155-L1156` → after: `L1804-L1815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR1804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L1804-L1815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/339.js#L1804-L1815) · [Before (L1155-L1156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/339.js#L1155-L1156)

```diff
-       constructor(DD) {
-         this.name = DD, this._logLevel = xD, this._logHandler = uD, this._userLogHandler = null, kD.push(this)
+       static _PrepareAnimation(II, JI, iI, mI, EI, wI, MI, uI) {
+         let xI;
+         if (!isNaN(parseFloat(EI)) && isFinite(EI) ? xI = DI.ANIMATIONTYPE_FLOAT : EI instanceof pI.i ? xI = DI.ANIMATIONTYPE_QUATERNION : EI instanceof pI.v ? xI = DI.ANIMATIONTYPE_VECTOR3 : EI instanceof pI.t ? xI = DI.ANIMATIONTYPE_VECTOR2 : EI instanceof rI.b ? xI = DI.ANIMAT … [truncated]
+         const kI = new DI(II, JI, iI, xI, MI),
+           eI = [{
+             frame: 0,
+             value: EI
+           }, {
+             frame: mI,
+             value: wI
+           }];
+         return kI.setKeys(eI), void 0 !== uI && kI.setEasingFunction(uI), kI
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L1158-L1159` → after: `L1817-L1818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR1817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L1817-L1818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/339.js#L1817-L1818) · [Before (L1158-L1159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/339.js#L1158-L1159)

```diff
-       get logLevel() {
-         return this._logLevel
+       get runtimeAnimations() {
+         return this._runtimeAnimations
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L1161-L1163` → after: `L1820-L1823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR1820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L1820-L1823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/339.js#L1820-L1823) · [Before (L1161-L1163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/339.js#L1161-L1163)

```diff
-       set logLevel(DD) {
-         if (!(DD in sD)) throw new TypeError(`Invalid value "${DD}" assigned to \`logLevel\``);
-         this._logLevel = DD
+       get hasRunningRuntimeAnimations() {
+         for (const II of this._runtimeAnimations)
+           if (!II.isStopped()) return !0;
+         return !1
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L1165-L1166` → after: `L1825-L1826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR1825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L1825-L1826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/339.js#L1825-L1826) · [Before (L1165-L1166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/339.js#L1165-L1166)

```diff
-       setLogLevel(DD) {
-         this._logLevel = "string" === typeof DD ? UD[DD] : DD
+       constructor(II, JI, iI, pI, rI, mI) {
+         this.name = II, this.targetProperty = JI, this.framePerSecond = iI, this.dataType = pI, this.qi = rI, this.enableBlending = mI, this._easingFunction = null, this._runtimeAnimations = new Array, this._events = new Array, this.blendingSpeed = .01, this._ranges = {}, this._c … [truncated]
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L1168-L1169` → after: `L1828-L1836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR1828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L1828-L1836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/339.js#L1828-L1836) · [Before (L1168-L1169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/339.js#L1168-L1169)

```diff
-       get logHandler() {
-         return this._logHandler
+       toString(II) {
+         let JI = "Name: " + this.name + ", property: " + this.targetProperty;
+         if (JI += ", datatype: " + ["Float", "pC", "Quaternion", "Matrix", "Color3", "Vector2"][this.dataType], JI += ", nKeys: " + (this._keys ? this._keys.length : "none"), JI += ", nRanges: " + (this._ranges ? Object.keys(this._ranges).length : "none"), II) {
+           JI += ", Ranges: {";
+           let II = !0;
+           for (const iI in this._ranges) II || (JI += ", "), II = !1, JI += iI;
+           JI += "}"
+         }
+         return JI
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L1171-L1173` → after: `L1838-L1839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR1838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L1838-L1839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/339.js#L1838-L1839) · [Before (L1171-L1173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/339.js#L1171-L1173)

```diff
-       set logHandler(DD) {
-         if ("function" !== typeof DD) throw new TypeError("Value assigned to `logHandler` must be a function");
-         this._logHandler = DD
+       addEvent(II) {
+         this._events.push(II), this._events.sort(((II, JI) => II.frame - JI.frame))
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L1175-L1176` → after: `L1841-L1842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR1841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L1841-L1842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/339.js#L1841-L1842) · [Before (L1175-L1176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/339.js#L1175-L1176)

```diff
-       get userLogHandler() {
-         return this._userLogHandler
+       removeEvents(II) {
+         for (let JI = 0; JI < this._events.length; JI++) this._events[JI].frame === II && (this._events.splice(JI, 1), JI--)
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L1178-L1179` → after: `L1844-L1845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR1844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L1844-L1845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/339.js#L1844-L1845) · [Before (L1178-L1179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/339.js#L1178-L1179)

```diff
-       set userLogHandler(DD) {
-         this._userLogHandler = DD
+       getEvents() {
+         return this._events
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L1181-L1183` → after: `L1847-L1848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR1847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L1847-L1848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/339.js#L1847-L1848) · [Before (L1181-L1183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/339.js#L1181-L1183)

```diff
-       debug() {
-         for (var DD = arguments.length, JD = new Array(DD), FD = 0; FD < DD; FD++) JD[FD] = arguments[FD];
-         this._userLogHandler && this._userLogHandler(this, sD.DEBUG, ...JD), this._logHandler(this, sD.DEBUG, ...JD)
+       createRange(II, JI, iI) {
+         this._ranges[II] || (this._ranges[II] = new EI(II, JI, iI))
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L1185-L1187` → after: `L1850-L1860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR1850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L1850-L1860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/339.js#L1850-L1860) · [Before (L1185-L1187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/339.js#L1185-L1187)

```diff
-       log() {
-         for (var DD = arguments.length, JD = new Array(DD), FD = 0; FD < DD; FD++) JD[FD] = arguments[FD];
-         this._userLogHandler && this._userLogHandler(this, sD.VERBOSE, ...JD), this._logHandler(this, sD.VERBOSE, ...JD)
+       deleteRange(II) {
+         let JI = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+         const iI = this._ranges[II];
+         if (iI) {
+           if (JI) {
+             const II = iI.from,
+               JI = iI.to;
+             for (let iI = this._keys.length - 1; iI >= 0; iI--) this._keys[iI].frame >= II && this._keys[iI].frame <= JI && this._keys.splice(iI, 1)
+           }
+           this._ranges[II] = null
+         }
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L1189-L1191` → after: `L1862-L1863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR1862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L1862-L1863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/339.js#L1862-L1863) · [Before (L1189-L1191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/339.js#L1189-L1191)

```diff
-       info() {
-         for (var DD = arguments.length, JD = new Array(DD), FD = 0; FD < DD; FD++) JD[FD] = arguments[FD];
-         this._userLogHandler && this._userLogHandler(this, sD.INFO, ...JD), this._logHandler(this, sD.INFO, ...JD)
+       getRange(II) {
+         return this._ranges[II]
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L1193-L1195` → after: `L1865-L1866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR1865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L1865-L1866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/339.js#L1865-L1866) · [Before (L1193-L1195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/339.js#L1193-L1195)

```diff
-       warn() {
-         for (var DD = arguments.length, JD = new Array(DD), FD = 0; FD < DD; FD++) JD[FD] = arguments[FD];
-         this._userLogHandler && this._userLogHandler(this, sD.WARN, ...JD), this._logHandler(this, sD.WARN, ...JD)
+       getKeys() {
+         return this._keys
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L1197-L1199` → after: `L1868-L1871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR1868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L1868-L1871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/339.js#L1868-L1871) · [Before (L1197-L1199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/339.js#L1197-L1199)

```diff
-       error() {
-         for (var DD = arguments.length, JD = new Array(DD), FD = 0; FD < DD; FD++) JD[FD] = arguments[FD];
-         this._userLogHandler && this._userLogHandler(this, sD.ERROR, ...JD), this._logHandler(this, sD.ERROR, ...JD)
+       getHighestFrame() {
+         let II = 0;
+         for (let JI = 0, iI = this._keys.length; JI < iI; JI++) II < this._keys[JI].frame && (II = this._keys[JI].frame);
+         return II
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L1201-L1222` → after: `L1873-L4443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR1873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L1873-L4443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/339.js#L1873-L4443) · [Before (L1201-L1222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/339.js#L1201-L1222)

```diff
-     }
- 
-     function zD(DD) {
-       kD.forEach((JD => {
-         JD.setLogLevel(DD)
-       }))
-     }
- 
-     function jD(DD, JD) {
-       for (const FD of kD) {
-         let kD = null;
-         JD && JD.level && (kD = UD[JD.level]), FD.userLogHandler = null === DD ? null : function(JD, FD) {
-           for (var UD = arguments.length, xD = new Array(UD > 2 ? UD - 2 : 0), dD = 2; dD < UD; dD++) xD[dD - 2] = arguments[dD];
-           const uD = xD.map((DD => {
-             if (null == DD) return null;
-             if ("string" === typeof DD) return DD;
- ... (6 more removed lines; see GitHub link above)
+       getEasingFunction() {
+         return this._easingFunction
+       }
+       setEasingFunction(II) {
+         this._easingFunction = II
+       }
+       floatInterpolateFunction(II, JI, iI) {
+         return (0, mI.l)(II, JI, iI)
+       }
+       floatInterpolateFunctionWithTangents(II, JI, iI, pI, rI) {
+         return (0, mI.h)(II, JI, iI, pI, rI)
+       }
+       quaternionInterpolateFunction(II, JI, iI) {
+         return pI.i.Slerp(II, JI, iI)
+       }
+       quaternionInterpolateFunctionWithTangents(II, JI, iI, rI, mI) {
+ ... (2555 more added lines; see GitHub link above)
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L1224-L1229` → after: `L4445-L4609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR4445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L4445-L4609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/339.js#L4445-L4609) · [Before (L1224-L1229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/339.js#L1224-L1229)

```diff
-           })).filter((DD => DD)).join(" ");
-           FD >= (null !== kD && void 0 !== kD ? kD : JD.logLevel) && DD({
-             level: sD[FD].toLowerCase(),
-             message: uD,
-             args: xD,
-             type: JD.name
+             this._buffer = wI, EI ? (this.delayLoadState = 4, this._delayedOnLoad = iI, this._delayedOnError = rI) : this._loadTexture(iI, rI)
+           }
+           delayLoad(II) {
+             4 === this.delayLoadState && (II && (this._forcedExtension = II), this.delayLoadState = 1, this._loadTexture(this._delayedOnLoad, this._delayedOnError))
+           }
+           getReflectionTextureMatrix() {
+             return this._textureMatrix
+           }
+           setReflectionTextureMatrix(II) {
+             if (II.updateFlag === this._textureMatrix.updateFlag) return;
+             if (II.isIdentity() !== this._textureMatrix.isIdentity() && this.k_()?.markAllMaterialsAsDirty(1, (II => -1 !== II.getActiveTextures().indexOf(this))), this._textureMatrix = II, !this.k_()?.useRightHandedSystem) return;
+             const JI = EI.p.pC[0],
+               iI = EI.p.Quaternion[0],
+               pI = EI.p.pC[1];
+             this._textureMatrix.decompose(JI, iI, pI), iI.z *= -1, iI.w *= -1, EI.e.ComposeToRef(JI, iI, pI, this._textureMatrixRefraction)
+           }
+ ... (149 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/340.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/340.js` (49 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L5-L53` → after: `L4-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/340.js#L4-L70) · [Before (L5-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/340.js#L5-L53)

```diff
-   43800: (DD, JD, FD) => {
-     FD.r(JD), FD.d(JD, {
-       getAnalytics: () => lJ,
-       getGoogleAnalyticsClientId: () => wJ,
-       initializeAnalytics: () => OJ,
-       isSupported: () => QJ,
-       logEvent: () => FF,
-       setAnalyticsCollectionEnabled: () => DF,
-       setConsent: () => kF,
-       setCurrentScreen: () => XJ,
-       setDefaultEventParameters: () => JF,
-       setUserId: () => WJ,
-       setUserProperties: () => AJ,
-       settings: () => vJ
-     });
-     var kD = FD(43784),
- ... (33 more removed lines; see GitHub link above)
+   43780: (II, JI, iI) => {
+     iI.d(JI, {
+       e: () => gI,
+       g: () => DI,
+       k: () => MI,
+       l: () => wI
+     });
+     var pI = iI(43551),
+       rI = iI(43461),
+       mI = iI(43701),
+       EI = iI(43576);
+     class gI {
+       get pB() {
+         return this._isDisposed
+       }
+       constructor(II, JI, iI) {
+ ... (51 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L56-L74` → after: `L73-L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L73-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/340.js#L73-L180) · [Before (L56-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/340.js#L56-L74)

```diff
- 
-     function rD(DD) {
-       return "function" === typeof DD ? hD(DD) : (DD instanceof IDBTransaction && function(DD) {
-         if (zD.has(DD)) return;
-         const JD = new Promise(((JD, FD) => {
-           const kD = () => {
-               DD.removeEventListener("complete", sD), DD.removeEventListener("error", UD), DD.removeEventListener("abort", UD)
-             },
-             sD = () => {
-               JD(), kD()
-             },
-             UD = () => {
-               FD(DD.error || new DOMException("AbortError", "AbortError")), kD()
-             };
-           DD.addEventListener("complete", sD), DD.addEventListener("error", UD), DD.addEventListener("abort", UD)
-         }));
- ... (3 more removed lines; see GitHub link above)
+     class wI {
+       get pB() {
+         return this._isDisposed
+       }
+       get instanceDivisor() {
+         return this._instanceDivisor
+       }
+       set instanceDivisor(II) {
+         const JI = 0 != II;
+         this._instanceDivisor = II, JI !== this._instanced && (this._instanced = JI, this._computeHashCode())
+       }
+       get _maxVerticesCount() {
+         const II = this.getData();
+         return II ? Array.isArray(II) ? II.length / (this.byteStride / 4) - this.byteOffset / 4 : (II.byteLength - this.byteOffset) / this.byteStride : 0
+       }
+       constructor(II, JI, iI, pI, rI, EI, xI, kI, eI, PI) {
+ ... (92 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L78-L97` → after: `L184-L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L184-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/340.js#L184-L205) · [Before (L78-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/340.js#L78-L97)

```diff
-       if (DD instanceof IDBRequest) return function(DD) {
-         const JD = new Promise(((JD, FD) => {
-           const kD = () => {
-               DD.removeEventListener("success", sD), DD.removeEventListener("error", UD)
-             },
-             sD = () => {
-               JD(GD(DD.result)), kD()
-             },
-             UD = () => {
-               FD(DD.error), kD()
-             };
-           DD.addEventListener("success", sD), DD.addEventListener("error", UD)
-         }));
-         return JD.then((JD => {
-           JD instanceof IDBCursor && pD.set(JD, DD)
-         })).catch((() => {})), eD.set(JD, DD), JD
- ... (4 more removed lines; see GitHub link above)
+       switch (II) {
+         case wI.UVKind:
+         case wI.UV2Kind:
+         case wI.UV3Kind:
+         case wI.UV4Kind:
+         case wI.UV5Kind:
+         case wI.UV6Kind:
+           return 2;
+         case wI.NormalKind:
+         case wI.PositionKind:
+           return 3;
+         case wI.ColorKind:
+         case wI.ColorInstanceKind:
+         case wI.MatricesIndicesKind:
+         case wI.MatricesIndicesExtraKind:
+         case wI.MatricesWeightsKind:
+ ... (6 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L141` → after: `L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/340.js#L209) · [Before (L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/340.js#L141)

```diff
-       return DD instanceof UD.i && DD.code.includes("request-failed")
+       return II instanceof Int8Array ? wI.BYTE : II instanceof Uint8Array ? wI.UNSIGNED_BYTE : II instanceof Int16Array ? wI.SHORT : II instanceof Uint16Array ? wI.UNSIGNED_SHORT : II instanceof Int32Array ? wI.INT : II instanceof Uint32Array ? wI.UNSIGNED_INT : wI.FLOAT
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L145-L148` → after: `L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/340.js#L213) · [Before (L145-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/340.js#L145-L148)

```diff
-       let {
-         projectId: JD
-       } = DD;
-       return `https://firebaseinstallations.googleapis.com/v1/projects/${JD}/installations`
+       return (0, mI.l)(II)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L151-L167` → after: `L216-L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L216-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/340.js#L216-L219) · [Before (L151-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/340.js#L151-L167)

```diff
-     function KD(DD) {
-       return {
-         token: DD.token,
-         requestStatus: 2,
-         expiresIn: (JD = DD.expiresIn, Number(JD.replace("s", "000"))),
-         creationTime: Date.now()
-       };
-       var JD
-     }
-     async function ED(DD, JD) {
-       const FD = (await JD.json()).error;
-       return TD.create("request-failed", {
-         requestName: DD,
-         serverCode: FD.code,
-         serverMessage: FD.message,
-         serverStatus: FD.status
- ... (1 more removed lines; see GitHub link above)
+     function kI(II, JI, iI, pI, rI, EI, gI, wI) {
+       (0, mI.f)(II, JI, iI, pI, rI, EI, gI, ((II, JI) => {
+         for (let iI = 0; iI < pI; iI++) wI(II[iI], JI + iI)
+       }))
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L170-L178` → after: `L222-L223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L222-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/340.js#L222-L223) · [Before (L170-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/340.js#L170-L178)

```diff
-     function YD(DD) {
-       let {
-         apiKey: JD
-       } = DD;
-       return new Headers({
-         "Content-Type": "application/json",
-         Accept: "application/json",
-         "x-goog-api-key": JD
-       })
+     function eI(II, JI, iI, pI, rI, EI, gI, wI) {
+       return (0, mI.k)(II, JI, iI, pI, rI, EI, gI, wI)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L181-L192` → after: `L228-L229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L228-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/340.js#L228-L229) · [Before (L181-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/340.js#L181-L192)

```diff
-     function MD(DD, JD) {
-       let {
-         refreshToken: FD
-       } = JD;
-       const kD = YD(DD);
-       return kD.append("Authorization", function(DD) {
-         return `${ZD} ${DD}`
-       }(FD)), kD
-     }
-     async function ND(DD) {
-       const JD = await DD();
-       return JD.status >= 500 && JD.status < 600 ? DD() : JD
+     function DI() {
+       PI || (PI = !0, wI.DeduceStride = MI, wI.GetDataType = uI, wI.GetTypeByteLength = xI, wI.ForEach = kI, wI.GetFloatData = eI)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L195-L198` → after: `L244-L272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L244-L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/340.js#L244-L272) · [Before (L195-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/340.js#L195-L198)

```diff
-     function aD(DD) {
-       return new Promise((JD => {
-         setTimeout(JD, DD)
-       }))
+     function mI(II, JI, iI, pI) {
+       switch (JI) {
+         case 5120: {
+           let JI = II.getInt8(iI);
+           return pI && (JI = Math.max(JI / 127, -1)), JI
+         }
+         case 5121: {
+           let JI = II.getUint8(iI);
+           return pI && (JI /= 255), JI
+         }
+         case 5122: {
+           let JI = II.getInt16(iI, !0);
+           return pI && (JI = Math.max(JI / 32767, -1)), JI
+         }
+         case 5123: {
+           let JI = II.getUint16(iI, !0);
+ ... (13 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L202-L213` → after: `L275-L302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L275-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/340.js#L275-L302) · [Before (L202-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/340.js#L202-L213)

```diff
-     function HD() {
-       try {
-         const DD = new Uint8Array(17);
-         (self.crypto || self.msCrypto).getRandomValues(DD), DD[0] = 112 + DD[0] % 16;
-         const JD = function(DD) {
-           const JD = (FD = DD, btoa(String.fromCharCode(...FD)).replace(/\+/g, "-").replace(/\//g, "_"));
-           var FD;
-           return JD.substr(0, 22)
-         }(DD);
-         return RD.test(JD) ? JD : ""
-       } catch (DD) {
-         return ""
+     function EI(II, JI, iI, pI, mI) {
+       switch (JI) {
+         case 5120:
+           pI && (mI = Math.round(127 * mI)), II.setInt8(iI, mI);
+           break;
+         case 5121:
+           pI && (mI = Math.round(255 * mI)), II.setUint8(iI, mI);
+           break;
+         case 5122:
+           pI && (mI = Math.round(32767 * mI)), II.setInt16(iI, mI, !0);
+           break;
+         case 5123:
+           pI && (mI = Math.round(65535 * mI)), II.setUint16(iI, mI, !0);
+           break;
+         case 5131:
+           II.setUint16(iI, (0, rI.h)(mI), !0);
+ ... (12 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L218-L249` → after: `L307-L321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L307-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/340.js#L307-L321) · [Before (L218-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/340.js#L218-L249)

```diff
-       return `${DD.appName}!${DD.appId}`
-     }
-     const gD = new Map;
- 
-     function vD(DD, JD) {
-       const FD = oD(DD);
-       PD(FD, JD),
-         function(DD, JD) {
-           const FD = OD();
-           FD && FD.postMessage({
-             key: DD,
-             fid: JD
-           });
-           QD()
-         }(FD, JD)
-     }
- ... (16 more removed lines; see GitHub link above)
+       switch (II) {
+         case 5120:
+         case 5121:
+           return 1;
+         case 5122:
+         case 5123:
+         case 5131:
+           return 2;
+         case 5124:
+         case 5125:
+         case 5126:
+           return 4;
+         default:
+           throw new Error(`Invalid type '${II}'`)
+       }
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L254-L262` → after: `L324-L337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L324-L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/340.js#L324-L337) · [Before (L254-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/340.js#L254-L262)

```diff
-     function WD() {
-       return wD || (wD = function(DD, JD) {
-         let {
-           blocked: FD,
-           upgrade: kD,
-           blocking: sD,
-           terminated: UD
-         } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-         const xD = indexedDB.open(DD, JD),
+     function wI(II, JI, iI, pI, rI, wI, MI, uI) {
+       const xI = new Array(pI),
+         kI = new Array(pI);
+       if (II instanceof Array) {
+         let rI = JI / 4;
+         const mI = iI / 4;
+         for (let JI = 0; JI < wI; JI += pI) {
+           for (let JI = 0; JI < pI; JI++) xI[JI] = kI[JI] = II[rI + JI];
+           uI(kI, JI);
+           for (let JI = 0; JI < pI; JI++) xI[JI] !== kI[JI] && (II[rI + JI] = kI[JI]);
+           rI += mI
+         }
+       } else {
+         const eI = ArrayBuffer.isView(II) ? new DataView(II.buffer, II.byteOffset, II.byteLength) : new DataView(II),
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L264-L271` → after: `L339-L343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L339-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/340.js#L339-L343) · [Before (L264-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/340.js#L264-L271)

```diff
-         return kD && xD.addEventListener("upgradeneeded", (DD => {
-           kD(GD(xD.result), DD.oldVersion, DD.newVersion, GD(xD.transaction))
-         })), FD && xD.addEventListener("blocked", (() => FD())), dD.then((DD => {
-           UD && DD.addEventListener("close", (() => UD())), sD && DD.addEventListener("versionchange", (() => sD()))
-         })).catch((() => {})), dD
-       }("firebase-installations-database", 1, {
-         upgrade: (DD, JD) => {
-           if (0 === JD) DD.createObjectStore(XD)
+         for (let II = 0; II < wI; II += pI) {
+           for (let II = 0, iI = JI; II < pI; II++, iI += PI) xI[II] = kI[II] = mI(eI, rI, iI, MI);
+           uI(kI, II);
+           for (let II = 0, iI = JI; II < pI; II++, iI += PI) xI[II] !== kI[II] && EI(eI, rI, iI, MI, kI[II]);
+           JI += iI
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L408-L432` → after: `L348-L355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L348-L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/340.js#L348-L355) · [Before (L408-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/340.js#L408-L432)

```diff
-     function UJ(DD) {
-       return 1 === (JD = DD).registrationStatus && JD.registrationTime + cD < Date.now() ? {
-         fid: DD.fid,
-         registrationStatus: 0
-       } : DD;
-       var JD
-     }
-     async function xJ(DD, JD) {
-       let {
-         appConfig: FD,
-         heartbeatServiceProvider: kD
-       } = DD;
-       const sD = function(DD, JD) {
-           let {
-             fid: FD
-           } = JD;
- ... (9 more removed lines; see GitHub link above)
+     function MI(II, JI, iI, rI, mI, EI, MI, uI) {
+       const xI = JI * gI(iI),
+         kI = MI * JI;
+       if (5126 !== iI || mI !== xI) {
+         const pI = new Float32Array(kI);
+         return wI(II, rI, mI, JI, iI, kI, EI, ((II, iI) => {
+           for (let rI = 0; rI < JI; rI++) pI[iI + rI] = II[rI]
+         })), pI
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L434-L497` → after: `L357-L360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L357-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/340.js#L357-L360) · [Before (L434-L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/340.js#L434-L497)

```diff
-       const dD = {
-           installation: {
-             sdkVersion: CD,
-             appId: FD.appId
-           }
-         },
-         uD = {
-           method: "POST",
-           headers: UD,
-           body: JSON.stringify(dD)
-         },
-         pD = await ND((() => fetch(sD, uD)));
-       if (pD.ok) {
-         return KD(await pD.json())
-       }
-       throw await ED("Generate Auth Token", pD)
- ... (48 more removed lines; see GitHub link above)
+       if (!(II instanceof Array || II instanceof Float32Array) || 0 !== rI || II.length !== kI) {
+         if (II instanceof Array) {
+           const JI = rI / 4;
+           return II.slice(JI, JI + kI)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L499-L528` → after: `L362-L368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L362-L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/340.js#L362-L368) · [Before (L499-L528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/340.js#L499-L528)

```diff
-       }));
-       return JD ? await JD : kD.authToken
-     }
- 
-     function uJ(DD) {
-       return JJ(DD, (DD => {
-         if (!pJ(DD)) throw TD.create("not-registered");
-         const JD = DD.authToken;
-         return 1 === (FD = JD).requestStatus && FD.requestTime + cD < Date.now() ? Object.assign(Object.assign({}, DD), {
-           authToken: {
-             requestStatus: 0
-           }
-         }) : DD;
-         var FD
-       }))
-     }
- ... (14 more removed lines; see GitHub link above)
+         if (ArrayBuffer.isView(II)) {
+           const JI = II.byteOffset + rI;
+           return 0 !== (3 & JI) && (pI.e.Warn("Float array must be aligned to 4-bytes border"), uI = !0), uI ? new Float32Array(II.buffer.slice(JI, JI + kI * Float32Array.BYTES_PER_ELEMENT)) : new Float32Array(II.buffer, JI, kI)
+         }
+         return new Float32Array(II, rI, kI)
+       }
+       return uI ? II.slice() : II
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L531-L571` → after: `L371-L405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L371-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/340.js#L371-L405) · [Before (L531-L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/340.js#L531-L571)

```diff
-     function jJ(DD) {
-       return TD.create("missing-app-config-values", {
-         valueName: DD
-       })
-     }
-     const tJ = "installations",
-       eJ = DD => {
-         const JD = DD.getProvider("app").getImmediate(),
-           FD = function(DD) {
-             if (!DD || !DD.options) throw jJ("App Configuration");
-             if (!DD.name) throw jJ("App Name");
-             const JD = ["projectId", "apiKey", "appId"];
-             for (const FD of JD)
-               if (!DD.options[FD]) throw jJ(FD);
-             return {
-               appName: DD.name,
- ... (25 more removed lines; see GitHub link above)
+     function uI(II, JI, iI, rI, mI, EI, MI) {
+       const uI = gI(iI),
+         xI = function(II) {
+           switch (II) {
+             case 5120:
+               return Int8Array;
+             case 5121:
+               return Uint8Array;
+             case 5122:
+               return Int16Array;
+             case 5123:
+             case 5131:
+               return Uint16Array;
+             case 5124:
+               return Int32Array;
+             case 5125:
+ ... (19 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L573-L599` → after: `L407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/340.js#L407) · [Before (L573-L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/340.js#L573-L599)

```diff
-       };
-     (0, kD.z)(new xD.e(tJ, eJ, "PUBLIC")), (0, kD.z)(new xD.e("installations-internal", yJ, "PRIVATE")), (0, kD.W)(qD, ID), (0, kD.W)(qD, ID, "esm2017");
-     const hJ = "analytics",
-       rJ = "https://www.googletagmanager.com/gtag/js",
-       GJ = new sD.e("@firebase/analytics"),
-       BJ = {
-         "already-exists": "A Firebase Analytics instance with the appId {$id}  already exists. Only one Firebase Analytics instance can be created for each appId.",
-         "already-initialized": "initializeAnalytics() cannot be called again with different options than those it was initially called with. It can be called again with the same options to return the existing instance, or getAnalytics() can be used to get a reference to the alrea … [truncated]
-         "already-initialized-settings": "Firebase Analytics has already been initialized.settings() must be called before initializing any Analytics instanceor it will have no effect.",
-         "interop-component-reg-failed": "Firebase Analytics Interop Component failed to instantiate: {$reason}",
-         "invalid-analytics-context": "Firebase Analytics is not supported in this environment. Wrap initialization of analytics in analytics.isSupported() to prevent initialization in unsupported environments. Details: {$errorInfo}",
-         "indexeddb-unavailable": "IndexedDB unavailable or restricted in this environment. Wrap initialization of analytics in analytics.isSupported() to prevent initialization in unsupported environments. Details: {$errorInfo}",
-         "fetch-throttle": "The config fetch request timed out while in an exponential backoff state. Unix timestamp in milliseconds when fetch request throttling ends: {$throttleEndTimeMillis}.",
-         "config-fetch-failed": "Dynamic config fetch failed: [{$httpStatus}] {$responseMessage}",
-         "no-api-key": 'The "apiKey" field is empty in the local Firebase config. Firebase Analytics requires this field tocontain a valid API key.',
-         "no-app-id": 'The "appId" field is empty in the local Firebase config. Firebase Analytics requires this field tocontain a valid app ID.',
- ... (11 more removed lines; see GitHub link above)
+         return new xI(II.slice(pI, pI + kI))
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L601` → after: `L409-L422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L409-L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/340.js#L409-L422) · [Before (L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/340.js#L601)

```diff
-       return DD
+       let eI, PI = rI;
+       ArrayBuffer.isView(II) ? (eI = II.buffer, PI += II.byteOffset) : eI = II;
+       if (PI + (EI - 1) * mI + JI * uI > eI.byteLength) throw new Error("Last accessed byte is out of bounds.");
+       const DI = JI * uI;
+       if (mI < DI) throw new Error("Byte stride cannot be smaller than the component's byte size.");
+       if (mI !== DI) {
+         const II = new xI(kI),
+           iI = new Uint8Array(eI, PI),
+           pI = new Uint8Array(II.buffer),
+           rI = JI * uI;
+         for (let JI = 0, gI = 0, wI = 0; JI < EI; JI++, gI += mI, wI += rI) pI.set(iI.subarray(gI, gI + rI), wI);
+         return II
+       }
+       return 1 !== uI && 0 !== (PI & uI - 1) && (pI.e.Warn("Array must be aligned to border of element size. Data will be copied."), MI = !0), MI ? new xI(eI.slice(PI, PI + kI * uI)) : new xI(eI, PI, kI)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L604-L605` → after: `L425-L443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L425-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/340.js#L425-L443) · [Before (L604-L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/340.js#L604-L605)

```diff
-     function fJ(DD) {
-       return Promise.all(DD.map((DD => DD.catch((DD => DD)))))
+     function xI(II, JI, iI, rI, mI, EI, MI, uI) {
+       const xI = JI * gI(iI),
+         kI = MI * JI;
+       if (uI.length !== kI) throw new Error("Output length is not valid");
+       if (5126 === iI && mI === xI)
+         if (II instanceof Array) {
+           const JI = rI / 4;
+           uI.set(II, JI)
+         } else if (ArrayBuffer.isView(II)) {
+         const JI = II.byteOffset + rI;
+         if (0 !== (3 & JI)) return pI.e.Warn("Float array must be aligned to 4-bytes border"), void uI.set(new Float32Array(II.buffer.slice(JI, JI + kI * Float32Array.BYTES_PER_ELEMENT)));
+         const iI = new Float32Array(II.buffer, JI, kI);
+         uI.set(iI)
+       } else {
+         const JI = new Float32Array(II, rI, kI);
+         uI.set(JI)
+ ... (3 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L608-L617` → after: `L446-L450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L446-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/340.js#L446-L450) · [Before (L608-L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/340.js#L608-L617)

```diff
-     function nJ(DD, JD) {
-       const FD = function(DD, JD) {
-           let FD;
-           return window.trustedTypes && (FD = window.trustedTypes.createPolicy(DD, JD)), FD
-         }("firebase-js-sdk-policy", {
-           createScriptURL: SJ
-         }),
-         kD = document.createElement("script"),
-         sD = `${rJ}?l=${DD}&id=${JD}`;
-       kD.src = FD ? null === FD || void 0 === FD ? void 0 : FD.createScriptURL(sD) : sD, kD.async = !0, document.head.appendChild(kD)
+     function kI(II) {
+       const JI = II.buffer;
+       if (JI instanceof ArrayBuffer) return II;
+       const iI = new ArrayBuffer(II.byteLength);
+       return new Uint8Array(iI).set(new Uint8Array(JI, II.byteOffset, II.byteLength)), iI
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L619-L675` → after: `L452-L459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L452-L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/340.js#L452-L459) · [Before (L619-L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/340.js#L619-L675)

```diff
- 
-     function qJ(DD, JD, FD, kD) {
-       return async function(sD) {
-         try {
-           for (var UD = arguments.length, xD = new Array(UD > 1 ? UD - 1 : 0), dD = 1; dD < UD; dD++) xD[dD - 1] = arguments[dD];
-           if ("event" === sD) {
-             const [kD, sD] = xD;
-             await async function(DD, JD, FD, kD, sD) {
-               try {
-                 let UD = [];
-                 if (sD && sD.send_to) {
-                   let DD = sD.send_to;
-                   Array.isArray(DD) || (DD = [DD]);
-                   const kD = await fJ(FD);
-                   for (const FD of DD) {
-                     const DD = kD.find((DD => DD.measurementId === FD)),
- ... (41 more removed lines; see GitHub link above)
+   },
+   43551: (II, JI, iI) => {
+     iI.d(JI, {
+       e: () => pI
+     });
+     class pI {
+       get underlyingResource() {
+         return null
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L680-L715` → after: `L462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/340.js#L462) · [Before (L680-L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/340.js#L680-L715)

```diff
-         let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
-           JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e3;
-         this.throttleMetadata = DD, this.intervalMillis = JD
-       }
-       getThrottleMetadata(DD) {
-         return this.throttleMetadata[DD]
-       }
-       setThrottleMetadata(DD, JD) {
-         this.throttleMetadata[DD] = JD
-       }
-       deleteThrottleMetadata(DD) {
-         delete this.throttleMetadata[DD]
-       }
-     };
- 
-     function cJ(DD) {
- ... (20 more removed lines; see GitHub link above)
+         this.references = 0, this.capacity = 0, this.is32Bits = !1, this.uniqueId = pI._Counter++
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L730-L734` → after: `L465-L483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L465-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/340.js#L465-L483) · [Before (L730-L734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/340.js#L730-L734)

```diff
-     async function ZJ(DD, JD, FD) {
-       let {
-         throttleEndTimeMillis: kD,
-         backoffCount: sD
-       } = JD, xD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : IJ;
+     pI._Counter = 0
+   },
+   43870: (II, JI, iI) => {
+     iI.d(JI, {
+       c: () => DI
+     });
+     var pI = iI(43640),
+       rI = iI(43642),
+       mI = iI(43747),
+       EI = iI(43440),
+       gI = iI(43596),
+       wI = iI(43879),
+       MI = iI(43461),
+       uI = iI(43498),
+       xI = iI(43884),
+       kI = iI(43836),
+ ... (3 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L736-L739` → after: `L485-L25814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L485-L25814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/340.js#L485-L25814) · [Before (L736-L739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/340.js#L736-L739)

```diff
-       const {
-         appId: uD,
-         measurementId: pD
-       } = DD;
+       let JI, iI, DI, LI, XI, HI, qI, hI, ZI, KI, yI, cI, nI, CI, FI, NI, AI, VI, bI = wI.c,
+         WI = [],
+         GI = [],
+         jI = [],
+         oI = [],
+         fI = [],
+         sI = [],
+         tI = [],
+         SI = [],
+         TI = [],
+         dI = [],
+         aI = [],
+         OI = [],
+         YI = [],
+         RI = [],
+         QI = [],
+ ... (25314 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L741-L750` → after: `L25816-L28981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR25816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L25816-L28981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/340.js#L25816-L28981) · [Before (L741-L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/340.js#L741-L750)

```diff
-         await
-         function(DD, JD) {
-           return new Promise(((FD, kD) => {
-             const sD = Math.max(JD - Date.now(), 0),
-               UD = setTimeout(FD, sD);
-             DD.addEventListener((() => {
-               clearTimeout(UD), kD(LJ.create("fetch-throttle", {
-                 throttleEndTimeMillis: JD
-               }))
-             }))
+         if (II()) return JI(), !0
+       } catch (pI) {
+         return iI?.(pI), !0
+       }
+       return !1
+     }
+     const EI = function(II, JI, iI) {
+       let pI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 16,
+         rI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 3e4,
+         EI = arguments.length > 6 ? arguments[6] : void 0;
+       if ((!(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5]) && mI(II, JI, iI)) return null;
+       const gI = setInterval((() => {
+         mI(II, JI, iI) ? clearInterval(gI) : (rI -= pI, rI < 0 && (clearInterval(gI), iI?.(new Error("Operation timed out after maximum retries. " + (EI || "")), !0)))
+       }), pI);
+       return () => clearInterval(gI)
+     }
+ ... (3150 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L758` → after: `L28984-L29571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR28984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L28984-L29571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/340.js#L28984-L29571) · [Before (L758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/340.js#L758)

```diff
-         throw zD
+         this.registerBeforeRender(JI)
+       }
+       executeOnceBeforeRender(II, JI) {
+         void 0 !== JI ? setTimeout((() => {
+           this._executeOnceBeforeRender(II)
+         }), JI) : this._executeOnceBeforeRender(II)
+       }
+       addPendingData(II) {
+         this._pendingData.push(II)
+       }
+       removePendingData(II) {
+         const JI = this.isLoading,
+           iI = this._pendingData.indexOf(II); - 1 !== iI && this._pendingData.splice(iI, 1), JI && !this.isLoading && this.onDataLoadedObservable.notifyObservers(this)
+       }
+       getWaitingItemsCount() {
+         return this._pendingData.length
+ ... (572 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L760-L779` → after: `L29573-L29576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR29573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L29573-L29576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/340.js#L29573-L29576) · [Before (L760-L779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/340.js#L760-L779)

```diff
-       try {
-         const JD = await async function(DD) {
-           var JD;
-           const {
-             appId: FD,
-             apiKey: kD
-           } = DD, sD = {
-             method: "GET",
-             headers: cJ(kD)
-           }, UD = "https://firebase.googleapis.com/v1alpha/projects/-/apps/{app-id}/webConfig".replace("{app-id}", FD), xD = await fetch(UD, sD);
-           if (200 !== xD.status && 304 !== xD.status) {
-             let DD = "";
-             try {
-               const FD = await xD.json();
-               (null === (JD = FD.error) || void 0 === JD ? void 0 : JD.message) && (DD = FD.error.message)
-             } catch (dD) {}
- ... (4 more removed lines; see GitHub link above)
+       _evaluateSubMesh(II, JI, iI, pI) {
+         if (pI || II.isInFrustum(this._frustumPlanes)) {
+           for (let pI = 0, rI = this._evaluateSubMeshStage; pI < rI.length; pI++) {
+             rI[pI].action(JI, II)
```
